import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Code,
  CheckCircle,
  Atom,
  FileCode,
  Palette,
  Boxes,
  Layout,
  LayoutGrid,
  Terminal,
  Server,
  Cpu,
  Database,
  Table,
  GitBranch,
  TerminalSquare,
  Figma,
  Send,
  Check,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useSound } from "../context/SoundContext";
import { SKILL_CATEGORIES } from "../data/portfolioData";

// Icon mapper for dynamic skill icons
const ICON_MAP = {
  Atom,
  Code2: Code,
  FileCode,
  Palette,
  Boxes,
  Layout,
  LayoutGrid,
  Terminal,
  Server,
  Cpu,
  Database,
  Table,
  GitBranch,
  TerminalSquare,
  Figma,
  Send,
};

export const Skills = () => {
  const { lang } = useTheme();
  const { playClickSound } = useSound();
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const allSkills = SKILL_CATEGORIES.flatMap((cat) =>
    cat.skills.map((s) => ({
      ...s,
      categoryKey: cat.key,
      categoryTitle: cat.title[lang],
    })),
  );

  const filteredSkills = allSkills.filter((skill) => {
    const matchesTab = activeTab === "all" || skill.categoryKey === activeTab;
    const matchesSearch =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description[lang]
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      skill.tags.some((t) =>
        t.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    return matchesTab && matchesSearch;
  });

  return (
    <section
      id="skills"
      className="py-24 relative overflow-hidden bg-slate-950/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest"
          >
            <span>
              {lang === "en" ? "Technical Expertise" : "প্রযুক্তিগত দক্ষতা"}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 dark:text-slate-100 text-slate-900"
          >
            {lang === "en" ? "Skills & Tech Stack" : "আমার স্কিলস এবং টেকনোলজি"}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base"
          >
            {lang === "en"
              ? "Comprehensive breakdown of languages, frameworks, databases, and tools I use daily."
              : "প্রতিদিনের কাজে ব্যবহৃত প্রোগ্রামিং ল্যাঙ্গুয়েজ, ফ্রেমওয়ার্ক, ডাটাবেস ও টুলস এর তালিকা।"}
          </motion.p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
            {[
              { id: "all", label: lang === "en" ? "All Skills" : "সকল স্কিল" },
              {
                id: "frontend",
                label: lang === "en" ? "Frontend" : "ফ্রন্টএন্ড",
              },
              { id: "tools", label: lang === "en" ? "Tools" : "টুলস" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  playClickSound();
                }}
                className={`px-4 py-2 rounded-xl border transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-cyan-400/80 shadow-[0_0_12px_rgba(6,182,212,0.4)] font-bold"
                    : "bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, idx) => {
            const IconComponent = ICON_MAP[skill.iconName] || Code;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="p-6 rounded-2xl bg-slate-900/70 dark:bg-slate-900/70 bg-white/80 border border-slate-800/80 dark:border-slate-800/80 border-slate-200/80 backdrop-blur-xl shadow-lg hover:border-cyan-500/50 transition-all hover:-translate-y-1 group relative overflow-hidden"
              >
                {/* Top header row */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-600/20 to-purple-600/20 border border-slate-700/60 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IconComponent className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-100 dark:text-slate-100 text-slate-900 text-base font-sans">
                        {skill.name}
                      </h3>
                      <span className="text-[11px] text-slate-400 font-mono">
                        {skill.categoryTitle} • {skill.experience}
                      </span>
                    </div>
                  </div>

                  {/* Percentage Badge */}
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono font-bold text-xs">
                    {skill.level}%
                  </span>
                </div>

                {/* Animated Progress Bar */}
                <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden mb-3 p-[1px] border border-slate-700/30">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 rounded-full shadow-[0_0_8px_#06b6d4]"
                  />
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 dark:text-slate-300 text-slate-600 leading-relaxed font-sans mb-3">
                  {skill.description[lang]}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {skill.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded bg-slate-800/80 text-slate-400 font-mono text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredSkills.length === 0 && (
          <div className="py-12 text-center text-slate-400 font-sans">
            <p>No skills found matching "{searchQuery}"</p>
          </div>
        )}
      </div>
    </section>
  );
};
