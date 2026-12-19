import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICE_PILLARS } from "@/lib/site-config";
import { ServiceCard } from "@/components/service-card";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, servicesListJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI & ML, data, UI/UX, full-stack development, cybersecurity, network administration, and dedicated business support services — explore deliverables, capabilities, and outcomes for each.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesListJsonLd} />
      <JsonLd data={breadcrumbJsonLd([["Services", "/services"]])} />
      <section className="border-b border-border bg-slate-50 pt-10 pb-16 sm:pt-12 sm:pb-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
              Services
            </span>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-brand-navy balance sm:text-5xl">
              Capability mapped to business outcomes
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Nine services, one accountable delivery team. Explore what each
              service covers, what you receive, and the outcome it is built
              to produce.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PILLARS.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.05}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="border-y border-border bg-accent py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Not sure which service fits?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Most engagements span more than one. Tell us what you&apos;re
              trying to solve and we&apos;ll map it to the right mix.
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                asChild
                size="lg"
                className="h-12 bg-brand-indigo px-7 text-base text-black hover:bg-brand-indigo-hover"
              >
                <Link href="/contact">
                  Talk to an Expert
                  <ArrowRight className="size-4.5" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
