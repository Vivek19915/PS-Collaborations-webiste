"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApplyDrawer } from "@/components/apply-drawer";
import { CAREER_ROLES, CAREER_CATEGORIES, type CareerRole } from "@/lib/site-config";
import { Reveal, RevealGroup } from "@/components/motion/reveal";

export function CareersClient() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const initialCategory = CAREER_CATEGORIES.includes(
    categoryParam as (typeof CAREER_CATEGORIES)[number]
  )
    ? (categoryParam as (typeof CAREER_CATEGORIES)[number])
    : "All";
  const [category, setCategory] = React.useState<string>(initialCategory);
  const [selectedRole, setSelectedRole] = React.useState<CareerRole | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const filteredRoles = React.useMemo(() => {
    if (category === "All") return CAREER_ROLES;
    return CAREER_ROLES.filter((role) => role.category === category);
  }, [category]);

  function handleApply(role: CareerRole) {
    setSelectedRole(role);
    setDrawerOpen(true);
  }

  return (
    <>
      <div className="flex justify-start overflow-x-auto px-4 pb-1 sm:justify-center">
        <Tabs value={category} onValueChange={setCategory}>
          <TabsList className="h-auto! w-max gap-1 bg-muted p-1.5">
            {CAREER_CATEGORIES.map((cat) => (
              <TabsTrigger
                key={cat}
                value={cat}
                className="h-10 shrink-0 px-4 text-sm font-semibold whitespace-nowrap"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <p className="mt-4 text-center text-xs font-medium text-slate-500">
        All roles are full-time and based in Hyderabad, India.
      </p>

      <RevealGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredRoles.map((role, index) => (
          <Reveal key={role.id} delay={index * 0.04}>
            <div className="flex h-full flex-col rounded-xl border border-border/70 bg-white p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-heading text-lg font-semibold text-brand-navy">
                  <Link href={`/careers/${role.id}`} className="hover:text-brand-indigo">
                    {role.title}
                  </Link>
                </h3>
                <Badge variant="secondary" className="shrink-0">
                  {role.category}
                </Badge>
              </div>

              <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-3.5" />
                  {role.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="size-3.5" />
                  {role.type}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5" />
                  {role.experience}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {role.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3">
                <Button
                  onClick={() => handleApply(role)}
                  className="bg-brand-indigo text-black hover:bg-brand-indigo-hover"
                >
                  Apply Now
                  <ArrowRight className="size-4" />
                </Button>
                <Link
                  href={`/careers/${role.id}`}
                  className="flex items-center gap-1 text-sm font-semibold text-brand-indigo hover:text-brand-indigo-hover"
                >
                  More Details
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        ))}

        {filteredRoles.length === 0 && (
          <p className="col-span-full py-10 text-center text-sm text-slate-500">
            No open roles in this category right now. Check back soon.
          </p>
        )}
      </RevealGroup>

      <ApplyDrawer role={selectedRole} open={drawerOpen} onOpenChange={setDrawerOpen} />
    </>
  );
}
