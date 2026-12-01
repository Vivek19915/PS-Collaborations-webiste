import type { Metadata } from "next";
import { CareersClient } from "./careers-client";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Open engineering, operations, and voice/support roles at PS Collaborations in Hyderabad, India. Apply directly online.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <section className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
              Careers
            </span>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-brand-navy balance sm:text-5xl">
              Build your career in Hyderabad
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We hire engineers, delivery operators, and support specialists
              who want ownership over real client outcomes — not busywork.
            </p>
          </div>
        </Reveal>

        <CareersClient />
      </div>
    </section>
  );
}
