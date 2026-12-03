"use client";

import { motion } from "motion/react";
import { VISION_MISSION } from "@/lib/site-config";
import { Reveal, RevealGroup } from "@/components/motion/reveal";

export function VisionMission() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-20">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(212,175,55,0.16),transparent_45%),radial-gradient(circle_at_88%_92%,rgba(212,175,55,0.1),transparent_40%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
              Our Vision &amp; Mission
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              What we hold ourselves to
            </h2>
          </div>
        </Reveal>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {VISION_MISSION.map((item, index) => (
            <Reveal key={item} delay={index * 0.04}>
              <motion.div
                whileHover={{ y: -4 }}
                whileTap={{ y: -1 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="group flex h-full items-start gap-4 rounded-xl border border-border/70 bg-white p-5 shadow-sm transition-shadow duration-200 hover:border-brand-indigo/40 hover:shadow-lg hover:shadow-brand-indigo/10"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-navy text-xs font-bold text-brand-indigo transition-colors duration-200 group-hover:bg-brand-indigo group-hover:text-brand-navy">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="pt-1.5 text-sm leading-relaxed text-slate-600">
                  {item}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
