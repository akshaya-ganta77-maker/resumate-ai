# ResuMate AI — Intelligent Resume Analyzer & Job Matcher

> **Turn your resume into your unfair advantage.**

ResuMate AI is a production-quality, local-first web application designed to help students, new graduates, and developers analyze their resumes against any job description, uncover missing skills, and maximize their ATS match score.

Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## ⚡ Key Highlights

- **100% Local & Private**: Runs entirely on-device in the browser. Resumes and job descriptions are never sent to external servers or paid third-party APIs.
- **Zero API Key Requirement**: Uses a deterministic rule-based NLP and heuristic engine covering 400+ technical skills, taxonomy mapping, keyword extraction, and weighted ATS scoring.
- **Client-Side PDF Extraction**: Fast in-browser text extraction with formatting preservation.
- **1-Click "Try Demo"**: Instantly load realistic sample resumes (Full-Stack Engineer, Data Science / AI) and real job postings to test without uploading files.
- **Transparent Scoring Rubric**:
  $$\text{Overall Score} = 30\%\text{ Skills} + 25\%\text{ Keywords} + 20\%\text{ Experience} + 15\%\text{ Completeness} + 10\%\text{ Quality}$$
- **Actionable Feedback**: Ranked recommendations (HIGH, MEDIUM, LOW impact) with one-click copyable bullet point templates.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, React 18, TypeScript)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with a dark-first SaaS design system
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & [Canvas-Confetti](https://github.com/catdad/canvas-confetti)
- **Icons**: [Lucide React](https://lucide.dev/)
- **PDF Extraction**: [PDF.js](https://mozilla.github.io/pdf.js/) (`pdfjs-dist`) with fallback text decoders

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18 or newer) installed.

### Installation

```bash
# Clone or navigate to the project directory
cd resumate-ai

# Install dependencies
npm install
```

### Running Locally

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to explore the application!

### Production Build

```bash
npm run build
npm run start
```

---

## 📊 How the Analysis Engine Works

1. **Resume Structure Parser**: Scans contact headers (email, phone, LinkedIn, GitHub, portfolio), sections (Summary, Experience, Projects, Education, Skills, Certifications), and calculates word and bullet point statistics.
2. **Skill Matrix Detector**: Matches against a database of 400+ tech skills categorized by Languages, Frontend, Backend, Databases, Cloud & DevOps, and AI/Data.
3. **Keyword Frequency Analyzer**: Extracts TF-IDF and N-gram keywords from the job description and highlights matched vs missing terminology.
4. **Experience & Metrics Evaluator**: Detects leadership action verbs (*Architected, Spearheaded, Optimized*) and quantifiable impact metrics (%, $, numbers).
5. **Actionable Recommendations**: Generates tailored advice and copyable bullet suggestions based on detected gaps.

---

## 📁 Project Structure

```
resumate-ai/
├── app/
│   ├── globals.css           # Global theme, glassmorphism, and animations
│   ├── layout.tsx            # App root layout and metadata
│   └── page.tsx              # Single-page ResuMate AI studio
├── components/
│   ├── Navbar.tsx            # Sticky glass header with demo & reset triggers
│   ├── Hero.tsx              # SaaS hero banner
│   ├── UploadSection.tsx     # PDF drag-and-drop & browser text extraction
│   ├── JobDescriptionSection.tsx # Job textarea with role presets
│   ├── AnalyzingOverlay.tsx  # Multi-step animated loading process
│   ├── ScoreCard.tsx         # Radial score gauge & 4 breakdown cards
│   ├── SkillsMatchSection.tsx# Interactive matched vs missing skills matrix
│   ├── KeywordsSection.tsx   # Frequency-weighted keywords table
│   ├── RecommendationsSection.tsx # Actionable bullet suggestions
│   ├── ResumeQualitySection.tsx # 12-point quality checklist & section audit
│   └── Footer.tsx            # Privacy guarantee footer
├── lib/
│   ├── analyzer/
│   │   ├── index.ts          # Coordinator & analysis orchestrator
│   │   ├── parser.ts         # Section segmentation & heuristic parser
│   │   ├── keywordExtractor.ts # N-gram and keyword comparator
│   │   ├── scoring.ts        # Weighted deterministic ATS algorithm
│   │   ├── recommendations.ts# Prioritized improvement suggestions
│   │   ├── demoData.ts       # Sample resumes & job postings
│   │   └── types.ts          # TypeScript interfaces
│   ├── skills/
│   │   └── skillDatabase.ts  # 400+ skill taxonomy with synonyms
│   ├── pdf/
│   │   └── pdfExtractor.ts   # Client-side PDF text extraction
│   └── utils.ts              # Helper utilities
└── README.md
```

---

## 🔒 Privacy & Security

ResuMate AI processes all resumes and text entirely client-side. No resume data is stored remotely or transmitted over the network.
