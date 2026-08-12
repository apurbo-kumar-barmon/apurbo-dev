import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  Send,
  CheckCircle2,
  MessageSquare,
  User,
  Phone,
  Clock,
} from "lucide-react";
import confetti from "canvas-confetti";
import { useTheme } from "../context/ThemeContext";
import { useSound } from "../context/SoundContext";
import { APURBO_INFO, UI_TRANSLATIONS } from "../data/portfolioData";

export const Contact = () => {
  const { lang } = useTheme();
  const { playClickSound, playSuccessSound } = useSound();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "Freelance Project",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const topics = [
    "Freelance Project",
    "Full-Time Job Offer",
    "Consultation / Code Review",
    "General Inquiry",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    playClickSound();

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      playSuccessSound();
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
      });
    }, 800);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest"
          >
            <span>{lang === "en" ? "Get In Touch" : "যোগাযোগ করুন"}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100 dark:text-slate-100 text-slate-900"
          >
            {UI_TRANSLATIONS.contactGetInTouch[lang]}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base"
          >
            {lang === "en"
              ? "Have a project in mind, an open frontend role, or a technical inquiry? Send a direct message."
              : "নতুন প্রজেক্ট আলোচনা বা সরাসরি বার্তার জন্য ফর্মটি পূরণ করুন।"}
          </motion.p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-xl shadow-xl space-y-6">
              <h3 className="text-xl font-bold text-slate-100 font-sans">
                {lang === "en" ? "Direct Contact Channels" : "যোগাযোগ মাধ্যম"}
              </h3>

              {/* Email Item */}
              <a
                href={`mailto:${APURBO_INFO.email}`}
                className="flex items-start space-x-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-cyan-500/50 transition-all group"
              >
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-mono block">
                    Direct Email
                  </span>
                  <span className="font-mono text-sm font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">
                    {APURBO_INFO.email}
                  </span>
                </div>
              </a>

              {/* Location Item */}
              <div className="flex items-start space-x-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-mono block">
                    Current Location
                  </span>
                  <span className="font-mono text-sm font-bold text-slate-200">
                    {APURBO_INFO.location[lang]}
                  </span>
                </div>
              </div>

              {/* Response Time Item */}
              <div className="flex items-start space-x-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-mono block">
                    Average Response Time
                  </span>
                  <span className="font-mono text-sm font-bold text-slate-200">
                    Within 4 - 8 Hours
                  </span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-2 border-t border-slate-800">
                <span className="text-xs font-mono text-slate-400 block mb-3">
                  Connect on Social Networks
                </span>
                <div className="flex items-center space-x-3 font-mono text-xs">
                  <a
                    href={APURBO_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-400 text-slate-300 hover:text-cyan-400 flex items-center justify-center space-x-2 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={APURBO_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-blue-400 text-slate-300 hover:text-blue-400 flex items-center justify-center space-x-2 transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-2xl">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-400 text-cyan-400 flex items-center justify-center mx-auto shadow-[0_0_20px_#06b6d4]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-100 font-sans">
                    {lang === "en"
                      ? "Message Sent Successfully!"
                      : "আপনার বার্তা সফলভাবে পাঠানো হয়েছে!"}
                  </h3>
                  <p className="text-sm text-slate-400 max-w-md mx-auto">
                    {lang === "en"
                      ? "Thank you for reaching out, Apurbo Kumar Barmon will get back to you shortly."
                      : "ধন্যবাদ! খুব শীঘ্রই অপূর্ব কুমার বর্মন আপনার মেসেজের উত্তর প্রদান করবেন।"}
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        topic: "Freelance Project",
                        message: "",
                      });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-slate-800 text-xs font-mono text-cyan-300 hover:bg-slate-700"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-slate-100 font-sans mb-1">
                    {lang === "en" ? "Send a Message" : "মেসেজ পাঠান"}
                  </h3>

                  {/* Topic Select Chips */}
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase mb-2">
                      Inquiry Subject
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {topics.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, topic: t }));
                            playClickSound();
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition-all ${
                            formData.topic === t
                              ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-cyan-400 font-bold"
                              : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">
                        Your Name
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="e.g. John Doe"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 text-xs font-mono focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-1">
                        Your Email
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="e.g. john@example.com"
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 text-xs font-mono focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">
                      Project Details / Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Describe your project, timeline, or requirements..."
                      className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 text-xs font-mono focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs font-mono tracking-wider uppercase shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center space-x-2 active:scale-95 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {loading
                        ? "Sending Message..."
                        : UI_TRANSLATIONS.contactSendMsg[lang]}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
