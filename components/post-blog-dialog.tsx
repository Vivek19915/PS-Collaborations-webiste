"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus, Loader2, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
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
import { Textarea } from "@/components/ui/textarea";
import { Field, Section } from "@/components/post-job-dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  NewOptionItem,
} from "@/components/ui/select";
import { useAuth } from "@/components/auth/auth-provider";
import { SessionExpiredError, uploadBlogImage } from "@/components/blog/upload-blog-image";
import { BLOG_CATEGORIES, categoryStyle, type BlogPost } from "@/lib/blog/types";
import {
  blogFormSchema,
  isImageUrl,
  serializeContent,
  type BlogFormValues,
} from "@/lib/validations/blog";

const EMPTY: BlogFormValues = {
  title: "",
  category: "Career Prep",
  tags: "",
  excerpt: "",
  content: "",
  coverImage: "",
  coverImageAlt: "",
};

function valuesFromPost(post: BlogPost): BlogFormValues {
  return {
    title: post.title,
    category: post.category,
    tags: (post.tags ?? []).join(", "),
    excerpt: post.excerpt,
    content: serializeContent(post.content),
    coverImage: post.coverImage ?? "",
    coverImageAlt: post.coverImageAlt ?? "",
  };
}

const IMAGE_ALT_PLACEHOLDER = "Describe the image";
const ACCEPT_IMAGES = "image/jpeg,image/png,image/webp";

const CONTENT_PLACEHOLDER = `Start with an opening paragraph.

## A section heading
Text under the heading. Leave a blank line between paragraphs.

- A list item
- Another list item

![Describe the image](https://example.com/photo.jpg)`;

/** The dropdown option that switches the category to a text box. */
const NEW_CATEGORY = "__new__";

