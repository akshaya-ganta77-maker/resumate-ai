import { ResumeAnalysisResult, SkillMatchResult } from "./types";
import { detectSkillsInText } from "../skills/skillDatabase";
import { compareKeywords } from "./keywordExtractor";
import { parseResume, evaluateSections, performQualityAudit } from "./parser";
import { calculateScores } from "./scoring";
import { generateRecommendations } from "./recommendations";

export interface AnalysisInput {
  resumeText: string;
  jobDescriptionText: string;
}

export function analyzeResumeLocally(input: AnalysisInput): ResumeAnalysisResult {
  const { resumeText, jobDescriptionText } = input;

  // 1. Parse Resume Structure
  const parsed = parseResume(resumeText);

  // 2. Skill Detection in both texts
  const resumeSkillsRaw = detectSkillsInText(resumeText);
  const jobSkillsRaw = detectSkillsInText(jobDescriptionText);

  const resumeSkillsMap = new Map<string, typeof resumeSkillsRaw[0]>();
  for (const item of resumeSkillsRaw) {
    resumeSkillsMap.set(item.skill.name, item);
  }

  const jobSkillsMap = new Map<string, typeof jobSkillsRaw[0]>();
  for (const item of jobSkillsRaw) {
    jobSkillsMap.set(item.skill.name, item);
  }

  // Matched Skills & Missing Skills
  const matchedSkills: SkillMatchResult[] = [];
  const missingSkills: SkillMatchResult[] = [];
  const allResumeSkills: SkillMatchResult[] = [];

  for (const [skillName, jobItem] of jobSkillsMap) {
    const resumeItem = resumeSkillsMap.get(skillName);
    if (resumeItem) {
      matchedSkills.push({
        skill: jobItem.skill,
        foundInResume: true,
        foundInJob: true,
        resumeCount: resumeItem.count,
        jobCount: jobItem.count,
        matchedAlias: resumeItem.matchedAlias || jobItem.matchedAlias,
      });
    } else {
      missingSkills.push({
        skill: jobItem.skill,
        foundInResume: false,
        foundInJob: true,
        resumeCount: 0,
        jobCount: jobItem.count,
        matchedAlias: jobItem.matchedAlias,
      });
    }
  }

  for (const [skillName, resumeItem] of resumeSkillsMap) {
    const jobItem = jobSkillsMap.get(skillName);
    allResumeSkills.push({
      skill: resumeItem.skill,
      foundInResume: true,
      foundInJob: Boolean(jobItem),
      resumeCount: resumeItem.count,
      jobCount: jobItem ? jobItem.count : 0,
      matchedAlias: resumeItem.matchedAlias,
    });
  }

  // Sort matched skills by frequency
  matchedSkills.sort((a, b) => b.resumeCount - a.resumeCount);
  missingSkills.sort((a, b) => b.jobCount - a.jobCount);

  // 3. Keyword Analysis
  const { foundKeywords, missingKeywords } = compareKeywords(resumeText, jobDescriptionText);

  // 4. Section Evaluation & Quality Audit
  const sections = evaluateSections(parsed);
  const qualityAudit = performQualityAudit(parsed);

  // 5. Score Calculation
  const scoreResult = calculateScores(
    matchedSkills,
    missingSkills,
    allResumeSkills,
    foundKeywords,
    missingKeywords,
    sections,
    qualityAudit,
    parsed
  );

  // 6. Actionable Recommendations
  const recommendations = generateRecommendations(
    missingSkills,
    matchedSkills,
    missingKeywords,
    sections,
    qualityAudit,
    parsed
  );

  // 7. Extract Target Job Title heuristic
  let targetJobTitle = "Target Role";
  const titleMatch = jobDescriptionText.match(/(?:title|position|role|seeking an?|looking for an?)\s*:?\s*([A-Za-z0-9\s\+\-\/\.]{4,40})(?:\n|\r|\.|,)/i);
  if (titleMatch && titleMatch[1]) {
    targetJobTitle = titleMatch[1].trim();
  } else {
    // Check first line of job description
    const firstLine = jobDescriptionText.split("\n").map(l => l.trim()).filter(Boolean)[0];
    if (firstLine && firstLine.length < 50 && !firstLine.toLowerCase().includes("about")) {
      targetJobTitle = firstLine;
    } else {
      targetJobTitle = "Software Developer / Engineer";
    }
  }

  return {
    id: `analysis_${Date.now()}`,
    timestamp: Date.now(),
    targetJobTitle,
    candidateName: parsed.name,
    candidateEmail: parsed.email,
    candidatePhone: parsed.phone,
    candidateLinks: parsed.links,
    overallScore: scoreResult.overallScore,
    skillsMatchScore: scoreResult.skillsMatchScore,
    keywordMatchScore: scoreResult.keywordMatchScore,
    experienceRelevanceScore: scoreResult.experienceRelevanceScore,
    sectionCompletenessScore: scoreResult.sectionCompletenessScore,
    resumeQualityScore: scoreResult.resumeQualityScore,
    matchLevel: scoreResult.matchLevel,
    matchedSkills,
    missingSkills,
    allDetectedResumeSkills: allResumeSkills,
    foundKeywords,
    missingKeywords,
    sections,
    recommendations,
    qualityAudit,
    wordCount: {
      resume: parsed.stats.wordCount,
      job: jobDescriptionText.split(/\s+/).filter(Boolean).length,
    },
    bulletCount: parsed.stats.bulletCount,
    metricCount: parsed.stats.metricCount,
    actionVerbCount: parsed.stats.actionVerbCount,
  };
}

export * from "./types";
