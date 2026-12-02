import type { Metadata } from "next";
import { Example as LiquidLayout } from "@/components/liquid-layout";

export const metadata: Metadata = {
  title: "Liquid Layout — WebGPU Lab",
  description:
    "A WebGPU liquid-glass layout experiment built with vgpu and Motion.",
  robots: { index: false, follow: false },
};

export default function LiquidLayoutPage() {
  return (
    <section className="h-[85vh] min-h-[560px] w-full">
      <LiquidLayout />
    </section>
  );
}
