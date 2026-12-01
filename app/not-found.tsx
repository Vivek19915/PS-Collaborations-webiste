import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <Image
          src="/images/brand/mascot.png"
          alt=""
          width={180}
          height={180}
          className="h-40 w-auto"
          priority
        />
        <h1 className="mt-6 font-heading text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          The page you&apos;re looking for doesn&apos;t exist or may have
          moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-8">
          <Button
            asChild
            size="lg"
            className="h-12 bg-brand-indigo px-7 text-base text-black hover:bg-brand-indigo-hover"
          >
            <Link href="/">
              Back to Home
              <ArrowRight className="size-4.5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
