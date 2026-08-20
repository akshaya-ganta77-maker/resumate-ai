"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Award, Zap, Target, BookOpen, Layers, CheckCircle2, AlertTriangle } from "lucide-react";
import confetti from "canvas-confetti";
import { ResumeAnalysisResult } from "@/lib/analyzer/types";

interface ScoreCardProps {
  result: ResumeAnalysisResult;
}

export function ScoreCard({ result }: ScoreCardProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    // Score counter animation
    const duration = 1200;
    const steps = 40;
    const stepDuration = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const current = Math.min(Math.round((step / steps) * result.overallScore), result.overallScore);
      setAnimatedScore(current);

      if (step >= steps) {
        clearInterval(timer);
        if (result.overallScore >= 75) {
          try {
            confetti({
              particleCount: 50,
              spread: 60,
              origin: { y: 0.6 },
              colors: ["#38BDF8", "#6366F1", "#10B981", "#06B6D4"],
            });
          } catch (e) {
            // ignore
          }
        }
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [result.overallScore]);

  // Color scheme based on score
  const getScoreTheme = (score: number) => {
    if (score >= 90) {
      return {
        text: "text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/30",
        stroke: "#10B981",
        badgeBg: "bg-emerald-950/80 text-emerald-300 border-emerald-500/40",
      };
    }
    if (score >= 75) {
      return {
        text: "text-cyan-400",
        bg: "bg-cyan-500/10",
        border: "border-cyan-500/30",
        stroke: "#06B6D4",
        badgeBg: "bg-cyan-950/80 text-cyan-300 border-cyan-500/40",
      };
    }
    if (score >= 60) {
      return {
        text: "text-amber-400",
        bg: "bg-amber-500/10",
        border: "border-amber-500/30",
        stroke: "#F59E0B",
        badgeBg: "bg-amber-950/80 text-amber-300 border-amber-500/40",
      };
    }
    return {
      text: "text-rose-400",
      bg: "bg-rose-500/10",
      border: "border-rose-500/30",
      stroke: "#F43F5E",
      badgeBg: "bg-rose-950/80 text-rose-300 border-rose-500/40",
    };
  };

  const theme = getScoreTheme(result.overallScore);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 relative overflow-hidden mb-8">
      {/* Background glow */}
      <div className="absolute top-0 right-1/3 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Target Title & Candidate Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
              Target Role Alignment
            </span>
            {result.candidateName && (
              <span className="text-xs text-slate-400">• Candidate: {result.candidateName}</span>
            )}
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {result.targetJobTitle}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className={`px-3.5 py-1.5 rounded-full border text-xs font-bold tracking-wide uppercase shadow-sm ${theme.badgeBg}`}>
            {result.matchLevel}
          </div>
        </div>
      </div>

      {/* Hero Score + Breakdown Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Main Circular Score Gauge */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center text-center p-4 bg-surface-200/40 rounded-2xl border border-white/5">
          <div className="relative w-44 h-44 flex items-center justify-center">
            {/* SVG Progress Circle */}
            <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
              {/* Background circle */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                className="stroke-slate-800"
                strokeWidth="12"
                fill="transparent"
              />
              {/* Animated Progress circle */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke={theme.stroke}
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-300 ease-out"
              />
            </svg>

            {/* Score Content in Center */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className={`text-4xl sm:text-5xl font-extrabold tracking-tight ${theme.text}`}>
                {animatedScore}
              </span>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
                out of 100
              </span>
            </div>
          </div>

          <p className="mt-3 text-sm font-semibold text-white">Overall ATS Match Score</p>
          <p className="text-xs text-slate-400 max-w-[220px] mt-0.5">
            Calculated via transparent weighted rubric across skills, keywords & experience.
          </p>
        </div>

        {/* 4 Breakdown Metric Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* 1. Skills Match */}
          <div className="glass-card rounded-2xl p-4 border border-white/5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Target className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-semibold text-slate-200">Skills Match</span>
              </div>
              <span className="text-sm font-bold text-blue-400">{result.skillsMatchScore}%</span>
            </div>
            {/* Progress */}
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden my-2">
              <div
                className="h-full bg-blue-400 rounded-full transition-all duration-1000"
                style={{ width: `${result.skillsMatchScore}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400">
              {result.matchedSkills.length} matched out of {result.matchedSkills.length + result.missingSkills.length} required skills
            </p>
          </div>

          {/* 2. Keyword Match */}
          <div className="glass-card rounded-2xl p-4 border border-white/5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Zap className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-semibold text-slate-200">Keyword Match</span>
              </div>
              <span className="text-sm font-bold text-cyan-400">{result.keywordMatchScore}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden my-2">
              <div
                className="h-full bg-cyan-400 rounded-full transition-all duration-1000"
                style={{ width: `${result.keywordMatchScore}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400">
              {result.foundKeywords.length} critical keywords aligned with the job description
            </p>
          </div>

          {/* 3. Experience Relevance */}
          <div className="glass-card rounded-2xl p-4 border border-white/5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Layers className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-semibold text-slate-200">Experience Relevance</span>
              </div>
              <span className="text-sm font-bold text-indigo-400">{result.experienceRelevanceScore}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden my-2">
              <div
                className="h-full bg-indigo-400 rounded-full transition-all duration-1000"
                style={{ width: `${result.experienceRelevanceScore}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400">
              {result.actionVerbCount} action verbs & {result.metricCount} quantifiable metrics detected
            </p>
          </div>

          {/* 4. Resume Completeness */}
          <div className="glass-card rounded-2xl p-4 border border-white/5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <BookOpen className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-semibold text-slate-200">Resume Completeness</span>
              </div>
              <span className="text-sm font-bold text-emerald-400">{result.sectionCompletenessScore}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden my-2">
              <div
                className="h-full bg-emerald-400 rounded-full transition-all duration-1000"
                style={{ width: `${result.sectionCompletenessScore}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400">
              {result.sections.filter(s => s.status === "Strong" || s.status === "Good").length} of {result.sections.length} core sections well-structured
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
