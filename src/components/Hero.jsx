import React, { useState, useEffect } from "react";
import apurboImage from "../assets/images/Apurbo-kumar-barmon.png";

import { motion } from "motion/react";
import {
  FileText,
  Code,
  Send,
  Github,
  Linkedin,
  Twitter,
  Mail,
  ArrowDown,
  CheckCircle2,
  Terminal,
  Award,
  Zap,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useSound } from "../context/SoundContext";
import { APURBO_INFO, UI_TRANSLATIONS } from "../data/portfolioData";

export const Hero = () => {
  const { lang, setHireModalOpen } = useTheme();
  const { playClickSound } = useSound();

  // Typing animation for titles
  const titles = lang === "en" ? APURBO_INFO.titles : APURBO_INFO.titlesBn;
  const [currentTitleIdx, setCurrentTitleIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = titles[currentTitleIdx];
    let timeout;

    if (isDeleting) {
      timeout = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }, 40);
    } else {
      timeout = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }, 80);
    }

    if (!isDeleting && currentText === fullText) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentTitleIdx((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentTitleIdx, titles]);

  const scrollTo = (id) => {
    playClickSound();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-20 pb-16 flex items-center justify-center overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/20 via-purple-600/20 to-cyan-400/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column - Intro & Call to Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-wide"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span className="w-2 h-2 rounded-full bg-cyan-400 -ml-4" />
              <span>
                {lang === "en"
                  ? "Available for Full-time & Freelance Projects"
                  : "নতুন প্রজেক্ট ও চাকরির জন্য প্রস্তুত"}
              </span>
            </motion.div>

            {/* Name Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 dark:text-slate-100 text-slate-900 leading-[1.15]">
                {lang === "en" ? "Hi, I'm " : "আমি "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-300">
                  {lang === "en" ? APURBO_INFO.name : APURBO_INFO.nameBn}
                </span>
              </h1>
            </motion.div>

            {/* Typing Animated Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-10 flex items-center justify-center lg:justify-start"
            >
              <p className="text-xl sm:text-2xl font-mono text-cyan-400 font-semibold flex items-center">
                <Terminal className="w-5 h-5 mr-2 text-purple-400 shrink-0" />
                <span>{currentText}</span>
                <span className="w-0.5 h-6 bg-cyan-400 ml-1 animate-pulse" />
              </p>
            </motion.div>

            {/* Bio Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-300 dark:text-slate-300 text-slate-600 max-w-2xl leading-relaxed mx-auto lg:mx-0 font-sans"
            >
              {APURBO_INFO.bio[lang]}
            </motion.p>

            {/* Key Skill Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-wrap gap-2 justify-center lg:justify-start font-mono text-xs"
            >
              {["React 19", "JavaScript", "Tailwind CSS v4", "REST APIs"].map(
                (tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
                  >
                    #{tag}
                  </span>
                ),
              )}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              {/* Hire Me Button */}
              <button
                onClick={() => {
                  setHireModalOpen(true);
                  playClickSound();
                }}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(6,182,212,0.7)] transition-all flex items-center space-x-2 active:scale-95 group"
              >
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                <span>{UI_TRANSLATIONS.btnHireMe[lang]}</span>
              </button>

              {/* View Projects Button */}
              <button
                onClick={() => scrollTo("projects")}
                className="px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700 hover:border-cyan-400/60 text-slate-200 font-semibold text-sm transition-all flex items-center space-x-2 active:scale-95 group"
              >
                <Code className="w-4 h-4 text-cyan-400 group-hover:rotate-12 transition-transform" />
                <span>{UI_TRANSLATIONS.btnViewProjects[lang]}</span>
              </button>

              {/* Download Resume Button */}
              <button
                onClick={() => scrollTo("resume")}
                className="px-6 py-3.5 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-purple-500/50 text-slate-300 font-medium text-sm transition-all flex items-center space-x-2 group"
              >
                <FileText className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
                <span>{UI_TRANSLATIONS.btnDownloadResume[lang]}</span>
              </button>
            </motion.div>

            {/* Social Icons Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center justify-center lg:justify-start space-x-4 pt-4 border-t border-slate-800/60"
            >
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                Connect:
              </span>
              <a
                href={APURBO_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-slate-800 transition-all"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={APURBO_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-blue-400 hover:border-blue-400/50 hover:bg-slate-800 transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={APURBO_INFO.twitter}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-slate-800 transition-all"
                title="X / Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${APURBO_INFO.email}`}
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-purple-400 hover:border-purple-400/50 hover:bg-slate-800 transition-all"
                title="Email Direct"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Column - Avatar Photo & Floating Tech Badges */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96"
            >
              {/* Outer Decorative Rotating Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/30 animate-[spin_30s_linear_infinite]" />

              {/* Glowing Aura backdrop */}
              <div className="absolute inset-4 rounded-3xl bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-400 p-1 shadow-[0_0_40px_rgba(59,130,246,0.5)]">
                <div className="w-full h-full bg-slate-950 rounded-[22px] overflow-hidden relative group">
                  {/* Photo */}
                  <img
                    src={apurboImage}
                    alt="Apurbo Kumar Barmon - React & Frontend Developer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />
                </div>
              </div>

              {/* Floating Tech Badge 1: React */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-2 -left-2 px-3 py-1.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 backdrop-blur-md shadow-xl flex items-center space-x-2 text-xs font-mono text-cyan-300"
              >
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>React 19</span>
              </motion.div>

              {/* Floating Tech Badge 2: TypeScript */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute top-1/2 -right-6 px-3 py-1.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 backdrop-blur-md shadow-xl flex items-center space-x-2 text-xs font-mono text-blue-300"
              >
                <span>JavaScript</span>
              </motion.div>

              {/* Floating Tech Badge 3: Tailwind */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -bottom-2 left-6 px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-slate-700/80 backdrop-blur-md shadow-xl flex items-center space-x-2 text-xs font-mono text-purple-300"
              >
                <Zap className="w-3.5 h-3.5 text-purple-400" />
                <span>Tailwind CSS</span>
              </motion.div>

              {/* Experience Badge Card */}
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute bottom-6 -right-4 px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-cyan-500/40 backdrop-blur-lg shadow-2xl flex items-center space-x-3 text-xs"
              >
                <Award className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <span className="font-bold text-slate-100 block font-mono text-sm">
                    2+ Years
                  </span>
                  <span className="text-slate-400 text-[10px] uppercase font-mono">
                    Experience
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll down indicator */}
        <div className="mt-16 flex justify-center">
          <button
            onClick={() => scrollTo("about")}
            className="flex flex-col items-center text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors group"
          >
            <span className="mb-1">Scroll to Explore</span>
            <ArrowDown className="w-4 h-4 animate-bounce text-cyan-400" />
          </button>
        </div>
      </div>
    </section>
  );
};
