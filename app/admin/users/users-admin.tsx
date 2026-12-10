"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, KeyRound, Loader2, LockKeyhole, Plus, RefreshCw, Trash2, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { cn } from "cn";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { UserListItem } from "@/lib/user-directory";
import { ROLE_LABELS, ROLES } from "@/lib/validations/user";

type Role = (typeof ROLES)[number];

const ROLE_HELP: Record<Role, string> = {
  poster: "Can post, edit and delete jobs.",
  admin: "Everything a job poster can do, plus manage users.",
};

/** Shown on /admin/users to visitors who aren't signed in. */
export function AdminSignInPrompt() {
  const { requireLogin } = useAuth();
  const ask = React.useCallback(
    // The provider refreshes the page after login, which re-renders this page as the admin view.
    () => requireLogin(() => undefined, "Sign in with an admin account to manage users."),
    [requireLogin]
  );
  React.useEffect(() => ask(), [ask]);

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-border p-8 text-center">
      <LockKeyhole className="mx-auto size-8 text-slate-400" />
      <h1 className="mt-3 font-heading text-xl font-bold text-brand-navy">Manage users</h1>
      <p className="mt-2 text-sm text-slate-600">Sign in with an admin account to continue.</p>
      <Button onClick={ask} className="mt-5 bg-brand-indigo text-black hover:bg-brand-indigo-hover">
        Sign in
      </Button>
    </div>
  );
}

