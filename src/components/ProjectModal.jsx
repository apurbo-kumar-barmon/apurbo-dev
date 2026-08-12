import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Star,
  GitFork,
  Code2,
  Monitor,
  Smartphone,
  Info,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useSound } from "../context/SoundContext";

export const ProjectModal = () => {
  const { selectedProject, setSelectedProject, lang } = useTheme();
  const { playClickSound } = useSound();
  const [activeTab, setActiveTab] = useState("details");

  if (!selectedProject) return null;

  const project = selectedProject;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="w-full max-w-3xl max-h-[90vh] bg-slate-900/95 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-100"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-800 bg-slate-950/60">
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold">
                {project.category}
              </span>
              <h2 className="text-lg sm:text-xl font-bold font-sans text-slate-100 truncate max-w-md">
                {project.title[lang]}
              </h2>
            </div>

            <button
              onClick={() => {
                setSelectedProject(null);
                playClickSound();
              }}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Tabs Header */}
          <div className="flex border-b border-slate-800 bg-slate-900 px-6 font-mono text-xs">
            <button
              onClick={() => {
                setActiveTab("details");
                playClickSound();
              }}
              className={`py-3 px-4 flex items-center space-x-2 border-b-2 transition-colors ${
                activeTab === "details"
                  ? "border-cyan-400 text-cyan-400 font-bold"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <Info className="w-4 h-4" />
              <span>Project Details & Specs</span>
            </button>
            <button
              onClick={() => {
                setActiveTab("preview");
                playClickSound();
              }}
              className={`py-3 px-4 flex items-center space-x-2 border-b-2 transition-colors ${
                activeTab === "preview"
                  ? "border-cyan-400 text-cyan-400 font-bold"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>Interactive Screenshot & Live View</span>
            </button>
          </div>

          {/* Modal Body Scrollable */}
          <div className="overflow-y-auto p-6 space-y-6 flex-1 font-sans">
            {activeTab === "details" ? (
              <>
                {/* Hero Image */}
                <div className="relative rounded-2xl overflow-hidden border border-slate-700/60 shadow-lg group">
                  <img
                    src={project.image}
                    alt={project.title[lang]}
                    className="w-full h-64 sm:h-80 object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                  {project.stars && (
                    <div className="absolute top-4 right-4 flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-700/80 backdrop-blur-md text-xs font-mono">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span>{project.stars} stars</span>
                      <GitFork className="w-3.5 h-3.5 text-slate-400 ml-2" />
                      <span>{project.forks} forks</span>
                    </div>
                  )}
                </div>

                {/* Long Overview */}
                <div>
                  <h3 className="text-sm font-mono uppercase text-cyan-400 tracking-wider mb-2 font-semibold">
                    Overview
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {project.longDescription[lang]}
                  </p>
                </div>

                {/* Features Checklist */}
                <div>
                  <h3 className="text-sm font-mono uppercase text-purple-400 tracking-wider mb-3 font-semibold">
                    Key Features & Functionalities
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.features[lang].map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 flex items-start space-x-2.5 text-xs text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div>
                  <h3 className="text-sm font-mono uppercase text-blue-400 tracking-wider mb-2.5 font-semibold">
                    Tech Stack & Ecosystem
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono font-medium"
                      >
                        #{tech}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 text-xs font-mono text-cyan-300 flex items-center justify-between">
                  <span>Simulated App Canvas: {project.title[lang]}</span>
                  <div className="flex items-center space-x-2 text-slate-400">
                    <Smartphone className="w-4 h-4" />
                    <Monitor className="w-4 h-4 text-cyan-400" />
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-700 overflow-hidden shadow-2xl bg-slate-950 p-2">
                  {/* Browser bar */}
                  <div className="flex items-center justify-between px-3 py-2 bg-slate-900 rounded-t-xl mb-2 text-xs font-mono text-slate-400">
                    <div className="flex space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="px-4 py-0.5 rounded bg-slate-800 text-[11px] text-slate-300 truncate max-w-xs">
                      {project.liveUrl}
                    </div>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>

                  <img
                    src={project.image}
                    alt="Live Application Preview"
                    className="w-full h-80 object-cover object-top rounded-b-xl"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer Actions */}
          <div className="p-4 sm:p-6 border-t border-slate-800 bg-slate-950/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-medium text-xs font-mono transition-all flex items-center space-x-2"
              >
                <Github className="w-4 h-4 text-purple-400" />
                <span>View Source Code</span>
              </a>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-xs font-mono transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center space-x-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Live App</span>
              </a>
            </div>

            <button
              onClick={() => setSelectedProject(null)}
              className="px-4 py-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
            >
              Close Window
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
