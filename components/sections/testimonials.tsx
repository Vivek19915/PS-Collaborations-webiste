import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/site-config";
import { Reveal, RevealGroup } from "@/components/motion/reveal";

export function Testimonials() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
              Client Feedback
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              What clients say about working with us
            </h2>
          </div>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.06}>
              <div className="h-full rounded-xl border border-border/70 bg-white p-6">
                <Quote className="size-6 text-brand-indigo" />
                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <p className="mt-5 font-heading text-sm font-semibold text-brand-navy">
                  {testimonial.name}
                </p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
