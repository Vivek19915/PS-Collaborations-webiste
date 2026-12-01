import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { WHY_US } from "@/lib/site-config";
import { Reveal, RevealGroup } from "@/components/motion/reveal";

export function WhyUs() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
                Why PS Collaborations
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
                Innovative and robust IT services and solutions that drive
                organizational transformation.
              </h2>

              <ul className="mt-8 space-y-5">
                {WHY_US.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-indigo" />
                    <div>
                      <p className="font-heading text-base font-semibold text-brand-navy">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-indigo hover:text-brand-indigo"
                >
                  Learn More About Us
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <RevealGroup className="grid grid-cols-2 gap-5 sm:gap-6">
            <Reveal>
              <div className="relative">
                <div className="relative aspect-3/4 overflow-hidden rounded-2xl">
                  <Image
                    src="/images/home/why-us-support.jpg"
                    alt="Dedicated technology support specialist"
                    fill
                    sizes="(min-width: 1024px) 25vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative z-10 mx-4 -mt-8 rounded-xl border-t-4 border-brand-indigo bg-white px-4 py-3 text-center shadow-lg">
                  <p className="font-heading text-sm font-bold text-brand-navy">
                    Dedicated Technology 24/7 Support
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative sm:mt-10">
                <div className="relative aspect-3/4 overflow-hidden rounded-2xl">
                  <Image
                    src="/images/home/why-us-team.jpg"
                    alt="Experienced team member"
                    fill
                    sizes="(min-width: 1024px) 25vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative z-10 mx-4 -mt-8 rounded-xl border-t-4 border-brand-indigo bg-white px-4 py-3 text-center shadow-lg">
                  <p className="font-heading text-sm font-bold text-brand-navy">
                    Experienced Team Member
                  </p>
                </div>
              </div>
            </Reveal>
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
