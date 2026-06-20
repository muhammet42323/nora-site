import type { Metadata } from "next";
import Hero from "@/components/Hero";
import TogetherSection from "@/components/TogetherSection";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import PrivacySection from "@/components/PrivacySection";
import BoundariesSection from "@/components/BoundariesSection";
import LatestPosts from "@/components/LatestPosts";
import FinalCta from "@/components/FinalCta";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${siteConfig.name} - ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <TogetherSection />
      <Features />
      <HowItWorks />
      <PrivacySection />
      <BoundariesSection />
      <LatestPosts />
      <FinalCta />
    </>
  );
}
