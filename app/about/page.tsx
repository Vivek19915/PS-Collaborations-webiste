import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { METHODOLOGY, CORE_VALUES } from "@/lib/site-config";
import { Reveal, RevealGroup } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "PS Collaborations' mission, delivery methodology, and engineering values — a Hyderabad-based enterprise IT consulting and staffing partner.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
              About PS Collaborations
            </span>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-brand-navy balance sm:text-5xl">
              A delivery partner that treats your roadmap like our own
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              We&apos;re a Hyderabad-based enterprise IT consulting and
              staffing firm built around one idea: enterprises need
              engineering capacity they can plan around, not just capacity
              they can hire.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="rounded-2xl border border-border/70 bg-white p-8">
              <h2 className="font-heading text-xl font-semibold text-brand-navy">
                Our Mission
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                To give enterprises reliable access to the engineering,
                integration, and analytics talent they need — delivered with
                the accountability of an in-house team and the flexibility
                of a consulting partner.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-border/70 bg-white p-8">
              <h2 className="font-heading text-xl font-semibold text-brand-navy">
                Our Vision
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                To be the delivery partner enterprises default to when a
                project has to ship on time, integrate cleanly, and scale
                without a re-platform two years later.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
                Delivery Methodology
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
                Discover → Architect → Build → Scale
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Every engagement, regardless of size, moves through the same
                four stages — so scope, risk, and ownership stay clear from
                day one.
              </p>
            </div>
          </Reveal>

          <RevealGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <Reveal key={stage.step} delay={index * 0.06}>
                  <div className="relative h-full rounded-xl border border-border/70 bg-white p-6">
                    <span className="font-heading text-4xl font-bold text-slate-200">
                      {stage.step}
                    </span>
                    <span className="mt-4 flex size-10 items-center justify-center rounded-lg bg-accent text-brand-indigo">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 font-heading text-base font-semibold text-brand-navy">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {stage.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
                Core Values
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
                What guides our engineering culture
              </h2>
            </div>
          </Reveal>

          <RevealGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 0.06}>
                  <div className="h-full rounded-xl border border-border/70 bg-slate-50 p-6 text-center">
                    <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-brand-navy text-white">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 font-heading text-base font-semibold text-brand-navy">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <section className="bg-brand-navy py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Want to see how we&apos;d scope your project?
            </h2>
            <div className="mt-8 flex justify-center">
              <Button
                asChild
                size="lg"
                className="h-12 bg-brand-indigo px-7 text-base text-white hover:bg-brand-indigo-hover"
              >
                <Link href="/contact">
                  Schedule a Consultation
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
