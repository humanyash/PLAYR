import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/landing/Hero";
import TrustStrip from "@/components/landing/TrustStrip";
import StatsBackbone from "@/components/landing/StatsBackbone";
import PillarsSection from "@/components/landing/PillarsSection";
import HowItWorks from "@/components/landing/HowItWorks";
import SurfacesTour from "@/components/landing/SurfacesTour";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import FAQSection from "@/components/landing/FAQSection";

export default function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <StatsBackbone />
        <PillarsSection />
        <HowItWorks />
        <SurfacesTour />
        <FeaturesGrid />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
