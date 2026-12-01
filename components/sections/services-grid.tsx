import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_PILLARS } from "@/lib/site-config";
import { ServiceCard } from "@/components/service-card";
import { Reveal, RevealGroup } from "@/components/motion/reveal";

export function ServicesGrid() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
              Core Capabilities
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              Technology and business services, under one roof
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              From AI and full-stack engineering to data, cybersecurity, and
              network administration, each engagement draws on the same
              delivery discipline.
            </p>
          </div>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_PILLARS.slice(0, 6).map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.06}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <div className="mt-12 flex justify-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-indigo hover:text-brand-indigo"
            >
              View full service breakdown
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
