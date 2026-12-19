"use client";

import * as React from "react";
import Link from "next/link";
import { DropdownMenu } from "radix-ui";
import { ChevronDown, KeyRound, LogOut, PenLine, UsersRound } from "lucide-react";
import { cn } from "cn";
import { useAuth } from "@/components/auth/auth-provider";

const itemClass =
  "flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-slate-700 outline-none transition-colors select-none data-highlighted:bg-slate-100 data-highlighted:text-brand-navy";

/** Navbar account button (desktop). Renders nothing when signed out. */
export function AccountMenu() {
  const { user, signOut, openChangePassword } = useAuth();
  if (!user) return null;
  const initial = user.email.charAt(0).toUpperCase();

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger
        aria-label={`Account: ${user.email}`}
        className="group flex h-9 items-center gap-1 rounded-full pr-1.5 pl-0.5 text-white/90 transition-colors outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-brand-indigo/60 active:scale-[0.97] data-[state=open]:bg-white/10"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-brand-indigo text-sm font-semibold text-black">
          {initial}
        </span>
        <ChevronDown className="size-3.5 transition-transform group-data-[state=open]:rotate-180" />
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-[60] w-64 origin-(--radix-dropdown-menu-content-transform-origin) rounded-xl border border-border bg-white p-1.5 shadow-xl data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
        >
          <div className="px-2.5 pt-1.5 pb-2">
            <p className="text-[11px] font-medium text-slate-500">Signed in as</p>
            <p className="truncate text-sm font-semibold text-brand-navy" title={user.email}>
              {user.email}
            </p>
            <span className="mt-1 inline-block rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
              {user.role === "admin" ? "Admin" : "Job poster"}
            </span>
          </div>
          <DropdownMenu.Separator className="my-1 h-px bg-border" />

          <DropdownMenu.Item asChild className={itemClass}>
            <Link href="/blog?write=1">
              <PenLine className="size-4 text-slate-500" />
              Write a blog post
            </Link>
          </DropdownMenu.Item>
          {user.role === "admin" && (
            <DropdownMenu.Item asChild className={itemClass}>
              <Link href="/admin/users">
                <UsersRound className="size-4 text-slate-500" />
                Manage users
              </Link>
            </DropdownMenu.Item>
          )}
          {!user.permanent && (
            <DropdownMenu.Item className={itemClass} onSelect={openChangePassword}>
              <KeyRound className="size-4 text-slate-500" />
              Change password
            </DropdownMenu.Item>
          )}
          <DropdownMenu.Item className={cn(itemClass, "data-highlighted:text-destructive")} onSelect={signOut}>
            <LogOut className="size-4 text-slate-500" />
            Sign out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
