import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";
import emailjs from "@emailjs/browser";

import { useTheme } from "../context/ThemeContext";
import { useSound } from "../context/SoundContext";

export const HireMeModal = () => {
  const { hireModalOpen, setHireModalOpen } = useTheme();
  const { playClickSound, playSuccessSound } = useSound();

  const [projectType, setProjectType] = useState("React SPA");
  const [budget, setBudget] = useState("$300 - $800");
  const [clientEmail, setClientEmail] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    // EmailJS Template Variables
    const templateParams = {
      project_type: projectType,
      client_email: clientEmail,
      project_details: details,
      to_name: "Apurbo Kumar Barmon",
      submitted_at: new Date().toLocaleString(),
    };

    // EmailJS Configuration
    const SERVICE_ID = "service_4ic8km5";
    const TEMPLATE_ID = "template_73rrozo";
    const PUBLIC_KEY = "iS31O9Nr-O9i3VR2H";

    try {
      // Send Email
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
        publicKey: PUBLIC_KEY,
      });

      // Success
      playSuccessSound();

      setSubmitted(true);

      confetti({
        particleCount: 90,
        spread: 70,
        origin: {
          y: 0.6,
        },
      });

      console.log("Email sent successfully!");
    } catch (error) {
      console.error("EmailJS Error:", error);

      alert("Sorry! Your message could not be sent. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  const closeModal = () => {
    setHireModalOpen(false);

    setSubmitted(false);
    setClientEmail("");
    setDetails("");
    setProjectType("React SPA");
  };

  if (!hireModalOpen) return null;

  return (
    <AnimatePresence>
      {hireModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden text-slate-100"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold">Hire Apurbo Kumar Barmon</h3>

                <p className="text-xs text-slate-400 mt-1">
                  Let's discuss your next project.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 font-sans">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-400 text-cyan-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <h4 className="text-xl font-bold text-slate-100">
                    Proposal Request Received!
                  </h4>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Thank you for submitting your project brief. Apurbo will
                    review your requirements and reply via email.
                  </p>

                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-6 py-2 rounded-xl bg-slate-800 text-xs font-mono text-cyan-300"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  {/* Project Type */}
                  <div>
                    <label className="block text-slate-400 font-mono mb-1">
                      Select Project Type
                    </label>

                    <div className="grid grid-cols-2 gap-2">
                      {[
                        "React SPA",
                        "web Application Project",
                        "Landing Page",
                        "Bug Fix / Audit",
                      ].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            setProjectType(type);
                            playClickSound();
                          }}
                          className={`p-2.5 rounded-xl border text-center font-mono ${
                            projectType === type
                              ? "bg-blue-600/20 border-cyan-400 text-cyan-300 font-bold"
                              : "bg-slate-950 border-slate-800 text-slate-400"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Client Email */}
                  <div>
                    <label className="block text-slate-400 font-mono mb-1">
                      Your Contact Email
                    </label>

                    <input
                      type="email"
                      required
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="client@company.com"
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-mono focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  {/* Project Details */}
                  <div>
                    <label className="block text-slate-400 font-mono mb-1">
                      Project Requirements Brief
                    </label>

                    <textarea
                      required
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Mention key features, design link, timeline..."
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-mono focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 text-white font-bold font-mono tracking-wider shadow-[0_0_15px_#06b6d4] flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />

                    <span>
                      {loading ? "Sending..." : "Submit Hiring Brief"}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
