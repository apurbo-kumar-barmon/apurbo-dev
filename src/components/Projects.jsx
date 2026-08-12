import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ExternalLink,
  Github,
  Star,
  GitFork,
  Code2,
  CheckCircle2,
  Eye,
  Filter,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useSound } from "../context/SoundContext";
import { PROJECTS, UI_TRANSLATIONS } from "../data/portfolioData";

export const Projects = () => {
  const { lang, setSelectedProject } = useTheme();
  const { playClickSound } = useSound();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    "All",
    "React",
    "Dashboard",
    "CRUD",
    "Landing Page",
    "API",
    "Responsive",
  ];

  const filteredProjects = PROJECTS.filter((proj) => {
    const matchesCategory =
      selectedCategory === "All" ||
      proj.category === selectedCategory ||
      proj.allCategories.includes(selectedCategory);

    const matchesSearch =
      proj.title[lang].toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description[lang]
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      proj.techStack.some((t) =>
        t.toLowerCase().includes(searchQuery.toLowerCase()),
      );

    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="projects"
      className="py-24 relative overflow-hidden bg-slate-950/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-widest"
          >
            <span>
              {lang === "en" ? "Portfolio Showcase" : "পোর্টফোলিও প্রজেক্টস"}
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
              ? "Featured Web Applications"
              : "আমার তৈরি কিছু আলোচিত প্রজেক্ট"}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base"
          >
            {lang === "en"
              ? "Filter through real-world React, Angular, CRUD, and Dashboard applications built with clean architecture."
              : "রিয়্যাক্ট, অ্যানগুলার, সিআরইউডি ও ড্যাশবোর্ড অ্যাপ্লিকেশনের তালিকা দেখুন।"}
          </motion.p>
        </div>

        {/* Filter Bar & Search Row */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  playClickSound();
                }}
                className={`px-3.5 py-2 rounded-xl border transition-all duration-200 ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white border-cyan-400/80 shadow-[0_0_12px_rgba(59,130,246,0.4)] font-bold"
                    : "bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Animated Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl bg-slate-900/70 dark:bg-slate-900/70 bg-white/80 border border-slate-800/80 dark:border-slate-800/80 border-slate-200/80 backdrop-blur-xl overflow-hidden shadow-xl hover:border-cyan-500/50 transition-all hover:-translate-y-1.5 flex flex-col group"
              >
                {/* Image Container */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title[lang]}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />

                  {/* Category Pill Top Left */}
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-slate-950/80 border border-slate-700/80 backdrop-blur-md text-cyan-300 text-[11px] font-mono font-semibold">
                      {project.category}
                    </span>
                  </div>

                  {/* Quick Inspect Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/40 backdrop-blur-[2px]">
                    <button
                      onClick={() => {
                        setSelectedProject(project);
                        playClickSound();
                      }}
                      className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs font-mono flex items-center space-x-1.5 shadow-xl hover:scale-105 transition-transform"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Inspect Details</span>
                    </button>
                  </div>
                </div>

                {/* Project Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 dark:text-slate-100 text-slate-900 group-hover:text-cyan-400 transition-colors line-clamp-1 mb-2 font-sans">
                      {project.title[lang]}
                    </h3>
                    <p className="text-xs text-slate-300 dark:text-slate-300 text-slate-600 line-clamp-2 leading-relaxed font-sans">
                      {project.description[lang]}
                    </p>
                  </div>

                  {/* Key Features Bullet Snippet */}
                  <div className="space-y-1.5 py-2 border-t border-slate-800/60">
                    {project.features[lang].slice(0, 2).map((feat, fIdx) => (
                      <div
                        key={fIdx}
                        className="flex items-center space-x-2 text-[11px] text-slate-300 dark:text-slate-300 text-slate-600 truncate"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.slice(0, 4).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-slate-800/90 text-slate-300 text-[10px] font-mono"
                      >
                        #{tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="px-2 py-0.5 rounded bg-slate-800/90 text-slate-400 text-[10px] font-mono">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Action Buttons Row */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-mono font-medium flex items-center justify-center space-x-1.5 transition-colors"
                      title="GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5 text-purple-400" />
                      <span>Code</span>
                    </a>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-mono font-bold flex items-center justify-center space-x-1.5 transition-all shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                      title="Live Application Demo"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="py-16 text-center text-slate-400">
            <p className="text-base font-mono">
              No projects found for category "{selectedCategory}" or search "
              {searchQuery}"
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
