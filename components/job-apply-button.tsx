"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ApplyDrawer } from "@/components/apply-drawer";
import type { CareerRole } from "@/lib/site-config";

export function JobApplyButton({ role }: { role: CareerRole }) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button
        size="lg"
        onClick={() => setOpen(true)}
        className="h-12 bg-brand-indigo px-7 text-base text-black hover:bg-brand-indigo-hover"
      >
        Apply Now
        <ArrowRight className="size-4.5" />
      </Button>
      <ApplyDrawer role={role} open={open} onOpenChange={setOpen} />
    </>
  );
}
