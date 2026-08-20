import { SkillDefinition } from "../skills/skillDatabase";

export interface SkillMatchResult {
  skill: SkillDefinition;
  foundInResume: boolean;
  foundInJob: boolean;
  resumeCount: number;
  jobCount: number;
  matchedAlias: string;
}

export interface KeywordItem {
  keyword: string;
  count: number;
  category: "Technical" | "Action Verb" | "Domain / Concept" | "General";
}

export interface SectionAnalysisResult {
  name: string;
  found: boolean;
  status: "Strong" | "Good" | "Needs Attention" | "Missing";
  feedback: string;
  details?: string[];
}

export interface RecommendationItem {
  id: string;
  title: string;
  description: string;
  impact: "HIGH" | "MEDIUM" | "LOW";
  category: "Skills" | "Keywords" | "Experience & Metrics" | "Structure";
  suggestedAction: string;
  exampleBullet?: string;
}

export interface QualityAuditItem {
  id: string;
  label: string;
  passed: boolean;
  feedback: string;
}

export interface ResumeAnalysisResult {
  id: string;
  timestamp: number;
  targetJobTitle: string;
  candidateName?: string;
  candidateEmail?: string;
  candidatePhone?: string;
  candidateLinks: { github?: string; linkedin?: string; portfolio?: string };

  // Overall & Breakdown Scores (0-100)
  overallScore: number;
  skillsMatchScore: number;
  keywordMatchScore: number;
  experienceRelevanceScore: number;
  sectionCompletenessScore: number;
  resumeQualityScore: number;

  matchLevel: "Excellent Match" | "Strong Match" | "Moderate Match" | "Needs Improvement" | "Major Improvements Needed";

  // Skills
  matchedSkills: SkillMatchResult[];
  missingSkills: SkillMatchResult[];
  allDetectedResumeSkills: SkillMatchResult[];

  // Keywords
  foundKeywords: KeywordItem[];
  missingKeywords: KeywordItem[];

  // Sections
  sections: SectionAnalysisResult[];

  // Recommendations & Quality
  recommendations: RecommendationItem[];
  qualityAudit: QualityAuditItem[];

  // Raw counts
  wordCount: { resume: number; job: number };
  bulletCount: number;
  metricCount: number;
  actionVerbCount: number;
}
