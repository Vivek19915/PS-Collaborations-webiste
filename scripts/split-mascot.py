import sys, json
from PIL import Image, ImageDraw
import numpy as np
from scipy import ndimage as ndi
from scipy.spatial import ConvexHull

src, outdir = sys.argv[1], sys.argv[2]
im = np.array(Image.open(src)).astype(float)
H, W = im.shape[:2]
yy, xx = np.mgrid[0:H, 0:W]
CX, CY, RX, RY = 318, 305, 180, 135
inside = ((xx-CX)/RX)**2 + ((yy-CY)/RY)**2 < 1
mx = im[..., :3].max(-1)
bright = (mx > 110) & inside
lab, n = ndi.label(bright)
comps = []
for i, sl in enumerate(ndi.find_objects(lab), 1):
    m = lab == i
    sz = m.sum()
    if sz < 100: continue
    cy, cx = ndi.center_of_mass(m)
    if ((cx-CX)/RX)**2 + ((cy-CY)/RY)**2 > 0.75: continue
    comps.append(dict(mask=m, size=sz, cx=cx, cy=cy, bbox=(sl[1].start, sl[0].start, sl[1].stop, sl[0].stop)))
comps.sort(key=lambda c: -c['size'])
eyes = sorted(comps[:2], key=lambda c: c['cx'])  # left, right (viewer's)
def in_bbox(c, b): return b[0] <= c['cx'] <= b[2] and b[1] <= c['cy'] <= b[3]
rest = comps[2:]

def hull_mask(m, grow=0):
    ys, xs = np.nonzero(m)
    pts = np.stack([xs, ys], 1)
    h = ConvexHull(pts)
    poly = [tuple(map(float, pts[v])) for v in h.vertices]
    img = Image.new('L', (W, H), 0)
    ImageDraw.Draw(img).polygon(poly, fill=255)
    hm = np.array(img) > 0
    if grow: hm = ndi.binary_dilation(hm, iterations=grow)
    return hm, poly

feature = np.zeros((H, W), bool)
face_rgb = im.copy()
eye_info = []
for side, e in zip(['left', 'right'], eyes):
    hl = [c for c in rest if in_bbox(c, e['bbox'])]
    rest = [c for c in rest if not any(c is h for h in hl)]
    gold = e['mask']
    allm = gold.copy()
    for c in hl: allm |= c['mask']
    hm, poly = hull_mask(allm)
    r_, g_, b_ = im[..., 0], im[..., 1], im[..., 2]
    goldish = (r_ > 120) & (r_ - b_ > 50)
    white = im[..., :3].min(-1) > 180
    pup = hm & ~goldish
    pl, pn = ndi.label(pup)
    sizes = ndi.sum(pup, pl, range(1, pn+1))
    pupil = ndi.binary_fill_holes(pl == (int(np.argmax(sizes)) + 1))
    ys, xs = np.nonzero(pupil)
    pcx, pcy = xs.mean(), ys.mean()
    cov = np.cov(np.stack([xs - pcx, ys - pcy]))
    ev, evec = np.linalg.eigh(cov)
    ang = float(np.degrees(np.arctan2(evec[1, 1], evec[0, 1])))
    prx, pry = 2*np.sqrt(ev[0]), 2*np.sqrt(ev[1])   # minor (x-ish), major (y-ish)
    hm_ = ndi.binary_fill_holes(white & hm)
    hys, hxs = np.nonzero(hm_)
    hcx, hcy, hr = hxs.mean(), hys.mean(), np.sqrt(hm_.sum()/np.pi)
    # gold fill for the whole eye interior, from the gold pixels
    known = ndi.binary_erosion(goldish & hm & ~white, iterations=2) & ~ndi.binary_dilation(pupil, iterations=3)
    fillm = ndi.binary_erosion(hm, iterations=1) & ~known
    for ch in range(3):
        est = None
        for sg in (16, 7, 3):
            num = ndi.gaussian_filter(im[..., ch]*known, sg)
            den = ndi.gaussian_filter(known.astype(float), sg)
            e = num/np.maximum(den, 1e-9)
            est = e if est is None else np.where(den > 0.08, e, est)
        face_rgb[..., ch][fillm] = est[fillm]
    ehx, ehy = np.nonzero(hm)[1], np.nonzero(hm)[0]
    eye_hull = ndi.binary_dilation(hm, iterations=8)
    feature |= eye_hull
    eye_info.append(dict(side=side, clip=' '.join(f'{x:.0f},{y:.0f}' for x, y in poly), pupil=dict(cx=round(pcx,1), cy=round(pcy,1), rx=round(prx,1), ry=round(pry,1), angle=round(ang,1)), glint=dict(cx=round(hcx,1), cy=round(hcy,1), r=round(hr,1)), eye=dict(x0=int(ehx.min()), x1=int(ehx.max()), y0=int(ehy.min()), y1=int(ehy.max()))))

# mouth: hull of the two lowest components; brows: the rest
mouth = sorted(rest, key=lambda c: -c['cy'])[:2]
mm = np.zeros((H, W), bool)
for c in mouth: mm |= c['mask']
rest = [c for c in rest if not any(c is h for h in mouth)]
mh, _ = hull_mask(mm, grow=7)
feature |= mh
for c in rest: feature |= ndi.binary_dilation(c['mask'], iterations=6)

# face layer
fa = np.clip(ndi.gaussian_filter(feature.astype(float), 1.5)*1.5, 0, 1) * (im[..., 3]/255)
face = face_rgb.copy(); face[..., 3] = fa*255; face[fa < 1/255] = 0
Image.fromarray(np.clip(face, 0, 255).astype(np.uint8)).save(f'{outdir}/face.png', optimize=True)

# body: erase features from the visor (normalized convolution, coarse to fine)
hole = ndi.binary_dilation(feature, iterations=4)
known = inside & ~hole
body = im.copy()
for ch in range(3):
    est = None
    for s in (24, 10, 4):
        num = ndi.gaussian_filter(im[..., ch]*known, s)
        den = ndi.gaussian_filter(known.astype(float), s)
        e = num/np.maximum(den, 1e-6)
        if est is None: est = e
        else: est = np.where(den > 0.05, e, est)
    body[..., ch][hole] = est[hole]
Image.fromarray(np.clip(body, 0, 255).astype(np.uint8)).save(f'{outdir}/body.png', optimize=True)
json.dump(eye_info, open(f'{outdir}/eyes.json', 'w'))
print(json.dumps(eye_info))
