import Hero from "@/components/Hero/Hero";
import StorySection from "@/components/StorySection/StorySection";
import QuoteSection from "@/components/QuoteSection/QuoteSection";
import ExploreSection from "@/components/ExploreSection/ExploreSection";
import GuidebookTeaser from "@/components/GuidebookTeaser/GuidebookTeaser";
import CtaBanner from "@/components/CtaBanner/CtaBanner";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <StorySection />
      <QuoteSection />
      <ExploreSection />
      <GuidebookTeaser />
      <CtaBanner
        headline="So Ready to Start?"
        subtext="Let's plan your Afghanistan journey together."
        ctaLabel="Contact Us"
        ctaHref="/contact"
      />
    </main>
  );
}
