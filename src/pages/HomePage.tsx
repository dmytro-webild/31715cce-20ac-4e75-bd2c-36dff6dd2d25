import HeroSection from "@/components/sections/evlo/HeroSection";
import BeTheBusinessSection from "@/components/sections/evlo/BeTheBusinessSection";
import ProblemSection from "@/components/sections/evlo/ProblemSection";
import ServicesSection from "@/components/sections/evlo/ServicesSection";
import HowItWorksSection from "@/components/sections/evlo/HowItWorksSection";
import OurWorkStackSection from "@/components/sections/evlo/OurWorkStackSection";
import AboutSection from "@/components/sections/evlo/AboutSection";
import FaqSection from "@/components/sections/evlo/FaqSection";
import ContactSection from "@/components/sections/evlo/ContactSection";

export default function HomePage() {
  return (
    <div className="space-y-0">
      {/* 1) HERO (3D Tunnel) */}
      <HeroSection />

      {/* 2) BE THE BUSINESS THEY FIND (Phone search animation + trust points) */}
      <BeTheBusinessSection />

      {/* 3) PROBLEM (full-width black) */}
      <ProblemSection />

      {/* 4) SERVICES (white background) */}
      <ServicesSection />

      {/* 5) HOW IT WORKS (light grey) */}
      <HowItWorksSection />

      {/* 6) OUR WORK (stacking cards) */}
      <OurWorkStackSection />

      {/* 7) ABOUT (white background) */}
      <AboutSection />

      {/* 8) FAQ (light grey background) */}
      <FaqSection />

      {/* 9) CONTACT (black with electric blue glow) */}
      <ContactSection />
    </div>
  );
}
