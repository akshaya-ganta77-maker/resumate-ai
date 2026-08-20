"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, PlayCircle, RotateCcw, CheckCircle2, AlertCircle, FileText, Briefcase } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { UploadSection } from "@/components/UploadSection";
import { JobDescriptionSection } from "@/components/JobDescriptionSection";
import { AnalyzingOverlay } from "@/components/AnalyzingOverlay";
import { ScoreCard } from "@/components/ScoreCard";
import { SkillsMatchSection } from "@/components/SkillsMatchSection";
import { KeywordsSection } from "@/components/KeywordsSection";
import { RecommendationsSection } from "@/components/RecommendationsSection";
import { ResumeQualitySection } from "@/components/ResumeQualitySection";
import { Footer } from "@/components/Footer";

import { analyzeResumeLocally, ResumeAnalysisResult } from "@/lib/analyzer";
import { DEMO_SAMPLES } from "@/lib/analyzer/demoData";

export default function Home() {
  const [resumeText, setResumeText] = useState("");
  const [resumeFileName, setResumeFileName] = useState("");
  const [jobDescriptionText, setJobDescriptionText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysisResult | null>(null);

  const workspaceRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Load Demo Data
  const handleTryDemo = (sampleId = "fullstack-developer") => {
    const sample = DEMO_SAMPLES.find((s) => s.id === sampleId) || DEMO_SAMPLES[0];
    setResumeText(sample.resumeText);
    setResumeFileName(sample.resumeFileName);
    setJobDescriptionText(sample.jobDescriptionText);
    setAnalysisResult(null);

    // Scroll to workspace
    setTimeout(() => {
      workspaceRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleSelectSampleRole = (sampleId: string) => {
    const sample = DEMO_SAMPLES.find((s) => s.id === sampleId);
    if (sample) {
      setJobDescriptionText(sample.jobDescriptionText);
    }
  };

  const handleStartAnalysis = () => {
    if (!resumeText.trim() || !jobDescriptionText.trim()) return;
    setIsAnalyzing(true);
  };

  const handleAnalysisCompleted = () => {
    const result = analyzeResumeLocally({
      resumeText,
      jobDescriptionText,
    });
    setAnalysisResult(result);
    setIsAnalyzing(false);

    // Smooth scroll to results
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  const handleReset = () => {
    setResumeText("");
    setResumeFileName("");
    setJobDescriptionText("");
    setAnalysisResult(null);
    workspaceRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const isReadyToAnalyze = resumeText.trim().length > 30 && jobDescriptionText.trim().length > 30;

  return (
    <div className="min-h-screen flex flex-col bg-[#090D16] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Navbar */}
      <Navbar
        onTryDemo={() => handleTryDemo()}
        onReset={handleReset}
        hasResults={Boolean(analysisResult)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Hero Section */}
        <Hero onScrollToWorkspace={() => workspaceRef.current?.scrollIntoView({ behavior: "smooth" })} />

        {/* Input Workspace */}
        <section ref={workspaceRef} className="pt-4 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* 1. Resume Upload */}
            <UploadSection
              resumeText={resumeText}
              resumeFileName={resumeFileName}
              onTextExtracted={(text, fileName) => {
                setResumeText(text);
                setResumeFileName(fileName);
              }}
              onClear={() => {
                setResumeText("");
                setResumeFileName("");
              }}
            />

            {/* 2. Job Description Input */}
            <JobDescriptionSection
              jobDescriptionText={jobDescriptionText}
              onChange={setJobDescriptionText}
              onClear={() => setJobDescriptionText("")}
              onSelectSampleRole={handleSelectSampleRole}
            />
          </div>

          {/* Action Bar & CTA */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            <button
              onClick={handleStartAnalysis}
              disabled={!isReadyToAnalyze || isAnalyzing}
              className={`relative group px-8 py-4 rounded-2xl font-bold text-base transition-all duration-300 shadow-xl flex items-center justify-center gap-3 ${
                isReadyToAnalyze
                  ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:via-indigo-500 hover:to-cyan-400 text-white shadow-indigo-500/25 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  : "bg-surface-200 border border-white/5 text-slate-500 cursor-not-allowed"
              }`}
            >
              <Sparkles className={`w-5 h-5 ${isReadyToAnalyze ? "text-cyan-300 animate-pulse" : "text-slate-600"}`} />
              <span>Analyze Resume</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            {!resumeText && !jobDescriptionText && (
              <button
                onClick={() => handleTryDemo()}
                className="px-5 py-3 rounded-2xl bg-surface-200/80 hover:bg-surface-100 border border-white/5 hover:border-white/10 text-slate-300 hover:text-white text-xs sm:text-sm font-medium transition-all flex items-center gap-2"
              >
                <PlayCircle className="w-4 h-4 text-indigo-400" />
                <span>Load Sample Data (Try Demo)</span>
              </button>
            )}
          </div>

          {!isReadyToAnalyze && (
            <p className="text-center text-xs text-slate-500 mt-3">
              {!resumeText && !jobDescriptionText
                ? "Upload a resume PDF and paste a job description (or click 'Try Demo') to unlock analysis."
                : !resumeText
                ? "Please upload or paste your resume."
                : "Please paste the target job description."}
            </p>
          )}
        </section>

        {/* Animated Loading Overlay */}
        <AnimatePresence>
          {isAnalyzing && (
            <AnalyzingOverlay onComplete={handleAnalysisCompleted} />
          )}
        </AnimatePresence>

        {/* Analysis Results View */}
        <AnimatePresence>
          {analysisResult && (
            <motion.section
              ref={resultsRef}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="pt-8 pb-16 border-t border-white/10"
            >
              {/* Overall Score Radial & Breakdown */}
              <ScoreCard result={analysisResult} />

              {/* Skills Match Matrix */}
              <SkillsMatchSection
                matchedSkills={analysisResult.matchedSkills}
                missingSkills={analysisResult.missingSkills}
                allDetectedSkills={analysisResult.allDetectedResumeSkills}
              />

              {/* Keyword & Frequency Analysis */}
              <KeywordsSection
                foundKeywords={analysisResult.foundKeywords}
                missingKeywords={analysisResult.missingKeywords}
              />

              {/* Actionable Recommendations */}
              <RecommendationsSection
                recommendations={analysisResult.recommendations}
              />

              {/* Section Health & Quality Checklist */}
              <ResumeQualitySection
                sections={analysisResult.sections}
                qualityAudit={analysisResult.qualityAudit}
              />

              {/* Bottom Re-run Toolbar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-surface-200/60 border border-white/5 mt-8">
                <div>
                  <h4 className="text-sm font-bold text-white">Want to adjust your resume and re-test?</h4>
                  <p className="text-xs text-slate-400">Edit the input above and re-run for instant score recalculation.</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => workspaceRef.current?.scrollIntoView({ behavior: "smooth" })}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 transition-all"
                  >
                    Edit & Re-Analyze
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 rounded-xl bg-surface-100 hover:bg-surface-50 text-slate-300 hover:text-white border border-white/10 text-xs font-semibold transition-all"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
