"use client";

import * as React from "react";
import Image from "next/image";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { SERVICE_INTEREST_OPTIONS } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function ContactForm() {
  const [status, setStatus] = React.useState<"idle" | "success">("idle");
  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      workEmail: "",
      phone: "",
      serviceInterest: "",
      projectBrief: "",
      company: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }

      setStatus("success");
      reset();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-accent px-6 py-10 text-center">
        <Image
          src="/images/brand/mascot.png"
          alt=""
          width={120}
          height={120}
          className="h-28 w-auto"
        />
        <h3 className="font-heading text-xl font-semibold text-brand-navy">
          Thanks — we&apos;ve got it.
        </h3>
        <p className="max-w-sm text-sm text-slate-600">
          Your project brief has been sent to our team. Expect a response
          from a PS Collaborations consultant within one business day.
        </p>
        <Button
          variant="outline"
          onClick={() => setStatus("idle")}
          className="mt-2"
        >
          Submit another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot field — hidden from real users, trips up basic bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("company")}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="fullName">Full Name</Label>
          <Input
            id="fullName"
            placeholder="Jordan Mathews"
            aria-invalid={!!errors.fullName}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="text-xs text-destructive">{errors.fullName.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="workEmail">Work Email</Label>
          <Input
            id="workEmail"
            type="email"
            placeholder="jordan@company.com"
            aria-invalid={!!errors.workEmail}
            {...register("workEmail")}
          />
          {errors.workEmail && (
            <p className="text-xs text-destructive">{errors.workEmail.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+1 (555) 123-4567"
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-xs text-destructive">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="serviceInterest">Service Interest</Label>
          <Controller
            name="serviceInterest"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="serviceInterest"
                  className={cn("w-full", errors.serviceInterest && "border-destructive")}
                >
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {SERVICE_INTEREST_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.serviceInterest && (
            <p className="text-xs text-destructive">{errors.serviceInterest.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="projectBrief">Project Brief</Label>
        <Textarea
          id="projectBrief"
          rows={5}
          placeholder="Tell us what you're trying to build, integrate, or staff — and any timeline constraints."
          aria-invalid={!!errors.projectBrief}
          {...register("projectBrief")}
        />
        {errors.projectBrief && (
          <p className="text-xs text-destructive">{errors.projectBrief.message}</p>
        )}
      </div>

      {serverError && (
        <p className="rounded-md bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive">
          {serverError}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="h-12 w-full bg-brand-indigo text-base text-black hover:bg-brand-indigo-hover"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4.5 animate-spin" />
            Sending...
          </>
        ) : (
          "Send Project Brief"
        )}
      </Button>
    </form>
  );
}
