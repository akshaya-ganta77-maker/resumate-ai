import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ResuMate AI — Intelligent Resume Analyzer & Job Matcher",
  description: "Analyze your resume against any job description, discover missing skills, and optimize your ATS match score with local AI intelligence.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#090D16] text-slate-100 antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
        {children}
      </body>
    </html>
  );
}
