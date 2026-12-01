import Link from "next/link";
import { Mail, Phone, MapPin, Boxes } from "lucide-react";
import { NAV_LINKS, SITE, SERVICE_PILLARS } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-brand-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-heading text-lg font-bold text-white">
              <span className="flex size-8 items-center justify-center rounded-lg bg-white/10 text-white">
                <Boxes className="size-4.5" />
              </span>
              {SITE.name}
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Enterprise IT consulting, digital engineering, and technology
              staffing from a Hyderabad-based delivery team built for
              SLA-driven outcomes.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_PILLARS.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-white">
              Hyderabad Office
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-slate-500" />
                <span>
                  {SITE.address.line1}
                  <br />
                  {SITE.address.line2}
                  <br />
                  {SITE.address.city}, {SITE.address.state} {SITE.address.zip}
                </span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-slate-500" />
                <a href={`tel:${SITE.phoneHref}`} className="transition-colors hover:text-white">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-slate-500" />
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-white">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {SITE.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/contact" className="transition-colors hover:text-white">
              Contact Us
            </Link>
            <Link href="/careers" className="transition-colors hover:text-white">
              Careers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
