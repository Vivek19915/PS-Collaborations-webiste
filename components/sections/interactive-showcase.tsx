"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  UserPlus,
  Code2,
  Gauge,
  ArrowRight,
  ArrowUpRight,
  Check,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

type ShowcaseTab = {
  id: string;
  label: string;
  icon: typeof UserPlus;
  heading: string;
  description: string;
  prompts: string[];
  mock: {
    title: string;
    subtitle: string;
    tags: string[];
    footer: string;
  };
};

const TABS: ShowcaseTab[] = [
  {
    id: "hire",
    label: "Hire",
    icon: UserPlus,
    heading: "You describe the role. We deliver the team.",
    description:
      "Tell us the skills, the timeline, and the budget — our staffing desk shortlists vetted candidates and gets your first interview on the calendar within days.",
    prompts: [
      "Hire 3 senior React developers within 2 weeks",
      "I need a dedicated QA team for 6 months",
      "Find a cybersecurity analyst who can start immediately",
    ],
    mock: {
      title: "Senior Backend Engineer",
      subtitle: "Shortlisted · 4.9 interview score",
      tags: ["Node.js", "AWS", "PostgreSQL"],
      footer: "Ready to interview in 3 days",
    },
  },
  {
    id: "build",
    label: "Build",
    icon: Code2,
    heading: "You describe the product. Our engineers build it.",
    description:
      "From a rough idea to a production system — our full-stack and AI teams scope, build, and ship against agreed milestones, not vague promises.",
    prompts: [
      "Build a CRM dashboard for my sales team",
      "Automate our invoice approvals with AI",
      "Create a secure patient portal for my clinic",
    ],
    mock: {
      title: "Sales CRM Rebuild",
      subtitle: "Sprint 4 of 6 · On track",
      tags: ["React", "Next.js", "Stripe"],
      footer: "Next milestone: Nov 28",
    },
  },
  {
    id: "scale",
    label: "Scale",
    icon: Gauge,
    heading: "You describe the gap. We keep things running.",
    description:
      "Network uptime, security audits, and overflow support desks — our operations teams plug in and keep your systems and staffing scaling with demand.",
    prompts: [
      "Set up 24/7 monitoring across our offices",
      "Run a security audit before our compliance deadline",
      "Staff a support desk for our festive sale surge",
    ],
    mock: {
      title: "24/7 Network Operations",
      subtitle: "All systems operational",
      tags: ["99.98% uptime", "4m avg response", "12 sites"],
      footer: "Next audit: Dec 10",
    },
  },
];

function useTypewriter(
  words: string[],
  { typingSpeed = 38, deletingSpeed = 22, pauseMs = 1400 } = {}
) {
  const [state, setState] = React.useState({
    words,
    text: "",
    wordIndex: 0,
    deleting: false,
  });

  // A new word list (another tab) starts typing from scratch. Resetting here,
  // during render, avoids a frame of the old text and a cascading effect.
  if (state.words !== words) {
    setState({ words, text: "", wordIndex: 0, deleting: false });
  }

  // Each step of the typewriter is one timer; every state change happens in it.
  React.useEffect(() => {
    const { text, wordIndex, deleting } = state;
    const currentWord = words[wordIndex % words.length];
    let delay: number;
    let next: Partial<typeof state>;

    if (!deleting && text.length < currentWord.length) {
      delay = typingSpeed;
      next = { text: currentWord.slice(0, text.length + 1) };
    } else if (!deleting) {
      delay = pauseMs;
      next = { deleting: true };
    } else if (text.length > 0) {
      delay = deletingSpeed;
      next = { text: currentWord.slice(0, text.length - 1) };
    } else {
      delay = typingSpeed;
      next = { deleting: false, wordIndex: (wordIndex + 1) % words.length };
    }

    const timeout = setTimeout(
      () => setState((current) => ({ ...current, ...next })),
      delay
    );
    return () => clearTimeout(timeout);
  }, [state, words, typingSpeed, deletingSpeed, pauseMs]);

  return state.text;
}

export function InteractiveShowcase() {
  const [activeId, setActiveId] = React.useState(TABS[1].id);
  const active = TABS.find((tab) => tab.id === activeId) ?? TABS[0];
  const typed = useTypewriter(active.prompts);

  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-28">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.1),transparent_45%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex justify-center">
            <div className="relative inline-flex rounded-full bg-white p-1.5 shadow-sm ring-1 ring-border">
              {TABS.map((tab) => {
                const isActive = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveId(tab.id)}
                    className={cn(
                      "relative z-10 rounded-full px-5 py-2 text-sm font-semibold transition-colors sm:px-6",
                      isActive
                        ? "text-white"
                        : "text-slate-600 hover:text-brand-navy"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="showcase-active-pill"
                        className="absolute inset-0 rounded-full bg-brand-navy"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className="relative">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <Reveal delay={0.08}>
            <div className="relative mx-auto max-w-md">
              {/* stacked depth cards peeking out behind */}
              <div
                aria-hidden
                className="absolute -top-4 right-4 h-full w-full -rotate-3 rounded-2xl border border-border bg-white/70"
              />
              <div
                aria-hidden
                className="absolute -top-2 right-2 h-full w-full rotate-2 rounded-2xl border border-border bg-white/90"
              />

              <div className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-xl">
                <div className="flex items-center gap-1.5 border-b border-border/70 px-4 py-3">
                  <span className="size-2.5 rounded-full bg-red-300" />
                  <span className="size-2.5 rounded-full bg-amber-300" />
                  <span className="size-2.5 rounded-full bg-emerald-300" />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="relative flex h-48 flex-col justify-end overflow-hidden bg-brand-navy p-5"
                  >
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.35),transparent_55%)]"
                    />
                    <active.icon className="absolute top-5 left-5 size-8 text-brand-indigo" />
                    <div className="relative">
                      <p className="font-heading text-lg font-semibold text-white">
                        {active.mock.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-300">
                        {active.mock.subtitle}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="space-y-4 p-5">
                  <div className="flex flex-wrap gap-2">
                    {active.mock.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-brand-indigo-hover"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Check className="size-4 shrink-0 text-emerald-500" />
                    {active.mock.footer}
                  </div>
                </div>

                {/* typed prompt bar, overlapping the bottom edge */}
                <div className="relative z-10 -mt-2 px-4 pb-4">
                  <div className="flex items-center gap-3 rounded-xl border border-brand-indigo/40 bg-white px-4 py-3 shadow-md">
                    <Sparkles className="size-4 shrink-0 text-brand-indigo" />
                    <span className="min-w-0 flex-1 truncate text-sm text-slate-700">
                      {typed}
                      <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-slate-400 align-middle" />
                    </span>
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-indigo text-black">
                      <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
                {active.label} with PS Collaborations
              </span>
              <AnimatePresence mode="wait">
                <motion.h2
                  key={active.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3 font-heading text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl"
                >
                  {active.heading}
                </motion.h2>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <motion.p
                  key={active.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, delay: 0.05 }}
                  className="mt-5 max-w-xl text-base leading-relaxed text-slate-600"
                >
                  {active.description}
                </motion.p>
              </AnimatePresence>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-brand-navy transition-colors hover:text-brand-indigo-hover"
              >
                Talk to an expert
                <ArrowUpRight className="size-4.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
