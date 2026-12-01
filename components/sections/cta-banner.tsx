import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function CtaBanner() {
  return (
    <section className="bg-brand-navy py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-white balance sm:text-4xl">
            Ready to scope your next engagement?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            Tell us about the system you need built, integrated, or staffed.
            We&apos;ll respond with a scoped recommendation, not a sales
            script.
          </p>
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
  );
}
