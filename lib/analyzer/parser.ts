import { SectionAnalysisResult, QualityAuditItem } from "./types";
import { countActionVerbs, countMetrics } from "./keywordExtractor";

export interface ParsedResume {
  rawText: string;
  name?: string;
  email?: string;
  phone?: string;
  links: {
    github?: string;
    linkedin?: string;
    portfolio?: string;
  };
  sections: {
    contact: { found: boolean; content: string };
    summary: { found: boolean; content: string };
    experience: { found: boolean; content: string };
    projects: { found: boolean; content: string };
    education: { found: boolean; content: string };
    skills: { found: boolean; content: string };
    certifications: { found: boolean; content: string };
  };
  stats: {
    wordCount: number;
    bulletCount: number;
    actionVerbCount: number;
    metricCount: number;
  };
}

export function parseResume(text: string): ParsedResume {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const fullText = text;

  // Extract Email
  const emailMatch = fullText.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/);
  const email = emailMatch ? emailMatch[0] : undefined;

  // Extract Phone
  const phoneMatch = fullText.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/);
  const phone = phoneMatch ? phoneMatch[0] : undefined;

  // Extract LinkedIn
  const linkedinMatch = fullText.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+/i);
  const linkedin = linkedinMatch ? linkedinMatch[0] : undefined;

  // Extract GitHub
  const githubMatch = fullText.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[a-zA-Z0-9_-]+/i);
  const github = githubMatch ? githubMatch[0] : undefined;

  // Extract Portfolio or personal link
  const portfolioMatch = fullText.match(/(?:https?:\/\/)?(?:www\.)?[a-zA-Z0-9-]+\.(?:dev|io|me|app|com|org)\b/i);
  const portfolio = portfolioMatch && !portfolioMatch[0].includes("linkedin") && !portfolioMatch[0].includes("github") 
    ? portfolioMatch[0] 
    : undefined;

  // Candidate Name (heuristic: first non-empty line without special characters or keywords)
  let name: string | undefined = undefined;
  for (let i = 0; i < Math.min(lines.length, 5); i++) {
    const line = lines[i];
    if (line && line.length < 40 && !line.includes("@") && !line.includes("http") && !/\d/.test(line) && !line.toLowerCase().includes("resume") && !line.toLowerCase().includes("curriculum")) {
      name = line;
      break;
    }
  }

  // Detect Sections
  const lowerText = fullText.toLowerCase();

  const hasContact = Boolean(email || phone || lowerText.includes("contact") || lowerText.includes("email") || lowerText.includes("phone"));
  const hasSummary = /(?:summary|profile|about me|objective|professional summary)/i.test(fullText);
  const hasExperience = /(?:experience|employment|work history|professional experience|work experience)/i.test(fullText);
  const hasProjects = /(?:projects|technical projects|personal projects|key projects|academic projects)/i.test(fullText);
  const hasEducation = /(?:education|academic background|university|college|bachelor|master|b\.tech|b\.s\.|b\.e\.)/i.test(fullText);
  const hasSkills = /(?:skills|technical skills|technologies|proficiencies|core competencies)/i.test(fullText);
  const hasCertifications = /(?:certifications|certificates|courses|licenses|credentials)/i.test(fullText);

  // Section content extraction helper
  const extractSectionContent = (regex: RegExp): string => {
    const match = fullText.search(regex);
    if (match === -1) return "";
    return fullText.slice(match, match + 500);
  };

  // Bullet points count
  const bullets = fullText.match(/^[•\-\*▪⁃]\s+.+/gm) || fullText.split("\n").filter(l => /^[•\-\*▪⁃]/.test(l.trim()));
  const bulletCount = bullets.length > 0 ? bullets.length : Math.floor(lines.length / 4);

  // Word count
  const words = fullText.split(/\s+/).filter(Boolean);

  // Action verbs & Metrics
  const actionVerbCount = countActionVerbs(fullText);
  const metricCount = countMetrics(fullText);

  return {
    rawText: fullText,
    name,
    email,
    phone,
    links: {
      github,
      linkedin,
      portfolio,
    },
    sections: {
      contact: { found: hasContact, content: email || phone ? "Contact info detected" : "" },
      summary: { found: hasSummary, content: extractSectionContent(/summary|profile|objective/i) },
      experience: { found: hasExperience, content: extractSectionContent(/experience|employment/i) },
      projects: { found: hasProjects, content: extractSectionContent(/projects/i) },
      education: { found: hasEducation, content: extractSectionContent(/education|university/i) },
      skills: { found: hasSkills, content: extractSectionContent(/skills|technologies/i) },
      certifications: { found: hasCertifications, content: extractSectionContent(/certifications|certificates/i) },
    },
    stats: {
      wordCount: words.length,
      bulletCount: Math.max(bulletCount, 1),
      actionVerbCount,
      metricCount,
    },
  };
}

