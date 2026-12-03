import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TRUST_METRICS } from "@/lib/site-config";
import { Reveal } from "@/components/motion/reveal";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.14),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(212,175,55,0.1),transparent_40%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,10,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,10,10,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 sm:pt-28 sm:pb-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-border bg-accent px-3.5 py-1.5 text-xs font-medium text-brand-indigo">
                Enterprise IT Consulting · Hyderabad, India
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 max-w-3xl font-heading text-4xl font-bold tracking-tight text-foreground balance sm:text-5xl lg:text-6xl">
                Engineering teams and{" "}
                <span className="text-brand-indigo">cloud-native systems</span>{" "}
                for enterprise digital transformation
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
                PS Collaborations partners with enterprises to modernize
                legacy applications, integrate core systems, and stand up
                dedicated engineering teams that deliver against agreed SLAs —
                not vague promises.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 bg-brand-indigo px-6 text-base text-black hover:bg-brand-indigo-hover"
                >
                  <Link href="/services">
                    Explore Services
                    <ArrowRight className="size-4.5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 px-6 text-base"
                >
                  <Link href="/contact">
                    <PhoneCall className="size-4.5" />
                    Talk to an Expert
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="hidden justify-center lg:flex lg:justify-end">
            <div className="relative w-full max-w-[220px] sm:max-w-xs lg:max-w-sm">
              <div
                aria-hidden
                className="absolute inset-x-8 bottom-3 h-10 rounded-full bg-black/30 blur-2xl"
              />
              <Image
                src="/images/brand/mascot.png"
                alt="PS Collaborations mascot"
                width={710}
                height={1192}
                priority
                className="relative h-auto w-full drop-shadow-[0_30px_30px_rgba(10,10,10,0.35)]"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.32}>
          <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
            {TRUST_METRICS.map((metric) => {
              const Icon = metric.icon;
              return (
                <div key={metric.label} className="flex items-center gap-3">
                  <Icon className="size-5 shrink-0 text-brand-indigo" />
                  <dt className="text-sm font-medium text-slate-600">
                    {metric.label}
                  </dt>
                </div>
              );
            })}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
