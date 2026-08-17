import React, { useState, useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "./context/ThemeContext";
import { SoundProvider } from "./context/SoundContext";
import { LoadingScreen } from "./components/LoadingScreen";
import { ScrollProgress } from "./components/ScrollProgress";
import { ParticleBackground } from "./components/ParticleBackground";
import { CustomCursor } from "./components/CustomCursor";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { Resume } from "./components/Resume";
import { BlogSection } from "./components/BlogSection";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ProjectModal } from "./components/ProjectModal";
import { HireMeModal } from "./components/HireMeModal";
import { CommandPalette } from "./components/CommandPalette";
import { NotFoundPage } from "./components/NotFoundPage";

function PortfolioApp() {
  const [isLoading, setIsLoading] = useState(true);
  const [is404, setIs404] = useState(false);

  // Inject Schema.org JSON-LD SEO structured data
  useEffect(() => {
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Apurbo Kumar Barmon",
      jobTitle: "Frontend Developer",
      knowsAbout: [
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Angular",
        "Node.js",
        "Web Performance",
      ],
      url: "https://apurbo.dev",
      sameAs: [
        "https://github.com/apurbokumar",
        "https://linkedin.com/in/apurbokumar",
        "https://x.com/apurbokumar_dev",
      ],
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  if (is404) {
    return <NotFoundPage onBackToHome={() => setIs404(false)} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 dark:bg-slate-950 bg-slate-50 text-slate-100 dark:text-slate-100 text-slate-900 selection:bg-cyan-500 selection:text-slate-950 font-sans relative transition-colors duration-300">
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <>
          <ScrollProgress />
          <ParticleBackground />
          <CustomCursor />

          <Navbar />

          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Services />
            <Resume />
            <BlogSection />
            <Contact />
          </main>

          <Footer />

          {/* Modals and Overlays */}
          <ProjectModal />
          <HireMeModal />
          <CommandPalette />
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <SoundProvider>
        <PortfolioApp />
        <Analytics />
      </SoundProvider>
    </ThemeProvider>
  );
}