export function evaluateSections(parsed: ParsedResume): SectionAnalysisResult[] {
  const results: SectionAnalysisResult[] = [];

  // Contact Info
  if (parsed.email && parsed.phone) {
    results.push({
      name: "Contact Information",
      found: true,
      status: "Strong",
      feedback: "Complete contact info detected (Email and Phone found).",
      details: [parsed.email, parsed.phone].filter(Boolean) as string[],
    });
  } else if (parsed.email || parsed.phone) {
    results.push({
      name: "Contact Information",
      found: true,
      status: "Good",
      feedback: `Detected ${parsed.email ? "Email" : "Phone"}. Consider adding both for quick recruiter reachout.`,
    });
  } else {
    results.push({
      name: "Contact Information",
      found: false,
      status: "Missing",
      feedback: "No clear email or phone number detected. Recruiters cannot contact you easily.",
    });
  }

  // Professional Summary
  if (parsed.sections.summary.found) {
    results.push({
      name: "Professional Summary",
      found: true,
      status: "Good",
      feedback: "Clear summary/objective found. Ensure it targets the specific role keywords.",
    });
  } else {
    results.push({
      name: "Professional Summary",
      found: false,
      status: "Needs Attention",
      feedback: "Adding a targeted 2-3 line summary at the top helps recruiters immediately see your focus.",
    });
  }

  // Skills Section
  if (parsed.sections.skills.found) {
    results.push({
      name: "Technical Skills",
      found: true,
      status: "Strong",
      feedback: "Dedicated skills section detected for automated ATS parsing.",
    });
  } else {
    results.push({
      name: "Technical Skills",
      found: false,
      status: "Needs Attention",
      feedback: "Dedicated Skills section is missing. ATS parsers look for standard headings like 'Skills' or 'Technical Skills'.",
    });
  }

  // Experience Section
  if (parsed.sections.experience.found) {
    const hasGoodMetrics = parsed.stats.metricCount >= 3;
    results.push({
      name: "Work Experience",
      found: true,
      status: hasGoodMetrics ? "Strong" : "Good",
      feedback: hasGoodMetrics
        ? "Work experience includes quantifiable achievements and business outcomes."
        : "Experience found, but could benefit from adding more quantifiable metrics (%, $, numbers).",
    });
  } else {
    results.push({
      name: "Work Experience",
      found: false,
      status: "Needs Attention",
      feedback: "No standard experience heading detected. If applying for internships/new grad roles, ensure your practical experience is highlighted.",
    });
  }

  // Projects Section
  if (parsed.sections.projects.found) {
    results.push({
      name: "Projects",
      found: true,
      status: "Strong",
      feedback: "Projects section demonstrates hands-on practical application and tooling.",
    });
  } else {
    results.push({
      name: "Projects",
      found: false,
      status: "Needs Attention",
      feedback: "Hands-on projects are crucial for software developers and new graduates. Consider adding 2-3 technical projects.",
    });
  }

  // Education Section
  if (parsed.sections.education.found) {
    results.push({
      name: "Education",
      found: true,
      status: "Strong",
      feedback: "Educational credentials and degree information clearly formatted.",
    });
  } else {
    results.push({
      name: "Education",
      found: false,
      status: "Missing",
      feedback: "Education section not detected. Ensure your university, degree, and graduation year are present.",
    });
  }

  // Certifications
  if (parsed.sections.certifications.found) {
    results.push({
      name: "Certifications",
      found: true,
      status: "Good",
      feedback: "Certifications showcase continuous learning and specialized domain knowledge.",
    });
  } else {
    results.push({
      name: "Certifications",
      found: false,
      status: "Needs Attention",
      feedback: "Optional: Relevant cloud/tech certifications (AWS, Azure, Meta, etc.) can boost candidate standing.",
    });
  }

  return results;
}

export function performQualityAudit(parsed: ParsedResume): QualityAuditItem[] {
  return [
    {
      id: "email",
      label: "Email address detected",
      passed: Boolean(parsed.email),
      feedback: parsed.email ? `Found: ${parsed.email}` : "Add an accessible email address at the top.",
    },
    {
      id: "phone",
      label: "Phone number detected",
      passed: Boolean(parsed.phone),
      feedback: parsed.phone ? `Found: ${parsed.phone}` : "Include a standard phone number.",
    },
    {
      id: "github",
      label: "GitHub profile link",
      passed: Boolean(parsed.links.github),
      feedback: parsed.links.github ? `Linked: ${parsed.links.github}` : "Add your GitHub URL to showcase repositories.",
    },
    {
      id: "linkedin",
      label: "LinkedIn profile link",
      passed: Boolean(parsed.links.linkedin),
      feedback: parsed.links.linkedin ? "LinkedIn URL present." : "Include a LinkedIn profile link for recruiter credibility.",
    },
    {
      id: "skills-section",
      label: "Categorized skills section",
      passed: parsed.sections.skills.found,
      feedback: parsed.sections.skills.found ? "Skills section formatted cleanly." : "Group your skills into Languages, Frameworks, and Tools.",
    },
    {
      id: "action-verbs",
      label: "Strong action verb usage",
      passed: parsed.stats.actionVerbCount >= 4,
      feedback: parsed.stats.actionVerbCount >= 4 
        ? `Great variety (${parsed.stats.actionVerbCount} action verbs found).` 
        : "Start bullet points with strong action verbs (e.g., Architected, Spearheaded, Optimized).",
    },
    {
      id: "metrics",
      label: "Measurable quantifiable achievements",
      passed: parsed.stats.metricCount >= 3,
      feedback: parsed.stats.metricCount >= 3
        ? `Found ${parsed.stats.metricCount} quantitative impact metrics.`
        : "Add numbers, percentages, or scale metrics to bullet points (e.g., 'Reduced query latency by 35%').",
    },
    {
      id: "word-count",
      label: "Optimal resume length",
      passed: parsed.stats.wordCount >= 250 && parsed.stats.wordCount <= 900,
      feedback: parsed.stats.wordCount >= 250 && parsed.stats.wordCount <= 900
        ? `Length is well-balanced (${parsed.stats.wordCount} words).`
        : parsed.stats.wordCount < 250
          ? `Resume is too brief (${parsed.stats.wordCount} words). Elaborate on project details.`
          : `Resume is lengthy (${parsed.stats.wordCount} words). Keep under 1-2 pages.`,
    },
  ];
}
