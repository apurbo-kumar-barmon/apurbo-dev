import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Code2,
  Moon,
  Sun,
  Languages,
  Volume2,
  VolumeX,
  Menu,
  X,
  Send,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useSound } from "../context/SoundContext";
import { UI_TRANSLATIONS } from "../data/portfolioData";

export const Navbar = () => {
  const {
    theme,
    toggleTheme,
    lang,
    toggleLang,
    soundEnabled,
    toggleSound,
    setCommandPaletteOpen,
    setHireModalOpen,
  } = useTheme();
  const { playClickSound, playToggleSound } = useSound();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = [
        "hero",
        "about",
        "skills",
        "experience",
        "projects",
        "services",
        "resume",
        "contact",
      ];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "hero", label: UI_TRANSLATIONS.navHome[lang] },
    { id: "about", label: UI_TRANSLATIONS.navAbout[lang] },
    { id: "skills", label: UI_TRANSLATIONS.navSkills[lang] },
    { id: "experience", label: UI_TRANSLATIONS.navExperience[lang] },
    { id: "projects", label: UI_TRANSLATIONS.navProjects[lang] },
    { id: "services", label: UI_TRANSLATIONS.navServices[lang] },
    { id: "resume", label: UI_TRANSLATIONS.navResume[lang] },
    { id: "contact", label: UI_TRANSLATIONS.navContact[lang] },
  ];

  const scrollTo = (id) => {
    playClickSound();
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/80 dark:bg-slate-950/80 bg-white/80 backdrop-blur-xl border-b border-slate-800/60 dark:border-slate-800/60 border-slate-200/80 shadow-lg shadow-black/5"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => scrollTo("hero")}
            className="flex items-center space-x-3 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-400 p-[2px] shadow-[0_0_15px_rgba(59,130,246,0.4)] group-hover:shadow-[0_0_22px_rgba(6,182,212,0.6)] transition-all">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <Code2 className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="text-left">
              <span className="text-lg font-bold font-mono tracking-tight text-slate-100 dark:text-slate-100 text-slate-900 group-hover:text-cyan-400 transition-colors">
                Apurbo<span className="text-cyan-400">.dev</span>
              </span>
              <span className="block text-[10px] text-slate-400 font-mono tracking-widest uppercase">
                Frontend Craftsman
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                    isActive
                      ? "text-cyan-400 dark:text-cyan-400 text-blue-600 font-semibold"
                      : "text-slate-300 dark:text-slate-300 text-slate-600 hover:text-white dark:hover:text-white hover:bg-slate-800/40"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Tools & Buttons */}
          <div className="hidden md:flex items-center space-x-2 xl:space-x-3">
            {/* Language Switcher */}
            <button
              onClick={() => {
                toggleLang();
                playToggleSound();
              }}
              className="p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 text-slate-300 hover:text-cyan-400 transition-colors flex items-center space-x-1 text-xs font-mono"
              title="Switch Language (English / Bangla)"
            >
              <Languages className="w-4 h-4 text-purple-400" />
              <span className="font-bold uppercase text-cyan-400">{lang}</span>
            </button>

            {/* Theme Switcher */}
            <button
              onClick={() => {
                toggleTheme();
                playToggleSound();
              }}
              className="p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 text-slate-300 hover:text-amber-400 transition-colors"
              title={
                theme === "dark"
                  ? "Switch to Light Mode"
                  : "Switch to Dark Mode"
              }
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-400" />
              )}
            </button>

            {/* Hire Me CTA */}
            <button
              onClick={() => {
                setHireModalOpen(true);
                playClickSound();
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-medium text-xs tracking-wide shadow-[0_0_15px_rgba(59,130,246,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] transition-all flex items-center space-x-1.5 active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{UI_TRANSLATIONS.btnHireMe[lang]}</span>
            </button>
          </div>

          {/* Mobile menu toggle button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => {
                toggleTheme();
                playToggleSound();
              }}
              className="p-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-amber-400"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                playClickSound();
              }}
              className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 focus:outline-none"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950/95 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3 font-sans"
          >
            <div className="grid grid-cols-2 gap-2 pt-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium text-left transition-colors ${
                    activeSection === link.id
                      ? "bg-blue-600/20 text-cyan-400 border border-blue-500/40"
                      : "text-slate-300 hover:bg-slate-900"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    toggleLang();
                    playToggleSound();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono flex items-center space-x-1"
                >
                  <Languages className="w-3.5 h-3.5" />
                  <span>{lang === "en" ? "EN" : "BN"}</span>
                </button>
                <button
                  onClick={() => {
                    toggleSound();
                    playToggleSound();
                  }}
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-4 h-4 text-cyan-400" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </button>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setHireModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-medium text-xs flex items-center space-x-1.5 shadow-lg"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{UI_TRANSLATIONS.btnHireMe[lang]}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
