import { FaqCoverageSection } from "@/components/sections/FaqCoverageSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { ProcessTimelineSection } from "@/components/sections/ProcessTimelineSection";
import { ReviewsSliderSection } from "@/components/sections/ReviewsSliderSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhatsAppSimulatorSection } from "@/components/sections/WhatsAppSimulatorSection";
import { WorkshopParallaxSection } from "@/components/sections/WorkshopParallaxSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <WorkshopParallaxSection />
        <ProcessTimelineSection />
        <WhatsAppSimulatorSection />
        <ReviewsSliderSection />
        <FaqCoverageSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
