import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { WhyUs } from "@/components/sections/why-us";
import { EngagementTabs } from "@/components/sections/engagement-tabs";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "PS Collaborations | Enterprise IT Consulting & Digital Transformation",
  description:
    "PS Collaborations delivers application engineering, enterprise integration, data & analytics, and dedicated technology staffing for enterprises, from our Hyderabad delivery hub.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <WhyUs />
      <EngagementTabs />
      <CtaBanner />
    </>
  );
}
