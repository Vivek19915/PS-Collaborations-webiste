"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Briefcase, MapPin, Clock, Wallet, ArrowRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApplyDrawer } from "@/components/apply-drawer";
import { PostJobDialog } from "@/components/post-job-dialog";
import { useAuth } from "@/components/auth/auth-provider";
import { CAREER_CATEGORIES, type CareerRole } from "@/lib/site-config";
import { Reveal, RevealGroup } from "@/components/motion/reveal";

function JobCard({ role, onApply }: { role: CareerRole; onApply: (role: CareerRole) => void }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-border/70 bg-white p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-heading text-lg font-semibold text-brand-navy">
          <Link href={`/careers/${role.id}`} className="hover:text-brand-indigo">
            {role.title}
          </Link>
        </h3>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          {role.isNew ? (
            <Badge className="bg-accent text-brand-indigo">New</Badge>
          ) : null}
          <Badge variant="secondary">{role.category}</Badge>
        </div>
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
        {role.salary ? (
          <span className="flex items-center gap-1.5">
            <Wallet className="size-3.5" />
            {role.salary}
          </span>
        ) : null}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">{role.description}</p>

      <div className="mt-5 flex items-center justify-between gap-3">
        <Button
          onClick={() => onApply(role)}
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
  );
}

export function CareersClient({ roles: allRoles }: { roles: CareerRole[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // Built-in categories first, then any custom ones used by posted jobs.
  const categories = React.useMemo(() => {
    const extra = [...new Set(allRoles.map((r) => r.category))].filter(
      (c) => !(CAREER_CATEGORIES as readonly string[]).includes(c)
    );
    return [...CAREER_CATEGORIES, ...extra];
  }, [allRoles]);
  const postCategories = React.useMemo(() => categories.filter((c) => c !== "All"), [categories]);
  const categoryParam = searchParams.get("category");
  const initialCategory = categoryParam && categories.includes(categoryParam) ? categoryParam : "All";
  const [category, setCategory] = React.useState<string>(initialCategory);
  const [selectedRole, setSelectedRole] = React.useState<CareerRole | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const { requireLogin } = useAuth();
  const [postOpen, setPostOpen] = React.useState(false);
  const openPostDialog = React.useCallback(
    () => requireLogin(() => setPostOpen(true), "Sign in to post a job. Only signed-in team members can post openings."),
    [requireLogin]
  );

  // Navbar link (?post=1) asks to post a job, even when already on /careers.
  // Consume the param right away so Back / refresh / a cancelled login don't re-trigger it.
  const postParam = searchParams.get("post") === "1";
  const openPostDialogRef = React.useRef(openPostDialog);
  React.useEffect(() => {
    openPostDialogRef.current = openPostDialog;
  }, [openPostDialog]);
  React.useEffect(() => {
    if (!postParam) return;
    openPostDialogRef.current();
    const params = new URLSearchParams(searchParams.toString());
    params.delete("post");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postParam]);

  const latestRoles = React.useMemo(() => allRoles.filter((role) => role.isNew), [allRoles]);

  const filteredRoles = React.useMemo(() => {
    if (category === "All") return allRoles;
    return allRoles.filter((role) => role.category === category);
  }, [category, allRoles]);


  function handleApply(role: CareerRole) {
    setSelectedRole(role);
    setDrawerOpen(true);
  }

  return (
    <>
      {latestRoles.length > 0 && (
        <div className="mb-16">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">
              Latest Openings
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
              Just added — across our client and partner companies
            </h2>
          </div>

          <RevealGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latestRoles.map((role, index) => (
              <Reveal key={role.id} delay={Math.min(index, 5) * 0.04}>
                <JobCard role={role} onApply={handleApply} />
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      )}

      <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">
          Our Jobs
        </h2>
        <Button onClick={openPostDialog} className="bg-brand-indigo text-black hover:bg-brand-indigo-hover">
          <Plus className="size-4" />
          Post a Job
        </Button>
      </div>

      <div className="flex justify-start overflow-x-auto px-4 pb-1 sm:justify-center">
        <Tabs value={category} onValueChange={setCategory}>
          <TabsList className="h-auto! w-max gap-1 bg-muted p-1.5">
            {categories.map((cat) => (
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
        Roles span PS Collaborations and its client/partner companies, mostly based in Hyderabad with some remote and other-city opportunities.
      </p>

      <RevealGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredRoles.map((role, index) => (
          <Reveal key={role.id} delay={Math.min(index, 5) * 0.04}>
            <JobCard role={role} onApply={handleApply} />
          </Reveal>
        ))}

        {filteredRoles.length === 0 && (
          <p className="col-span-full py-10 text-center text-sm text-slate-500">
            No open roles in this category right now. Check back soon.
          </p>
        )}
      </RevealGroup>

      <ApplyDrawer role={selectedRole} open={drawerOpen} onOpenChange={setDrawerOpen} />

      <PostJobDialog
        open={postOpen}
        onOpenChange={setPostOpen}
        categories={postCategories}
        onSaved={() => router.refresh()}
      />
    </>
  );
}
