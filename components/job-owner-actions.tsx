"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PostJobDialog } from "@/components/post-job-dialog";
import type { CareerRole } from "@/lib/site-config";

/** Edit / Delete buttons for a job, shown on its detail page. */
export function JobOwnerActions({ role }: { role: CareerRole }) {
  const router = useRouter();
  const [editOpen, setEditOpen] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);

  async function handleDelete() {
    setDeleting(true);
    try {
      const res = await fetch(`/api/jobs/${role.id}`, { method: "DELETE" });
      const data = await res.json().catch(() => null);
      if (!res.ok && res.status !== 404) throw new Error(data?.error ?? "Couldn't delete this job.");
      toast.success("Job deleted");
      router.push("/careers");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't delete this job.");
      setDeleting(false);
      setConfirmOpen(false);
    }
  }

  return (
    <>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="lg" className="h-12" onClick={() => setEditOpen(true)}>
          <Pencil className="size-4" />
          Edit
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="h-12 text-destructive hover:text-destructive"
          onClick={() => setConfirmOpen(true)}
        >
          <Trash2 className="size-4" />
          Delete
        </Button>
      </div>

      <PostJobDialog open={editOpen} onOpenChange={setEditOpen} job={role} onSaved={() => router.refresh()} />

      <Dialog open={confirmOpen} onOpenChange={(o) => !deleting && setConfirmOpen(o)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this job?</DialogTitle>
            <DialogDescription>
              &ldquo;{role.title}&rdquo; will be removed from Our Jobs. This can&apos;t be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" disabled={deleting} onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" disabled={deleting} onClick={handleDelete}>
              {deleting ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
