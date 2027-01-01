import type { GameView } from './data';

export type FeedFilter = 'all' | 'mobile';

export interface PlayFeedReceipt {
  tool?: string | undefined;
  turns?: number | undefined;
  durationMin?: number | undefined;
  costUsd?: number | undefined;
}

export interface PlayFeedItem {
  id: string;
  slug: string;
  kind: 'game' | 'demo';
  original?: boolean | undefined;
  title: {
    en: string;
    zh: string;
  };
  summary: {
    en: string;
    zh: string;
  };
  model: string;
  genre: string;
  mobile: boolean;
  controls: string[];
  score: number;
  hasPreview: boolean;
  playUrl: string;
  coverUrl: string;
  previewUrl: string | null;
  author: string;
  upvotes: number;
  plays7d: number;
  evidence: 'L1' | 'L2' | 'L3';
  receipt: PlayFeedReceipt | null;
}

export interface BuildInitialFeedOptions {
  startSlug?: string | undefined;
  filter?: FeedFilter | undefined;
  visitedIds?: readonly string[] | undefined;
  initialSize?: number | undefined;
  random?: (() => number) | undefined;
}

export interface AppendFeedOptions {
  filter?: FeedFilter | undefined;
  batchSize?: number | undefined;
  lastAuthor?: string | undefined;
  lastGenre?: string | undefined;
  random?: (() => number) | undefined;
}

export function buildPlayDeepLink(basePath: string, slug: string): string {
  const normalized = basePath.endsWith('/') ? basePath : `${basePath}/`;
  return `${normalized}?g=${encodeURIComponent(slug)}`;
}

export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function gameViewToPlayFeedItem(view: GameView): PlayFeedItem {
  const { game, author, popularity } = view;
  const pop = popularity;
  const score = pop
    ? (pop.plays_7d ?? 0) * 2 + (pop.plays_30d ?? 0) + (pop.upvotes_total ?? 0) * 3
    : 0;
  const gen = game.generation;
  return {
    id: game.id,
    slug: game.slug,
    kind: game.kind,
    ...(game.original ? { original: true } : {}),
    title: game.title,
    summary: game.summary,
    model: game.model.name,
    genre: game.genre,
    mobile: Boolean(game.mobile && game.controls.includes('touch')),
    controls: [...game.controls],
    score,
    hasPreview: Boolean(view.previewUrl),
    playUrl: game.play.url,
    coverUrl: view.coverUrl,
    previewUrl: view.previewUrl,
    author: author?.name ?? game.author,
    upvotes: pop?.upvotes_total ?? 0,
    plays7d: pop?.plays_7d ?? 0,
    evidence: game.model.evidence,
    receipt: gen
      ? {
          tool: gen.tool,
          turns: gen.turns,
          durationMin: gen.duration_min,
          costUsd: gen.cost_usd,
        }
      : null,
  };
}

let cachedPlayFeedPromise: Promise<PlayFeedItem[]> | null = null;

export function loadPlayFeedPool(): Promise<PlayFeedItem[]> {
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return Promise.resolve([]);
  }
  if (cachedPlayFeedPromise) return cachedPlayFeedPromise;

  const promise = fetch('/play-feed.json', { priority: 'low' } as RequestInit)
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { items?: unknown } | null) => {
      if (data && Array.isArray(data.items)) {
        return data.items as PlayFeedItem[];
      }
      cachedPlayFeedPromise = null;
      return [];
    })
    .catch(() => {
      cachedPlayFeedPromise = null;
      return [];
    });

  cachedPlayFeedPromise = promise;
  return promise;
}

function itemWeight(item: PlayFeedItem): number {
  const previewWeight = item.previewUrl || item.hasPreview ? 2.5 : 1;
  const gameWeight = item.kind === 'game' ? 1.8 : 1;
  const scoreWeight = 1 + Math.min(8, Math.log2(1 + Math.max(0, item.score)));
  return previewWeight * gameWeight * scoreWeight;
}

