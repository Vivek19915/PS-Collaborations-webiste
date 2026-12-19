"use client";

import * as React from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, ClipboardPaste, Loader2, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { cn } from "cn";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  NewOptionItem,
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CareerRole } from "@/lib/site-config";
import { parseJobPost } from "@/lib/parse-job-post";
import { useAuth } from "@/components/auth/auth-provider";
import {
  BENEFITS,
  HIRING_TIMELINES,
  JOB_CATEGORIES,
  JOB_TYPES,
  PAY_MODES,
  PAY_RATES,
  jobFormSchema,
  splitType,
  type JobFormValues,
  type PayMode,
} from "@/lib/validations/job";

const EMPTY: JobFormValues = {
  title: "",
  category: "Sales",
  location: "Hyderabad, India",
  experience: "",
  jobTypes: ["Full-time"],
  typeNote: "",
  hiringTimeline: "",
  openings: 1,
  payMode: "range",
  payMin: "",
  payMax: "",
  payRate: "per month",
  payText: "",
  benefits: [],
  description: "",
  responsibilities: "",
  requirements: "",
  contactEmail: "",
  contactPhone: "",
};

function valuesFromRole(role: CareerRole): JobFormValues {
  const type = role.jobTypes
    ? { jobTypes: role.jobTypes, typeNote: role.typeNote ?? "" }
    : splitType(role.type);
  // Jobs written by hand in site-config only have a salary string: keep it verbatim.
  const pay = role.pay ?? {
    mode: role.salary ? "custom" : "none",
    min: "",
    max: "",
    rate: "per month",
    text: role.salary ?? "",
  };
  return {
    title: role.title,
    category: role.category,
    location: role.location,
    experience: role.experience,
    jobTypes: type.jobTypes,
    typeNote: type.typeNote,
    hiringTimeline: role.hiringTimeline ?? "",
    openings: role.openings ?? 1,
    payMode: pay.mode as PayMode,
    payMin: pay.min,
    payMax: pay.max,
    payRate: pay.rate,
    payText: pay.text,
    benefits: role.benefits ?? [],
    description: role.description,
    responsibilities: role.responsibilities.join("\n"),
    requirements: role.requirements.join("\n"),
    contactEmail: role.contactEmail ?? "",
    contactPhone: role.contactPhone ?? "",
  };
}

const NEW_CATEGORY = "__new__";

export function Field({
  label,
  htmlFor,
  labelId,
  required,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor?: string;
  labelId?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={htmlFor} id={labelId}>
        {label}
        {required && <span className="text-destructive">*</span>}
      </Label>
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 border-t border-border/70 pt-5 first:border-t-0 first:pt-0">
      <h3 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">{title}</h3>
      {children}
    </section>
  );
}

function ChipGroup({
  labelledBy,
  options,
  value,
  onChange,
}: {
  labelledBy: string;
  options: readonly string[];
  value: string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <div role="group" aria-labelledby={labelledBy} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const on = value.includes(option);
        return (
          <button
            key={option}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(on ? value.filter((v) => v !== option) : [...value, option])}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-[background-color,border-color,color,transform] duration-150 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97]",
              on
                ? "border-brand-indigo bg-brand-indigo/15 font-medium text-brand-navy"
                : "border-transparent bg-muted text-slate-600 hover:bg-muted/60 hover:text-brand-navy"
            )}
          >
            {on ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}
            {option}
          </button>
        );
      })}
    </div>
  );
}

function RupeeInput(props: React.ComponentProps<typeof Input>) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-sm text-slate-500">
        ₹
      </span>
      <Input inputMode="decimal" className="pl-6" {...props} />
    </div>
  );
}

