import { existsSync } from 'node:fs';
import path from 'node:path';
import {
  loadData,
  type Author,
  type Control,
  type Duel,
  type Game,
  type HealthRecord,
  type PopularityRecord,
  type RepoRecord,
  type Sponsor,
  type SponsorPlacement,
} from '@fable5/schema';
import { resolveDataRoot } from './data-root.mjs';
import { compareSlug, contenderMatchesModel, isDuelLive, orderComparisonPair } from './models.mjs';
import { t, tagLabel, type Lang } from '../i18n';
import { normalizeToolName } from './tools';

export const DATA_ROOT = resolveDataRoot();

export const SITE_URL = 'https://stubhall.com';
export const GITHUB_REPO = 'https://github.com/tanghui315/fable5-game-all';
export const X_URL = 'https://x.com/felixtang4v';
export const SUBMIT_URL = `${GITHUB_REPO}/issues/new?template=submit-game.yml`;
export const TAKEDOWN_URL = `${GITHUB_REPO}/issues/new?template=takedown.yml`;

/** Shown when an entry references media the build cannot find. */
const COVER_PLACEHOLDER = '/cover-placeholder.svg';

/** True when a site-relative media URL has a file under the data root. */
function mediaFileExists(url: string): boolean {
  if (!url.startsWith('/media/')) return true;
  return existsSync(path.join(DATA_ROOT, url.slice(1)));
}

/** Minimum 7-day plays before a game qualifies for the Rising sort. */
export const MIN_RISING_PLAYS_7D = 3;
/** Minimum lifetime plays before play counts are rendered in the UI. */
export const MIN_DISPLAY_PLAYS = 5;

export function computePopularScore(popularity: PopularityRecord | null): number {
  if (!popularity) return 0;
  return popularity.plays_7d * 2 + popularity.plays_30d + (popularity.upvotes_total ?? 0) * 3;
}

export function computeRisingScore(popularity: PopularityRecord | null): number {
  if (!popularity || popularity.plays_7d < MIN_RISING_PLAYS_7D) return 0;
  return Number(((popularity.plays_7d + 1) / (popularity.plays_prev_7d + 5)).toFixed(4));
}

export interface GameView {
  game: Game;
  author: Author | null;
  health: HealthRecord | null;
  repoStats: RepoRecord | null;
  popularity: PopularityRecord | null;
  popularScore: number;
  risingScore: number;
  /** Site-relative URL, e.g. `/media/<id>/cover.webp`, or an absolute URL. */
  coverUrl: string;
  previewUrl: string | null;
  isBroken: boolean;
  embeddable: boolean;
  /** `YYYY-MM-DD` used for "最新" sorting and the featured pick. */
  date: string;
}

export interface SiteData {
  authors: Author[];
  games: GameView[];
  /** `data/featured.yaml`: ordered game ids for the home hero. */
  featured: string[];
  duels: Duel[];
  sponsors: Sponsor[];
  duelsByGameId: Map<string, Duel[]>;
  bySlug: Map<string, GameView>;
  byId: Map<string, GameView>;
  authorById: Map<string, Author>;
}

let cached: SiteData | undefined;

export function getSiteData(): SiteData {
  if (cached) return cached;
  const { authors, games, generated, featured, duels, sponsors } = loadData(DATA_ROOT);
  const authorById = new Map(authors.map((author) => [author.id, author]));
  const views: GameView[] = games.map((game) => {
    const health = generated.health[game.play.url] ?? null;
    const repoStats = game.repo ? (generated.repos[game.repo.url] ?? null) : null;
    const popularity = generated.popularity.games[game.id] ?? null;
    const cover = mediaUrl(game.media.cover);
    const preview = mediaUrl(game.media.preview);
    return {
      game,
      author: authorById.get(game.author) ?? null,
      health,
      repoStats,
      popularity,
      popularScore: computePopularScore(popularity),
      risingScore: computeRisingScore(popularity),
      coverUrl: cover && mediaFileExists(cover) ? cover : COVER_PLACEHOLDER,
      previewUrl: preview && mediaFileExists(preview) ? preview : null,
      isBroken: health?.status === 'broken',
      embeddable: game.play.embeddable,
      date: game.source.published_at ?? game.source.discovered_at,
    };
  });
  views.sort(
    (a, b) =>
      b.date.localeCompare(a.date) || a.game.title.en.localeCompare(b.game.title.en, 'en'),
  );
  const rawGamesById = new Map(games.map((game) => [game.id, game]));
  const sortedDuels = duels
    .filter((duel) => isDuelLive(duel, rawGamesById, generated.health))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.en.localeCompare(b.title.en, 'en'));
  const duelsByGameId = new Map<string, Duel[]>();
  for (const duel of sortedDuels) {
    for (const contender of duel.contenders) {
      if (!contender.game_id) continue;
      const list = duelsByGameId.get(contender.game_id) ?? [];
      if (!list.includes(duel)) list.push(duel);
      duelsByGameId.set(contender.game_id, list);
    }
  }
  cached = {
    authors,
    games: views,
    featured,
    duels: sortedDuels,
    sponsors,
    duelsByGameId,
    bySlug: new Map(views.map((view) => [view.game.slug, view])),
    byId: new Map(views.map((view) => [view.game.id, view])),
    authorById,
  };
  return cached;
}

