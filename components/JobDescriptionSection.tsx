"use client";

import React from "react";
import { Briefcase, ClipboardPaste, Trash2, Sparkles } from "lucide-react";
import { DEMO_SAMPLES } from "@/lib/analyzer/demoData";

interface JobDescriptionSectionProps {
  jobDescriptionText: string;
  onChange: (text: string) => void;
  onClear: () => void;
  onSelectSampleRole: (sampleId: string) => void;
}

export function JobDescriptionSection({
  jobDescriptionText,
  onChange,
  onClear,
  onSelectSampleRole,
}: JobDescriptionSectionProps) {
  const charCount = jobDescriptionText.length;
  const wordCount = jobDescriptionText.split(/\s+/).filter(Boolean).length;

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) onChange(text);
    } catch (e) {
      console.error("Clipboard paste error:", e);
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <Briefcase className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white tracking-tight">2. Target Job Description</h2>
            <p className="text-xs text-slate-400">Paste job requirements or choose a template</p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handlePaste}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-100 hover:bg-surface-50 text-slate-300 hover:text-white border border-white/10 text-xs transition-all"
            title="Paste from clipboard"
          >
            <ClipboardPaste className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Paste</span>
          </button>
          {jobDescriptionText && (
            <button
              onClick={onClear}
              className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs transition-all"
              title="Clear job description"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Role Quick Selector */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-2 text-xs">
        <span className="text-slate-500 flex items-center gap-1 shrink-0">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          Preset Roles:
        </span>
        {DEMO_SAMPLES.map((sample) => (
          <button
            key={sample.id}
            onClick={() => onSelectSampleRole(sample.id)}
            className="px-2.5 py-1 rounded-md bg-surface-200 hover:bg-indigo-600/30 border border-white/5 hover:border-indigo-500/30 text-slate-300 hover:text-white shrink-0 transition-all font-medium"
          >
            {sample.name.split("(")[0].trim()}
          </button>
        ))}
      </div>

      {/* Textarea */}
      <div className="flex-1 flex flex-col justify-between">
        <textarea
          value={jobDescriptionText}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste the target job description here... (Include responsibilities, required technical skills, qualifications, and role summary)"
          className="w-full h-48 sm:h-56 rounded-xl bg-surface-300/60 border border-white/10 p-3.5 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 focus:bg-surface-300/90 resize-none font-sans leading-relaxed transition-all"
        />

        <div className="mt-3 flex items-center justify-between text-xs text-slate-400 px-1">
          <div className="flex items-center gap-3">
            <span>{wordCount} words</span>
            <span>•</span>
            <span>{charCount} characters</span>
          </div>
          <span className={wordCount >= 30 ? "text-emerald-400" : "text-amber-400/80"}>
            {wordCount >= 30 ? "✓ Sufficient detail" : "Recommend 40+ words"}
          </span>
        </div>
      </div>
    </div>
  );
}