/** Create (no `job`) or edit (`job` given) an opening. */
export function PostJobDialog({
  open,
  onOpenChange,
  job,
  categories = JOB_CATEGORIES,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  job?: CareerRole | null;
  /** Categories offered in the dropdown (built-in plus any custom ones). */
  categories?: readonly string[];
  onSaved: (job: CareerRole) => void;
}) {
  const editing = !!job;
  const { reauthenticate } = useAuth();
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [customCategory, setCustomCategory] = React.useState(false);
  const [pasteOpen, setPasteOpen] = React.useState(false);
  const [pasteText, setPasteText] = React.useState("");

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<JobFormValues>({
    resolver: zodResolver(jobFormSchema),
    defaultValues: EMPTY,
  });

  const [category, jobTypes, benefits, openings, payMode] = useWatch({
    control,
    name: ["category", "jobTypes", "benefits", "openings", "payMode"],
  });

  // Re-seed the form each time the dialog opens.
  React.useEffect(() => {
    if (!open) return;
    reset(job ? valuesFromRole(job) : EMPTY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCustomCategory(!!job && !categories.includes(job.category));
    setPasteOpen(false);
    setPasteText("");
  }, [open, job, reset, categories]);

  function handleOpenChange(next: boolean) {
    if (!next) setServerError(null);
    onOpenChange(next);
  }

  function handleCategoryChange(value: string) {
    if (value === NEW_CATEGORY) {
      setCustomCategory(true);
      setValue("category", "", { shouldValidate: false });
    } else {
      setCustomCategory(false);
      setValue("category", value, { shouldValidate: true });
    }
  }

  function setOpenings(next: number) {
    setValue("openings", Math.min(999, Math.max(1, next)), { shouldValidate: true });
  }

  function applyPaste() {
    const parsed = parseJobPost(pasteText);
    const found = Object.keys(parsed).length;
    if (!found) {
      toast.error("Couldn't find any job details in that text.");
      return;
    }
    reset({ ...getValues(), ...parsed });
    setPasteOpen(false);
    setPasteText("");
    toast.success(`Filled ${found} field${found === 1 ? "" : "s"} — please review before posting.`);
  }

  async function onSubmit(values: JobFormValues) {
    setServerError(null);
    try {
      const res = await fetch(editing ? `/api/jobs/${job!.id}` : "/api/jobs", {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => null);
      if (res.status === 401) {
        // Session expired or was revoked: sign in again, then resubmit the same form.
        setServerError("Your session has expired. Please sign in again.");
        reauthenticate(
          () => (document.getElementById("post-job-form") as HTMLFormElement | null)?.requestSubmit(),
          "Your session has expired. Sign in again to save this job — your details are kept."
        );
        return;
      }
      if (!res.ok) throw new Error(data?.error ?? "Something went wrong. Please try again.");

      onSaved(data.job);
      toast.success(editing ? "Job updated" : "Job posted — it's now live in Our Jobs");
      handleOpenChange(false);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const singleAmountLabel =
    payMode === "starting" ? "Starting at" : payMode === "maximum" ? "Up to" : "Amount";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="flex max-h-[92vh] flex-col sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{editing ? "Edit job" : "Post a job"}</DialogTitle>
          <DialogDescription>
            {editing
              ? "Update the details below. Changes go live immediately."
              : "Fill in the details. Your job appears in Our Jobs as soon as you post it."}
          </DialogDescription>
        </DialogHeader>

        <form
          id="post-job-form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="-mx-4 flex-1 space-y-5 overflow-y-auto px-4 py-1"
        >
          {!editing && (
            <div className="rounded-lg border border-dashed border-border bg-muted/40 p-3">
              {pasteOpen ? (
                <div className="space-y-2">
                  <Label htmlFor="job-paste">Paste a job post</Label>
                  <Textarea
                    id="job-paste"
                    rows={6}
                    autoFocus
                    placeholder={"WE ARE HIRING | …\nLocation: …\nExperience: …\nKey Responsibilities:\n…"}
                    value={pasteText}
                    onChange={(e) => setPasteText(e.target.value)}
                  />
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="ghost" size="sm" onClick={() => setPasteOpen(false)}>
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      disabled={!pasteText.trim()}
                      onClick={applyPaste}
                      className="bg-brand-indigo text-black hover:bg-brand-indigo-hover"
                    >
                      Fill the form
                    </Button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPasteOpen(true)}
                  className="flex w-full items-center gap-2 text-left text-sm text-slate-600 hover:text-brand-navy"
                >
                  <ClipboardPaste className="size-4 shrink-0" />
                  <span>
                    <span className="font-semibold">Have a job post already?</span> Paste it and we&apos;ll
                    fill in the form.
                  </span>
                </button>
              )}
            </div>
          )}

          <Section title="Job basics">
            <Field label="Job title" htmlFor="job-title" required error={errors.title?.message}>
              <Input
                id="job-title"
                placeholder="e.g. Academy Administrator & Front Desk Executive"
                aria-invalid={!!errors.title}
                {...register("title")}
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Category" htmlFor="job-category" required error={errors.category?.message}>
                <Select value={customCategory ? NEW_CATEGORY : category} onValueChange={handleCategoryChange}>
                  <SelectTrigger id="job-category" className="w-full" aria-invalid={!!errors.category}>
                    <SelectValue placeholder="Choose a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                    <SelectSeparator />
                    <NewOptionItem value={NEW_CATEGORY}>Other (add new)…</NewOptionItem>
                  </SelectContent>
                </Select>
                {customCategory && (
                  <Input
                    autoFocus
                    placeholder="New category name"
                    aria-label="New category name"
                    aria-invalid={!!errors.category}
                    {...register("category")}
                  />
                )}
              </Field>
              <Field label="Experience" htmlFor="job-experience" required error={errors.experience?.message}>
                <Input
                  id="job-experience"
                  placeholder="e.g. 1–3 years"
                  aria-invalid={!!errors.experience}
                  {...register("experience")}
                />
              </Field>
            </div>

            <Field label="Location" htmlFor="job-location" required error={errors.location?.message}>
              <Input
                id="job-location"
                placeholder="e.g. Begumpet, Hyderabad (On-site)"
                aria-invalid={!!errors.location}
                {...register("location")}
              />
            </Field>
          </Section>

          <Section title="Job type & hiring">
            <Field label="Job type" labelId="job-types-label" required error={errors.jobTypes?.message}>
              <ChipGroup
                labelledBy="job-types-label"
                options={JOB_TYPES}
                value={jobTypes}
                onChange={(next) => setValue("jobTypes", next, { shouldValidate: true })}
              />
            </Field>

            <Field
              label="Job type details (optional)"
              htmlFor="job-type-note"
              error={errors.typeNote?.message}
            >
              <Input
                id="job-type-note"
                placeholder="e.g. 6 days/week, or 3 months extendable to 6"
                {...register("typeNote")}
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Hiring timeline for this job"
                htmlFor="job-timeline"
                required
                error={errors.hiringTimeline?.message}
              >
                <Controller
                  name="hiringTimeline"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger
                        id="job-timeline"
                        ref={field.ref}
                        onBlur={field.onBlur}
                        className="w-full"
                        aria-invalid={!!errors.hiringTimeline}
                      >
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        {HIRING_TIMELINES.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>

              <Field
                label="Number of people to hire"
                htmlFor="job-openings"
                required
                error={errors.openings?.message}
              >
                <div className="flex">
                  <Input
                    id="job-openings"
                    type="number"
                    min={1}
                    max={999}
                    className="rounded-r-none"
                    aria-invalid={!!errors.openings}
                    {...register("openings", { valueAsNumber: true })}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Decrease"
                    disabled={!(openings > 1)}
                    onClick={() => setOpenings((openings || 1) - 1)}
                    className="rounded-none border-l-0"
                  >
                    <Minus className="size-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Increase"
                    onClick={() => setOpenings((openings || 0) + 1)}
                    className="rounded-l-none border-l-0"
                  >
                    <Plus className="size-4" />
                  </Button>
                </div>
              </Field>
            </div>
          </Section>

          <Section title="Pay & benefits">
            <div
              className={cn(
                "grid items-start gap-3",
                payMode === "range" && "sm:grid-cols-[1.3fr_1fr_auto_1fr_1fr]",
                (payMode === "starting" || payMode === "maximum" || payMode === "exact") &&
                  "sm:grid-cols-[1.3fr_1fr_1fr]",
                payMode === "custom" && "sm:grid-cols-[1.3fr_2fr]",
                payMode === "none" && "sm:grid-cols-[1.3fr_2fr]"
              )}
            >
              <Field label="Show pay by" htmlFor="job-pay-mode">
                <Controller
                  name="payMode"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger id="job-pay-mode" ref={field.ref} onBlur={field.onBlur} className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {PAY_MODES.map((m) => (
                          <SelectItem key={m.value} value={m.value}>
                            {m.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>

              {payMode === "range" && (
                <>
                  <Field label="Minimum" htmlFor="job-pay-min" error={errors.payMin?.message}>
                    <RupeeInput id="job-pay-min" aria-invalid={!!errors.payMin} {...register("payMin")} />
                  </Field>
                  <span className="hidden pt-7 text-sm text-slate-500 sm:block">to</span>
                  <Field label="Maximum" htmlFor="job-pay-max" error={errors.payMax?.message}>
                    <RupeeInput id="job-pay-max" aria-invalid={!!errors.payMax} {...register("payMax")} />
                  </Field>
                </>
              )}

              {(payMode === "starting" || payMode === "maximum" || payMode === "exact") && (
                <Field label={singleAmountLabel} htmlFor="job-pay-min" error={errors.payMin?.message}>
                  <RupeeInput id="job-pay-min" aria-invalid={!!errors.payMin} {...register("payMin")} />
                </Field>
              )}

              {payMode !== "custom" && payMode !== "none" && (
                <Field label="Rate" htmlFor="job-pay-rate">
                  <Controller
                    name="payRate"
                    control={control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger id="job-pay-rate" ref={field.ref} onBlur={field.onBlur} className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {PAY_RATES.map((r) => (
                            <SelectItem key={r} value={r}>
                              {r}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </Field>
              )}

              {payMode === "custom" && (
                <Field label="Pay description" htmlFor="job-pay-text" error={errors.payText?.message}>
                  <Input
                    id="job-pay-text"
                    placeholder="e.g. ₹3 – ₹4.5 LPA + incentives"
                    aria-invalid={!!errors.payText}
                    {...register("payText")}
                  />
                </Field>
              )}

              {payMode === "none" && (
                <p className="text-sm text-slate-500 sm:pt-7">Pay won&apos;t be shown on the listing.</p>
              )}
            </div>

            <Field label="Benefits" labelId="job-benefits-label">
              <ChipGroup
                labelledBy="job-benefits-label"
                options={BENEFITS}
                value={benefits}
                onChange={(next) => setValue("benefits", next)}
              />
            </Field>
          </Section>

          <Section title="Description">
            <Field label="About the role" htmlFor="job-description" required error={errors.description?.message}>
              <Textarea
                id="job-description"
                rows={4}
                aria-invalid={!!errors.description}
                {...register("description")}
              />
            </Field>

            <Field
              label="Key responsibilities"
              hint="One per line"
              htmlFor="job-resp"
              required
              error={errors.responsibilities?.message}
            >
              <Textarea id="job-resp" rows={5} aria-invalid={!!errors.responsibilities} {...register("responsibilities")} />
            </Field>

            <Field
              label="Requirements"
              hint="One per line"
              htmlFor="job-req"
              required
              error={errors.requirements?.message}
            >
              <Textarea id="job-req" rows={5} aria-invalid={!!errors.requirements} {...register("requirements")} />
            </Field>
          </Section>

          <Section title="How to apply (optional)">
            <p className="-mt-2 text-xs text-slate-500">
              Shown on the job page so candidates can also reach you directly.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Email" htmlFor="job-email" error={errors.contactEmail?.message}>
                <Input
                  id="job-email"
                  type="email"
                  placeholder="hr@pscollaborations.com"
                  aria-invalid={!!errors.contactEmail}
                  {...register("contactEmail")}
                />
              </Field>
              <Field label="Call / WhatsApp" htmlFor="job-phone" error={errors.contactPhone?.message}>
                <Input
                  id="job-phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  aria-invalid={!!errors.contactPhone}
                  {...register("contactPhone")}
                />
              </Field>
            </div>
          </Section>

          {serverError && (
            <p className="rounded-md bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive">{serverError}</p>
          )}
        </form>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="post-job-form"
            disabled={isSubmitting}
            className="bg-brand-indigo text-black hover:bg-brand-indigo-hover"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                {editing ? "Saving..." : "Posting..."}
              </>
            ) : editing ? (
              "Save changes"
            ) : (
              "Post job"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