/** Data media paths are relative to the data root (`media/<id>/cover.webp`). */
export function mediaUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  if (/^https?:\/\//i.test(value)) return value;
  const clean = value.replace(/^\.?\//, '');
  return clean.startsWith('media/') ? `/${clean}` : `/media/${clean}`;
}

/** Lists (home, author, related) hide archived entries and broken links. */
export function isListed(view: GameView): boolean {
  return view.game.status === 'published' && !view.isBroken;
}

export function listedGames(): GameView[] {
  return getSiteData().games.filter(isListed);
}

export function byLatest(a: GameView, b: GameView): number {
  return b.date.localeCompare(a.date) || a.game.title.en.localeCompare(b.game.title.en, 'en');
}

export function latestGames(): GameView[] {
  return listedGames().sort(byLatest);
}

/** How many receipt fields a generation must publish to anchor the hero. */
const HERO_RECEIPT_FIELDS = ['turns', 'cost_usd', 'duration_min'] as const;

/** Number of published receipt fields (0–3). */
function receiptFields(view: GameView): number {
  const generation = view.game.generation;
  if (!generation) return 0;
  return HERO_RECEIPT_FIELDS.filter((field) => generation[field] !== undefined).length;
}

/** The featured hero: the most recent listed game with real cover art and a
    receipt worth showing — at least two of turns / cost / duration. Ties on
    date go to the fuller receipt. Falls back progressively. */
export function featuredGame(): GameView | null {
  const listed = listedGames();
  const gamesOnly = listed.filter((view) => view.game.kind === 'game');
  const documented = gamesOnly
    .filter((view) => hasCoverArt(view) && receiptFields(view) >= 2)
    .map((view, index) => ({ view, index }))
    .sort(
      (a, b) =>
        b.view.date.localeCompare(a.view.date) ||
        receiptFields(b.view) - receiptFields(a.view) ||
        a.index - b.index,
    )
    .map(({ view }) => view);
  return (
    documented[0] ??
    gamesOnly.find(hasCoverArt) ??
    gamesOnly[0] ??
    listed[0] ??
    null
  );
}

/** False when the entry references art the build could not find. */
export function hasCoverArt(view: GameView): boolean {
  return view.coverUrl !== COVER_PLACEHOLDER;
}

/** The most slides the hero will rotate through. */
export const HERO_SLIDE_LIMIT = 5;

/** A cover-only game still earns a hero slot while it is this fresh. */
const FRESH_HERO_DAYS = 21;

/**
 * Games the hero may show: real cover art plus an animated preview, or a fresh cover.
 * Auto-fill order prefers animated previews first, then newest date, then duel/L3
 * entries, then title tie-break. Explicit entries in `data/featured.yaml` keep
 * their curated order regardless of preview presence.
 */
function heroCandidates(): GameView[] {
  const now = Date.now();
  return listedGames()
    .filter((view) => {
      if (view.game.kind !== 'game' || !hasCoverArt(view)) return false;
      if (view.previewUrl !== null) return true;
      const date = Date.parse(view.date);
      return Number.isFinite(date) && now - date <= FRESH_HERO_DAYS * 86_400_000;
    })
    .sort((a, b) => {
      const aAnimated = a.previewUrl !== null ? 1 : 0;
      const bAnimated = b.previewUrl !== null ? 1 : 0;
      if (aAnimated !== bAnimated) return bAnimated - aAnimated;
      const dateDiff = b.date.localeCompare(a.date);
      if (dateDiff !== 0) return dateDiff;
      const aSignal =
        duelsForGame(a.game.id).length > 0 || a.game.model.evidence === 'L3' ? 1 : 0;
      const bSignal =
        duelsForGame(b.game.id).length > 0 || b.game.model.evidence === 'L3' ? 1 : 0;
      if (aSignal !== bSignal) return bSignal - aSignal;
      return byLatest(a, b);
    });
}

/**
 * Slides for the home hero: `data/featured.yaml` first, then the newest
 * entries that have a preview.
 *
 * A curated id is skipped when the entry is archived, broken, hidden or has no
 * preview, so the file can keep listing something that is temporarily down.
 * The list is deliberately shorter than the slide limit: the remaining slots
 * take the newest previewed entries, so new games rotate in on their own
 * without anyone editing the file. Falls back to `featuredGame()` so a
 * repository with no previews at all still shows a cover.
 */
export function heroSlides(limit = HERO_SLIDE_LIMIT): GameView[] {
  const candidates = heroCandidates();
  const byId = new Map(candidates.map((view) => [view.game.id, view]));
  const chosen: GameView[] = [];
  for (const id of getSiteData().featured) {
    if (chosen.length >= limit) break;
    const view = byId.get(id);
    if (view !== undefined && !chosen.includes(view)) chosen.push(view);
  }
  for (const view of candidates) {
    if (chosen.length >= limit) break;
    if (!chosen.includes(view)) chosen.push(view);
  }
  if (chosen.length > 0) return chosen;
  const fallback = featuredGame();
  return fallback === null ? [] : [fallback];
}

export function authorName(view: GameView): string {
  return view.author?.name ?? view.game.author;
}

export function gameTitle(view: GameView, lang: Lang): string {
  return view.game.title[lang] || view.game.title.zh;
}

export function gameSummary(view: GameView, lang: Lang): string {
  return view.game.summary[lang] || view.game.summary.zh;
}

export function controlsLabel(lang: Lang, controls: Control[]): string {
  const separator = lang === 'zh' ? '、' : ', ';
  return controls.map((control) => t(lang, `control.${control}` as const)).join(separator);
}

const HAS_CJK_RE = /[\u3400-\u9fff]/;

export function evidenceLabel(lang: Lang, level: 'L1' | 'L2' | 'L3', notes?: string): string {
  const name = t(lang, `evidence.${level}` as const);
  const trimmed = notes?.trim();
  const useNotes = Boolean(trimmed) && !(lang === 'en' && HAS_CJK_RE.test(trimmed!));
  const detail = useNotes ? trimmed! : t(lang, `evidence.desc${level}` as const);
  return t(lang, 'evidence.labelNotes', { level, name, notes: detail });
}

export function formatMonthDay(value: string | undefined, lang: Lang): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatCost(value: number): string {
  return `$${value.toFixed(2)}`;
}

export function formatDuration(value: number, lang: Lang): string {
  const amount = new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
    maximumFractionDigits: 1,
  }).format(value);
  return t(lang, 'units.minute', { value: amount });
}

