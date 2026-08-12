import React from "react";
import { motion } from "motion/react";
import {
  Code2,
  Layout,
  Zap,
  Users,
  CheckCircle2,
  Award,
  Terminal,
  Layers,
  Heart,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { APURBO_INFO, UI_TRANSLATIONS } from "../data/portfolioData";

export const About = () => {
  const { lang } = useTheme();

  const pillars = [
    {
      icon: Code2,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      title:
        lang === "en" ? "Clean Code Architecture" : "ক্লিন কোড আর্কিটেকচার",
      desc:
        lang === "en"
          ? "Writing modular, scalable, and self-documenting code with TypeScript and React best practices."
          : "টাইপস্ক্রিপ্ট ও রিয়্যাক্ট এর মানসম্পন্ন কোড রুলস মেনে স্কেলেবল ওয়েব সফটওয়্যার তৈরি।",
    },
    {
      icon: Layout,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/30",
      title:
        lang === "en"
          ? "Responsive UI/UX Craft"
          : "রেসপনসিভ ইউআই/ইউএক্স প্রফেশনাল",
      desc:
        lang === "en"
          ? "Crafting mobile-first, fluid layouts that adapt seamlessly from small smart screens to 4K desktop displays."
          : "স্মার্টফোন থেকে ৪কে মনিটর—সব ডিভাইসে সমানভাবে প্রদর্শন উপযোগী ডিজাইন।",
    },
    {
      icon: Zap,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/30",
      title:
        lang === "en" ? "Performance Optimization" : "পারফরম্যান্স অপটিমাইজেশন",
      desc:
        lang === "en"
          ? "Targeting 95+ Lighthouse scores through code splitting, image optimization, and zero runtime layout shifts."
          : "৯৫+ লাইটহাউস স্কোর, ফাস্ট লোড টাইম এবং কম মেমরি ইউসেজ নিশ্চিতকরণ।",
    },
    {
      icon: Users,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/30",
      title: lang === "en" ? "Team Collaboration" : "টিম কোলাবোরেশন ও যোগাযোগ",
      desc:
        lang === "en"
          ? "Experienced with Git branching workflows, Jira/Kanban boards, peer code reviews, and Figma design handoffs."
          : "গিটহাব, ফিগমা ও কানবান বোর্ডের সাহায্যে দলের সাথে সমন্বয় বজায় রাখা।",
    },
  ];

  const stats = [
    {
      label: UI_TRANSLATIONS.statsExp[lang],
      value: APURBO_INFO.yearsExperience,
      icon: Award,
      color: "text-blue-400",
    },
    {
      label: UI_TRANSLATIONS.statsProjects[lang],
      value: APURBO_INFO.projectsCompleted,
      icon: Layers,
      color: "text-purple-400",
    },
    {
      label: UI_TRANSLATIONS.statsClients[lang],
      value: APURBO_INFO.happyClients,
      icon: Heart,
      color: "text-cyan-400",
    },
    {
      label: UI_TRANSLATIONS.statsCommits[lang],
      value: APURBO_INFO.codeCommits,
      icon: Terminal,
      color: "text-emerald-400",
    },
  ];

  return (
    <section id="about" className="py-18 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-widest"
          >
            <span>
              {lang === "en" ? "About My Craft" : "আমার পরিচয় ও দর্শন"}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 dark:text-slate-100 text-slate-900"
          >
            {UI_TRANSLATIONS.aboutHeadline[lang]}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg"
          >
            {lang === "en"
              ? "Combining aesthetic precision with functional code to build web applications people love to use."
              : "আকর্ষণীয় ডিজাইন এবং মজবুত কোডের সমন্বয়ে তৈরি করি আধুনিক ওয়েব অ্যাপ।"}
          </motion.p>
        </div>

        {/* Highlight Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 bg-white/80 border border-slate-800/80 dark:border-slate-800/80 border-slate-200/80 backdrop-blur-xl shadow-lg hover:border-cyan-500/40 transition-all text-center group"
            >
              <stat.icon
                className={`w-8 h-8 mx-auto mb-3 ${stat.color} group-hover:scale-110 transition-transform`}
              />
              <div className="text-3xl sm:text-4xl font-black font-mono text-slate-100 dark:text-slate-100 text-slate-900 mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 font-mono tracking-wide uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Detailed Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Detailed Summary */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-2xl font-bold text-slate-100 dark:text-slate-100 text-slate-900">
              {lang === "en"
                ? "Who is Apurbo Kumar Barmon?"
                : "অপূর্ব কুমার বর্মন কে?"}
            </h3>

            <p className="text-slate-300 dark:text-slate-300 text-slate-600 leading-relaxed font-sans text-sm sm:text-base">
              {lang === "en"
                ? "I am a dedicated Frontend Developer based in Bangladesh, passionate about converting creative UI/UX designs into pixel-perfect, responsive web solutions. Over the past 2+ years, I have engineered diverse web applications ranging from e-commerce stores and analytical dashboards to REST API visualizers."
                : "আমি একজন নিবেদিতপ্রাণ ফ্রন্টএন্ড ডেভেলপার। গত ২+ বছর ধরে আমি ওয়েব অ্যাপ্লিকেশন তৈরি করছি। রিয়্যাক্ট, অ্যানগুলার এবং টাইপস্ক্রিপ্ট আমার প্রধান কাজের ক্ষেত্র।"}
            </p>

            <p className="text-slate-300 dark:text-slate-300 text-slate-600 leading-relaxed font-sans text-sm sm:text-base">
              {lang === "en"
                ? "My development philosophy centers around three non-negotiables: maintainable code architecture, lightning-fast rendering speed, and inclusive accessibility for every user on every device."
                : "আমার কাজের মূল ভিত্তি হলো: সহজে পরিবর্ধনযোগ্য কোড, দ্রুত লোডিং স্পিড এবং সকল ডিভাইসে ইউজার-ফ্রেন্ডলি ব্যবহার।"}
            </p>

            <div className="space-y-2 pt-2 text-sm font-mono text-slate-300 dark:text-slate-300 text-slate-700">
              {[
                lang === "en"
                  ? "Specialized in React 19, JavaScript & Modern Tailwind v4"
                  : "রিয়্যাক্ট ১৯, জাভাস্ক্রিপ্ট ও টেলউইন্ড সিএসএস ভি৪ পারদর্শী",
                lang === "en"
                  ? "Experienced in State Management (Redux Toolkit / Context API)"
                  : "স্টেট ম্যানেজমেন্ট (রিডাক্স টুলকিট ও কনটেক্সট এপিআই) অভিজ্ঞতা",
                lang === "en"
                  ? "Proficient in Git Version Control & Team Workflows"
                  : "গিটহাব ও রিমোট টিম ওয়ার্কফ্লো অভিজ্ঞতা",
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Core Pillars Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`p-6 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 bg-white/80 border ${pillar.borderColor} backdrop-blur-xl shadow-lg hover:shadow-cyan-500/10 transition-all hover:-translate-y-1 group`}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${pillar.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <pillar.icon className={`w-6 h-6 ${pillar.color}`} />
                </div>
                <h4 className="text-lg font-bold text-slate-100 dark:text-slate-100 text-slate-900 mb-2">
                  {pillar.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
