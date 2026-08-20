"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Target, Zap, Shield, ArrowDown } from "lucide-react";

interface HeroProps {
  onScrollToWorkspace: () => void;
}

export function Hero({ onScrollToWorkspace }: HeroProps) {
  return (
    <section className="relative pt-12 pb-8 sm:pt-16 sm:pb-12 text-center overflow-hidden">
      {/* Background Glow Blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-indigo-600/15 via-blue-500/15 to-cyan-400/10 blur-[90px] pointer-events-none -z-10 rounded-full" />
      <div className="absolute top-0 right-1/4 w-[250px] h-[250px] bg-violet-600/10 blur-[80px] pointer-events-none -z-10 rounded-full" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Small Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-semibold tracking-wide uppercase shadow-inner shadow-indigo-500/10 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>AI-Powered Resume Intelligence</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6"
        >
          Make your resume{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-300">
            job-ready.
          </span>
        </motion.h1>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8"
        >
          Turn your resume into your unfair advantage. Analyze your resume against any job description, discover missing skills, and optimize your ATS match score with 100% on-device deterministic intelligence.
        </motion.p>

        {/* Feature Pills */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300 mb-8"
        >
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-100/70 border border-white/5 backdrop-blur-sm">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Instant PDF Parsing</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-100/70 border border-white/5 backdrop-blur-sm">
            <Target className="w-3.5 h-3.5 text-cyan-400" />
            <span>Keyword & Skill Matrix</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-100/70 border border-white/5 backdrop-blur-sm">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>Zero External API Calls</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