export function formatCount(value: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : 'en-US').format(value);
}

/** One meta line for a cover: author plus turns/cost when published. */
export function cardMeta(view: GameView, lang: Lang): { author: string; extra: string | null } {
  const generation = view.game.generation;
  const extra =
    generation?.turns !== undefined
      ? t(lang, 'common.turns', { turns: generation.turns })
      : generation?.cost_usd !== undefined
        ? formatCost(generation.cost_usd)
        : null;
  return { author: authorName(view), extra };
}

export function tagsFor(games: GameView[], lang: Lang): string[] {
  const counts = new Map<string, number>();
  for (const view of games) {
    for (const tag of view.game.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort(
      (a, b) =>
        b[1] - a[1] ||
        tagLabel(lang, a[0]).localeCompare(tagLabel(lang, b[0]), lang === 'zh' ? 'zh-CN' : 'en'),
    )
    .map(([tag]) => tag);
}

export function sameRepoGames(view: GameView): GameView[] {
  const repoUrl = view.game.repo?.url;
  if (!repoUrl) return [];
  return listedGames()
    .filter((other) => other.game.id !== view.game.id && other.game.repo?.url === repoUrl)
    .sort(byLatest);
}

export function gamesByAuthor(authorId: string): GameView[] {
  return listedGames()
    .filter((view) => view.game.author === authorId)
    .sort(byLatest);
}

export const MIN_COLLECTION_GAMES = 5;
export const EXCLUDED_COLLECTION_TAGS = new Set(['fable', 'web']);
export const SIMILARITY_IGNORED_TAGS = new Set(['fable', 'web']);
export const PLAYABLE_GENRE_SLUGS = new Set([
  'arcade',
  'showcase',
  'simulation',
  'racing',
  'puzzle',
  'shooter',
  'action',
  'adventure',
  'sandbox',
  'strategy',
  'driving',
  'rpg',
  'sports',
  'platformer',
  'horror',
  'runner',
  'experimental',
  'fighting',
]);

export function similarGames(view: GameView, limit = 6): GameView[] {
  const excluded = new Set([view.game.id, ...sameRepoGames(view).map((other) => other.game.id)]);
  const viewTags = new Set(view.game.tags.filter((tag) => !SIMILARITY_IGNORED_TAGS.has(tag)));

  const scored: { view: GameView; score: number }[] = [];
  for (const candidate of listedGames()) {
    if (excluded.has(candidate.game.id)) continue;
    let score = 0;
    if (candidate.game.genre === view.game.genre) score += 3;
    for (const tag of candidate.game.tags) {
      if (viewTags.has(tag)) score += 2;
    }
    if (candidate.game.kind === view.game.kind) score += 1;
    if (score > 0) scored.push({ view: candidate, score });
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      b.view.popularScore - a.view.popularScore ||
      b.view.date.localeCompare(a.view.date) ||
      a.view.game.title.en.localeCompare(b.view.game.title.en, 'en'),
  );
  return scored.slice(0, limit).map(({ view: candidate }) => candidate);
}

export function qualifyingModels(
  min = MIN_COLLECTION_GAMES,
): { model: string; games: GameView[] }[] {
  const byModel = new Map<string, GameView[]>();
  for (const view of listedGames()) {
    const name = view.game.model.name;
    const list = byModel.get(name) ?? [];
    list.push(view);
    byModel.set(name, list);
  }
  return [...byModel.entries()]
    .filter(([, games]) => games.length >= min)
    .map(([model, games]) => ({ model, games: games.sort(byLatest) }))
    .sort((a, b) => b.games.length - a.games.length || a.model.localeCompare(b.model, 'en'));
}

export function qualifyingTags(min = MIN_COLLECTION_GAMES): { tag: string; games: GameView[] }[] {
  const byTag = new Map<string, GameView[]>();
  for (const view of listedGames()) {
    const bucketKeys = new Set(view.game.tags);
    if (view.game.genre && view.game.genre !== 'other') {
      bucketKeys.add(view.game.genre);
    }
    for (const tag of bucketKeys) {
      if (EXCLUDED_COLLECTION_TAGS.has(tag)) continue;
      const list = byTag.get(tag) ?? [];
      list.push(view);
      byTag.set(tag, list);
    }
  }
  return [...byTag.entries()]
    .filter(([, games]) => games.length >= min)
    .map(([tag, games]) => ({ tag, games: games.sort(byLatest) }))
    .sort((a, b) => b.games.length - a.games.length || a.tag.localeCompare(b.tag, 'en'));
}

export function qualifyingModelSet(min = MIN_COLLECTION_GAMES): Set<string> {
  return new Set(qualifyingModels(min).map(({ model }) => model));
}

export function qualifyingTagSet(min = MIN_COLLECTION_GAMES): Set<string> {
  return new Set(qualifyingTags(min).map(({ tag }) => tag));
}

export function hasGenerationReceipt(view: GameView): boolean {
  const gen = view.game.generation;
  if (!gen) return false;
  return (
    gen.turns !== undefined ||
    gen.cost_usd !== undefined ||
    gen.duration_min !== undefined ||
    gen.prompt_url !== undefined ||
    gen.tool !== undefined
  );
}

const QUANT_RECEIPT_FIELDS = ['cost_usd', 'turns', 'duration_min', 'prompt_url'] as const;

function quantReceiptScore(view: GameView): number {
  const gen = view.game.generation;
  if (!gen) return 0;
  return QUANT_RECEIPT_FIELDS.filter((field) => gen[field] !== undefined).length;
}

export function receiptGames(): GameView[] {
  return listedGames()
    .filter(hasGenerationReceipt)
    .sort(
      (a, b) =>
        quantReceiptScore(b) - quantReceiptScore(a) ||
        b.date.localeCompare(a.date) ||
        a.game.title.en.localeCompare(b.game.title.en, 'en'),
    );
}

export function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[mid] ?? null;
  const lo = sorted[mid - 1];
  const hi = sorted[mid];
  return lo !== undefined && hi !== undefined ? (lo + hi) / 2 : null;
}

export interface NumericDistribution {
  count: number;
  min: number;
  median: number;
  max: number;
}

function summarizeNumbers(values: number[]): NumericDistribution | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const minVal = sorted[0];
  const maxVal = sorted[sorted.length - 1];
  const medVal = median(sorted);
  if (minVal === undefined || maxVal === undefined || medVal === null) return null;
  return { count: sorted.length, min: minVal, median: medVal, max: maxVal };
}

