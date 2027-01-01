export type Lang = 'en' | 'zh';

export interface ShuffleItemReceipt {
  tool?: string | undefined;
  turns?: number | undefined;
  durationMin?: number | undefined;
  costUsd?: number | undefined;
}

export interface ShuffleItem {
  id: string;
  slug: string;
  kind: 'game' | 'demo';
  title: {
    en: string;
    zh: string;
  };
  model: string;
  genre: string;
  mobile: boolean;
  score: number;
  hasPreview: boolean;
  summary?: {
    en: string;
    zh: string;
  };
  playUrl?: string;
  coverUrl?: string;
  previewUrl?: string | null;
  author?: string;
  controls?: string[];
  upvotes?: number;
  plays7d?: number;
  evidence?: 'L1' | 'L2' | 'L3';
  receipt?: ShuffleItemReceipt | null;
}

export interface PickShuffleOptions {
  currentId?: string | undefined;
  excludeIds?: readonly string[] | undefined;
  visitedIds?: readonly string[] | undefined;
  preferredGenre?: string | undefined;
  preferMobile?: boolean | undefined;
  preferGames?: boolean | undefined;
  random?: (() => number) | undefined;
}

export const PLAYED_STORAGE_KEY = 'stub:session:played';
export const MAX_STORED_PLAYED = 80;

const MAX_SAMPLING_SLICE = 60;

let cachedPoolPromise: Promise<ShuffleItem[]> | null = null;

export function readPlayedIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.sessionStorage.getItem(PLAYED_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((value): value is string => typeof value === 'string' && value.length > 0);
  } catch {
    return [];
  }
}

export function recordPlayedId(id: string): string[] {
  if (!id) return readPlayedIds();
  const next = readPlayedIds().filter((existing) => existing !== id);
  next.push(id);
  const trimmed = next.slice(-MAX_STORED_PLAYED);
  if (typeof window !== 'undefined') {
    try {
      window.sessionStorage.setItem(PLAYED_STORAGE_KEY, JSON.stringify(trimmed));
    } catch {
      // Ignore storage errors (private mode / quota).
    }
  }
  return trimmed;
}

export function shuffleHref(slug: string, lang: Lang): string {
  return lang === 'zh' ? `/zh/g/${slug}/` : `/g/${slug}/`;
}

export function shuffleItemTitle(item: ShuffleItem, lang: Lang): string {
  return (lang === 'zh' ? item.title.zh : item.title.en) || item.title.en;
}

function candidateWeight(item: ShuffleItem, preferredGenre?: string): number {
  let weight = 1 + Math.min(8, Math.log2(1 + Math.max(0, item.score)));
  if (preferredGenre && preferredGenre !== 'other' && item.genre === preferredGenre) {
    weight *= 2.2;
  }
  if (item.hasPreview) {
    weight *= 1.35;
  }
  return weight;
}

export function pickNextShuffleGame(
  pool: readonly ShuffleItem[],
  options: PickShuffleOptions = {},
): ShuffleItem | null {
  const excluded = new Set(options.excludeIds ?? []);
  if (options.currentId) excluded.add(options.currentId);
  const eligible = excluded.size > 0 ? pool.filter((item) => !excluded.has(item.id)) : [...pool];
  if (eligible.length === 0) return null;

  const visited = new Set(options.visitedIds ?? []);
  const unvisited = visited.size > 0 ? eligible.filter((item) => !visited.has(item.id)) : eligible;
  let candidates = unvisited.length > 0 ? unvisited : eligible;

  if (options.preferGames !== false) {
    const gamesOnly = candidates.filter((item) => item.kind === 'game');
    if (gamesOnly.length > 0) candidates = gamesOnly;
  }

  if (options.preferMobile === true) {
    const mobileOnly = candidates.filter((item) => item.mobile);
    if (mobileOnly.length > 0) candidates = mobileOnly;
  }

  const weighted = candidates
    .map((item) => ({
      item,
      weight: candidateWeight(item, options.preferredGenre),
    }))
    .sort((a, b) => b.weight - a.weight || b.item.score - a.item.score)
    .slice(0, MAX_SAMPLING_SLICE);

  const totalWeight = weighted.reduce((sum, entry) => sum + entry.weight, 0);
  if (totalWeight <= 0) return weighted[0]?.item ?? null;

  const rawRandom = (options.random ?? Math.random)();
  const clamped = Math.min(0.999999999999, Math.max(0, Number.isFinite(rawRandom) ? rawRandom : 0));
  let target = clamped * totalWeight;
  for (const entry of weighted) {
    target -= entry.weight;
    if (target < 0) return entry.item;
  }
  return weighted[weighted.length - 1]?.item ?? null;
}

export function loadShufflePool(): Promise<ShuffleItem[]> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return Promise.resolve([]);
  }
  if (cachedPoolPromise) return cachedPoolPromise;

  const promise = fetch('/shuffle.json', { priority: 'low' } as RequestInit)
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { items?: unknown } | null) => {
      if (data && Array.isArray(data.items)) {
        return data.items as ShuffleItem[];
      }
      cachedPoolPromise = null;
      return [];
    })
    .catch(() => {
      cachedPoolPromise = null;
      return [];
    });

  cachedPoolPromise = promise;
  return promise;
}
