import HomePageClient from "./page-client";
import Hero from "@/components/layout/Hero";
import ProblemStrip from "@/components/home/ProblemStrip";
import HowItWorks from "@/components/home/HowItWorks";
import Preview from "@/components/home/Preview";
import Testimonials from "@/components/home/Testimonials";
import WhySection from "@/components/home/WhySection";
import FinalCTA from "@/components/home/FinalCTA";
import NewYearReportBanner from "@/components/home/NewYearReportBanner";

// Re-check published customer reviews every 5 minutes.
export const revalidate = 300;

export default function Page() {
  return (
    <HomePageClient>
      <NewYearReportBanner />
      <div className="overflow-hidden">
        <Hero />
        <ProblemStrip />
        <HowItWorks />
        <Preview />
        <Testimonials />
        <WhySection />
        <FinalCTA />
      </div>
    </HomePageClient>
  );
}