export interface ReceiptStatsSummary {
  totalListed: number;
  receiptCount: number;
  l3Count: number;
  promptCount: number;
  cost: NumericDistribution | null;
  turns: NumericDistribution | null;
  duration: NumericDistribution | null;
}

export function receiptStats(): ReceiptStatsSummary {
  const listed = listedGames();
  const withReceipts = listed.filter(hasGenerationReceipt);
  const costs: number[] = [];
  const turns: number[] = [];
  const durations: number[] = [];
  let promptCount = 0;

  for (const view of withReceipts) {
    const gen = view.game.generation;
    if (!gen) continue;
    if (gen.cost_usd !== undefined) costs.push(gen.cost_usd);
    if (gen.turns !== undefined) turns.push(gen.turns);
    if (gen.duration_min !== undefined) durations.push(gen.duration_min);
    if (gen.prompt_url !== undefined) promptCount += 1;
  }

  return {
    totalListed: listed.length,
    receiptCount: withReceipts.length,
    l3Count: listed.filter((view) => view.game.model.evidence === 'L3').length,
    promptCount,
    cost: summarizeNumbers(costs),
    turns: summarizeNumbers(turns),
    duration: summarizeNumbers(durations),
  };
}

export function latestPublishedDate(games: GameView[] = listedGames()): string | null {
  let latest = '';
  for (const view of games) {
    if (view.date > latest) latest = view.date;
  }
  return latest || null;
}

