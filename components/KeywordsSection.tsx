"use client";

import React from "react";
import { Zap, Check, AlertCircle, Hash } from "lucide-react";
import { KeywordItem } from "@/lib/analyzer/types";

interface KeywordsSectionProps {
  foundKeywords: KeywordItem[];
  missingKeywords: KeywordItem[];
}

export function KeywordsSection({
  foundKeywords,
  missingKeywords,
}: KeywordsSectionProps) {
  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 mb-8">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <Zap className="w-5 h-5 text-cyan-400" />
          <span>Keyword & Terminology Analysis</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-400">
          ATS algorithms scan for precise technical keywords and action terminology present in the job posting.
        </p>
      </div>

      {/* Grid: Found vs Missing Keywords */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Keywords Found */}
        <div className="rounded-2xl bg-surface-200/50 border border-white/5 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                <Check className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-white">
                Keywords Found in Resume ({foundKeywords.length})
              </h4>
            </div>
            <span className="text-[11px] text-cyan-400 font-medium">Frequency</span>
          </div>

          {foundKeywords.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {foundKeywords.map((item) => (
                <div
                  key={item.keyword}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-surface-300/80 border border-white/5 text-xs text-slate-200"
                >
                  <div className="flex items-center gap-1.5 truncate">
                    <span className="text-slate-500">#</span>
                    <span className="font-medium capitalize truncate">{item.keyword}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 font-mono text-[11px] shrink-0 border border-cyan-500/20">
                    {item.count}×
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 italic">No job keywords matched yet.</p>
          )}
        </div>

        {/* Keywords Missing */}
        <div className="rounded-2xl bg-surface-200/50 border border-white/5 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <AlertCircle className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-white">
                Important Keywords Missing ({missingKeywords.length})
              </h4>
            </div>
            <span className="text-[11px] text-amber-400 font-medium">Job Mention</span>
          </div>

          {missingKeywords.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {missingKeywords.map((item) => (
                <div
                  key={item.keyword}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-amber-950/20 border border-amber-500/20 text-xs text-amber-200"
                >
                  <div className="flex items-center gap-1.5 truncate">
                    <span className="text-amber-500/60">#</span>
                    <span className="font-medium capitalize truncate">{item.keyword}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 font-mono text-[11px] shrink-0 border border-amber-500/20">
                    {item.count}× in JD
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-emerald-400/80 font-medium">
              ✓ All high-frequency job keywords are covered in your resume!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
