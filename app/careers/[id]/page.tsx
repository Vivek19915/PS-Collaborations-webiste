import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Briefcase, MapPin, Clock, Wallet, Check, Users, Zap, Mail, Phone, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { JobApplyButton } from "@/components/job-apply-button";
import { JobOwnerActions } from "@/components/job-owner-actions";
import { getSession } from "@/lib/auth";
import { getJob } from "@/lib/jobs-store";
import { SITE } from "@/lib/site-config";

// Posted jobs can be edited/deleted at any time, so never serve a cached copy.
export const dynamic = "force-dynamic";

const findRole = getJob;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const role = await findRole(id);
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
  const role = await findRole(id);
  if (!role) notFound();
  // Edit/Delete are only offered to signed-in job posters (the API enforces this too).
  const session = await getSession();
  const urgent = role.hiringTimeline === "1 to 3 days" || role.hiringTimeline === "3 to 7 days";
  // Jobs without their own contact details fall back to the company's.
  const contactEmail = role.contactEmail || SITE.email;
  const contactPhone = role.contactPhone || SITE.phone;

  const overview: { label: string; value: string }[] = [
    { label: "Job type", value: role.type },
    { label: "Category", value: role.category },
    { label: "Location", value: role.location },
    { label: "Experience", value: role.experience },
    { label: "Pay", value: role.salary || "Not disclosed" },
    ...(role.openings
      ? [{ label: "Openings", value: `${role.openings} ${role.openings === 1 ? "person" : "people"}` }]
      : []),
    ...(role.hiringTimeline ? [{ label: "Hiring timeline", value: role.hiringTimeline }] : []),
  ];

  return (
    <>
      <section className="border-b border-border bg-slate-50 pt-10 pb-16 sm:pt-12 sm:pb-20">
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
              {role.openings ? (
                <span className="flex items-center gap-1.5">
                  <Users className="size-4" />
                  {role.openings} {role.openings === 1 ? "opening" : "openings"}
                </span>
              ) : null}
            </div>
            {urgent ? (
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-indigo/15 px-3 py-1 text-xs font-semibold text-brand-navy">
                <Zap className="size-3.5" />
                Urgently hiring
              </span>
            ) : null}
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-base leading-relaxed text-slate-600">
              {role.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <JobApplyButton role={role} />
              {session ? <JobOwnerActions role={role} /> : null}
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-12 rounded-xl border border-border/70 bg-slate-50 p-6">
              <h2 className="font-heading text-sm font-semibold text-brand-navy">Job overview</h2>
              <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                {overview.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-medium tracking-wide text-slate-500 uppercase">{item.label}</dt>
                    <dd className="mt-1 text-sm text-brand-navy">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-border/70 bg-slate-50 p-6">
                <h2 className="font-heading text-sm font-semibold text-brand-navy">
                  Responsibilities
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {role.responsibilities.map((item, i) => (
                    <li key={`${i}-${item}`} className="flex gap-2 text-sm text-slate-600">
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
                  {role.requirements.map((item, i) => (
                    <li key={`${i}-${item}`} className="flex gap-2 text-sm text-slate-600">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-brand-indigo" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {role.benefits?.length ? (
            <Reveal delay={0.12}>
              <div className="mt-6 rounded-xl border border-border/70 bg-slate-50 p-6">
                <h2 className="font-heading text-sm font-semibold text-brand-navy">Benefits</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {role.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="rounded-full border border-border/70 bg-white px-3 py-1 text-sm text-slate-600"
                    >
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ) : null}

          <Reveal delay={0.16}>
            <div className="mt-6 rounded-xl border border-brand-indigo/40 bg-brand-indigo/5 p-6">
              <h2 className="font-heading text-sm font-semibold text-brand-navy">How to apply</h2>
              <p className="mt-2 text-sm text-slate-600">
                Apply with the button above, or share your updated resume directly:
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <a
                  href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                  className="flex items-center gap-1.5 font-semibold text-brand-indigo hover:text-brand-indigo-hover"
                >
                  <Mail className="size-4" />
                  {contactEmail}
                </a>
                <a
                  href={`tel:${contactPhone.replace(/[^\d+]/g, "")}`}
                  className="flex items-center gap-1.5 font-semibold text-brand-indigo hover:text-brand-indigo-hover"
                >
                  <Phone className="size-4" />
                  {contactPhone}
                </a>
                <a
                  href={`https://wa.me/${contactPhone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-semibold text-brand-indigo hover:text-brand-indigo-hover"
                >
                  <MessageCircle className="size-4" />
                  WhatsApp
                </a>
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
