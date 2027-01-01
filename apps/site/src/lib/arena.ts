/**
 * Pure helpers for the Blind AI Model Arena (`/arena/`).
 * Keeps SSR rendering deterministic, strips model hints from duel titles before
 * reveal, selects embeddable distinct-model contenders, and formats share text.
 */

export const BLIND_LABELS = ['A', 'B', 'C', 'D'] as const;

const MODEL_HINT_RE =
  /\b(?:claude|opus|sonnet|haiku|fable|gpt(?:-\d+(?:\.\d+)?)?|astra|gemini|argon|neon|carbon|deepseek|kimi|muse\s*spark|qwen|llama|mistral|grok)\b|\bvs\.?\b/i;

const PAREN_MODEL_HINT_RE =
  /\s*[（(][^()（）]*(?:claude|opus|sonnet|haiku|fable|gpt|astra|gemini|argon|neon|carbon|deepseek|kimi|muse\s*spark|vs\.?|\d+\s+models?|\d+\s*个?模型)[^()（）]*[）)]/gi;

const SEPARATOR_SPLIT_RE = /\s*(?:[:：—–|]|\s-\s)\s*/;

const MODEL_CLAUSE_RE =
  /(?:claude|opus|sonnet|haiku|fable|gpt(?:-\d+(?:\.\d+)?)?|astra|gemini|argon|neon|carbon|deepseek|kimi|muse\s*spark)/gi;

const NUMBER_VS_RE = /\b\d+(?:\.\d+)?\s+vs\.?\s+\d+(?:\.\d+)?\b/i;

/**
 * Strip model names and "X vs Y" hints from a duel title so players cannot tell
 * which models built each entry before casting a blind vote.
 */
export function sanitizeBlindTitle(title: string, fallbackLabel: string): string {
  const raw = title.trim();
  if (!raw) return fallbackLabel;

  // 1. Remove parenthetical hints mentioning model names or "vs".
  let cleaned = raw.replace(PAREN_MODEL_HINT_RE, '').trim();

  // 2. Drop trailing separator segments that carry model/vs hints.
  const parts = cleaned.split(SEPARATOR_SPLIT_RE).map((part) => part.trim()).filter(Boolean);
  while (parts.length > 1) {
    const last = parts[parts.length - 1]!;
    if (MODEL_HINT_RE.test(last) || NUMBER_VS_RE.test(last)) {
      parts.pop();
    } else {
      break;
    }
  }
  const kept = parts.filter((part) => !MODEL_HINT_RE.test(part) && !NUMBER_VS_RE.test(part));
  if (kept.length > 0) {
    cleaned = kept.join(' · ');
  } else {
    cleaned = '';
  }

  // 3. Final sweep against any inline model names / trailing punctuation.
  cleaned = cleaned
    .replace(MODEL_CLAUSE_RE, '')
    .replace(/\bvs\.?\b/gi, '')
    .replace(/\b\d+\.\d+\b/g, (m) => (raw.includes(m) && MODEL_HINT_RE.test(raw) ? '' : m))
    .replace(/^[\s·:：—–\-|,]+|[\s·:：—–\-|,]+$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (!cleaned || cleaned.length < 2 || MODEL_HINT_RE.test(cleaned)) {
    return fallbackLabel;
  }
  return cleaned;
}

/**
 * Select embeddable contenders with distinct normalized model names, capped at
 * `maxContenders`. Returns `[]` if fewer than 2 distinct models remain.
 */
export function selectArenaContenders<T extends { embeddable: boolean; model: string }>(
  contenders: readonly T[],
  maxContenders = 4,
): T[] {
  const seen = new Set<string>();
  const picked: T[] = [];
  for (const item of contenders) {
    if (!item.embeddable) continue;
    const key = item.model.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    picked.push(item);
    if (picked.length >= maxContenders) break;
  }
  return picked.length >= 2 ? picked : [];
}

/** True when a duel has at least two embeddable contenders from distinct models. */
export function isBlindDuelEligible(duel: {
  contenders: readonly { embeddable: boolean; model: string }[];
}): boolean {
  return selectArenaContenders(duel.contenders, 4).length >= 2;
}

/** Deep-link URL into Blind Arena pre-selected to a specific duel. */
export function buildArenaDuelHref(arenaBasePath: string, duelId: string): string {
  return `${arenaBasePath}?duel=${encodeURIComponent(duelId)}`;
}

/** Deterministic seeded Fisher-Yates shuffle (mulberry32 PRNG). */
export function shuffleContenders<T>(items: readonly T[], seed: number): T[] {
  const out = [...items];
  let state = seed >>> 0;
  const nextRand = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    const tmp = out[i]!;
    out[i] = out[j]!;
    out[j] = tmp;
  }
  return out;
}

/** Format a shareable Blind Arena score summary sorted by picks descending. */
export function formatBlindScoreShare(
  score: Record<string, number>,
  rounds: number,
  lang: 'en' | 'zh',
  siteUrl: string,
): string {
  const entries = Object.entries(score)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'en'));
  const base = siteUrl.replace(/\/+$/, '');
  const arenaUrl = lang === 'zh' ? `${base}/zh/arena/` : `${base}/arena/`;

  if (lang === 'zh') {
    const breakdown = entries.map(([model, count]) => `${model}：${count} 票`).join(' · ');
    return [
      `我的票根 AI 网页游戏盲测结果（${rounds} 轮）：`,
      ...(breakdown ? [breakdown] : []),
      `隐藏模型盲玩投票：${arenaUrl}`,
    ].join('\n');
  }

  const breakdown = entries.map(([model, count]) => `${model}: ${count}`).join(' · ');
  return [
    `My Stub Blind AI Game Arena results (${rounds} ${rounds === 1 ? 'round' : 'rounds'}):`,
    ...(breakdown ? [breakdown] : []),
    `Play AI browser games blind & vote: ${arenaUrl}`,
  ].join('\n');
}
