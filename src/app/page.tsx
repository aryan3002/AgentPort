import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import AgentportDiagram from "@/components/AgentportDiagram";
import ConnectorsSection from "@/components/ConnectorsSection";
import ToolsShowcaseSection from "@/components/ToolsShowcaseSection";
import ProtocolsSection from "@/components/ProtocolsSection";
import CaseStudySection from "@/components/CaseStudySection";
import PlatformsSection from "@/components/PlatformsSection";
import DashboardSection from "@/components/DashboardSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-background bg-grid">
      <Navigation />
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <AgentportDiagram />
      <ConnectorsSection />
      <ToolsShowcaseSection />
      <ProtocolsSection />
      <CaseStudySection />
      <PlatformsSection />
      <DashboardSection />
      <ArchitectureSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
      <FloatingCTA />
    </main>
  );
}
