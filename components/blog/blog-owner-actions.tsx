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
import { PostBlogDialog } from "@/components/post-blog-dialog";
import type { BlogPost } from "@/lib/blog/types";

/** Edit / Delete buttons on a post's page. The page renders this for any signed-in account (admin or job poster). */
export function BlogOwnerActions({ post, categories }: { post: BlogPost; categories: string[] }) {
  const router = useRouter();
  const [editOpen, setEditOpen] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);

  async function handleDelete() {
    setDeleting(true);
    try {
      const res = await fetch(`/api/blog/${encodeURIComponent(post.slug)}`, { method: "DELETE" });
      const data = await res.json().catch(() => null);
      if (!res.ok && res.status !== 404) throw new Error(data?.error ?? "Couldn't delete this post.");
      toast.success("Post deleted");
      router.push("/blog");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't delete this post.");
      setDeleting(false);
      setConfirmOpen(false);
    }
  }

  return (
    <>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
          <Pencil className="size-4" />
          Edit
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="text-destructive hover:text-destructive"
          onClick={() => setConfirmOpen(true)}
        >
          <Trash2 className="size-4" />
          Delete
        </Button>
      </div>

      <PostBlogDialog open={editOpen} onOpenChange={setEditOpen} post={post} categories={categories} onSaved={() => router.refresh()} />

      <Dialog open={confirmOpen} onOpenChange={(o) => !deleting && setConfirmOpen(o)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this post?</DialogTitle>
            <DialogDescription>
              &ldquo;{post.title}&rdquo; will be removed from the blog. This can&apos;t be undone.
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
