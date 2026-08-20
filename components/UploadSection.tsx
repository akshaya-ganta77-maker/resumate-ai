"use client";

import React, { useState, useRef, ChangeEvent, DragEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Trash2, RefreshCw, Eye, EyeOff, Loader2 } from "lucide-react";
import { formatFileSize } from "@/lib/utils";
import { extractPdfText } from "@/lib/pdf/pdfExtractor";

interface UploadSectionProps {
  resumeText: string;
  resumeFileName: string;
  onTextExtracted: (text: string, fileName: string) => void;
  onClear: () => void;
}

export function UploadSection({
  resumeText,
  resumeFileName,
  onTextExtracted,
  onClear,
}: UploadSectionProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [activeTab, setActiveTab] = useState<"upload" | "paste">("upload");
  const [manualText, setManualText] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setError(null);

    // Validate type
    if (file.type !== "application/pdf" && !file.name.endsWith(".pdf")) {
      setError("Please upload a valid PDF document (.pdf).");
      return;
    }

    // Validate size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      setError("File size exceeds 10MB limit. Please upload a smaller PDF.");
      return;
    }

    setIsExtracting(true);
    try {
      const text = await extractPdfText(file);
      if (!text || text.trim().length < 50) {
        throw new Error("Unable to extract sufficient text. Please ensure the PDF is not an image scan.");
      }
      onTextExtracted(text, file.name);
      setManualText(text);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to parse PDF file. You can paste your resume text manually using the 'Paste Text' tab.");
    } finally {
      setIsExtracting(false);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleManualApply = () => {
    if (!manualText.trim()) {
      setError("Please enter or paste your resume text.");
      return;
    }
    setError(null);
    onTextExtracted(manualText, "Pasted_Resume_Text.txt");
  };

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white tracking-tight">1. Your Resume</h2>
            <p className="text-xs text-slate-400">Upload PDF or paste content</p>
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="flex items-center bg-surface-200/80 p-0.5 rounded-lg border border-white/5 text-xs">
          <button
            onClick={() => setActiveTab("upload")}
            className={`px-3 py-1 rounded-md transition-all font-medium ${
              activeTab === "upload"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            PDF Upload
          </button>
          <button
            onClick={() => setActiveTab("paste")}
            className={`px-3 py-1 rounded-md transition-all font-medium ${
              activeTab === "paste"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Paste Text
          </button>
        </div>
      </div>

      {/* Upload Mode */}
      {activeTab === "upload" ? (
        <div className="flex-1 flex flex-col justify-between">
          {!resumeText ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`flex-1 min-h-[220px] rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center p-6 text-center cursor-pointer relative group ${
                isDragging
                  ? "border-cyan-400 bg-cyan-950/20 scale-[0.99]"
                  : "border-white/10 hover:border-indigo-500/50 bg-surface-300/40 hover:bg-surface-300/60"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={handleFileInput}
              />

              {isExtracting ? (
                <div className="flex flex-col items-center gap-3">
                  <Loader2 className="w-10 h-10 text-cyan-400 animate-spin" />
                  <p className="text-sm font-medium text-slate-200">Extracting PDF text locally...</p>
                  <p className="text-xs text-slate-400">Parsing structure with on-device intelligence</p>
                </div>
              ) : (
                <>
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 group-hover:bg-indigo-500/20 transition-all">
                    <UploadCloud className="w-7 h-7" />
                  </div>
                  <h3 className="text-sm sm:text-base font-medium text-white mb-1">
                    Drop your resume here
                  </h3>
                  <p className="text-xs text-slate-400 mb-4">
                    PDF files up to 10MB • 100% processed on-device
                  </p>
                  <button
                    type="button"
                    className="px-4 py-2 rounded-lg bg-surface-100 hover:bg-surface-50 border border-white/10 text-slate-200 hover:text-white text-xs font-medium transition-all shadow-sm"
                  >
                    Browse PDF File
                  </button>
                </>
              )}
            </div>
          ) : (
            /* Uploaded State */
            <div className="flex-1 flex flex-col justify-between">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 mb-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                          ✓ Resume Ready
                        </span>
                      </div>
                      <p className="text-sm font-medium text-white truncate max-w-[200px] sm:max-w-[280px]">
                        {resumeFileName}
                      </p>
                      <p className="text-xs text-slate-400">
                        {resumeText.split(/\s+/).filter(Boolean).length} words extracted
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setShowPreview(!showPreview)}
                      className="p-2 rounded-lg bg-surface-100 hover:bg-surface-50 text-slate-300 hover:text-white border border-white/10 text-xs transition-all"
                      title={showPreview ? "Hide Preview" : "Show Extracted Text"}
                    >
                      {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="p-2 rounded-lg bg-surface-100 hover:bg-surface-50 text-slate-300 hover:text-white border border-white/10 text-xs transition-all"
                      title="Replace File"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                    <button
                      onClick={onClear}
                      className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs transition-all"
                      title="Remove Resume"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Extracted Text Preview Collapse */}
                <AnimatePresence>
                  {showPreview && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 pt-3 border-t border-emerald-500/20 overflow-hidden"
                    >
                      <div className="max-h-48 overflow-y-auto rounded-lg bg-surface-300/80 p-3 text-xs text-slate-300 font-mono leading-relaxed whitespace-pre-wrap border border-white/5">
                        {resumeText}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <div className="text-xs text-slate-400 flex items-center justify-between px-1">
                <span>Status: Parsed locally</span>
                <button
                  onClick={() => setShowPreview(!showPreview)}
                  className="text-cyan-400 hover:underline"
                >
                  {showPreview ? "Hide text preview" : "View extracted text"}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Manual Paste Mode */
        <div className="flex-1 flex flex-col justify-between">
          <textarea
            value={manualText}
            onChange={(e) => setManualText(e.target.value)}
            placeholder="Paste your full resume text here (including contact info, experience, skills, and projects)..."
            className="w-full h-44 rounded-xl bg-surface-300/70 border border-white/10 p-3 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50 resize-none font-mono"
          />
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              {manualText.split(/\s+/).filter(Boolean).length} words
            </span>
            <button
              onClick={handleManualApply}
              disabled={!manualText.trim()}
              className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-medium transition-all"
            >
              Use This Resume
            </button>
          </div>
        </div>
      )}

      {/* Error display */}
      {error && (
        <div className="mt-3 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-start gap-2 text-xs text-rose-300">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
