import { CheckCircle2 } from "lucide-react";
import { STATS } from "@/lib/site-config";
import { Reveal, RevealGroup } from "@/components/motion/reveal";

export function Stats() {
  return (
    <section className="bg-brand-indigo py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealGroup className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.06}>
              <div className="text-center">
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-white text-brand-indigo">
                  <CheckCircle2 className="size-6" />
                </span>
                <p className="mt-4 font-heading text-3xl font-bold text-black sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-black/70">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
