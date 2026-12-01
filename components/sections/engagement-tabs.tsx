"use client";

import { Check } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ENGAGEMENT_MODELS } from "@/lib/site-config";
import { Reveal } from "@/components/motion/reveal";

export function EngagementTabs() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
              Engagement Models
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              Work with us the way that fits your project
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Compare how a dedicated team, a fixed-scope build, and
              strategic advisory each fit different stages of a program.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Tabs defaultValue={ENGAGEMENT_MODELS[0].value} className="mt-12">
            <TabsList className="mx-auto grid h-auto! w-full grid-cols-1 gap-1 bg-muted p-1.5 sm:grid-cols-3">
              {ENGAGEMENT_MODELS.map((model) => (
                <TabsTrigger
                  key={model.value}
                  value={model.value}
                  className="h-11 text-sm font-semibold data-active:text-brand-indigo"
                >
                  {model.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {ENGAGEMENT_MODELS.map((model) => {
              const Icon = model.icon;
              return (
                <TabsContent key={model.value} value={model.value} className="mt-8">
                  <div className="rounded-2xl border border-border/70 bg-slate-50 p-8 sm:p-10">
                    <div className="flex items-start gap-4">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-white">
                        <Icon className="size-6" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-brand-indigo">
                          {model.tagline}
                        </p>
                        <h3 className="mt-1 font-heading text-xl font-semibold text-brand-navy">
                          {model.label}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600">
                      {model.description}
                    </p>
                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Best for
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {model.bestFor.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                            <Check className="mt-0.5 size-4 shrink-0 text-brand-indigo" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
