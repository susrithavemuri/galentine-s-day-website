import { FloatingHearts } from "@/components/floating-hearts";
import { Sparkles } from "@/components/sparkles";
import { HeroSection } from "@/components/hero-section";
import { FeelingsSection } from "@/components/feelings-section";
import { MemoriesSection } from "@/components/memories-section";
import { LoveNotesSection } from "@/components/love-notes-section";
import { ReasonsSection } from "@/components/reasons-section";
import { FinalSection } from "@/components/final-section";


export default function GalentinesPage() {
  return (
    <main className="relative overflow-x-hidden">
      {/* Background decorations */}
      <FloatingHearts count={15} />
      <Sparkles count={25} />
      
      {/* Main content sections */}
      <HeroSection />
      <FeelingsSection />
      <MemoriesSection />
      <LoveNotesSection />
      <ReasonsSection />
      <FinalSection />
      
      {/* Music toggle */}
      
    </main>
  );
}
