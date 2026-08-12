import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Moon, Sun, Languages, FileText, Briefcase, Code, User, Send, X, Terminal, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useSound } from '../context/SoundContext';
import { PROJECTS } from '../data/portfolioData';

export const CommandPalette = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    theme,
    toggleTheme,
    lang,
    toggleLang,
    setSelectedProject,
    setHireModalOpen
  } = useTheme();
  const { playClickSound } = useSound();
  const [query, setQuery] = useState('');

  if (!commandPaletteOpen) return null;

  const scrollToSection = (id) => {
    playClickSound();
    setCommandPaletteOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: 'Go to Hero Section', icon: User, action: () => scrollToSection('hero') },
    { label: 'Go to About Me', icon: User, action: () => scrollToSection('about') },
    { label: 'Go to Skills', icon: Code, action: () => scrollToSection('skills') },
    { label: 'Go to Experience Timeline', icon: Briefcase, action: () => scrollToSection('experience') },
    { label: 'Go to Projects Showcase', icon: Code, action: () => scrollToSection('projects') },
    { label: 'Go to Services', icon: Briefcase, action: () => scrollToSection('services') },
    { label: 'Go to GitHub Stats', icon: Terminal, action: () => scrollToSection('github') },
    { label: 'Go to Resume Preview', icon: FileText, action: () => scrollToSection('resume') },
    { label: 'Go to Contact Form', icon: Send, action: () => scrollToSection('contact') }
  ];

  const quickActions = [
    {
      label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      icon: theme === 'dark' ? Sun : Moon,
      action: () => {
        toggleTheme();
        playClickSound();
      }
    },
    {
      label: lang === 'en' ? 'বাংলা ভাষায় পরিবর্তন করুন (Switch to Bangla)' : 'Switch to English',
      icon: Languages,
      action: () => {
        toggleLang();
        playClickSound();
      }
    },
    {
      label: 'Open Hire Me Sheet',
      icon: Send,
      action: () => {
        setCommandPaletteOpen(false);
        setHireModalOpen(true);
        playClickSound();
      }
    }
  ];

  const filteredProjects = PROJECTS.filter(
    (p) =>
      p.title.en.toLowerCase().includes(query.toLowerCase()) ||
      p.techStack.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredNav = navItems.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  const filteredActions = quickActions.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[90] flex items-start justify-center pt-20 px-4 bg-slate-950/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-xl bg-slate-900/90 dark:bg-slate-900/90 bg-white/95 border border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden text-slate-100 dark:text-slate-100 text-slate-800"
        >
          {/* Header search input */}
          <div className="flex items-center px-4 py-3 border-b border-slate-700/50">
            <Search className="w-5 h-5 text-cyan-400 mr-3 shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command, project name, or section..."
              className="w-full bg-transparent text-base focus:outline-none placeholder-slate-400 font-sans"
            />
            <button
              onClick={() => setCommandPaletteOpen(false)}
              className="p-1 rounded-lg hover:bg-slate-800/60 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Command list content */}
          <div className="max-h-[380px] overflow-y-auto p-3 space-y-4 font-sans text-sm">
            {/* Quick Actions */}
            {filteredActions.length > 0 && (
              <div>
                <p className="text-xs font-semibold font-mono text-cyan-400 uppercase tracking-wider mb-1.5 px-2">
                  System Commands
                </p>
                <div className="space-y-1">
                  {filteredActions.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={item.action}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-cyan-500/10 text-slate-200 dark:text-slate-200 text-slate-800 hover:text-cyan-400 transition-colors group text-left"
                    >
                      <div className="flex items-center space-x-3">
                        <item.icon className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                        <span>{item.label}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation links */}
            {filteredNav.length > 0 && (
              <div>
                <p className="text-xs font-semibold font-mono text-purple-400 uppercase tracking-wider mb-1.5 px-2">
                  Navigation
                </p>
                <div className="space-y-1">
                  {filteredNav.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={item.action}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-purple-500/10 text-slate-200 dark:text-slate-200 text-slate-800 hover:text-purple-400 transition-colors group text-left"
                    >
                      <div className="flex items-center space-x-3">
                        <item.icon className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
                        <span>{item.label}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-purple-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Projects matching */}
            {filteredProjects.length > 0 && (
              <div>
                <p className="text-xs font-semibold font-mono text-blue-400 uppercase tracking-wider mb-1.5 px-2">
                  Projects ({filteredProjects.length})
                </p>
                <div className="space-y-1">
                  {filteredProjects.map((proj) => (
                    <button
                      key={proj.id}
                      onClick={() => {
                        setSelectedProject(proj);
                        setCommandPaletteOpen(false);
                        playClickSound();
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-blue-500/10 text-slate-200 dark:text-slate-200 text-slate-800 hover:text-blue-400 transition-colors group text-left"
                    >
                      <div className="flex items-center space-x-3">
                        <Code className="w-4 h-4 text-blue-400 shrink-0" />
                        <div className="truncate">
                          <span className="font-medium">{proj.title.en}</span>
                          <span className="text-xs text-slate-400 block truncate">
                            {proj.techStack.join(' • ')}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono shrink-0">
                        View
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {filteredActions.length === 0 && filteredNav.length === 0 && filteredProjects.length === 0 && (
              <div className="py-8 text-center text-slate-400">
                <p>No commands or projects found matching "{query}"</p>
              </div>
            )}
          </div>

          {/* Footer note */}
          <div className="px-4 py-2 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">ESC</kbd> to close</span>
            <span>Apurbo's Portfolio Studio</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
