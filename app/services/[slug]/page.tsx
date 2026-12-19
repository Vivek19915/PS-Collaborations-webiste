import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICE_PILLARS } from "@/lib/site-config";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/structured-data";

export function generateStaticParams() {
  return SERVICE_PILLARS.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_PILLARS.find((item) => item.slug === slug);
  if (!service) return {};

  return {
    title: service.name,
    description: service.shortDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_PILLARS.find((item) => item.slug === slug);
  if (!service) notFound();

  const Icon = service.icon;

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd
        data={breadcrumbJsonLd([
          ["Services", "/services"],
          [service.name, `/services/${service.slug}`],
        ])}
      />
      <section className="border-b border-border bg-slate-50 pt-10 pb-16 sm:pt-12 sm:pb-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <Link
              href="/services"
              className="text-sm font-semibold text-slate-500 hover:text-brand-indigo"
            >
              Services
            </Link>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-brand-navy balance sm:text-5xl">
              {service.name}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              {service.shortDescription}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
                <Image
                  src={`/images/services/${service.slug}.jpg`}
                  alt={service.name}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div>
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-navy text-white">
                  <Icon className="size-6" />
                </span>
                <h2 className="mt-5 font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
                  {service.name}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
                  {service.description.split("\n\n").map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-6">
                  <Button
                    asChild
                    className="bg-brand-indigo text-black hover:bg-brand-indigo-hover"
                  >
                    <Link href="/contact">
                      Discuss this service
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {service.sections && service.sections.length > 0 && (
        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="divide-y divide-border">
                {service.sections.map((section) => (
                  <div
                    key={section.heading}
                    className="grid grid-cols-1 gap-3 py-8 first:pt-0 last:pb-0 sm:grid-cols-[200px_1fr] sm:gap-10"
                  >
                    <h3 className="font-heading text-lg font-semibold text-brand-navy">
                      {section.heading}
                    </h3>
                    <p className="text-base leading-relaxed text-slate-600">
                      {section.body}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {service.closing && (
        <section className="bg-brand-navy py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <Reveal>
              <p className="font-heading text-xl leading-relaxed text-white italic sm:text-2xl">
                &ldquo;{service.closing}&rdquo;
              </p>
            </Reveal>
          </div>
        </section>
      )}

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="rounded-xl border border-border/70 bg-slate-50 p-6">
                <h3 className="font-heading text-sm font-semibold text-brand-navy">
                  Capabilities
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {service.capabilities.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-slate-600">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-brand-indigo" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-border/70 bg-slate-50 p-6">
                <h3 className="font-heading text-sm font-semibold text-brand-navy">
                  Deliverables
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-slate-600">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-brand-indigo" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-border/70 bg-slate-50 p-6">
                <h3 className="font-heading text-sm font-semibold text-brand-navy">
                  Business Outcomes
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {service.outcomes.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-slate-600">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-brand-indigo" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-accent py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Not sure {service.name.toLowerCase()} is the right fit?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Most engagements span more than one service. Tell us what
              you&apos;re trying to solve and we&apos;ll map it to the right
              mix.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 bg-brand-indigo px-7 text-base text-black hover:bg-brand-indigo-hover"
              >
                <Link href="/contact">
                  Talk to an Expert
                  <ArrowRight className="size-4.5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-7 text-base">
                <Link href="/services">View all services</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
