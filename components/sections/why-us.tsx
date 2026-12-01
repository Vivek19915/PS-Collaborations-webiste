import { WHY_US } from "@/lib/site-config";
import { Reveal, RevealGroup } from "@/components/motion/reveal";

export function WhyUs() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
                Why PS Collaborations
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
                Delivery you can plan around
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Enterprise clients don&apos;t need another vendor promising
                speed. They need a partner who scopes honestly, staffs
                correctly, and reports delivery status without being asked
                twice.
              </p>
            </div>
          </Reveal>

          <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {WHY_US.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <div className="h-full rounded-xl border border-border/70 bg-white p-6">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-brand-navy text-white">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-4 font-heading text-base font-semibold text-brand-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
