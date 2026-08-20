"use client";

import React from "react";
import { CheckCircle2, AlertCircle, HelpCircle, FileCheck, Layers } from "lucide-react";
import { SectionAnalysisResult, QualityAuditItem } from "@/lib/analyzer/types";

interface ResumeQualitySectionProps {
  sections: SectionAnalysisResult[];
  qualityAudit: QualityAuditItem[];
}

export function ResumeQualitySection({
  sections,
  qualityAudit,
}: ResumeQualitySectionProps) {
  const getStatusBadge = (status: SectionAnalysisResult["status"]) => {
    if (status === "Strong") {
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
    }
    if (status === "Good") {
      return "bg-cyan-500/10 text-cyan-400 border-cyan-500/30";
    }
    if (status === "Needs Attention") {
      return "bg-amber-500/10 text-amber-400 border-amber-500/30";
    }
    return "bg-rose-500/10 text-rose-400 border-rose-500/30";
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 mb-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <FileCheck className="w-4 h-4" />
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Resume Section & Quality Audit
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-400">
          Checking your resume structure, ATS standard headings, formatting indicators, and essential credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Section Breakdown (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Section Taxonomy Health
          </h4>

          {sections.map((section) => (
            <div
              key={section.name}
              className="p-3.5 rounded-2xl bg-surface-200/50 border border-white/5 flex items-start justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    {section.name}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {section.feedback}
                </p>
              </div>

              <span
                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border shrink-0 ${getStatusBadge(
                  section.status
                )}`}
              >
                {section.status}
              </span>
            </div>
          ))}
        </div>

        {/* Quality Checklist (5 cols) */}
        <div className="lg:col-span-5 bg-surface-200/40 rounded-2xl border border-white/5 p-5">
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center justify-between">
            <span>ATS Quality Checklist</span>
            <span className="text-cyan-400">
              {qualityAudit.filter((q) => q.passed).length}/{qualityAudit.length} Passed
            </span>
          </h4>

          <div className="space-y-3">
            {qualityAudit.map((item) => (
              <div key={item.id} className="flex items-start gap-2.5 text-xs">
                <div className="mt-0.5 shrink-0">
                  {item.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-amber-400" />
                  )}
                </div>
                <div>
                  <p className={`font-medium ${item.passed ? "text-slate-200" : "text-amber-200"}`}>
                    {item.label}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {item.feedback}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
