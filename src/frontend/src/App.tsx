import { useEffect } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { LifecycleSection } from "./components/LifecycleSection";
import { ServicesSection } from "./components/ServicesSection";
import { IndustriesSection } from "./components/IndustriesSection";
import { WhyUsSection } from "./components/WhyUsSection";
import { IndependenceSection } from "./components/IndependenceSection";
import { VisionMissionSection } from "./components/VisionMissionSection";
import { QualitySection } from "./components/QualitySection";
import { TechnologySection } from "./components/TechnologySection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

function useScrollAnimations() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".fade-in-up, .fade-in-left, .fade-in-right, .fade-in"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useScrollAnimations();

  return (
    <div className="min-h-screen font-sans">
      <Header />

      <main>
        <HeroSection />
        <AboutSection />
        <LifecycleSection />
        <ServicesSection />
        <IndustriesSection />
        <WhyUsSection />
        <IndependenceSection />
        <VisionMissionSection />
        <QualitySection />
        <TechnologySection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
