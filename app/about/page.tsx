import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { METHODOLOGY, CORE_VALUES } from "@/lib/site-config";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { Team } from "@/components/sections/team";
import { Stats } from "@/components/sections/stats";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Who PS Collaborations is, our delivery methodology, and core values — a Hyderabad-based IT and business services company helping enterprises become high-performance businesses.",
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
              We&apos;re a Hyderabad-based consulting and outsourcing partner
              built around one idea: businesses need dependable capacity —
              in technology, people, or growth — that they can plan around,
              not just capacity they can hire.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="rounded-2xl border border-border/70 bg-white p-8">
              <h2 className="font-heading text-xl font-semibold text-brand-navy">
                Who We Are
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                PS Collaborations is a growing IT solutions and services
                company that provides enterprise customers with innovative,
                value-added solutions in Application Services, Integration
                Services, Smart Data Visualization &amp; Analytics, and
                Digital Solutions — helping businesses become high-performance
                enterprises. We&apos;re built on the belief that exceptional
                solutions come from experience, skill, and an investment in
                developing and retaining a well-trained, motivated team of
                software professionals.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-border/70 bg-white p-8">
              <h2 className="font-heading text-xl font-semibold text-brand-navy">
                How We Invest In Our Team
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                We hire the best people in the profession and invest in their
                professional development through education, frequent
                interaction with our partners, mentorship, and regular
                travel.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Stats />

      <section className="bg-brand-navy py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
                Why Choose Us
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white balance sm:text-4xl">
                We offer innovative IT solutions that are simple, elegant, and
                powerful, unleashing new value and revolutionizing
                organizations with cutting-edge technology and expert
                support.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-base leading-relaxed text-slate-300">
                At PS Collaborations, we are dedicated to delivering
                innovative IT solutions that drive business success. With
                over 20 years of industry experience, our expertise spans
                Application Services, Integration Services, Smart Data
                Visualization &amp; Analytics, and Digital Solutions. We
                believe that exceptional solutions come from a combination of
                experience, skill, and a dedicated, well-trained team. Our
                custom-tailored strategies are designed to meet your unique
                business goals, ensuring efficiency, scalability, and robust
                performance. We prioritize transparent and collaborative
                customer engagement, providing prompt and effective support
                for every issue. Choose PS Collaborations for a partner
                committed to transforming your business into a
                high-performance enterprise.
              </p>
            </Reveal>
          </div>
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
                Discover → Design → Deliver → Scale
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Every engagement, whether it&apos;s a software build, an HR
                program, or a lead-generation campaign, moves through the
                same four stages — so scope, risk, and ownership stay clear
                from day one.
              </p>
            </div>
          </Reveal>

          <RevealGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <Reveal key={stage.step} delay={index * 0.06}>
                  <div className="relative h-full rounded-xl border border-border/70 bg-white p-6">
                    <span className="font-heading text-4xl font-bold text-brand-navy">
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
                What guides how we work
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

      <Team />

      <section className="border-y border-border bg-accent py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Want to see how we&apos;d scope your project?
            </h2>
            <div className="mt-8 flex justify-center">
              <Button
                asChild
                size="lg"
                className="h-12 bg-brand-indigo px-7 text-base text-black hover:bg-brand-indigo-hover"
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
