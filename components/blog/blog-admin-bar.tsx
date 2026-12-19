"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PostBlogDialog } from "@/components/post-blog-dialog";
import { useAuth } from "@/components/auth/auth-provider";

/**
 * "Write a post" on the blog listing. Renders nothing unless someone is
 * signed in (admin or job poster). The account menu links here with ?write=1 to open the
 * editor straight away.
 */
export function BlogAdminBar({ categories }: { categories: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { user, status } = useAuth();
  const canWrite = Boolean(user);
  const [open, setOpen] = React.useState(false);

  // Consume ?write=1 once the session is known, so Back / refresh don't re-open the editor.
  const writeParam = searchParams.get("write") === "1";
  React.useEffect(() => {
    if (!writeParam || status === "loading") return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (canWrite) setOpen(true);
    const params = new URLSearchParams(searchParams.toString());
    params.delete("write");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [writeParam, status]);

  if (!canWrite) return null;

  return (
    <>
      {/* Top-right of the blog header. On phones it sits on its own row above the
          heading so it can't overlap the centred title. */}
      <div className="mb-6 flex justify-end sm:absolute sm:top-0 sm:right-6 sm:mb-0 lg:right-8">
        <Button
          variant="outline"
          onClick={() => setOpen(true)}
          className="h-10 gap-2.5 rounded-full border-slate-200 bg-white pr-4 pl-1.5 font-semibold text-brand-navy shadow-sm transition-[transform,box-shadow,border-color] duration-200 ease-out hover:border-slate-300 hover:bg-white hover:text-brand-navy hover:shadow-md focus-visible:ring-brand-indigo/40 active:scale-[0.97]"
        >
          <span className="flex size-7 items-center justify-center rounded-full bg-brand-indigo text-black">
            <Plus className="size-4" />
          </span>
          Write a post
        </Button>
      </div>
      <PostBlogDialog
        open={open}
        onOpenChange={setOpen}
        categories={categories}
        onSaved={(post) => router.push(`/blog/${post.slug}`)}
      />
    </>
  );
}
