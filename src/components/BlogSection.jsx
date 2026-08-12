import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Calendar, Clock, ArrowRight, X, Tag } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useSound } from "../context/SoundContext";
import { BLOG_POSTS } from "../data/portfolioData";

export const BlogSection = () => {
  const { lang } = useTheme();
  const { playClickSound } = useSound();
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <section
      id="blog"
      className="py-24 relative overflow-hidden bg-slate-950/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono uppercase tracking-widest"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>
              {lang === "en" ? "Developer Articles" : "টেক ব্লগ ও আর্টিকেল"}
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
              ? "Latest Thoughts & Tech Writing"
              : "আমার অভিজ্ঞতা ও টেক আর্টিকেল"}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base"
          >
            {lang === "en"
              ? "Sharing tutorials, performance tricks, and insights on modern React and web development."
              : "রিয়্যাক্ট এবং ফ্রন্টএন্ড ওয়েব টিউটোরিয়াল।"}
          </motion.p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {BLOG_POSTS.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-xl shadow-xl hover:border-purple-500/50 transition-all hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center space-x-3 text-xs font-mono text-slate-400 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30 font-semibold">
                    {post.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-purple-400" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors mb-2 font-sans">
                  {post.title[lang]}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3 mb-4 font-sans">
                  {post.excerpt[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {post.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setSelectedPost(post);
                    playClickSound();
                  }}
                  className="text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 flex items-center space-x-1 group/btn"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-[85] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl max-h-[85vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-100"
            >
              <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
                <span className="text-xs font-mono text-cyan-400 font-bold uppercase">
                  {selectedPost.category} • {selectedPost.readTime}
                </span>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-4 font-sans flex-1">
                <h2 className="text-2xl font-bold text-slate-100">
                  {selectedPost.title[lang]}
                </h2>
                <div className="text-xs text-slate-400 font-mono">
                  Published on {selectedPost.date}
                </div>
                <div className="pt-4 text-sm text-slate-300 space-y-4 leading-relaxed whitespace-pre-line border-t border-slate-800">
                  {selectedPost.content[lang]}
                </div>
              </div>

              <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-end">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-mono text-slate-200 hover:bg-slate-700"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
