import Image from "next/image";
import { TEAM } from "@/lib/site-config";
import { Reveal, RevealGroup } from "@/components/motion/reveal";

function initials(name: string) {
  const parts = name.split(" ");
  return `${parts[0][0]}${parts[parts.length - 1][0]}`;
}

export function Team() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
              Our Team
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              Meet the people behind the work
            </h2>
          </div>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {TEAM.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.06}>
              <div className="flex h-full flex-col items-center rounded-xl border border-border/70 bg-white p-6 text-center">
                {member.photo ? (
                  <div className="relative size-24 overflow-hidden rounded-full ring-2 ring-brand-indigo">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <span className="flex size-16 items-center justify-center rounded-full bg-brand-navy text-lg font-bold text-brand-indigo">
                    {initials(member.name)}
                  </span>
                )}
                <h3 className="mt-4 font-heading text-base font-semibold text-brand-navy">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{member.title}</p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