/** Write (no `post`) or edit (`post` given) a blog post. Signed-in accounts only: the API refuses anyone else. */
export function PostBlogDialog({
  open,
  onOpenChange,
  post,
  categories = [...BLOG_CATEGORIES],
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  post?: BlogPost | null;
  /** Suggestions for the category box: the usual ones plus any posts already use. */
  categories?: string[];
  onSaved: (post: BlogPost) => void;
}) {
  const editing = !!post;
  const { reauthenticate } = useAuth();
  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    control,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BlogFormValues>({
    resolver: zodResolver(blogFormSchema),
    defaultValues: EMPTY,
  });

  const [excerpt, coverImage, category] = useWatch({ control, name: ["excerpt", "coverImage", "category"] });

  // Category: a dropdown of the known ones, whose last option opens a box to type a new one.
  const [typingCategory, setTypingCategory] = React.useState(false);
  const categoryChoices =
    category && !categories.some((c) => c.toLowerCase() === category.toLowerCase())
      ? [...categories, category]
      : categories;
  const showPreview = !!coverImage && isImageUrl(coverImage.trim());

  const [uploading, setUploading] = React.useState<"cover" | "body" | null>(null);
  const coverFileRef = React.useRef<HTMLInputElement>(null);
  const bodyFileRef = React.useRef<HTMLInputElement>(null);
  const contentRef = React.useRef<HTMLTextAreaElement | null>(null);
  const contentField = register("content");

  /** Puts an image line into the body where the cursor was, then selects its description to type over. */
  function insertImage(url: string) {
    const el = contentRef.current;
    const value = getValues("content");
    const at = el ? el.selectionEnd : value.length;
    const before = value.slice(0, at);
    const after = value.slice(at);
    const gap = (text: string, atStart: boolean) => {
      if (!text || (atStart ? text.endsWith("\n\n") : text.startsWith("\n\n"))) return "";
      return (atStart ? text.endsWith("\n") : text.startsWith("\n")) ? "\n" : "\n\n";
    };
    const lead = before + gap(before, true) + "![";
    setValue("content", `${lead}${IMAGE_ALT_PLACEHOLDER}](${url})${gap(after, false)}${after}`, {
      shouldDirty: true,
    });
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(lead.length, lead.length + IMAGE_ALT_PLACEHOLDER.length);
    });
  }

  async function handleImageFile(target: "cover" | "body", file: File | undefined) {
    if (!file) return;
    setUploading(target);
    try {
      const url = await uploadBlogImage(file);
      if (target === "cover") {
        setValue("coverImage", url, { shouldDirty: true, shouldValidate: true });
      } else {
        insertImage(url);
      }
      toast.success(target === "cover" ? "Cover image uploaded" : "Image added to the post — now describe it");
    } catch (err) {
      if (err instanceof SessionExpiredError) {
        reauthenticate(
          () => void handleImageFile(target, file),
          "Your session has expired. Sign in again to upload this image — your writing is kept."
        );
      } else {
        toast.error(err instanceof Error ? err.message : "Couldn't upload that image.");
      }
    } finally {
      setUploading(null);
    }
  }

  // Re-seed the form each time the dialog opens.
  React.useEffect(() => {
    if (!open) return;
    reset(post ? valuesFromPost(post) : EMPTY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTypingCategory(false);
  }, [open, post, reset]);

  function handleOpenChange(next: boolean) {
    if (!next) setServerError(null);
    onOpenChange(next);
  }

  async function onSubmit(values: BlogFormValues) {
    setServerError(null);
    try {
      const res = await fetch(editing ? `/api/blog/${encodeURIComponent(post!.slug)}` : "/api/blog", {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => null);
      if (res.status === 401) {
        // Session expired or was revoked: sign in again, then resubmit the same form.
        setServerError("Your session has expired. Please sign in again.");
        reauthenticate(
          () => (document.getElementById("post-blog-form") as HTMLFormElement | null)?.requestSubmit(),
          "Your session has expired. Sign in again to save this post — your writing is kept."
        );
        return;
      }
      if (!res.ok) throw new Error(data?.error ?? "Something went wrong. Please try again.");

      onSaved(data.post);
      toast.success(editing ? "Post updated" : "Post published — it's now live on the blog");
      handleOpenChange(false);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="flex max-h-[92vh] flex-col sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{editing ? "Edit post" : "Write a blog post"}</DialogTitle>
          <DialogDescription>
            {editing
              ? "Update the post below. Changes go live immediately."
              : "Your post appears at the top of the blog as soon as you publish it."}
          </DialogDescription>
        </DialogHeader>

        <form
          id="post-blog-form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="-mx-4 flex-1 space-y-5 overflow-y-auto px-4 py-1"
        >
          <Section title="Basics">
            <Field label="Title" htmlFor="blog-title" required error={errors.title?.message}>
              <Input
                id="blog-title"
                placeholder="e.g. 10 Aptitude Topics Every Fresher Should Master"
                aria-invalid={!!errors.title}
                {...register("title")}
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Category"
                htmlFor="blog-category"
                required
                hint={typingCategory ? "Type a new category" : "Pick one or add a new one"}
                error={errors.category?.message}
              >
                {typingCategory ? (
                  <div className="flex gap-2">
                    <Input
                      id="blog-category"
                      autoFocus
                      autoComplete="off"
                      maxLength={40}
                      placeholder="e.g. Interview Tips"
                      aria-invalid={!!errors.category}
                      {...register("category")}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setTypingCategory(false);
                        setValue("category", categories[0] ?? "", { shouldValidate: true });
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <Select
                    value={category}
                    onValueChange={(value) => {
                      if (value === NEW_CATEGORY) {
                        setTypingCategory(true);
                        setValue("category", "");
                      } else {
                        setValue("category", value, { shouldDirty: true, shouldValidate: true });
                      }
                    }}
                  >
                    <SelectTrigger
                      id="blog-category"
                      aria-invalid={!!errors.category}
                      className="w-full"
                    >
                      <SelectValue placeholder="Choose a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Categories</SelectLabel>
                        {categoryChoices.map((c) => (
                          <SelectItem key={c} value={c}>
                            <span
                              aria-hidden
                              className={cn("size-2.5 shrink-0 rounded-full ring-1 ring-black/10", categoryStyle(c))}
                            />
                            {c}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                      <SelectSeparator />
                      <NewOptionItem value={NEW_CATEGORY}>New category…</NewOptionItem>
                    </SelectContent>
                  </Select>
                )}
              </Field>
              <Field label="Tags" htmlFor="blog-tags" hint="Separate with commas" error={errors.tags?.message}>
                <Input
                  id="blog-tags"
                  placeholder="e.g. Placements, Aptitude, Freshers"
                  aria-invalid={!!errors.tags}
                  {...register("tags")}
                />
              </Field>
            </div>

            <Field
              label="Summary"
              htmlFor="blog-excerpt"
              required
              hint={`Shown on the blog card and in search results. ${excerpt?.length ?? 0}/300`}
              error={errors.excerpt?.message}
            >
              <Textarea id="blog-excerpt" rows={2} aria-invalid={!!errors.excerpt} {...register("excerpt")} />
            </Field>
          </Section>

          <Section title="Cover image">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
              <div className="space-y-4">
                <Field
                  label="Image"
                  htmlFor="blog-cover"
                  hint="Upload a JPG, PNG or WebP picture, or paste an https:// link to one"
                  error={errors.coverImage?.message}
                >
                  <div className="flex gap-2">
                    <Input
                      id="blog-cover"
                      type="url"
                      placeholder="https://…"
                      aria-invalid={!!errors.coverImage}
                      {...register("coverImage")}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="shrink-0"
                      disabled={uploading !== null}
                      onClick={() => coverFileRef.current?.click()}
                    >
                      {uploading === "cover" ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
                      {uploading === "cover" ? "Uploading..." : "Upload"}
                    </Button>
                    <input
                      ref={coverFileRef}
                      type="file"
                      accept={ACCEPT_IMAGES}
                      className="hidden"
                      tabIndex={-1}
                      onChange={(e) => {
                        void handleImageFile("cover", e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </div>
                </Field>
                <Field
                  label="Image description"
                  htmlFor="blog-cover-alt"
                  hint="For people using screen readers"
                  error={errors.coverImageAlt?.message}
                >
                  <Input id="blog-cover-alt" {...register("coverImageAlt")} />
                </Field>
              </div>
              {showPreview && (
                // eslint-disable-next-line @next/next/no-img-element -- preview of an arbitrary address the author typed
                <img
                  src={coverImage.trim()}
                  alt=""
                  className="aspect-[1200/630] w-full rounded-lg border border-border object-cover sm:mt-6 sm:w-48"
                />
              )}
            </div>
          </Section>

          <Section title="Post">
            <Field
              label="Body"
              htmlFor="blog-content"
              required
              hint="Leave a blank line between paragraphs. Start a line with ## for a heading, - for a list item, or ![description](image address) for an image."
              error={errors.content?.message}
            >
              <Textarea
                id="blog-content"
                rows={14}
                placeholder={CONTENT_PLACEHOLDER}
                className="min-h-72 leading-relaxed"
                aria-invalid={!!errors.content}
                {...contentField}
                ref={(el) => {
                  contentField.ref(el);
                  contentRef.current = el;
                }}
              />
              <div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={uploading !== null}
                  onClick={() => bodyFileRef.current?.click()}
                >
                  {uploading === "body" ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
                  {uploading === "body" ? "Uploading..." : "Insert image"}
                </Button>
                <span className="ml-2 text-xs text-slate-500">Goes where your cursor is in the text.</span>
                <input
                  ref={bodyFileRef}
                  type="file"
                  accept={ACCEPT_IMAGES}
                  className="hidden"
                  tabIndex={-1}
                  onChange={(e) => {
                    void handleImageFile("body", e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
              </div>
            </Field>
          </Section>

          {serverError && (
            <p role="alert" className="rounded-md bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive">
              {serverError}
            </p>
          )}
        </form>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="post-blog-form"
            disabled={isSubmitting || uploading !== null}
            className="bg-brand-indigo text-black hover:bg-brand-indigo-hover"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                {editing ? "Saving..." : "Publishing..."}
              </>
            ) : editing ? (
              "Save changes"
            ) : (
              "Publish post"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
