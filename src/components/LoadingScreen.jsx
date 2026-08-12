import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Code2 } from "lucide-react";

export const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 500);
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 90);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center text-white px-4"
        >
          {/* Logo icon animation */}
          <div className="relative mb-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-400 p-[2px] shadow-[0_0_30px_rgba(59,130,246,0.5)]">
              <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
                <Code2 className="w-10 h-10 text-cyan-400 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Name & Title */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-cyan-300 mb-2 font-mono"
          >
            Apurbo Kumar Barmon
          </motion.h1>

          <p className="text-sm text-slate-400 mb-8 font-mono">
            Loading Developer Workspace...
          </p>

          {/* Progress bar */}
          <div className="w-64 max-w-xs h-2 bg-slate-800 rounded-full overflow-hidden p-[1px] border border-slate-700/50 shadow-inner">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 rounded-full shadow-[0_0_12px_#06b6d4]"
              style={{ width: `${Math.min(100, progress)}%` }}
            />
          </div>

          <p className="text-xs text-cyan-400 font-mono mt-3">
            {Math.min(100, progress)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
