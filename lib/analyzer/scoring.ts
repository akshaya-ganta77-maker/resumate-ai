import { SkillMatchResult, SectionAnalysisResult, QualityAuditItem, KeywordItem } from "./types";
import { ParsedResume } from "./parser";

export interface ScoreCalculationResult {
  overallScore: number;
  skillsMatchScore: number;
  keywordMatchScore: number;
  experienceRelevanceScore: number;
  sectionCompletenessScore: number;
  resumeQualityScore: number;
  matchLevel: "Excellent Match" | "Strong Match" | "Moderate Match" | "Needs Improvement" | "Major Improvements Needed";
}

/**
 * Transparent Deterministic Scoring Algorithm:
 * Overall Score = (30% Skills Match) + (25% Keyword Match) + (20% Experience Relevance) + (15% Section Completeness) + (10% Resume Quality)
 */
export function calculateScores(
  matchedSkills: SkillMatchResult[],
  missingSkills: SkillMatchResult[],
  allResumeSkills: SkillMatchResult[],
  foundKeywords: KeywordItem[],
  missingKeywords: KeywordItem[],
  sections: SectionAnalysisResult[],
  qualityAudit: QualityAuditItem[],
  parsedResume: ParsedResume
): ScoreCalculationResult {
  // 1. Skills Match Score (0 - 100)
  const totalJobSkills = matchedSkills.length + missingSkills.length;
  let skillsMatchScore = 0;
  if (totalJobSkills > 0) {
    const rawRatio = matchedSkills.length / totalJobSkills;
    skillsMatchScore = Math.round(rawRatio * 100);
  } else if (allResumeSkills.length > 0) {
    // If job didn't specify distinct skills, grade on general technical density
    skillsMatchScore = Math.min(100, Math.round((allResumeSkills.length / 8) * 100));
  } else {
    skillsMatchScore = 20;
  }

  // 2. Keyword Match Score (0 - 100)
  const totalKeywords = foundKeywords.length + missingKeywords.length;
  let keywordMatchScore = 0;
  if (totalKeywords > 0) {
    const rawKeywordRatio = foundKeywords.length / totalKeywords;
    keywordMatchScore = Math.round(rawKeywordRatio * 100);
  } else {
    keywordMatchScore = 50;
  }

  // 3. Experience & Project Relevance Score (0 - 100)
  let experienceRelevanceScore = 0;
  let expPoints = 0;
  if (parsedResume.sections.experience.found) expPoints += 35;
  if (parsedResume.sections.projects.found) expPoints += 35;
  if (parsedResume.stats.actionVerbCount >= 4) expPoints += 15;
  if (parsedResume.stats.metricCount >= 2) expPoints += 15;
  experienceRelevanceScore = Math.min(100, expPoints);

  // 4. Section Completeness Score (0 - 100)
  let sectionPoints = 0;
  for (const s of sections) {
    if (s.status === "Strong") sectionPoints += 100 / sections.length;
    else if (s.status === "Good") sectionPoints += (100 / sections.length) * 0.75;
    else if (s.status === "Needs Attention") sectionPoints += (100 / sections.length) * 0.35;
  }
  const sectionCompletenessScore = Math.min(100, Math.round(sectionPoints));

  // 5. Resume Quality Score (0 - 100)
  const passedAudits = qualityAudit.filter(q => q.passed).length;
  const resumeQualityScore = Math.round((passedAudits / qualityAudit.length) * 100);

  // Overall Weighted ATS Score
  const weightedScore =
    skillsMatchScore * 0.30 +
    keywordMatchScore * 0.25 +
    experienceRelevanceScore * 0.20 +
    sectionCompletenessScore * 0.15 +
    resumeQualityScore * 0.10;

  const overallScore = Math.min(100, Math.max(10, Math.round(weightedScore)));

  // Categorize Match Level
  let matchLevel: ScoreCalculationResult["matchLevel"] = "Needs Improvement";
  if (overallScore >= 90) {
    matchLevel = "Excellent Match";
  } else if (overallScore >= 75) {
    matchLevel = "Strong Match";
  } else if (overallScore >= 60) {
    matchLevel = "Moderate Match";
  } else if (overallScore >= 40) {
    matchLevel = "Needs Improvement";
  } else {
    matchLevel = "Major Improvements Needed";
  }

  return {
    overallScore,
    skillsMatchScore,
    keywordMatchScore,
    experienceRelevanceScore,
    sectionCompletenessScore,
    resumeQualityScore,
    matchLevel,
  };
}