export function allDuels(): Duel[] {
  return getSiteData().duels;
}

export function duelsForGame(gameId: string): Duel[] {
  return getSiteData().duelsByGameId.get(gameId) ?? [];
}

export function activeSponsors(placement: SponsorPlacement): Sponsor[] {
  return getSiteData().sponsors.filter(
    (sponsor) => sponsor.active && sponsor.placement.includes(placement),
  );
}

export interface ToolCount {
  name: string;
  count: number;
}

export function toolStackSummary(): ToolCount[] {
  const counts = new Map<string, number>();
  for (const view of listedGames()) {
    const raw = view.game.generation?.tool?.trim();
    if (!raw) continue;
    const normalized = normalizeToolName(raw);
    counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'en'));
}

export function duelsForModel(modelId: string): Duel[] {
  return allDuels().filter((duel) =>
    duel.contenders.some((contender) => contenderMatchesModel(contender.model, modelId)),
  );
}

export function sharedDuels(modelA: string, modelB: string): Duel[] {
  return allDuels().filter(
    (duel) =>
      duel.contenders.some((c) => contenderMatchesModel(c.model, modelA)) &&
      duel.contenders.some((c) => contenderMatchesModel(c.model, modelB)),
  );
}

export interface ModelBenchmarkRow {
  model: string;
  games: GameView[];
  count: number;
  gameKindCount: number;
  demoKindCount: number;
  receiptCount: number;
  l3Count: number;
  mobileCount: number;
  threejsCount: number;
  webgpuCount: number;
  duelCount: number;
  plays7d: number;
  playsTotal: number;
  upvotesTotal: number;
  avgPlaysPerGame: number;
  cost: NumericDistribution | null;
  turns: NumericDistribution | null;
  duration: NumericDistribution | null;
  topTags: string[];
  latestDate: string;
}

