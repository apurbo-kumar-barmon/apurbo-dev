import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Code,
  Atom,
  Smartphone,
  Rocket,
  Bug,
  Zap,
  CheckCircle2,
  Calculator,
  Send,
  DollarSign,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useSound } from "../context/SoundContext";
import { SERVICES, UI_TRANSLATIONS } from "../data/portfolioData";

const ICON_MAP = {
  Code,
  Atom,
  Smartphone,
  Rocket,
  Bug,
  Zap,
};

export const Services = () => {
  const { lang, setHireModalOpen } = useTheme();
  const { playClickSound } = useSound();

  // Interactive Project Estimator State
  const [selectedServices, setSelectedServices] = useState(["service-react"]);
  const [urgency, setUrgency] = useState("standard");

  const toggleServiceEstimate = (id) => {
    playClickSound();
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  };

  const calculatedTotal = SERVICES.reduce((acc, curr) => {
    if (selectedServices.includes(curr.id)) {
      return acc + curr.startingPrice;
    }
    return acc;
  }, 0);

  const finalPrice =
    urgency === "express" ? Math.round(calculatedTotal * 1.3) : calculatedTotal;

  return (
    <section
      id="services"
      className="py-18 relative overflow-hidden bg-slate-950/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest"
          >
            <span>
              {lang === "en" ? "Services & Offerings" : "সার্ভিস ও সেবাসমূহ"}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 dark:text-slate-100 text-slate-900"
          >
            {UI_TRANSLATIONS.servicesHeading[lang]}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base"
          >
            {lang === "en"
              ? "High quality frontend web development solutions tailored to your business goals."
              : "আপনার ব্যবসা এবং প্রজেক্টের প্রয়োজনে পেশাদার ফ্রন্টএন্ড সমাধান।"}
          </motion.p>
        </div>

        {/* 6 Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SERVICES.map((service, idx) => {
            const IconComponent = ICON_MAP[service.icon] || Code;
            const isSelectedInEstimator = selectedServices.includes(service.id);

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`p-6 rounded-2xl bg-slate-900/70 dark:bg-slate-900/70 bg-white/80 border transition-all duration-300 backdrop-blur-xl shadow-xl flex flex-col justify-between hover:-translate-y-1 group ${
                  isSelectedInEstimator
                    ? "border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                    : "border-slate-800 hover:border-slate-700"
                }`}
              >
                <div>
                  {/* Top Icon & Starting Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600/20 via-purple-600/20 to-cyan-400/20 border border-slate-700/60 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6 text-cyan-400" />
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700/60">
                      From ${service.startingPrice}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-100 dark:text-slate-100 text-slate-900 mb-2">
                    {service.title[lang]}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans mb-4">
                    {service.description[lang]}
                  </p>

                  {/* Feature Bullets */}
                  <div className="space-y-2 mb-6 pt-3 border-t border-slate-800/60">
                    {service.features[lang].map((feat, fIdx) => (
                      <div
                        key={fIdx}
                        className="flex items-center space-x-2 text-xs text-slate-300"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add to Estimator Button */}
                <button
                  onClick={() => toggleServiceEstimate(service.id)}
                  className={`w-full py-2.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center justify-center space-x-2 ${
                    isSelectedInEstimator
                      ? "bg-cyan-500 text-slate-950 shadow-[0_0_12px_#06b6d4]"
                      : "bg-slate-800 hover:bg-slate-700 text-slate-200"
                  }`}
                >
                  <span>
                    {isSelectedInEstimator
                      ? "Selected in Calculator"
                      : "Select for Estimate"}
                  </span>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
