import { RecommendationItem, SkillMatchResult, SectionAnalysisResult, QualityAuditItem, KeywordItem } from "./types";
import { ParsedResume } from "./parser";

export function generateRecommendations(
  missingSkills: SkillMatchResult[],
  matchedSkills: SkillMatchResult[],
  missingKeywords: KeywordItem[],
  sections: SectionAnalysisResult[],
  qualityAudit: QualityAuditItem[],
  parsedResume: ParsedResume
): RecommendationItem[] {
  const recommendations: RecommendationItem[] = [];

  // 1. Missing Core Skills (High Impact)
  if (missingSkills.length > 0) {
    const topMissing = missingSkills.slice(0, 3).map(s => s.skill.name).join(", ");
    const firstSkill = missingSkills[0].skill;
    
    recommendations.push({
      id: "rec-missing-skills",
      title: `Integrate key required skills: ${topMissing}`,
      description: `The job description repeatedly highlights ${topMissing}, but your resume does not explicitly mention them. ATS screeners filter out applications lacking exact skill matches.`,
      impact: "HIGH",
      category: "Skills",
      suggestedAction: `Add ${topMissing} to your Technical Skills section and mention how you applied them in your projects.`,
      exampleBullet: firstSkill.recommendationTip 
        ? `• Built a full-stack service utilizing ${firstSkill.name} to process asynchronous data feeds, improving processing efficiency by 30%.`
        : `• Leveraged ${topMissing} to implement scalable architecture, achieving a 25% reduction in latency.`,
    });
  }

  // 2. Quantifiable Impact & Metrics (High Impact)
  if (parsedResume.stats.metricCount < 3) {
    recommendations.push({
      id: "rec-metrics",
      title: "Add quantifiable metrics & business impact to project bullets",
      description: "Recruiters and hiring managers look for measurable results. Your resume has few explicit numbers or percentages (%/$ / scale / performance).",
      impact: "HIGH",
      category: "Experience & Metrics",
      suggestedAction: "Use the XYZ Formula: 'Accomplished [X] as measured by [Y], by doing [Z]'.",
      exampleBullet: "• Refactored backend query logic, reducing database response time by 42% and supporting 15,000+ daily active users.",
    });
  }

  // 3. Action Verbs (Medium Impact)
  if (parsedResume.stats.actionVerbCount < 4) {
    recommendations.push({
      id: "rec-action-verbs",
      title: "Elevate bullet points with strong technical action verbs",
      description: "Avoid passive phrases like 'Responsible for' or 'Helped with'. Start each bullet point with strong active leadership verbs.",
      impact: "MEDIUM",
      category: "Experience & Metrics",
      suggestedAction: "Replace passive verbs with: Architected, Spearheaded, Engineered, Streamlined, or Deployed.",
      exampleBullet: "• Spearheaded the migration of monolithic REST endpoints to microservices, boosting pipeline deployment frequency by 3x.",
    });
  }

  // 4. Missing Keywords from Job Description (Medium Impact)
  if (missingKeywords.length > 0) {
    const topKeywords = missingKeywords.slice(0, 4).map(k => `"${k.keyword}"`).join(", ");
    recommendations.push({
      id: "rec-keywords",
      title: `Include prominent domain keywords: ${topKeywords}`,
      description: `The target role mentions ${topKeywords}. Aligning your phrasing with the job description improves automated semantic ATS matching.`,
      impact: "MEDIUM",
      category: "Keywords",
      suggestedAction: `Weave ${topKeywords} naturally into your summary, work experience, or project bullet points.`,
      exampleBullet: `• Engineered robust ${missingKeywords[0]?.keyword || "API"} solutions following industry best practices and automated CI/CD workflows.`,
    });
  }

  // 5. Section Specific Enhancements (High/Medium/Low Impact)
  const missingSection = sections.find(s => s.status === "Missing" || s.status === "Needs Attention");
  if (missingSection) {
    if (missingSection.name === "Contact Information" || missingSection.name === "Education") {
      recommendations.push({
        id: `rec-sec-${missingSection.name.toLowerCase()}`,
        title: `Complete the ${missingSection.name} section`,
        description: missingSection.feedback,
        impact: "HIGH",
        category: "Structure",
        suggestedAction: `Ensure your ${missingSection.name} is prominently placed at the top of your resume.`,
      });
    } else if (missingSection.name === "Professional Summary") {
      recommendations.push({
        id: "rec-sec-summary",
        title: "Craft a tailored 2-3 sentence Professional Summary",
        description: "A strong summary immediately communicates your core stack, target role, and key achievements to recruiters scanning within 6 seconds.",
        impact: "MEDIUM",
        category: "Structure",
        suggestedAction: "State your title, your strongest technical capabilities, and what you aim to contribute to the role.",
        exampleBullet: "• Software Engineer with hands-on experience in modern web stacks, scalable APIs, and cloud services. Passionate about building resilient user-centric products.",
      });
    }
  }

  // 6. Profiles and Links (Low Impact)
  if (!parsedResume.links.github || !parsedResume.links.linkedin) {
    const missingLink = !parsedResume.links.github ? "GitHub" : "LinkedIn";
    recommendations.push({
      id: "rec-links",
      title: `Include your ${missingLink} profile link`,
      description: `Tech recruiters frequently inspect ${missingLink} profiles to review code samples, project commits, and professional connections.`,
      impact: "LOW",
      category: "Structure",
      suggestedAction: `Add a clean, clickable hyperlink to your ${missingLink} in your contact header.`,
    });
  }

  return recommendations.slice(0, 5);
}
