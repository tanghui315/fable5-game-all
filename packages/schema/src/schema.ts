import { z } from 'zod';

/** `owner--repo--entry`, lowercase. Global identifier of a game entry. */
export const GAME_ID_PATTERN = /^[a-z0-9][a-z0-9-]*--[a-z0-9][a-z0-9-]*--[a-z0-9][a-z0-9-]*$/;
/** URL slug, kebab-case. */
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** Author id, matches `data/authors/<id>.yaml`. */
export const AUTHOR_ID_PATTERN = /^[a-z0-9][a-z0-9-]*$/;
/** Model names look like `fable-5.2` or `gpt-6` (optionally with a patch level). */
export const MODEL_NAME_PATTERN = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*-[0-9]+(?:\.[0-9]+)*$/;
/** Dates are stored as `YYYY-MM-DD` strings. */
export const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const isoDate = z.string().regex(ISO_DATE_PATTERN, 'must be a YYYY-MM-DD date');

/**
 * Copy shown on the site. Both languages are required: the site defaults to
 * English and switches to Chinese, so every entry needs both.
 */
export const LocalizedTextSchema = z
  .object({
    zh: z.string().min(1),
    en: z.string().min(1),
  })
  .strict();

/** Alias kept for readability: `title` and `summary` share the same shape. */
export const TitleSchema = LocalizedTextSchema;
/** Alias kept for readability: `title` and `summary` share the same shape. */
export const SummarySchema = LocalizedTextSchema;

export const GameKindSchema = z.enum(['game', 'demo']);
export const GameStatusSchema = z.enum(['published', 'archived']);
export const ControlSchema = z.enum(['keyboard', 'mouse', 'touch', 'gamepad']);
export const EvidenceLevelSchema = z.enum(['L1', 'L2', 'L3']);
export const DiscoveredBySchema = z.enum(['seed', 'github-search', 'submission', 'hn', 'manual']);
export const RejectedReasonSchema = z.enum([
  'not-a-game',
  'no-evidence',
  'ip-clone',
  'broken',
  'malicious',
  'duplicate',
  'author-optout',
  'policy',
]);
export const HealthStatusSchema = z.enum(['ok', 'broken', 'unknown']);

export const RepoSchema = z
  .object({
    url: z.string().url(),
    path: z.string().optional(),
    license: z.string().min(1).optional(),
  })
  .strict();

export const PlaySchema = z
  .object({
    url: z.string().url(),
    embeddable: z.boolean(),
    mirror_url: z.string().url().nullable().optional(),
  })
  .strict();

export const MediaSchema = z
  .object({
    cover: z.string().min(1),
    preview: z.string().min(1).optional(),
  })
  .strict();

export const ModelSchema = z
  .object({
    name: z.string().regex(MODEL_NAME_PATTERN, 'must look like fable-5.2 or gpt-6'),
    evidence: EvidenceLevelSchema,
    evidence_notes: z.string().min(1).optional(),
  })
  .strict();

export const GenerationSchema = z
  .object({
    tool: z.string().min(1).optional(),
    prompt_url: z.string().url().optional(),
    turns: z.number().int().nonnegative().optional(),
    cost_usd: z.number().nonnegative().optional(),
    duration_min: z.number().nonnegative().optional(),
    /** How many runs were merged into this entry (e.g. a task run twice). */
    runs: z.number().int().positive().optional(),
    notes: z.string().min(1).optional(),
  })
  .strict();

export const SourceSchema = z
  .object({
    discovered_by: DiscoveredBySchema,
    discovered_at: isoDate,
    published_at: isoDate.optional(),
  })
  .strict();

