"use client";

import * as React from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { CareerRole } from "@/lib/site-config";
import {
  applicationFormSchema,
  type ApplicationFormValues,
} from "@/lib/validations/application";

export function ApplyDrawer({
  role,
  open,
  onOpenChange,
}: {
  role: CareerRole | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [status, setStatus] = React.useState<"idle" | "success">("idle");
  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      roleId: role?.id ?? "",
      roleTitle: role?.title ?? "",
      resumeLink: "",
      coverNote: "",
      website: "",
    },
  });

  const [lastRoleId, setLastRoleId] = React.useState(role?.id);
  if (role && role.id !== lastRoleId) {
    setLastRoleId(role.id);
    reset({
      fullName: "",
      email: "",
      phone: "",
      roleId: role.id,
      roleTitle: role.title,
      resumeLink: "",
      coverNote: "",
      website: "",
    });
    setStatus("idle");
    setServerError(null);
  }

  async function onSubmit(values: ApplicationFormValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }

      setStatus("success");
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) setStatus("idle");
      }}
    >
      <SheetContent side="right" className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Apply for {role?.title}</SheetTitle>
          <SheetDescription>
            {role?.location} &middot; {role?.type} &middot; {role?.experience}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4">
          {status === "success" ? (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <Image
                src="/images/brand/mascot.png"
                alt=""
                width={110}
                height={110}
                className="h-24 w-auto"
              />
              <h3 className="font-heading text-lg font-semibold text-brand-navy">
                Application received
              </h3>
              <p className="max-w-xs text-sm text-slate-600">
                Thanks for applying to {role?.title}. Our talent team will
                reach out if your profile is a fit.
              </p>
            </div>
          ) : (
            <form
              id="apply-form"
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4 py-2"
              noValidate
            >
              <input type="hidden" {...register("roleId")} />
              <input type="hidden" {...register("roleTitle")} />
              {/* Honeypot field — hidden from real users, trips up basic bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="applicant-website">Website</label>
                <input
                  id="applicant-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("website")}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="applicant-name">Full Name</Label>
                <Input
                  id="applicant-name"
                  placeholder="Your full name"
                  aria-invalid={!!errors.fullName}
                  {...register("fullName")}
                />
                {errors.fullName && (
                  <p className="text-xs text-destructive">{errors.fullName.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="applicant-email">Email</Label>
                <Input
                  id="applicant-email"
                  type="email"
                  placeholder="you@email.com"
                  aria-invalid={!!errors.email}
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="applicant-phone">Phone Number</Label>
                <Input
                  id="applicant-phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  aria-invalid={!!errors.phone}
                  {...register("phone")}
                />
                {errors.phone && (
                  <p className="text-xs text-destructive">{errors.phone.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="resume-link">Resume Link</Label>
                <Input
                  id="resume-link"
                  placeholder="Drive, Dropbox, or LinkedIn link"
                  aria-invalid={!!errors.resumeLink}
                  {...register("resumeLink")}
                />
                {errors.resumeLink && (
                  <p className="text-xs text-destructive">{errors.resumeLink.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="cover-note">Note (optional)</Label>
                <Textarea
                  id="cover-note"
                  rows={4}
                  placeholder="Anything you'd like us to know"
                  {...register("coverNote")}
                />
              </div>

              {serverError && (
                <p className="rounded-md bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive">
                  {serverError}
                </p>
              )}
            </form>
          )}
        </div>

        {status !== "success" && (
          <SheetFooter className="border-t border-border">
            <Button
              type="submit"
              form="apply-form"
              disabled={isSubmitting}
              className="w-full bg-brand-indigo text-black hover:bg-brand-indigo-hover"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Application"
              )}
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
