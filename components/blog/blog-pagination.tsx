import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function BlogPagination({
  currentPage,
  totalPages,
}: {
  currentPage: number;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;

  function hrefFor(page: number) {
    return page === 1 ? "/blog" : `/blog/page/${page}`;
  }

  return (
    <nav
      aria-label="Blog pagination"
      className="mt-14 flex items-center justify-center gap-2"
    >
      <Link
        href={hrefFor(Math.max(1, currentPage - 1))}
        aria-disabled={currentPage === 1}
        className={cn(
          "flex size-9 items-center justify-center rounded-md border border-border text-slate-500 transition-colors hover:border-brand-indigo hover:text-brand-indigo",
          currentPage === 1 && "pointer-events-none opacity-40"
        )}
      >
        <ChevronLeft className="size-4" />
      </Link>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <Link
          key={page}
          href={hrefFor(page)}
          aria-current={page === currentPage ? "page" : undefined}
          className={cn(
            "flex size-9 items-center justify-center rounded-md border text-sm font-semibold transition-colors",
            page === currentPage
              ? "border-brand-indigo bg-brand-indigo text-white"
              : "border-border text-slate-600 hover:border-brand-indigo hover:text-brand-indigo"
          )}
        >
          {page}
        </Link>
      ))}

      <Link
        href={hrefFor(Math.min(totalPages, currentPage + 1))}
        aria-disabled={currentPage === totalPages}
        className={cn(
          "flex size-9 items-center justify-center rounded-md border border-border text-slate-500 transition-colors hover:border-brand-indigo hover:text-brand-indigo",
          currentPage === totalPages && "pointer-events-none opacity-40"
        )}
      >
        <ChevronRight className="size-4" />
      </Link>
    </nav>
  );
}
