import type { Game } from '@fable5/schema';
import { tagLabel, type Lang } from '../i18n';
import { getModelMeta, modelDisplayName, modelShortName, modelVendor } from './models.mjs';

const HAS_CJK_RE = /[\u3400-\u9fff]/;

const TAG_SYNONYMS: Record<string, { en: readonly string[]; zh: readonly string[] }> = {
  moba: {
    en: ['moba', 'dota', 'league', 'arena', 'lane battle'],
    zh: ['MOBA', 'DOTA', 'LoL', '类MOBA', '推塔', '英雄对战'],
  },
  fps: {
    en: ['fps', 'first-person shooter', 'shooter'],
    zh: ['FPS', '第一人称射击', '枪战'],
  },
  'first-person': {
    en: ['fps', 'first-person shooter', 'shooter'],
    zh: ['FPS', '第一人称射击', '枪战'],
  },
  voxel: {
    en: ['voxel', 'blocks', 'sandbox'],
    zh: ['体素', '方块沙盒'],
  },
  racing: {
    en: ['racing', 'driving', 'car'],
    zh: ['赛车', '竞速', '驾驶'],
  },
  driving: {
    en: ['racing', 'driving', 'car'],
    zh: ['赛车', '竞速', '驾驶'],
  },
  roguelike: {
    en: ['roguelike', 'dungeon'],
    zh: ['肉鸽', '地牢', 'Roguelike'],
  },
  horror: {
    en: ['horror', 'zombie', 'survival'],
    zh: ['恐怖', '僵尸', '生存'],
  },
  pinball: {
    en: ['pinball', 'arcade'],
    zh: ['弹珠台', '三维弹球'],
  },
  'model-duel': {
    en: ['model duel', 'vs', 'benchmark', 'same-prompt'],
    zh: ['模型对决', '同题对比', '盲测', '横评'],
  },
  platformer: {
    en: ['platformer', 'jump'],
    zh: ['平台跳跃', '动作冒险'],
  },
  'tower-defense': {
    en: ['tower defense', 'td'],
    zh: ['塔防'],
  },
};

function appendUnique(
  tokens: string[],
  seen: Set<string>,
  value: string | null | undefined,
  lang: Lang,
): void {
  if (!value) return;
  const trimmed = value.trim();
  if (!trimmed) return;
  if (lang === 'en' && HAS_CJK_RE.test(trimmed)) return;
  const key = trimmed.toLowerCase();
  if (seen.has(key)) return;
  seen.add(key);
  tokens.push(trimmed);
}

export interface SearchAuthorHandles {
  id?: string;
  github?: string | null;
  x?: string | null;
}

/**
 * Build deduplicated search keywords indexed inside detail pages for Pagefind:
 * canonical model aliases, compact model IDs, author handles, localized tags,
 * and genre/category synonyms.
 */
export function buildGameSearchKeywords(
  game: Game,
  lang: Lang,
  author?: SearchAuthorHandles | null,
): string {
  const tokens: string[] = [];
  const seen = new Set<string>();

  const meta = getModelMeta(game.model.name);
  appendUnique(tokens, seen, game.model.name, lang);
  appendUnique(tokens, seen, game.model.name.replace(/-/g, ''), lang);
  appendUnique(tokens, seen, modelDisplayName(game.model.name), lang);
  appendUnique(tokens, seen, modelShortName(game.model.name), lang);
  appendUnique(tokens, seen, modelVendor(game.model.name), lang);
  if (meta) {
    for (const alias of meta.aliases) {
      appendUnique(tokens, seen, alias, lang);
    }
  }

  appendUnique(tokens, seen, game.author, lang);
  if (author) {
    appendUnique(tokens, seen, author.github, lang);
    appendUnique(tokens, seen, author.x, lang);
  }

  appendUnique(tokens, seen, game.genre, lang);
  for (const tag of game.tags) {
    appendUnique(tokens, seen, tag, lang);
    appendUnique(tokens, seen, tagLabel(lang, tag), lang);
    const syn = TAG_SYNONYMS[tag];
    if (syn) {
      for (const word of syn.en) appendUnique(tokens, seen, word, lang);
      if (lang === 'zh') {
        for (const word of syn.zh) appendUnique(tokens, seen, word, lang);
      }
    }
  }

  const genreSyn = TAG_SYNONYMS[game.genre];
  if (genreSyn) {
    for (const word of genreSyn.en) appendUnique(tokens, seen, word, lang);
    if (lang === 'zh') {
      for (const word of genreSyn.zh) appendUnique(tokens, seen, word, lang);
    }
  }

  if (game.generation?.tool) {
    appendUnique(tokens, seen, game.generation.tool, lang);
  }

  if (lang === 'zh') {
    appendUnique(tokens, seen, game.title.en, lang);
  }

  return tokens.join(' ');
}

export interface SearchCandidate {
  id?: string;
  data: () => Promise<{ url: string; excerpt: string; meta?: { title?: string } }>;
}

/**
 * Split multi-word or punctuation-joined search queries into unique tokens
 * (>= 2 chars) so fallback OR searches can recover hits when an exact
 * multi-term query misses. Keeps `.` and `-` intact inside model IDs.
 */
export function splitSearchTokens(query: string): string[] {
  const seen = new Set<string>();
  const tokens: string[] = [];
  for (const raw of query.trim().split(/[\s,+/|·，、]+/)) {
    const clean = raw.trim();
    if (clean.length < 2) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    tokens.push(clean);
  }
  return tokens;
}

/**
 * Rank OR-fallback candidates using IDF-style weighting so rare title tokens
 * outrank broad model/tag tokens regardless of word order.
 */
export function rankFallbackResults<T extends { id?: string }>(
  perTokenResults: readonly (readonly T[])[],
  limit = 12,
): T[] {
  const scores = new Map<string, { result: T; score: number }>();
  for (let i = 0; i < perTokenResults.length; i += 1) {
    const tokenResults = perTokenResults[i] ?? [];
    if (tokenResults.length === 0) continue;
    const weight = 1 / Math.log2(tokenResults.length + 2);
    for (let j = 0; j < tokenResults.length; j += 1) {
      const res = tokenResults[j]!;
      const key = res.id ?? `idx-${i}-${j}`;
      const delta = weight + 1e-4 / (j + 1);
      const existing = scores.get(key);
      if (existing) existing.score += delta;
      else scores.set(key, { result: res, score: delta });
    }
  }
  return [...scores.values()]
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.result);
}
