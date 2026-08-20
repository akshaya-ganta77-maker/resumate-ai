"use client";

import React from "react";
import { ShieldCheck, Sparkles, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/5 bg-[#070A11] py-8 text-center text-xs text-slate-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Sparkles className="w-3 h-3 text-cyan-400" />
          </div>
          <span className="font-semibold text-slate-300">ResuMate AI</span>
          <span>• Deterministic Resume Intelligence</span>
        </div>

        <div className="flex items-center gap-2 text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Local-first architecture. Your resume never leaves your browser.</span>
        </div>

        <div className="text-slate-500">
          Version 1.0
        </div>
      </div>
    </footer>
  );
}
