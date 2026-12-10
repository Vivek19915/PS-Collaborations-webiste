"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, LockKeyhole } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChangePasswordDialog } from "@/components/auth/change-password-dialog";

export type User = { email: string; role: "admin" | "poster"; permanent: boolean };
type Status = "loading" | "signed-in" | "signed-out";

type AuthContextValue = {
  user: User | null;
  status: Status;
  /** Runs `action` right away if signed in; otherwise asks for login first and runs it after success. */
  requireLogin: (action: () => void, reason?: string) => void;
  /** The server rejected the session (expired/revoked): mark signed out, then ask for login before `action`. */
  reauthenticate: (action: () => void, reason?: string) => void;
  signOut: () => Promise<void>;
  /** Opens the "change my password" dialog (not available for ADMIN_ACCOUNTS admins). */
  openChangePassword: () => void;
};

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

async function fetchSession(): Promise<User | null> {
  try {
    const res = await fetch("/api/auth/session", { cache: "no-store" });
    const data = await res.json();
    return data?.user ?? null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = React.useState<User | null>(null);
  const [status, setStatus] = React.useState<Status>("loading");
  const sessionPromise = React.useRef<Promise<User | null> | null>(null);

  const [loginOpen, setLoginOpen] = React.useState(false);
  const [reason, setReason] = React.useState<string | undefined>();
  const pendingAction = React.useRef<(() => void) | null>(null);
  const [changePasswordOpen, setChangePasswordOpen] = React.useState(false);
  const openChangePassword = React.useCallback(() => setChangePasswordOpen(true), []);

  React.useEffect(() => {
    const promise = fetchSession();
    sessionPromise.current = promise;
    promise.then((u) => {
      setUser(u);
      setStatus(u ? "signed-in" : "signed-out");
    });
  }, []);

  const openLogin = React.useCallback((action: () => void, why?: string) => {
    pendingAction.current = action;
    setReason(why);
    setLoginOpen(true);
  }, []);

  const requireLogin = React.useCallback(
    (action: () => void, why?: string) => {
      if (status === "signed-in") return action();
      if (status === "signed-out") return openLogin(action, why);
      // Session check still in flight: wait for it, then decide.
      sessionPromise.current?.then((u) => (u ? action() : openLogin(action, why)));
    },
    [status, openLogin]
  );

  const reauthenticate = React.useCallback(
    (action: () => void, why?: string) => {
      setUser(null);
      setStatus("signed-out");
      sessionPromise.current = Promise.resolve(null);
      openLogin(action, why);
    },
    [openLogin]
  );

  const signOut = React.useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    setUser(null);
    setStatus("signed-out");
    toast.success("Signed out");
    router.refresh();
  }, [router]);

  function handleSignedIn(u: User) {
    setUser(u);
    setStatus("signed-in");
    sessionPromise.current = Promise.resolve(u);
    setLoginOpen(false);
    toast.success(`Signed in as ${u.email}`);
    // Server-rendered pieces (e.g. Edit/Delete on job pages) depend on the session.
    router.refresh();
    const action = pendingAction.current;
    pendingAction.current = null;
    action?.();
  }

  function handleLoginOpenChange(next: boolean) {
    setLoginOpen(next);
    if (!next) pendingAction.current = null;
  }

  const value = React.useMemo<AuthContextValue>(
    () => ({ user, status, requireLogin, reauthenticate, signOut, openChangePassword }),
    [user, status, requireLogin, reauthenticate, signOut, openChangePassword]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      <LoginDialog
        open={loginOpen}
        onOpenChange={handleLoginOpenChange}
        reason={reason}
        onSignedIn={handleSignedIn}
      />
      <ChangePasswordDialog open={changePasswordOpen} onOpenChange={setChangePasswordOpen} />
    </AuthContext.Provider>
  );
}

function LoginDialog({
  open,
  onOpenChange,
  reason,
  onSignedIn,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reason?: string;
  onSignedIn: (user: User) => void;
}) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPassword("");
    setError(null);
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.user) throw new Error(data?.error ?? "Couldn't sign you in. Please try again.");
      setPassword("");
      onSignedIn(data.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't sign you in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !submitting && onOpenChange(o)}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <span className="mb-1 flex size-10 items-center justify-center rounded-full bg-brand-indigo/15 text-brand-navy">
            <LockKeyhole className="size-5" />
          </span>
          <DialogTitle>Sign in to continue</DialogTitle>
          <DialogDescription>
            {reason ?? "Only signed-in team members can post and manage jobs."}
          </DialogDescription>
        </DialogHeader>

        <form id="login-form" onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="login-email">Email</Label>
            <Input
              id="login-email"
              type="email"
              autoComplete="username"
              required
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="login-password">Password</Label>
            <Input
              id="login-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-10"
            />
          </div>
          {error && (
            <p role="alert" className="rounded-md bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive">
              {error}
            </p>
          )}
        </form>

        <DialogFooter>
          <Button type="button" variant="outline" disabled={submitting} onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="login-form"
            disabled={submitting}
            className="bg-brand-indigo text-black hover:bg-brand-indigo-hover"
          >
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign in"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