function weightedPickIndex(weights: readonly number[], random: () => number): number {
  const total = weights.reduce((sum, w) => sum + w, 0);
  if (total <= 0) return 0;
  const r = random();
  const clamped = Math.min(0.999999999999, Math.max(0, Number.isFinite(r) ? r : 0));
  let target = clamped * total;
  for (let i = 0; i < weights.length; i += 1) {
    target -= weights[i]!;
    if (target < 0) return i;
  }
  return weights.length - 1;
}

function pickDiverseSequence(
  candidates: readonly PlayFeedItem[],
  count: number,
  random: () => number,
  seedAuthor?: string,
  seedGenre?: string,
): PlayFeedItem[] {
  const remaining = [...candidates];
  const picked: PlayFeedItem[] = [];
  let prevAuthor = seedAuthor ?? '';
  let prevGenre = seedGenre ?? '';

  while (remaining.length > 0 && picked.length < count) {
    const weights = remaining.map((item) => {
      let w = itemWeight(item);
      if (prevAuthor && item.author && item.author === prevAuthor) w *= 0.25;
      if (prevGenre && prevGenre !== 'other' && item.genre === prevGenre) w *= 0.45;
      return w;
    });
    const idx = weightedPickIndex(weights, random);
    const chosen = remaining.splice(idx, 1)[0]!;
    picked.push(chosen);
    prevAuthor = chosen.author;
    prevGenre = chosen.genre;
  }

  return picked;
}

export function buildInitialFeedQueue(
  pool: readonly PlayFeedItem[],
  opts: BuildInitialFeedOptions = {},
): PlayFeedItem[] {
  const filter = opts.filter ?? 'all';
  const initialSize = Math.max(1, opts.initialSize ?? 12);
  const random = opts.random ?? Math.random;
  const visited = new Set(opts.visitedIds ?? []);

  const result: PlayFeedItem[] = [];
  const usedIds = new Set<string>();

  if (opts.startSlug) {
    const exact = pool.find((item) => item.slug === opts.startSlug);
    if (exact) {
      result.push(exact);
      usedIds.add(exact.id);
    }
  }

  const eligible = pool.filter(
    (item) => !usedIds.has(item.id) && (filter === 'mobile' ? item.mobile : true),
  );
  let unvisited = visited.size > 0 ? eligible.filter((item) => !visited.has(item.id)) : eligible;
  let visitedPool =
    visited.size > 0 ? eligible.filter((item) => visited.has(item.id)) : [];

  if (!opts.startSlug) {
    const previewUnvisited = unvisited.filter((item) => Boolean(item.previewUrl));
    const previewVisited = visitedPool.filter((item) => Boolean(item.previewUrl));
    const previewCandidates = previewUnvisited.length > 0 ? previewUnvisited : previewVisited;
    if (previewCandidates.length > 0) {
      const idx = weightedPickIndex(previewCandidates.map(itemWeight), random);
      const opening = previewCandidates[idx]!;
      result.push(opening);
      usedIds.add(opening.id);
      unvisited = unvisited.filter((item) => !usedIds.has(item.id));
      visitedPool = visitedPool.filter((item) => !usedIds.has(item.id));
    }
  }

  const need = initialSize - result.length;
  if (need > 0) {
    const last = result[result.length - 1];
    const firstBatch = pickDiverseSequence(unvisited, need, random, last?.author, last?.genre);
    result.push(...firstBatch);
  }

  if (result.length < initialSize && visitedPool.length > 0) {
    const tail = result[result.length - 1];
    result.push(
      ...pickDiverseSequence(visitedPool, initialSize - result.length, random, tail?.author, tail?.genre),
    );
  }

  return result;
}

export function appendFeedBatch(
  pool: readonly PlayFeedItem[],
  existingIds: ReadonlySet<string>,
  opts: AppendFeedOptions = {},
): PlayFeedItem[] {
  const filter = opts.filter ?? 'all';
  const batchSize = Math.max(1, opts.batchSize ?? 10);
  const random = opts.random ?? Math.random;

  const eligible = pool.filter(
    (item) => !existingIds.has(item.id) && (filter === 'mobile' ? item.mobile : true),
  );
  if (eligible.length === 0) return [];

  return pickDiverseSequence(eligible, batchSize, random, opts.lastAuthor, opts.lastGenre);
}
