import HeroSection from "@/components/sections/HeroSection";
import KidsTeensBanner from "@/components/sections/KidsTeensBanner";
import ProgramsSection from "@/components/sections/ProgramsSection";
import WhySection from "@/components/sections/WhySection";
import FinalCTASection from "@/components/sections/FinalCTASection";
import StarterPassModal from "@/components/ui/StarterPassModal";

export default function Home() {
  return (
    <main>
      <StarterPassModal />
      <HeroSection />
      <KidsTeensBanner />
      <ProgramsSection />
      <WhySection />
      <FinalCTASection />
    </main>
  );
}
