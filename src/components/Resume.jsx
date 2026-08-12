import React, { useState } from "react";
import { motion } from "motion/react";
import {
  FileText,
  Download,
  Printer,
  Award,
  CheckCircle2,
  Briefcase,
  GraduationCap,
  ExternalLink,
  Code2,
} from "lucide-react";
import confetti from "canvas-confetti";
import { useTheme } from "../context/ThemeContext";
import { useSound } from "../context/SoundContext";
import {
  APURBO_INFO,
  EXPERIENCES,
  SKILL_CATEGORIES,
} from "../data/portfolioData";

export const Resume = () => {
  const { lang } = useTheme();
  const { playClickSound, playSuccessSound } = useSound();
  const [activeTab, setActiveTab] = useState("overview");

  const handleDownloadResume = () => {
    playSuccessSound();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    // Create a dynamic printable HTML document or direct text download
    const resumeContent = `===========================================================
APURBO KUMAR BARMON
Frontend Developer | React Developer | JavaScript Specialist
Email: ${APURBO_INFO.email}
GitHub: ${APURBO_INFO.github}
LinkedIn: ${APURBO_INFO.linkedin}
Location: ${APURBO_INFO.location.en}
===========================================================

SUMMARY:
Passionate Frontend Developer with 2+ years of hands-on experience building modern, accessible, and high-performance web applications using React, Angular, TypeScript, and Tailwind CSS.

TECHNICAL SKILLS:
- Frontend: React 19,JavaScript,  JavaScript (ES6+),  HTML5, CSS3, Tailwind CSS, Bootstrap, jQuery
- Tools: Git, GitHub, VS Code, Figma, Postman

EXPERIENCE:
1. Frontend React Developer - TechVibe Solutions (2024 - Present)
   - Developed 8+ responsive web applications with high Lighthouse performance scores (95+)
   - Integrated RESTful APIs with Axios and React Query
2. Junior Web Developer - SoftCraft Interactive (2023 - 2024)
   - Refactored legacy code into modern Tailwind CSS layouts
   - Optimized page load speeds and fixed cross-browser bugs

EDUCATION:
- HSC & SSC in Science Discipline with Distinction

===========================================================`;

    const blob = new Blob([resumeContent], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Apurbo_Kumar_Barmon_Resume.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="resume" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-widest"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>
              {lang === "en" ? "Professional CV" : "জীবনবৃত্তান্ত ও সিভি"}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 dark:text-slate-100 text-slate-900"
          >
            {lang === "en"
              ? "Interactive Resume & Qualifications"
              : "রিজিউমে এবং শিক্ষাগত যোগ্যতা"}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base"
          >
            {lang === "en"
              ? "Preview my full professional profile, background, education, and download official copy."
              : "আমার পেশাগত ব্যাকগ্রাউন্ড, শিক্ষা এবং জীবনবৃত্তান্ত ডাউনলোড সুবিধা।"}
          </motion.p>
        </div>

        {/* Resume Preview Box Container */}
        <div className="max-w-4xl mx-auto bg-slate-900/80 border border-slate-800 rounded-3xl backdrop-blur-2xl shadow-2xl overflow-hidden">
          {/* Top Control Bar */}
          <div className="p-6 bg-slate-950/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center font-bold text-slate-950 font-mono">
                AB
              </div>
              <div>
                <h3 className="font-bold text-slate-100 text-base font-sans">
                  {APURBO_INFO.name}
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Frontend React Developer
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={handleDownloadResume}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs font-mono transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex border-b border-slate-800 bg-slate-900 px-6 font-mono text-xs">
            <button
              onClick={() => {
                setActiveTab("overview");
                playClickSound();
              }}
              className={`py-3 px-4 border-b-2 transition-colors ${
                activeTab === "overview"
                  ? "border-cyan-400 text-cyan-400 font-bold"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              Overview & Experience
            </button>
            <button
              onClick={() => {
                setActiveTab("education");
                playClickSound();
              }}
              className={`py-3 px-4 border-b-2 transition-colors ${
                activeTab === "education"
                  ? "border-cyan-400 text-cyan-400 font-bold"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              Education & Background
            </button>
            <button
              onClick={() => {
                setActiveTab("certifications");
                playClickSound();
              }}
              className={`py-3 px-4 border-b-2 transition-colors ${
                activeTab === "certifications"
                  ? "border-cyan-400 text-cyan-400 font-bold"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              Certifications & Accomplishments
            </button>
          </div>

          {/* Tab Content Body */}
          <div className="p-6 sm:p-8 space-y-6 font-sans">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-mono uppercase text-cyan-400 tracking-wider mb-2 font-semibold">
                    Professional Summary
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {APURBO_INFO.bio.en}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase text-purple-400 tracking-wider mb-4 font-semibold">
                    Recent Work Experience
                  </h4>
                  <div className="space-y-4">
                    {EXPERIENCES.map((exp) => (
                      <div
                        key={exp.id}
                        className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <h5 className="font-bold text-slate-100 text-sm">
                            {exp.role.en}
                          </h5>
                          <span className="text-xs font-mono text-cyan-400">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-xs text-blue-400 font-medium mb-2">
                          {exp.company.en} • {exp.location.en}
                        </p>
                        <ul className="space-y-1">
                          {exp.responsibilities.en.map((resp, rIdx) => (
                            <li
                              key={rIdx}
                              className="text-xs text-slate-300 flex items-start space-x-2"
                            >
                              <span className="text-cyan-400">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "education" && (
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-start space-x-4">
                  <Award className="w-8 h-8 text-purple-400 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-slate-100 text-base">
                      Higher Secondary Certificate (HSC) & SSC
                    </h4>
                    <p className="text-xs text-purple-400 font-mono mb-2">
                      Science Discipline
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Completed with distinction, building a strong foundation
                      in Mathematics, Analytical Problem Solving, and Logic.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "certifications" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: "Complete Web Development Specialization",
                    issuer: "Programming Hero",
                    date: "2023",
                  },
                  {
                    title: "Advanced React 19 & State Management",
                    issuer: "Frontend Masters / Online",
                    date: "2024",
                  },
                  {
                    title: "Modern JavaScript (ES6+) Mastery",
                    issuer: "Udemy Certified",
                    date: "2023",
                  },
                  {
                    title: "Responsive Web Design & CSS Architecture",
                    issuer: "freeCodeCamp",
                    date: "2022",
                  },
                ].map((cert, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start space-x-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold text-slate-100 text-xs">
                        {cert.title}
                      </h5>
                      <p className="text-[11px] text-slate-400 font-mono">
                        {cert.issuer} • {cert.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