export const GameSchema = z
  .object({
    id: z
      .string()
      .regex(GAME_ID_PATTERN, 'must be owner--repo--entry (lowercase a-z0-9-)'),
    slug: z.string().regex(SLUG_PATTERN, 'must be kebab-case (a-z0-9 and single dashes)'),
    kind: GameKindSchema,
    status: GameStatusSchema,
    original: z.boolean().optional(),
    title: LocalizedTextSchema,
    summary: LocalizedTextSchema,
    author: z.string().regex(AUTHOR_ID_PATTERN, 'must be an author id (lowercase a-z0-9-)'),
    repo: RepoSchema.optional(),
    play: PlaySchema,
    media: MediaSchema,
    genre: z.string().min(1),
    tags: z.array(z.string().min(1)),
    controls: z.array(ControlSchema),
    mobile: z.boolean(),
    model: ModelSchema,
    generation: GenerationSchema.optional(),
    source: SourceSchema,
  })
  .strict();

export const AuthorSchema = z
  .object({
    id: z.string().regex(AUTHOR_ID_PATTERN, 'must be lowercase a-z0-9-'),
    name: z.string().min(1),
    github: z.string().min(1).nullable().optional(),
    x: z.string().min(1).nullable().optional(),
    website: z.string().url().nullable().optional(),
    avatar: z.string().url().nullable().optional(),
    claimed: z.boolean().default(false),
  })
  .strict();

export const RejectedSchema = z
  .object({
    repo: z.string().url(),
    reason: RejectedReasonSchema,
    note: z.string().min(1).optional(),
    date: isoDate,
  })
  .strict();

export const RejectedFileSchema = z.array(RejectedSchema);

/**
 * `data/featured.yaml` — the ordered hero rotation on the home page. Each
 * entry is a game id; the site falls back to the newest entries with a preview
 * when the file is empty or lists fewer than two usable games.
 */
export const FeaturedFileSchema = z
  .array(z.string().regex(GAME_ID_PATTERN, 'must be a game id (owner--repo--entry)'))
  .max(12, 'the hero shows at most 12 slides');

export const DuelContenderSchema = z
  .object({
    id: z.string().regex(SLUG_PATTERN, 'must be kebab-case (a-z0-9 and single dashes)'),
    model: z.string().min(1),
    title: LocalizedTextSchema,
    play_url: z.string().url(),
    embeddable: z.boolean().default(true),
    game_id: z
      .string()
      .regex(GAME_ID_PATTERN, 'must be owner--repo--entry (lowercase a-z0-9-)')
      .optional(),
    repo_path: z.string().min(1).optional(),
    turns: z.number().int().nonnegative().optional(),
    duration_min: z.number().nonnegative().optional(),
    cost_usd: z.number().nonnegative().optional(),
    note: LocalizedTextSchema.optional(),
  })
  .strict();

export const DuelSchema = z
  .object({
    id: z.string().regex(SLUG_PATTERN, 'must be kebab-case (a-z0-9 and single dashes)'),
    title: LocalizedTextSchema,
    summary: LocalizedTextSchema,
    prompt_summary: LocalizedTextSchema,
    prompt_url: z.string().url().optional(),
    repo_url: z.string().url(),
    author: z.string().regex(AUTHOR_ID_PATTERN, 'must be an author id (lowercase a-z0-9-)'),
    date: isoDate,
    contenders: z.array(DuelContenderSchema).min(2).max(12),
  })
  .strict();

export const DuelsFileSchema = z.array(DuelSchema);

export const SponsorPlacementSchema = z.enum(['home', 'receipts', 'duels', 'submit', 'tag_3d']);

export const SponsorKindSchema = z.enum(['sponsor', 'maker']);

export const LocalizedUrlSchema = z
  .object({
    en: z.string().url(),
    zh: z.string().url(),
  })
  .strict();

export const SponsorSchema = z
  .object({
    id: z.string().regex(SLUG_PATTERN, 'must be kebab-case (a-z0-9 and single dashes)'),
    active: z.boolean().default(false),
    kind: SponsorKindSchema.default('sponsor'),
    placement: z.array(SponsorPlacementSchema).min(1),
    name: z.string().min(1),
    tagline: LocalizedTextSchema,
    cta: LocalizedTextSchema,
    url: z.string().url(),
    localized_url: LocalizedUrlSchema.optional(),
    disclosure: LocalizedTextSchema.optional(),
  })
  .strict();

export const SponsorsFileSchema = z.array(SponsorSchema);

