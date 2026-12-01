import { Check } from "lucide-react";
import type { BlogContentBlock } from "@/lib/blog";

export function PostBody({ content }: { content: BlogContentBlock[] }) {
  return (
    <div className="space-y-5">
      {content.map((block, index) => {
        if (block.type === "heading") {
          return (
            <h2
              key={index}
              className="pt-2 font-heading text-xl font-semibold text-brand-navy sm:text-2xl"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={index} className="space-y-2.5">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex} className="flex items-start gap-2.5 text-base leading-relaxed text-slate-700">
                  <Check className="mt-1 size-4 shrink-0 text-brand-indigo" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index} className="text-base leading-relaxed text-slate-700">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
