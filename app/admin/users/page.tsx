import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { getSession } from "@/lib/auth";
import { listAllUsers } from "@/lib/user-directory";
import { AdminSignInPrompt, UsersAdmin } from "./users-admin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Manage users",
  robots: { index: false, follow: false },
};

export default async function ManageUsersPage() {
  const session = await getSession();

  return (
    <section className="bg-background pt-10 pb-16 sm:pt-12 sm:pb-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {!session ? (
          <AdminSignInPrompt />
        ) : session.role !== "admin" ? (
          <div className="mx-auto max-w-md rounded-2xl border border-border p-8 text-center">
            <ShieldAlert className="mx-auto size-8 text-slate-400" />
            <h1 className="mt-3 font-heading text-xl font-bold text-brand-navy">Admins only</h1>
            <p className="mt-2 text-sm text-slate-600">
              You&apos;re signed in as {session.email}, which can post jobs but can&apos;t manage
              users. Ask an admin if you need access.
            </p>
          </div>
        ) : (
          <UsersAdmin users={await listAllUsers()} me={session.email} />
        )}
      </div>
    </section>
  );
}
