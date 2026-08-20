"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertTriangle, HelpCircle, X, Sparkles, Copy, Check } from "lucide-react";
import { SkillMatchResult } from "@/lib/analyzer/types";
import { SkillDefinition } from "@/lib/skills/skillDatabase";

interface SkillsMatchSectionProps {
  matchedSkills: SkillMatchResult[];
  missingSkills: SkillMatchResult[];
  allDetectedSkills: SkillMatchResult[];
}

export function SkillsMatchSection({
  matchedSkills,
  missingSkills,
  allDetectedSkills,
}: SkillsMatchSectionProps) {
  const [selectedSkill, setSelectedSkill] = useState<{ skill: SkillDefinition; matchType: "matched" | "missing" | "extra"; count?: number } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 mb-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Skill Match Matrix</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-surface-200 text-slate-400 font-normal">
              Click any skill for insights
            </span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Comparing skills detected in your resume with skills required by the job.
          </p>
        </div>
      </div>

      {/* Two Columns: Matched vs Missing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Matched Skills Column */}
        <div className="rounded-2xl bg-emerald-950/20 border border-emerald-500/20 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-white tracking-tight">
                Matched Skills ({matchedSkills.length})
              </h4>
            </div>
            <span className="text-[11px] text-emerald-400 font-medium bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
              Found in both
            </span>
          </div>

          {matchedSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {matchedSkills.map((item) => (
                <button
                  key={item.skill.name}
                  onClick={() => setSelectedSkill({ skill: item.skill, matchType: "matched", count: item.resumeCount })}
                  className="group flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-200/90 hover:bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-400 text-xs font-medium text-slate-200 hover:text-white transition-all shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
                  <span>{item.skill.name}</span>
                  {item.resumeCount > 1 && (
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded-md">
                      ×{item.resumeCount}
                    </span>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 italic">No exact skill matches detected from job requirements.</p>
          )}
        </div>

        {/* Missing Skills Column */}
        <div className="rounded-2xl bg-rose-950/20 border border-rose-500/20 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-rose-500/20 text-rose-400 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-white tracking-tight">
                Missing Skills ({missingSkills.length})
              </h4>
            </div>
            <span className="text-[11px] text-rose-400 font-medium bg-rose-500/10 px-2 py-0.5 rounded-md border border-rose-500/20">
              Required in Job
            </span>
          </div>

          {missingSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {missingSkills.map((item) => (
                <button
                  key={item.skill.name}
                  onClick={() => setSelectedSkill({ skill: item.skill, matchType: "missing", count: item.jobCount })}
                  className="group flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-950/30 hover:bg-rose-950/60 border border-rose-500/30 hover:border-rose-400 text-xs font-medium text-rose-200 hover:text-white transition-all shadow-sm"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400 group-hover:scale-110 transition-transform" />
                  <span>{item.skill.name}</span>
                  <span className="text-[10px] bg-rose-500/20 text-rose-300 px-1.5 py-0.2 rounded-md">
                    JD: ×{item.jobCount}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-xs text-emerald-400/80 font-medium">
              🎉 Outstanding! Your resume covers all key skills identified in the job posting.
            </p>
          )}
        </div>
      </div>

      {/* Additional Resume Skills Tag Cloud */}
      {allDetectedSkills.filter(s => !s.foundInJob).length > 0 && (
        <div className="mt-6 pt-5 border-t border-white/5">
          <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Other Skills Found on Your Resume ({allDetectedSkills.filter(s => !s.foundInJob).length})
          </h5>
          <div className="flex flex-wrap gap-1.5">
            {allDetectedSkills
              .filter(s => !s.foundInJob)
              .map((item) => (
                <button
                  key={item.skill.name}
                  onClick={() => setSelectedSkill({ skill: item.skill, matchType: "extra", count: item.resumeCount })}
                  className="px-2.5 py-1 rounded-lg bg-surface-300/80 hover:bg-surface-200 border border-white/5 text-[11px] text-slate-300 hover:text-white transition-all"
                >
                  {item.skill.name}
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Skill Detail Modal */}
      <AnimatePresence>
        {selectedSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="w-full max-w-lg rounded-2xl glass-panel-glow p-6 relative overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedSkill(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-surface-200 text-slate-400 hover:text-white hover:bg-surface-100 transition-all"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-base ${
                    selectedSkill.matchType === "matched"
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      : selectedSkill.matchType === "missing"
                      ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                      : "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                  }`}
                >
                  {selectedSkill.skill.name.slice(0, 2)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-lg font-bold text-white">{selectedSkill.skill.name}</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-surface-200 text-slate-300 border border-white/5">
                      {selectedSkill.skill.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {selectedSkill.matchType === "matched"
                      ? "✓ Found on resume and required by job"
                      : selectedSkill.matchType === "missing"
                      ? "⚠ Required in job posting but missing on resume"
                      : "Present on resume (bonus competency)"}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="p-3.5 rounded-xl bg-surface-300/60 border border-white/5 text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                {selectedSkill.skill.description}
              </div>

              {/* Recommendation Action Tip */}
              {selectedSkill.skill.recommendationTip && (
                <div className="p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 mb-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-300 mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    How to showcase this on your resume:
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedSkill.skill.recommendationTip}
                  </p>
                </div>
              )}

              {/* Example Bullet Template */}
              <div className="p-3 rounded-xl bg-surface-300/90 border border-white/10">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Copyable Bullet Point Template:
                  </span>
                  <button
                    onClick={() =>
                      handleCopy(
                        `• Engineered scalable backend services using ${selectedSkill.skill.name}, reducing response latency by 28% for 10,000+ daily requests.`
                      )
                    }
                    className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-600/80 hover:bg-indigo-500 text-[11px] text-white transition-all font-medium"
                  >
                    {copied ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <p className="text-xs text-slate-200 font-mono leading-relaxed bg-surface-400 p-2 rounded-lg border border-white/5">
                  • Engineered scalable backend services using {selectedSkill.skill.name}, reducing response latency by 28% for 10,000+ daily requests.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
