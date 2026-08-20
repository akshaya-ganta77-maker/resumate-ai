"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, Sparkles, Cpu, Target, Layers, FileCheck } from "lucide-react";

interface AnalyzingOverlayProps {
  onComplete: () => void;
}

const STEPS = [
  { id: 1, label: "Extracting resume structure & contact points...", icon: FileCheck },
  { id: 2, label: "Scanning 400+ technical skills taxonomy...", icon: Cpu },
  { id: 3, label: "Extracting job requirements & keyword frequencies...", icon: Target },
  { id: 4, label: "Evaluating bullet metrics & action verbs...", icon: Layers },
  { id: 5, label: "Computing deterministic ATS compatibility score...", icon: Sparkles },
];

export function AnalyzingOverlay({ onComplete }: AnalyzingOverlayProps) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const intervals = [400, 500, 450, 450, 400];
    let step = 0;

    const advance = () => {
      if (step < STEPS.length - 1) {
        step++;
        setCurrentStep(step);
        setTimeout(advance, intervals[step] || 400);
      } else {
        setTimeout(() => {
          onComplete();
        }, 500);
      }
    };

    const timer = setTimeout(advance, intervals[0]);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D16]/90 backdrop-blur-md p-4"
    >
      <div className="w-full max-w-md rounded-2xl glass-panel-glow p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        {/* Top Glow Orb */}
        <div className="absolute -top-16 -left-16 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Title */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 animate-pulse">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">Analyzing Resume</h3>
            <p className="text-xs text-slate-400">Deterministic On-Device Intelligence</p>
          </div>
        </div>

        {/* Steps List */}
        <div className="space-y-3.5 my-6">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isDone = idx < currentStep;
            const isCurrent = idx === currentStep;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`flex items-center gap-3 p-2.5 rounded-xl border transition-all ${
                  isCurrent
                    ? "bg-indigo-950/40 border-cyan-500/40 text-cyan-300 shadow-sm shadow-cyan-500/10"
                    : isDone
                    ? "bg-surface-300/40 border-emerald-500/20 text-slate-300"
                    : "bg-surface-400/20 border-white/5 text-slate-600"
                }`}
              >
                <div className="shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : isCurrent ? (
                    <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-slate-700 flex items-center justify-center text-[10px] text-slate-600">
                      {idx + 1}
                    </div>
                  )}
                </div>

                <span className="text-xs sm:text-sm font-medium leading-tight">
                  {step.label}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-surface-300 rounded-full h-1.5 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 via-blue-400 to-cyan-400"
            initial={{ width: "0%" }}
            animate={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
