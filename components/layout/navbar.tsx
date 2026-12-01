"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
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
import { NAV_MENU } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);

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

                {isOpen && (
                  <div className="absolute top-full left-0 pt-2">
                    <div className="max-h-[70vh] min-w-64 overflow-y-auto rounded-lg border border-border/70 bg-white p-2 shadow-xl">
                      {item.items.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-accent hover:text-brand-indigo"
                          onClick={() => setOpenMenu(null)}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="hidden lg:flex">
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
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent side="right" className="w-full sm:max-w-sm">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col gap-1 px-4">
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
            <div className="mt-auto px-4 pb-4">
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
