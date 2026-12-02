import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { InteractiveShowcase } from "@/components/sections/interactive-showcase";
import { ServicesGrid } from "@/components/sections/services-grid";
import { WhyUs } from "@/components/sections/why-us";
import { EngagementTabs } from "@/components/sections/engagement-tabs";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "PS Collaborations | IT Services for Business Growth",
  description:
    "PS Collaborations delivers AI & ML, full-stack engineering, data, cybersecurity, network administration, and dedicated business support services for enterprises, from our Hyderabad delivery hub.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <InteractiveShowcase />
      <ServicesGrid />
      <WhyUs />
      <EngagementTabs />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