function formatDate(iso: string | null) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function generatePassword(): string {
  // No look-alike characters (0/O, 1/l/I) so it's easy to read out or type.
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const bytes = crypto.getRandomValues(new Uint32Array(12));
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

/** Calls an admin API and turns failures into a thrown Error with the server's message. */
function useAdminApi() {
  const router = useRouter();
  const { reauthenticate } = useAuth();
  return React.useCallback(
    async (url: string, init: RequestInit) => {
      const res = await fetch(url, {
        ...init,
        headers: { "Content-Type": "application/json", ...init.headers },
      });
      const data = await res.json().catch(() => null);
      if (res.status === 401) {
        reauthenticate(() => router.refresh(), "Your session has expired. Sign in again to continue.");
        throw new Error("Your session has expired. Please sign in again.");
      }
      if (!res.ok) throw new Error(data?.error ?? "Something went wrong. Please try again.");
      return data;
    },
    [reauthenticate, router]
  );
}

export function UsersAdmin({ users, me }: { users: UserListItem[]; me: string }) {
  const router = useRouter();
  const { openChangePassword } = useAuth();
  const api = useAdminApi();
  const [addOpen, setAddOpen] = React.useState(false);
  const [resetFor, setResetFor] = React.useState<string | null>(null);
  const [deleteFor, setDeleteFor] = React.useState<string | null>(null);
  const [roleSaving, setRoleSaving] = React.useState<string | null>(null);

  async function changeRole(email: string, role: Role) {
    setRoleSaving(email);
    try {
      await api(`/api/admin/users/${encodeURIComponent(email)}`, {
        method: "PATCH",
        body: JSON.stringify({ role }),
      });
      toast.success(`${email} is now ${role === "admin" ? "an admin" : "a job poster"}`);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't change the role.");
    } finally {
      setRoleSaving(null);
    }
  }

  const admins = users.filter((u) => u.role === "admin").length;

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wide text-brand-indigo">Admin</span>
          <h1 className="mt-1 font-heading text-3xl font-bold tracking-tight text-brand-navy">
            Manage users
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {users.length} {users.length === 1 ? "person has" : "people have"} access &middot; {admins}{" "}
            {admins === 1 ? "admin" : "admins"}. Passwords are stored encrypted and can&apos;t be
            viewed — only reset.
          </p>
        </div>
        <Button onClick={() => setAddOpen(true)} className="bg-brand-indigo text-black hover:bg-brand-indigo-hover">
          <UserPlus className="size-4" />
          Add user
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-border">
        <div className="hidden grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1.2fr)_auto] gap-4 border-b border-border bg-slate-50 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 md:grid">
          <span>Email</span>
          <span>Role</span>
          <span>Added</span>
          <span className="w-[13.5rem] text-right">Actions</span>
        </div>

        <ul className="divide-y divide-border">
          {users.map((u) => {
            const isMe = u.email === me;
            return (
              <li
                key={u.email}
                className="grid grid-cols-1 gap-3 px-5 py-4 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1.2fr)_auto] md:items-center md:gap-4"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-brand-navy" title={u.email}>
                    {u.email}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {isMe && (
                      <span className="rounded-full bg-brand-indigo/15 px-2 py-0.5 text-[11px] font-semibold text-brand-navy">
                        You
                      </span>
                    )}
                    {u.permanent && (
                      <span
                        className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600"
                        title="Set in the server's ADMIN_ACCOUNTS setting. Can't be changed or removed here."
                      >
                        Permanent
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  {u.permanent || isMe ? (
                    <span className="text-sm text-slate-700">{ROLE_LABELS[u.role]}</span>
                  ) : (
                    <Select
                      value={u.role}
                      onValueChange={(v) => v !== u.role && changeRole(u.email, v as Role)}
                      disabled={roleSaving === u.email}
                    >
                      <SelectTrigger className="h-9 w-40" aria-label={`Role for ${u.email}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {ROLES.map((r) => (
                          <SelectItem key={r} value={r}>
                            {ROLE_LABELS[r]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>

                <div className="text-sm text-slate-600">
                  {u.permanent ? (
                    <span className="text-slate-500">Server settings</span>
                  ) : (
                    <>
                      <span>{formatDate(u.createdAt)}</span>
                      {u.createdBy && (
                        <span className="block truncate text-xs text-slate-500" title={u.createdBy}>
                          by {u.createdBy}
                        </span>
                      )}
                    </>
                  )}
                </div>

                <div className="flex gap-2 md:w-[13.5rem] md:justify-end">
                  {u.permanent ? (
                    <span className="text-xs text-slate-400 md:text-right">Managed in server settings</span>
                  ) : isMe ? (
                    <Button variant="outline" size="sm" onClick={openChangePassword}>
                      <KeyRound className="size-3.5" />
                      Change my password
                    </Button>
                  ) : (
                    <>
                      <Button variant="outline" size="sm" onClick={() => setResetFor(u.email)}>
                        <KeyRound className="size-3.5" />
                        Reset password
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleteFor(u.email)}
                        aria-label={`Remove ${u.email}`}
                      >
                        <Trash2 className="size-3.5" />
                        Remove
                      </Button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <AddUserDialog open={addOpen} onOpenChange={setAddOpen} onDone={() => router.refresh()} />
      <ResetPasswordDialog email={resetFor} onClose={() => setResetFor(null)} />
      <DeleteUserDialog email={deleteFor} onClose={() => setDeleteFor(null)} onDone={() => router.refresh()} />
    </>
  );
}

function PasswordField({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [visible, setVisible] = React.useState(false);
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <Label htmlFor={id}>Password</Label>
        <button
          type="button"
          onClick={() => {
            onChange(generatePassword());
            setVisible(true);
          }}
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-navy hover:underline"
        >
          <RefreshCw className="size-3" />
          Generate
        </button>
      </div>
      <div className="relative">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete="new-password"
          required
          minLength={8}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 pr-10 font-mono"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-slate-500 hover:text-slate-800"
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      <p className="text-xs text-slate-500">
        At least 8 characters. Share it with them privately — they can change it after signing in.
      </p>
    </div>
  );
}

function FormError({ error }: { error: string | null }) {
  if (!error) return null;
  return (
    <p role="alert" className="rounded-md bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive">
      {error}
    </p>
  );
}

function AddUserDialog({
  open,
  onOpenChange,
  onDone,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDone: () => void;
}) {
  const api = useAdminApi();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = React.useState<Role>("poster");
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEmail("");
    setPassword("");
    setRole("poster");
    setError(null);
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 8) return setError("Use at least 8 characters for the password.");
    setSubmitting(true);
    try {
      await api("/api/admin/users", { method: "POST", body: JSON.stringify({ email, password, role }) });
      toast.success(`${email.trim().toLowerCase()} can now sign in`);
      onOpenChange(false);
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't add the user.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !submitting && onOpenChange(o)}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add a user</DialogTitle>
          <DialogDescription>They can sign in as soon as you save.</DialogDescription>
        </DialogHeader>

        <form id="add-user-form" onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="new-user-email">Email</Label>
            <Input
              id="new-user-email"
              type="email"
              autoComplete="off"
              required
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10"
            />
          </div>

          <PasswordField id="new-user-password" value={password} onChange={setPassword} />

          <fieldset className="space-y-1.5">
            <legend className="text-sm font-medium">Role</legend>
            <div className="grid grid-cols-2 gap-2">
              {ROLES.slice()
                .reverse()
                .map((r) => (
                  <button
                    key={r}
                    type="button"
                    aria-pressed={role === r}
                    onClick={() => setRole(r)}
                    className={cn(
                      "rounded-lg border px-3 py-2.5 text-left transition-colors active:scale-[0.98]",
                      role === r
                        ? "border-brand-indigo bg-brand-indigo/10"
                        : "border-border hover:border-slate-300 hover:bg-slate-50"
                    )}
                  >
                    <span className="block text-sm font-semibold text-brand-navy">{ROLE_LABELS[r]}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-slate-500">{ROLE_HELP[r]}</span>
                  </button>
                ))}
            </div>
          </fieldset>

          <FormError error={error} />
        </form>

        <DialogFooter>
          <Button type="button" variant="outline" disabled={submitting} onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="add-user-form"
            disabled={submitting}
            className="bg-brand-indigo text-black hover:bg-brand-indigo-hover"
          >
            {submitting ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
            {submitting ? "Adding..." : "Add user"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ResetPasswordDialog({ email, onClose }: { email: string | null; onClose: () => void }) {
  const api = useAdminApi();
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (!email) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPassword("");
    setError(null);
  }, [email]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setError(null);
    if (password.length < 8) return setError("Use at least 8 characters for the password.");
    setSubmitting(true);
    try {
      await api(`/api/admin/users/${encodeURIComponent(email)}`, {
        method: "PATCH",
        body: JSON.stringify({ password }),
      });
      toast.success(`Password reset for ${email}. They've been signed out everywhere.`);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't reset the password.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={!!email} onOpenChange={(o) => !o && !submitting && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Reset password</DialogTitle>
          <DialogDescription>
            Set a new password for <span className="font-semibold text-foreground">{email}</span>. Their old
            password stops working and any device they&apos;re signed in on is signed out.
          </DialogDescription>
        </DialogHeader>

        <form id="reset-password-form" onSubmit={handleSubmit} className="space-y-4">
          <PasswordField id="reset-password" value={password} onChange={setPassword} />
          <FormError error={error} />
        </form>

        <DialogFooter>
          <Button type="button" variant="outline" disabled={submitting} onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="reset-password-form"
            disabled={submitting}
            className="bg-brand-indigo text-black hover:bg-brand-indigo-hover"
          >
            {submitting ? <Loader2 className="size-4 animate-spin" /> : <KeyRound className="size-4" />}
            {submitting ? "Saving..." : "Reset password"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function DeleteUserDialog({
  email,
  onClose,
  onDone,
}: {
  email: string | null;
  onClose: () => void;
  onDone: () => void;
}) {
  const api = useAdminApi();
  const [deleting, setDeleting] = React.useState(false);

  async function handleDelete() {
    if (!email) return;
    setDeleting(true);
    try {
      await api(`/api/admin/users/${encodeURIComponent(email)}`, { method: "DELETE" });
      toast.success(`${email} no longer has access`);
      onClose();
      onDone();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't remove the user.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <Dialog open={!!email} onOpenChange={(o) => !o && !deleting && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Remove this user?</DialogTitle>
          <DialogDescription>
            <span className="font-semibold text-foreground">{email}</span> will lose access right away and be
            signed out of every device. Jobs they posted stay on the site.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" disabled={deleting} onClick={onClose}>
            Cancel
          </Button>
          <Button variant="destructive" disabled={deleting} onClick={handleDelete}>
            {deleting ? "Removing..." : "Remove"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
