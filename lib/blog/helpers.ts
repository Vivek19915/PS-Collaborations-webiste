import type { BlogContentBlock } from "./types";

export function p(text: string): BlogContentBlock {
  return { type: "paragraph", text };
}

export function h(text: string): BlogContentBlock {
  return { type: "heading", text };
}

export function l(items: string[]): BlogContentBlock {
  return { type: "list", items };
}

export function img(src: string, alt: string): BlogContentBlock {
  return { type: "image", src, alt };
}
