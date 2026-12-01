import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function CtaBanner() {
  return (
    <section className="border-y border-border bg-accent py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground balance sm:text-4xl">
                Ready to scope your next engagement?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Tell us about the system you need built, integrated, or
                staffed. We&apos;ll respond with a scoped recommendation, not
                a sales script.
              </p>
              <div className="mt-8">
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
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative mx-auto max-w-md pr-6 pb-6 lg:max-w-none">
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
                <Image
                  src="/images/home/cta-collaborate.jpg"
                  alt="Team collaborating on a project"
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute right-0 bottom-0 flex flex-col items-center justify-center rounded-2xl bg-brand-indigo px-6 py-5 text-center shadow-xl">
                <span className="font-heading text-4xl font-bold text-black">
                  25
                </span>
                <span className="mt-1 text-xs leading-tight font-semibold text-black/70">
                  Years Of
                  <br />
                  Experience
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
