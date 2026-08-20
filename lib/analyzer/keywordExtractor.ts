import { KeywordItem } from "./types";

const STOP_WORDS = new Set([
  "a", "about", "above", "after", "again", "against", "all", "am", "an", "and", "any", "are", "aren't",
  "as", "at", "be", "because", "been", "before", "being", "below", "between", "both", "but", "by", "can",
  "can't", "cannot", "could", "couldn't", "did", "didn't", "do", "does", "doesn't", "doing", "don't",
  "down", "during", "each", "few", "for", "from", "further", "had", "hadn't", "has", "hasn't", "have",
  "haven't", "having", "he", "he'd", "he'll", "he's", "her", "here", "here's", "hers", "herself", "him",
  "himself", "his", "how", "how's", "i", "i'd", "i'll", "i'm", "i've", "if", "in", "into", "is", "isn't",
  "it", "it's", "its", "itself", "let's", "me", "more", "most", "mustn't", "my", "myself", "no", "nor",
  "not", "of", "off", "on", "once", "only", "or", "other", "ought", "our", "ours", "ourselves", "out",
  "over", "own", "same", "shan't", "she", "she'd", "she'll", "she's", "should", "shouldn't", "so", "some",
  "such", "than", "that", "that's", "the", "their", "theirs", "them", "themselves", "then", "there",
  "there's", "these", "they", "they'd", "they'll", "they're", "they've", "this", "those", "through", "to",
  "too", "under", "until", "up", "very", "was", "wasn't", "we", "we'd", "we'll", "we're", "we've", "were",
  "weren't", "what", "what's", "when", "when's", "where", "where's", "which", "while", "who", "who's",
  "whom", "why", "why's", "with", "won't", "would", "wouldn't", "you", "you'd", "you'll", "you're", "you've",
  "your", "yours", "yourself", "yourselves", "will", "shall", "job", "description", "candidate", "role",
  "responsibilities", "requirements", "experience", "work", "years", "seeking", "looking", "apply", "qualifications",
  "opportunity", "join", "team", "preferred", "minimum", "plus", "required", "including", "across", "must", "able"
]);

const ACTION_VERBS = new Set([
  "built", "developed", "architected", "engineered", "spearheaded", "designed", "implemented", "optimized",
  "scaled", "deployed", "refactored", "created", "led", "managed", "collaborated", "improved", "increased",
  "reduced", "automated", "integrated", "delivered", "maintained", "orchestrated", "migrated", "debugged",
  "accelerated", "initiated", "pioneered", "streamlined", "enhanced", "resolved"
]);

const TECHNICAL_KEYWORDS = new Set([
  "api", "apis", "rest", "graphql", "microservices", "frontend", "backend", "fullstack", "database",
  "databases", "devops", "cloud", "testing", "unit test", "integration", "agile", "scrum", "ci/cd",
  "containerization", "kubernetes", "docker", "scalability", "latency", "concurrency", "distributed",
  "asynchronous", "system design", "architecture", "security", "authentication", "authorization",
  "jwt", "oauth", "orm", "nosql", "sql", "performance", "optimization", "monitoring", "logging",
  "etl", "pipeline", "machine learning", "deep learning", "neural network", "analytics", "algorithms",
  "data structures", "git", "version control", "pull request", "code review", "refactoring"
]);

export function extractKeywords(text: string): Map<string, number> {
  const clean = text.toLowerCase().replace(/[^a-zA-Z0-9+#\.\-\s]/g, " ");
  const words = clean.split(/\s+/).filter(w => w.length > 2 && !STOP_WORDS.has(w));
  
  const freqMap = new Map<string, number>();

  for (const word of words) {
    freqMap.set(word, (freqMap.get(word) || 0) + 1);
  }

  // Also look for common key phrases/bigrams
  for (let i = 0; i < words.length - 1; i++) {
    const bigram = `${words[i]} ${words[i+1]}`;
    if (TECHNICAL_KEYWORDS.has(bigram)) {
      freqMap.set(bigram, (freqMap.get(bigram) || 0) + 2);
    }
  }

  return freqMap;
}

export function compareKeywords(resumeText: string, jobText: string): {
  foundKeywords: KeywordItem[];
  missingKeywords: KeywordItem[];
} {
  const jobKeywords = extractKeywords(jobText);
  const resumeKeywords = extractKeywords(resumeText);

  const found: KeywordItem[] = [];
  const missing: KeywordItem[] = [];

  // Sort job keywords by frequency
  const sortedJobKeywords = Array.from(jobKeywords.entries())
    .sort((a, b) => b[1] - a[1]);

  for (const [kw, jobCount] of sortedJobKeywords) {
    if (jobCount < 1) continue;
    
    // Categorize
    let category: KeywordItem["category"] = "General";
    if (ACTION_VERBS.has(kw)) {
      category = "Action Verb";
    } else if (TECHNICAL_KEYWORDS.has(kw)) {
      category = "Technical";
    } else if (kw.length >= 4) {
      category = "Domain / Concept";
    }

    const resumeCount = resumeKeywords.get(kw) || 0;

    if (resumeCount > 0) {
      found.push({
        keyword: kw,
        count: resumeCount,
        category,
      });
    } else {
      missing.push({
        keyword: kw,
        count: jobCount,
        category,
      });
    }
  }

  // Sort found by resume frequency, missing by job frequency
  found.sort((a, b) => b.count - a.count);
  missing.sort((a, b) => b.count - a.count);

  return {
    foundKeywords: found.slice(0, 15),
    missingKeywords: missing.slice(0, 12),
  };
}

export function countActionVerbs(text: string): number {
  const clean = text.toLowerCase().replace(/[^a-zA-Z\s]/g, " ");
  const words = clean.split(/\s+/);
  let count = 0;
  for (const w of words) {
    if (ACTION_VERBS.has(w)) count++;
  }
  return count;
}

export function countMetrics(text: string): number {
  // Matches % (e.g. 45%, 2.5%), $, numbers with multipliers (e.g. 10k, 5M, 200+ users, reduced by 30)
  const metricRegex = /(\d+(\.\d+)?%|\$\d+(\.\d+)?([kKmMbB])?|\b\d+([kKmMbB]|\+)?\s*(users|requests|customers|clients|times|x|ms|seconds|minutes|hours|days|percent|reduction|increase|faster|growth|lines|tests)\b|\b\d{2,}\b)/gi;
  const matches = text.match(metricRegex);
  return matches ? matches.length : 0;
}
