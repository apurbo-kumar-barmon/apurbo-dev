import React from "react";
import { motion } from "motion/react";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Building2,
  GraduationCap,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { EXPERIENCES } from "../data/portfolioData";

export const Experience = () => {
  const { lang } = useTheme();

  return (
    <section id="experience" className="py-18 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono uppercase tracking-widest"
          >
            <span>
              {lang === "en" ? "Career Journey" : "ক্যারিয়ার টাইমলাইন"}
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
              ? "Experience & Milestone Timeline"
              : "পেশাগত অভিজ্ঞতা ও ইতিহাস"}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base"
          >
            {lang === "en"
              ? "My professional growth, key roles held, and value delivered across companies."
              : "বিভিন্ন কোম্পানিতে আমার অবদান এবং পেশাগত অর্জনের সংক্ষিপ্ত রূপরেখা।"}
          </motion.p>
        </div>

        {/* Timeline Line */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-400 -translate-x-1/2 opacity-60 hidden sm:block" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Center Node Badge */}
                  <div className="absolute left-4 sm:left-1/2 top-0 -translate-x-1/2 z-20 hidden sm:block">
                    <div className="w-10 h-10 rounded-full bg-slate-900 border-2 border-cyan-400 shadow-[0_0_15px_#06b6d4] flex items-center justify-center">
                      <Briefcase className="w-4 h-4 text-cyan-400" />
                    </div>
                  </div>

                  {/* Card Content Box */}
                  <div
                    className={`w-full sm:w-1/2 ${isEven ? "sm:pl-12" : "sm:pr-12"}`}
                  >
                    <div className="p-6 rounded-2xl bg-slate-900/70 dark:bg-slate-900/70 bg-white/80 border border-slate-800/80 dark:border-slate-800/80 border-slate-200/80 backdrop-blur-xl shadow-xl hover:border-purple-500/50 transition-all hover:-translate-y-1 group">
                      {/* Top Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 font-mono text-xs font-semibold">
                          {exp.type}
                        </span>
                        <div className="flex items-center space-x-1 text-slate-400 text-xs font-mono">
                          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Title & Company */}
                      <h3 className="text-xl font-bold text-slate-100 dark:text-slate-100 text-slate-900 group-hover:text-cyan-400 transition-colors mb-1">
                        {exp.role[lang]}
                      </h3>

                      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300 dark:text-slate-300 text-slate-700 font-medium mb-4">
                        <span className="flex items-center text-blue-400">
                          <Building2 className="w-4 h-4 mr-1" />
                          {exp.company[lang]}
                        </span>
                        <span className="flex items-center text-slate-400 text-xs font-mono">
                          <MapPin className="w-3.5 h-3.5 mr-1 text-slate-500" />
                          {exp.location[lang]}
                        </span>
                      </div>

                      {/* Overview */}
                      <p className="text-sm text-slate-300 dark:text-slate-300 text-slate-600 mb-4 font-sans leading-relaxed">
                        {exp.description[lang]}
                      </p>

                      {/* Responsibilities */}
                      <div className="space-y-2 mb-4 pt-2 border-t border-slate-800/60">
                        {exp.responsibilities[lang].map((resp, rIdx) => (
                          <div
                            key={rIdx}
                            className="flex items-start space-x-2 text-xs text-slate-300 dark:text-slate-300 text-slate-600"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                            <span>{resp}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/60">
                        {exp.techStack.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono"
                          >
                            #{tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
