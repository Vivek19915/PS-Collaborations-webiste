import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SITE } from "@/lib/site-config";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/json-ld";
import { webPageJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with PS Collaborations for enterprise application engineering, integration, data & analytics, or staffing engagements. Hyderabad-based delivery team.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd("ContactPage", "Contact PS Collaborations", "/contact")} />
    <section className="bg-background pt-10 pb-16 sm:pt-12 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
              Contact
            </span>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-brand-navy balance sm:text-5xl">
              Let&apos;s scope your project
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Share a few details about what you need and a PS Collaborations
              consultant will follow up within one business day.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          <Reveal>
            <div className="space-y-6">
              <div className="rounded-2xl border border-border/70 bg-slate-50 p-7">
                <h2 className="font-heading text-lg font-semibold text-brand-navy">
                  Hyderabad Office
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-slate-600">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 size-4.5 shrink-0 text-brand-indigo" />
                    <span>
                      {SITE.address.line1}
                      <br />
                      {SITE.address.line2}
                      <br />
                      {SITE.address.city}, {SITE.address.state}{" "}
                      {SITE.address.zip}, {SITE.address.country}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 size-4.5 shrink-0 text-brand-indigo" />
                    <a href={`tel:${SITE.phoneHref}`} className="hover:text-brand-navy">
                      {SITE.phone}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Mail className="mt-0.5 size-4.5 shrink-0 text-brand-indigo" />
                    <a href={`mailto:${SITE.email}`} className="hover:text-brand-navy">
                      {SITE.email}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 size-4.5 shrink-0 text-brand-indigo" />
                    <span>{SITE.hours}</span>
                  </li>
                </ul>
              </div>

              <div className="overflow-hidden rounded-2xl border border-border/70">
                <iframe
                  title="PS Collaborations office location map"
                  src="https://www.google.com/maps?q=Begumpet,Hyderabad,Telangana&output=embed"
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-border/70 bg-white p-7 sm:p-9">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
    </>
  );
}
