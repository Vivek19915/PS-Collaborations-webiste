import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Briefcase, MapPin, Clock, Wallet, Check } from "lucide-react";
import { CAREER_ROLES } from "@/lib/site-config";
import { Reveal } from "@/components/motion/reveal";
import { JobApplyButton } from "@/components/job-apply-button";

export function generateStaticParams() {
  return CAREER_ROLES.map((role) => ({ id: role.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const role = CAREER_ROLES.find((item) => item.id === id);
  if (!role) return {};

  return {
    title: role.title,
    description: role.description,
    alternates: { canonical: `/careers/${role.id}` },
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const role = CAREER_ROLES.find((item) => item.id === id);
  if (!role) notFound();

  return (
    <>
      <section className="border-b border-border bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <Link
              href="/careers"
              className="text-sm font-semibold text-slate-500 hover:text-brand-indigo"
            >
              Careers
            </Link>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-brand-navy balance sm:text-5xl">
              {role.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-600">
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4" />
                {role.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="size-4" />
                {role.type} &middot; {role.category}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" />
                {role.experience}
              </span>
              {role.salary ? (
                <span className="flex items-center gap-1.5">
                  <Wallet className="size-4" />
                  {role.salary}
                </span>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-base leading-relaxed text-slate-600">
              {role.description}
            </p>

            <div className="mt-6">
              <JobApplyButton role={role} />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-border/70 bg-slate-50 p-6">
                <h2 className="font-heading text-sm font-semibold text-brand-navy">
                  Responsibilities
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {role.responsibilities.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-slate-600">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-brand-indigo" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-border/70 bg-slate-50 p-6">
                <h2 className="font-heading text-sm font-semibold text-brand-navy">
                  Qualifications
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {role.requirements.map((item) => (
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
              Don&apos;t see the right role?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We&apos;re always meeting good people. Send us your details and
              we&apos;ll reach out when something fits.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-indigo hover:text-brand-indigo"
              >
                View all openings
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
