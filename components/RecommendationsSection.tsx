"use client";

import React, { useState } from "react";
import { Lightbulb, Sparkles, Copy, Check, ChevronRight, AlertCircle, ArrowUpRight } from "lucide-react";
import { RecommendationItem } from "@/lib/analyzer/types";

interface RecommendationsSectionProps {
  recommendations: RecommendationItem[];
}

export function RecommendationsSection({
  recommendations,
}: RecommendationsSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getImpactBadge = (impact: RecommendationItem["impact"]) => {
    if (impact === "HIGH") {
      return {
        text: "HIGH IMPACT",
        bg: "bg-rose-500/10 text-rose-300 border-rose-500/30",
        dot: "bg-rose-400",
      };
    }
    if (impact === "MEDIUM") {
      return {
        text: "MEDIUM IMPACT",
        bg: "bg-amber-500/10 text-amber-300 border-amber-500/30",
        dot: "bg-amber-400",
      };
    }
    return {
      text: "LOW IMPACT",
      bg: "bg-blue-500/10 text-blue-300 border-blue-500/30",
      dot: "bg-blue-400",
    };
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 mb-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Lightbulb className="w-4 h-4" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Actionable Recommendations
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-400">
          Ranked improvements tailored to your resume gaps to maximize ATS scoring and recruiter engagement.
        </p>
      </div>

      {/* Recommendations Cards */}
      <div className="space-y-4">
        {recommendations.map((rec, index) => {
          const impact = getImpactBadge(rec.impact);
          const isCopied = copiedId === rec.id;

          return (
            <div
              key={rec.id}
              className="rounded-2xl bg-surface-200/50 hover:bg-surface-200/80 border border-white/5 p-5 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-surface-300 border border-white/10 text-xs font-bold text-slate-300 flex items-center justify-center">
                    {index + 1}
                  </span>
                  <h4 className="text-sm sm:text-base font-semibold text-white">
                    {rec.title}
                  </h4>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-surface-300 text-slate-400 font-medium border border-white/5">
                    {rec.category}
                  </span>
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 ${impact.bg}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${impact.dot}`} />
                    {impact.text}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                {rec.description}
              </p>

              {/* Action */}
              <div className="p-3 rounded-xl bg-surface-300/60 border border-white/5 mb-3 text-xs text-slate-300 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Recommended Action:</strong> {rec.suggestedAction}
                </div>
              </div>

              {/* Example Bullet Point with Copy */}
              {rec.exampleBullet && (
                <div className="rounded-xl bg-surface-400/90 border border-white/10 p-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      Suggested Resume Bullet Template:
                    </span>
                    <button
                      onClick={() => handleCopy(rec.id, rec.exampleBullet!)}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600/80 hover:bg-indigo-500 text-xs font-medium text-white transition-all shadow-sm"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? "Copied to Clipboard" : "Copy Bullet"}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-200 font-mono leading-relaxed bg-surface-300/90 p-2.5 rounded-lg border border-white/5 select-all">
                    {rec.exampleBullet}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
