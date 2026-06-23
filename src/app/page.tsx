import HeroSection from "./components_UI/HeroSection";
import DualValueSection from "./components_UI/DualValueSection";
import HowItWorksSection from "./components_UI/HowItWorksSection";
import PromotionPackagesSection from "./components_UI/PromotionPackagesSection";
import FeaturedWebsitesSection from "./components_UI/FeaturedWebsitesSection";
import CategoriesSection from "./components_UI/CategoriesSection";
import TrustTransparencySection from "./components_UI/TrustTransparencySection";
import TestimonialsSection from "./components_UI/TestimonialsSection";
import FinalCTASection from "./components_UI/FinalCTASection";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0F14]">
      <HeroSection />
      <DualValueSection />
       <HowItWorksSection />
        <PromotionPackagesSection />
         <FeaturedWebsitesSection />
         <CategoriesSection />
         <TrustTransparencySection />
         <TestimonialsSection />
         <FinalCTASection />
    </main>
  );
}