# PS Collaborations — Marketing Website

Production website for PS Collaborations, an enterprise IT consulting, digital
solutions, and technology staffing firm based in Hyderabad, India.

## Stack

- **Next.js 16** (App Router, Turbopack) + TypeScript
- **Tailwind CSS v4** + **shadcn/ui** (Radix primitives) + **lucide-react**
- **motion** (`motion/react`) for scroll reveals and transitions
- **React Hook Form + Zod** for validated forms
- **Resend** for transactional email from the contact & careers forms

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in RESEND_API_KEY, etc.
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

See [.env.example](./.env.example):

- `RESEND_API_KEY` — required for `/api/contact` and `/api/apply` to send mail
- `CONTACT_TO_EMAIL` / `CAREERS_TO_EMAIL` — inbox(es) that receive submissions
- `CONTACT_FROM_EMAIL` — a sender verified in your Resend account/domain
- `NEXT_PUBLIC_CHAT_WIDGET_SRC` — optional external chat/FAQ widget script URL,
  loaded via `next/script` with `strategy="afterInteractive"` in `app/layout.tsx`

Without `RESEND_API_KEY` set, both API routes return a clear 500 error instead
of silently failing.

## Project Structure

```
app/
  layout.tsx            Root layout, fonts, JSON-LD, chat widget placeholder
  page.tsx              Home page
  services/page.tsx     Service pillar deep-dive
  careers/              Careers listing + client-side filter/apply drawer
  about/page.tsx         Mission, methodology, values
  contact/page.tsx       Contact form + office details
  api/contact/route.ts   Resend-backed inquiry endpoint
  api/apply/route.ts     Resend-backed job application endpoint
  sitemap.ts / robots.ts

components/
  layout/                Navbar, Footer
  sections/              Home page sections (hero, services grid, etc.)
  ui/                     shadcn/ui primitives
  motion/reveal.tsx       Scroll-reveal wrapper around motion/react
  contact-form.tsx
  apply-drawer.tsx
  service-card.tsx

lib/
  site-config.ts          Single source of truth for nav, services, roles, copy
  validations/            Zod schemas for both forms
  utils.ts
```

## Scripts

- `npm run dev` — start the dev server (Turbopack)
- `npm run build` — production build + type check
- `npm run start` — run the production build
- `npm run lint` — ESLint

## Notes

- Resume uploads use a resume **link** (Drive/Dropbox/LinkedIn) rather than a
  file upload, to avoid standing up file storage infrastructure for this
  scope. Swap in a storage provider if direct file upload is required later.
- Contact/office details (address, phone, email) reflect the real Hyderabad
  office; update `lib/site-config.ts` if they change.