/** `data/_generated/repos.json` — keyed by repository URL. */
export const RepoRecordSchema = z
  .object({
    stars: z.number().int().nonnegative().optional(),
    last_commit: z.string().min(1).optional(),
    alive: z.boolean().optional(),
    checked_at: z.string().min(1).optional(),
  })
  .passthrough();

export const ReposFileSchema = z.record(z.string(), RepoRecordSchema);

/** `data/_generated/health.json` — keyed by `play.url`. */
export const HealthRecordSchema = z
  .object({
    checked_at: z.string().min(1),
    status: HealthStatusSchema.optional(),
    http_status: z.number().int().nullable().optional(),
    embeddable: z.boolean().optional(),
    console_errors: z.number().int().nonnegative().optional(),
    note: z.string().min(1).optional(),
  })
  .passthrough();

export const HealthFileSchema = z.record(z.string(), HealthRecordSchema);

/** `data/_generated/popularity.json` — per-game play metrics rolled up from D1. */
export const PopularityRecordSchema = z
  .object({
    plays_7d: z.number().int().nonnegative(),
    plays_prev_7d: z.number().int().nonnegative(),
    plays_30d: z.number().int().nonnegative(),
    plays_total: z.number().int().nonnegative(),
    upvotes_total: z.number().int().nonnegative().optional(),
  })
  .passthrough();

export const PopularityFileSchema = z
  .object({
    updated_at: z.string().min(1).optional(),
    games: z.record(z.string(), PopularityRecordSchema).default({}),
  })
  .passthrough();

export type LocalizedText = z.infer<typeof LocalizedTextSchema>;
export type Title = LocalizedText;
export type Summary = LocalizedText;
export type GameKind = z.infer<typeof GameKindSchema>;
export type GameStatus = z.infer<typeof GameStatusSchema>;
export type Control = z.infer<typeof ControlSchema>;
export type EvidenceLevel = z.infer<typeof EvidenceLevelSchema>;
export type DiscoveredBy = z.infer<typeof DiscoveredBySchema>;
export type RejectedReason = z.infer<typeof RejectedReasonSchema>;
export type HealthStatus = z.infer<typeof HealthStatusSchema>;
export type Repo = z.infer<typeof RepoSchema>;
export type Play = z.infer<typeof PlaySchema>;
export type Media = z.infer<typeof MediaSchema>;
export type Model = z.infer<typeof ModelSchema>;
export type Generation = z.infer<typeof GenerationSchema>;
export type Source = z.infer<typeof SourceSchema>;
export type Game = z.infer<typeof GameSchema>;
export type GameInput = z.input<typeof GameSchema>;
export type Author = z.infer<typeof AuthorSchema>;
export type AuthorInput = z.input<typeof AuthorSchema>;
export type Rejected = z.infer<typeof RejectedSchema>;
export type Featured = z.infer<typeof FeaturedFileSchema>;
export type DuelContender = z.infer<typeof DuelContenderSchema>;
export type Duel = z.infer<typeof DuelSchema>;
export type DuelsFile = z.infer<typeof DuelsFileSchema>;
export type SponsorPlacement = z.infer<typeof SponsorPlacementSchema>;
export type SponsorKind = z.infer<typeof SponsorKindSchema>;
export type Sponsor = z.infer<typeof SponsorSchema>;
export type SponsorsFile = z.infer<typeof SponsorsFileSchema>;
export type RepoRecord = z.infer<typeof RepoRecordSchema>;
export type ReposFile = z.infer<typeof ReposFileSchema>;
export type HealthRecord = z.infer<typeof HealthRecordSchema>;
export type HealthFile = z.infer<typeof HealthFileSchema>;
export type PopularityRecord = z.infer<typeof PopularityRecordSchema>;
export type PopularityFile = z.infer<typeof PopularityFileSchema>;

/**
 * Turn a ZodError into stable, human readable strings such as
 * `play.url: Invalid url`.
 */
export function formatZodIssues(error: z.ZodError): string[] {
  return error.issues.map((issue) => {
    const at = issue.path.length > 0 ? issue.path.join('.') : '(root)';
    return `${at}: ${issue.message}`;
  });
}
