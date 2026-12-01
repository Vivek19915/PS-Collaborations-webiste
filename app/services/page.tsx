import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICE_PILLARS } from "@/lib/site-config";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Application Services, Enterprise Integration, Data & Analytics, and Digital Solutions & Staffing — explore deliverables, capabilities, and business outcomes for each.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
              Services
            </span>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-brand-navy balance sm:text-5xl">
              Engineering capability mapped to business outcomes
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Four pillars, one accountable delivery team. Explore what each
              service covers, what you receive, and the outcome it is built
              to produce.
            </p>
          </Reveal>
        </div>
      </section>

      {SERVICE_PILLARS.map((service, index) => {
        const Icon = service.icon;
        const alt = index % 2 === 1;
        return (
          <section
            key={service.slug}
            id={service.slug}
            className={alt ? "bg-slate-50" : "bg-background"}
          >
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
              <Reveal>
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                  <div>
                    <span className="flex size-12 items-center justify-center rounded-xl bg-brand-navy text-white">
                      <Icon className="size-6" />
                    </span>
                    <h2 className="mt-5 font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
                      {service.name}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                    <div className="mt-6">
                      <Button
                        asChild
                        className="bg-brand-indigo text-white hover:bg-brand-indigo-hover"
                      >
                        <Link href="/contact">
                          Discuss this service
                          <ArrowRight className="size-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                    <div className="rounded-xl border border-border/70 bg-white p-6">
                      <h3 className="font-heading text-sm font-semibold text-brand-navy">
                        Capabilities
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {service.capabilities.map((item) => (
                          <li key={item} className="flex gap-2 text-sm text-slate-600">
                            <Check className="mt-0.5 size-3.5 shrink-0 text-brand-indigo" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-border/70 bg-white p-6">
                      <h3 className="font-heading text-sm font-semibold text-brand-navy">
                        Deliverables
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex gap-2 text-sm text-slate-600">
                            <Check className="mt-0.5 size-3.5 shrink-0 text-brand-indigo" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-border/70 bg-white p-6">
                      <h3 className="font-heading text-sm font-semibold text-brand-navy">
                        Business Outcomes
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {service.outcomes.map((item) => (
                          <li key={item} className="flex gap-2 text-sm text-slate-600">
                            <Check className="mt-0.5 size-3.5 shrink-0 text-brand-indigo" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      <section className="bg-brand-navy py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Not sure which pillar fits?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Most engagements span more than one. Tell us what you&apos;re
              trying to solve and we&apos;ll map it to the right mix.
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                asChild
                size="lg"
                className="h-12 bg-brand-indigo px-7 text-base text-white hover:bg-brand-indigo-hover"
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
