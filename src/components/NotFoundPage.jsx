import React from "react";
import { motion } from "motion/react";
import { Terminal, Home, ArrowLeft } from "lucide-react";

export const NotFoundPage = ({ onBackToHome }) => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md space-y-6"
      >
        <div className="w-20 h-20 rounded-3xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(239,68,68,0.3)]">
          <Terminal className="w-10 h-10" />
        </div>

        <h1 className="text-6xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-amber-400">
          404
        </h1>

        <h2 className="text-2xl font-bold text-slate-100 font-sans">
          Page Not Found in Developer Matrix
        </h2>

        <p className="text-sm text-slate-400 font-sans leading-relaxed">
          The endpoint or route you tried to access does not exist or has been
          relocated to another branch.
        </p>

        <button
          onClick={onBackToHome}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs font-mono shadow-[0_0_15px_#06b6d4] inline-flex items-center space-x-2"
        >
          <Home className="w-4 h-4" />
          <span>Return to Portfolio Home</span>
        </button>
      </motion.div>
    </div>
  );
};