export function modelBenchmarkSummary(min = MIN_COLLECTION_GAMES): ModelBenchmarkRow[] {
  return qualifyingModels(min).map(({ model, games }) => {
    const costs: number[] = [];
    const turns: number[] = [];
    const durations: number[] = [];
    let gameKindCount = 0;
    let demoKindCount = 0;
    let receiptCount = 0;
    let l3Count = 0;
    let mobileCount = 0;
    let threejsCount = 0;
    let webgpuCount = 0;
    let plays7d = 0;
    let playsTotal = 0;
    let upvotesTotal = 0;
    let latestDate = '';
    const tagFreq = new Map<string, number>();

    for (const view of games) {
      const { game } = view;
      if (game.kind === 'game') gameKindCount += 1;
      else demoKindCount += 1;
      if (hasGenerationReceipt(view)) receiptCount += 1;
      if (game.model.evidence === 'L3') l3Count += 1;
      if (game.mobile) mobileCount += 1;
      if (game.tags.includes('threejs')) threejsCount += 1;
      if (game.tags.includes('webgpu')) webgpuCount += 1;
      plays7d += view.popularity?.plays_7d ?? 0;
      playsTotal += view.popularity?.plays_total ?? 0;
      upvotesTotal += view.popularity?.upvotes_total ?? 0;
      if (view.date > latestDate) latestDate = view.date;
      if (game.generation?.cost_usd !== undefined) costs.push(game.generation.cost_usd);
      if (game.generation?.turns !== undefined) turns.push(game.generation.turns);
      if (game.generation?.duration_min !== undefined) durations.push(game.generation.duration_min);
      for (const tag of new Set(game.tags)) {
        if (EXCLUDED_COLLECTION_TAGS.has(tag)) continue;
        tagFreq.set(tag, (tagFreq.get(tag) ?? 0) + 1);
      }
    }

    const topTags = [...tagFreq.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'en'))
      .slice(0, 4)
      .map(([tag]) => tag);

    return {
      model,
      games,
      count: games.length,
      gameKindCount,
      demoKindCount,
      receiptCount,
      l3Count,
      mobileCount,
      threejsCount,
      webgpuCount,
      duelCount: duelsForModel(model).length,
      plays7d,
      playsTotal,
      upvotesTotal,
      avgPlaysPerGame: Number((playsTotal / Math.max(games.length, 1)).toFixed(1)),
      cost: summarizeNumbers(costs),
      turns: summarizeNumbers(turns),
      duration: summarizeNumbers(durations),
      topTags,
      latestDate,
    };
  });
}

export interface ModelComparisonPair {
  slug: string;
  modelA: string;
  modelB: string;
  benchA: ModelBenchmarkRow;
  benchB: ModelBenchmarkRow;
  duels: Duel[];
  latestDate: string;
}

export function modelComparisonPairs(min = MIN_COLLECTION_GAMES): ModelComparisonPair[] {
  const rows = modelBenchmarkSummary(min);
  const seen = new Set<string>();
  const pairs: ModelComparisonPair[] = [];

  for (let i = 0; i < rows.length; i += 1) {
    for (let j = i + 1; j < rows.length; j += 1) {
      const [first, second] = orderComparisonPair(rows[i]!, rows[j]!);
      const slug = compareSlug(first.model, second.model);
      if (seen.has(slug)) continue;
      seen.add(slug);
      const duels = sharedDuels(first.model, second.model);
      if (duels.length === 0) continue;
      const latestDuelDate = duels.reduce((max, duel) => (duel.date > max ? duel.date : max), '');
      const latestDate = [first.latestDate, second.latestDate, latestDuelDate]
        .filter(Boolean)
        .sort()
        .pop() ?? '';
      pairs.push({
        slug,
        modelA: first.model,
        modelB: second.model,
        benchA: first,
        benchB: second,
        duels,
        latestDate,
      });
    }
  }

  return pairs.sort(
    (a, b) =>
      b.duels.length - a.duels.length ||
      b.latestDate.localeCompare(a.latestDate) ||
      a.slug.localeCompare(b.slug, 'en'),
  );
}
