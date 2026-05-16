import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemAgitateSection } from "@/components/sections/ProblemAgitateSection";
import { ValueStackSection } from "@/components/sections/ValueStackSection";
import { SocialProofSection } from "@/components/sections/SocialProofSection";
import { TransformationSection } from "@/components/sections/TransformationSection";
import { SecondaryCTASection } from "@/components/sections/SecondaryCTASection";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Navbar } from "@/components/sections/Navbar";

export default function LandingPage() {
  return (
    <main className="flex flex-col min-h-screen bg-black text-offwhite overflow-x-hidden selection:bg-gold/30 selection:text-gold">
      <Navbar />
      <HeroSection />
      <ProblemAgitateSection />
      <ValueStackSection />
      <SocialProofSection />
      <TransformationSection />
      <SecondaryCTASection />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
