"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Plus,
  TrendingUp,
  Settings,
  Headphones,
  Award,
  Code2,
  Layers,
  UsersRound,
  KeyRound,
  LogOut,
  PenLine,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { NAV_MENU, SERVICE_PILLARS } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/auth/auth-provider";
import { AccountMenu } from "@/components/auth/account-menu";

const CAREER_MENU_ICONS: Record<string, LucideIcon> = {
  Sales: TrendingUp,
  Operations: Settings,
  "Voice/Support": Headphones,
  Leadership: Award,
  Technology: Code2,
  "All Openings": Layers,
};

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);
  const { user, signOut, openChangePassword } = useAuth();
  const isAdmin = user?.role === "admin";

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-white/10 bg-brand-navy transition-shadow",
        scrolled && "shadow-lg shadow-black/20"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
          <Image
            src="/logo.png"
            alt="PS Collaborations"
            width={2880}
            height={720}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <div
          className="hidden items-center gap-1 lg:flex"
          onMouseLeave={() => setOpenMenu(null)}
        >
          {NAV_MENU.map((item) => {
            const active =
              item.type === "link"
                ? pathname === item.href
                : pathname === item.href ||
                  item.items.some(
                    (sub) => pathname === sub.href.split(/[?#]/)[0]
                  );

            if (item.type === "link") {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setOpenMenu(null)}
                  className={cn(
                    "rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "text-brand-indigo"
                      : "text-white/90 hover:text-brand-indigo"
                  )}
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = openMenu === item.label;

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "text-brand-indigo"
                      : "text-white/90 hover:text-brand-indigo"
                  )}
                  aria-expanded={isOpen}
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform",
                      isOpen && "rotate-180"
                    )}
                  />
                </Link>

                <AnimatePresence>
                  {isOpen && item.label === "Services" && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
                    >
                      <div className="flex w-[min(95vw,980px)] gap-6 rounded-2xl border border-white/10 bg-brand-navy p-6 shadow-2xl">
                        <div className="grid flex-1 grid-cols-1 gap-x-5 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
                          {SERVICE_PILLARS.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              className="group flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-white/5"
                              onClick={() => setOpenMenu(null)}
                            >
                              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand-indigo">
                                <service.icon className="size-4.5" />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold text-white group-hover:text-brand-indigo">
                                  {service.name}
                                </span>
                                <span className="mt-0.5 block text-xs leading-relaxed text-white/50">
                                  {service.shortDescription}
                                </span>
                              </span>
                            </Link>
                          ))}
                        </div>

                        <div className="hidden w-56 shrink-0 flex-col justify-between rounded-xl border border-brand-indigo/30 bg-gradient-to-b from-brand-indigo/15 to-transparent p-5 sm:flex">
                          <div>
                            <span className="text-[11px] font-semibold tracking-wide text-brand-indigo uppercase">
                              Not sure where to start?
                            </span>
                            <p className="mt-2 text-sm leading-relaxed text-white/70">
                              Tell us your goal and we&apos;ll recommend the
                              right engagement model for it.
                            </p>
                          </div>
                          <Link
                            href="/contact"
                            className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-md bg-white px-3.5 py-2 text-xs font-semibold text-brand-navy transition-colors hover:bg-white/90"
                            onClick={() => setOpenMenu(null)}
                          >
                            Talk to an expert
                            <ArrowRight className="size-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {isOpen && item.label !== "Services" && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-full right-0 pt-3"
                    >
                      <div className="grid w-[min(90vw,420px)] grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-brand-navy p-3 shadow-2xl">
                        {item.items.map((sub) => {
                          const Icon = CAREER_MENU_ICONS[sub.label] ?? Layers;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className="group flex items-center gap-2.5 rounded-lg p-2.5 transition-colors hover:bg-white/5"
                              onClick={() => setOpenMenu(null)}
                            >
                              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand-indigo">
                                <Icon className="size-4" />
                              </span>
                              <span className="text-sm font-medium text-white/85 group-hover:text-brand-indigo">
                                {sub.label}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild size="lg" variant="outline">
            <Link href="/careers?post=1">
              <Plus className="size-4" />
              Post a Job
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-brand-indigo text-black hover:bg-brand-indigo-hover"
          >
            <Link href="/contact">
              Get A Quote
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <AccountMenu />
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent side="right" className="w-full sm:max-w-sm">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-4">
              {NAV_MENU.map((item) => {
                if (item.type === "link") {
                  return (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "rounded-md px-3 py-3 text-base font-medium",
                          pathname === item.href
                            ? "bg-accent text-brand-indigo"
                            : "text-slate-700 hover:bg-muted"
                        )}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  );
                }

                return (
                  <Accordion type="single" collapsible key={item.label}>
                    <AccordionItem value={item.label} className="border-none">
                      <AccordionTrigger className="rounded-md px-3 py-3 text-base font-medium text-slate-700 hover:bg-muted hover:no-underline">
                        {item.label}
                      </AccordionTrigger>
                      <AccordionContent className="pl-3">
                        <SheetClose asChild>
                          <Link
                            href={item.href}
                            className="block rounded-md px-3 py-2 text-sm font-semibold text-brand-indigo hover:bg-muted"
                          >
                            View All {item.label}
                          </Link>
                        </SheetClose>
                        {item.items.map((sub) => (
                          <SheetClose asChild key={sub.href}>
                            <Link
                              href={sub.href}
                              className="block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-muted"
                            >
                              {sub.label}
                            </Link>
                          </SheetClose>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                );
              })}
            </div>
            <div className="mt-auto space-y-2 px-4 pb-4">
              {user && (
                <div className="mb-2 rounded-xl border border-border p-3">
                  <p className="text-[11px] font-medium text-slate-500">Signed in as</p>
                  <p className="truncate text-sm font-semibold text-brand-navy">{user.email}</p>
                  <div className="mt-2 flex flex-col gap-0.5">
                    <SheetClose asChild>
                      <Link
                        href="/blog?write=1"
                        className="flex items-center gap-2.5 rounded-md px-2 py-2 text-sm text-slate-700 hover:bg-muted"
                      >
                        <PenLine className="size-4 text-slate-500" />
                        Write a blog post
                      </Link>
                    </SheetClose>
                    {isAdmin && (
                      <SheetClose asChild>
                        <Link
                          href="/admin/users"
                          className="flex items-center gap-2.5 rounded-md px-2 py-2 text-sm text-slate-700 hover:bg-muted"
                        >
                          <UsersRound className="size-4 text-slate-500" />
                          Manage users
                        </Link>
                      </SheetClose>
                    )}
                    {!user.permanent && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          openChangePassword();
                        }}
                        className="flex items-center gap-2.5 rounded-md px-2 py-2 text-left text-sm text-slate-700 hover:bg-muted"
                      >
                        <KeyRound className="size-4 text-slate-500" />
                        Change password
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        signOut();
                      }}
                      className="flex items-center gap-2.5 rounded-md px-2 py-2 text-left text-sm text-slate-700 hover:bg-muted"
                    >
                      <LogOut className="size-4 text-slate-500" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
              <SheetClose asChild>
                <Button asChild size="lg" variant="outline" className="w-full">
                  <Link href="/careers?post=1">
                    <Plus className="size-4" />
                    Post a Job
                  </Link>
                </Button>
              </SheetClose>
              <SheetClose asChild>
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-brand-indigo text-black hover:bg-brand-indigo-hover"
                >
                  <Link href="/contact">
                    Get A Quote
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="size-5" />
          </Button>
        </Sheet>
      </nav>
    </header>
  );
}
