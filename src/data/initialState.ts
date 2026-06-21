import { Project, Keyword, Article, CrawlerLog, CompetitorPage, SerpQuestion } from '../types';

/**
 * Initial client-side state.
 *
 * These start empty by design. Real data is loaded per authenticated user
 * from Firestore (see the real-time listeners in App.tsx) or created by the
 * user through the in-app flows. There are no demo/fixture records: a new
 * account begins with a clean workspace and onboards by creating a project.
 */
export const INITIAL_PROJECTS: Project[] = [];

export const INITIAL_KEYWORDS: Keyword[] = [];

export const INITIAL_ARTICLES: Article[] = [];

export const INITIAL_LOGS: CrawlerLog[] = [];

/**
 * Optional per-term overrides for semantic/secondary keyword targets.
 * Left empty intentionally — values are derived heuristically below until a
 * real keyword-data provider (src/lib/seo/providers) is wired in.
 */
export const SECONDARY_KEYWORDS_MAP: Record<string, { term: string; min: number; max: number }[]> = {};

export const COMPETITORS_FOR_KEYWORDS: Record<string, CompetitorPage[]> = {};

export const QUESTIONS_FOR_KEYWORDS: Record<string, SerpQuestion[]> = {};

/**
 * Derives secondary/semantic keyword targets for a given term.
 *
 * This is a deterministic heuristic — it splits the target phrase and builds
 * related supporting terms. It is NOT external SERP data; replace with a live
 * keyword provider for production-grade research.
 */
export function getSecondaryKeywords(term: string): { term: string; min: number; max: number }[] {
  const normalized = term.toLowerCase().trim();
  if (SECONDARY_KEYWORDS_MAP[normalized]) {
    return SECONDARY_KEYWORDS_MAP[normalized];
  }

  const words = normalized.split(/\s+/).filter(w => w.length > 3);
  const primaryWord = words[0] || 'seo';
  const secondaryWord = words[1] || 'traffic';

  return [
    { term: `${primaryWord} optimization tools`, min: 2, max: 4 },
    { term: `${secondaryWord} marketing strategy`, min: 1, max: 3 },
    { term: `advanced ${normalized} guide`, min: 1, max: 2 },
    { term: `best practices for ${primaryWord}`, min: 1, max: 3 }
  ];
}

/**
 * Returns competitor benchmark rows for a term.
 *
 * Override via COMPETITORS_FOR_KEYWORDS, otherwise returns an empty list.
 * Competitor pages represent real SERP results and must come from a live
 * provider — this function does not fabricate them. Callers should handle the
 * empty case (no provider configured yet).
 */
export function getCompetitorPages(term: string): CompetitorPage[] {
  const normalized = term.toLowerCase().trim();
  if (COMPETITORS_FOR_KEYWORDS[normalized]) {
    return COMPETITORS_FOR_KEYWORDS[normalized];
  }
  return [];
}

/**
 * Returns "People Also Ask"/SERP questions for a term.
 *
 * Override via QUESTIONS_FOR_KEYWORDS, otherwise returns an empty list.
 * Like competitor data, these reflect real SERP features and must come from a
 * live provider rather than being fabricated.
 */
export function getSerpQuestions(term: string): SerpQuestion[] {
  const normalized = term.toLowerCase().trim();
  if (QUESTIONS_FOR_KEYWORDS[normalized]) {
    return QUESTIONS_FOR_KEYWORDS[normalized];
  }
  return [];
}
