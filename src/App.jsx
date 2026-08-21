import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { motion, useScroll, useTransform } from "framer-motion";
// import { Toaster } from "./components/ui/toaster";

// import { useToast } from "@/components/ui/use-toast";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import AwardsSection from "@/components/sections/AwardsSection";
import ContactSection from "@/components/sections/ContactSection";
import FloatingParticles from "@/components/effects/FloatingParticles";
import CursorGlow from "@/components/effects/CursorGlow";

function App() {
  const [isDark, setIsDark] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  // const { toast } = useToast();

  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const handleNotImplemented = (url) => {
    if (url && url !== "#") {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      toast({
        title: "🚧 Feature Coming Soon!",
        description:
          "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        duration: 3000,
      });
    }
  };

  const headerProps = {
    isDark,
    toggleTheme,
    isMenuOpen,
    setIsMenuOpen,
    scrollToSection,
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/anvesha-yadav-51389b298/",
    },
    {
      name: "GitHub",
      url: "https://github.com/Anveshayadav28",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Anvesha Yadav - AI/ML Developer & Full Stack Engineer</title>
        <meta
          name="description"
          content="Portfolio of Anvesha Yadav, a final-year Computer Science student specialising in AI/ML and full-stack development. Research intern at IIT Bhilai and IIIT Naya Raipur."
        />
        <meta
          property="og:title"
          content="Anvesha Yadav - AI/ML Developer & Full Stack Engineer"
        />
        <meta
          property="og:description"
          content="Portfolio of Anvesha Yadav, showcasing AI/ML projects, full-stack apps, and research in healthcare and Edge AI."
        />
      </Helmet>

      <motion.div className="scroll-progress" style={{ scaleX }} />
      <CursorGlow />
      <FloatingParticles />

      <Header {...headerProps} />

      <main>
        <HeroSection
          scrollToSection={scrollToSection}
          handleNotImplemented={handleNotImplemented}
          socialLinks={socialLinks}
        />
        <AboutSection />
        <ProjectsSection handleNotImplemented={handleNotImplemented} />
        <ExperienceSection />
        <AwardsSection />
        <ContactSection
          handleNotImplemented={handleNotImplemented}
          // toast={toast}
        />
      </main>

      <Footer
        scrollToSection={scrollToSection}
        handleNotImplemented={handleNotImplemented}
        socialLinks={socialLinks}
      />
      {/* <Toaster /> */}
    </div>
  );
}

export default App;
