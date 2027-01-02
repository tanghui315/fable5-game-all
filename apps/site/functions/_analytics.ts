import type { DedupCache, PagesEnv } from './_types';

export const ALLOWED_ORIGIN = 'https://stubhall.com';
export const GAME_ID_RE = /^[a-z0-9][a-z0-9-]*--[a-z0-9][a-z0-9-]*--[a-z0-9][a-z0-9-]*$/;
export const PARTNER_TARGET_RE = /^[a-z0-9][a-z0-9-]{0,31}:[a-z0-9][a-z0-9_-]{0,31}$/;
export const SWIPE_METRIC_RE =
  /^(?:open|play_1|play_2|play_3|depth_2|depth_3|depth_5|depth_10|depth_20|filter_mobile|share|cta_banner|cta_header|cta_catalogue)$/;
export const BOT_UA_RE =
  /bot|crawler|spider|headless|lighthouse|pingdom|uptime|curl|wget|python-requests|httpclient|scrapy|go-http-client|slurp|facebookexternalhit|twitterbot|discordbot|telegrambot|whatsapp/i;

export const MAX_BODY_CHARS = 1024;
export const MAX_GAME_ID_CHARS = 140;
export const MAX_PARTNER_TARGET_CHARS = 64;
export const MAX_SWIPE_METRIC_CHARS = 32;
const MAX_SEARCH_CHARS = 64;

export function utcDay(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function shiftUtcDay(day: string, deltaDays: number): string {
  const time = Date.parse(`${day}T00:00:00Z`);
  return new Date(time + deltaDays * 86_400_000).toISOString().slice(0, 10);
}

export function normalizeSearchQuery(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, ' ').slice(0, MAX_SEARCH_CHARS);
}

function isLocalhost(hostname: string): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1';
}

function parseOrigin(value: string | null): string | null {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

export function isAllowedOrigin(request: Request): boolean {
  const secFetchSite = request.headers.get('sec-fetch-site');
  if (secFetchSite !== null && secFetchSite !== 'same-origin') {
    return false;
  }

  const origin =
    parseOrigin(request.headers.get('origin')) ?? parseOrigin(request.headers.get('referer'));
  if (!origin) return false;
  if (origin === ALLOWED_ORIGIN) return true;

  try {
    const reqUrl = new URL(request.url);
    const origUrl = new URL(origin);
    return isLocalhost(reqUrl.hostname) && isLocalhost(origUrl.hostname);
  } catch {
    return false;
  }
}

export async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function resolveDefaultCache(): DedupCache | null {
  const candidate = (globalThis as unknown as { caches?: { default?: DedupCache } }).caches?.default;
  return candidate ?? null;
}

export function clientIp(request: Request): string {
  return (
    request.headers.get('cf-connecting-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  );
}

export function noStore(status: number, body?: string): Response {
  return new Response(body ?? null, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

export interface EventPostOptions {
  cache?: DedupCache | null;
  waitUntil?: (promise: Promise<unknown>) => void;
  now?: Date;
}

export async function handleEventPost(
  request: Request,
  env: PagesEnv,
  options: EventPostOptions = {},
): Promise<Response> {
  if (!isAllowedOrigin(request)) {
    return noStore(403, 'Forbidden');
  }

  const userAgent = request.headers.get('user-agent') ?? '';
  if (userAgent.trim() === '' || BOT_UA_RE.test(userAgent)) {
    return noStore(204);
  }

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_CHARS) {
    return noStore(413, 'Payload Too Large');
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return noStore(400, 'Invalid JSON');
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return noStore(400, 'Invalid payload');
  }

  const payload = parsed as Record<string, unknown>;
  const lang = payload.lang;
  if (lang !== 'en' && lang !== 'zh') {
    return noStore(400, 'Invalid lang');
  }

  const event = payload.event;
  if (
    event !== 'play_start' &&
    event !== 'open_external' &&
    event !== 'search' &&
    event !== 'partner_click' &&
    event !== 'swipe_play' &&
    event !== 'swipe_metric'
  ) {
    return noStore(400, 'Invalid event');
  }

  let target = '';
  let gameId = '';
  let searchQuery = '';
  let zeroHits = 0;

  if (event === 'play_start' || event === 'open_external' || event === 'swipe_play') {
    const rawId = payload.game_id;
    if (typeof rawId !== 'string' || rawId.length > MAX_GAME_ID_CHARS || !GAME_ID_RE.test(rawId)) {
      return noStore(400, 'Invalid game_id');
    }
    gameId = rawId;
    target = rawId;
  } else if (event === 'partner_click') {
    const rawTarget = payload.target;
    if (
      typeof rawTarget !== 'string' ||
      rawTarget.length > MAX_PARTNER_TARGET_CHARS ||
      !PARTNER_TARGET_RE.test(rawTarget)
    ) {
      return noStore(400, 'Invalid target');
    }
    gameId = rawTarget;
    target = rawTarget;
  } else if (event === 'swipe_metric') {
    const rawMetric = payload.metric;
    if (
      typeof rawMetric !== 'string' ||
      rawMetric.length > MAX_SWIPE_METRIC_CHARS ||
      !SWIPE_METRIC_RE.test(rawMetric)
    ) {
      return noStore(400, 'Invalid metric');
    }
    gameId = `swipe:${rawMetric}`;
    target = `swipe:${rawMetric}`;
  } else {
    if (typeof payload.query !== 'string') {
      return noStore(400, 'Invalid query');
    }
    searchQuery = normalizeSearchQuery(payload.query);
    if (searchQuery.length < 2) {
      return noStore(400, 'Query too short');
    }
    const hits = payload.hits;
    if (typeof hits !== 'number' || !Number.isInteger(hits) || hits < 0) {
      return noStore(400, 'Invalid hits');
    }
    zeroHits = hits === 0 ? 1 : 0;
    target = `${lang}:${searchQuery}`;
  }

  if (!env.DB) {
    return new Response(JSON.stringify({ error: 'Database unavailable' }), {
      status: 503,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }

  const now = options.now ?? new Date();
  const day = utcDay(now);
  const ip = clientIp(request);
  const cache = 'cache' in options ? (options.cache ?? null) : resolveDefaultCache();
  const dedupKey = `https://dedup.stubhall.internal/${await sha256Hex(`${day}|${ip}|${event}|${target}`)}`;

  if (cache) {
    const cached = await cache.match(new Request(dedupKey));
    if (cached) {
      return noStore(204);
    }
  }

  if (
    event === 'play_start' ||
    event === 'open_external' ||
    event === 'partner_click' ||
    event === 'swipe_play' ||
    event === 'swipe_metric'
  ) {
    await env.DB.prepare(
      `INSERT INTO game_daily (day, game_id, event, lang, count)
       VALUES (?1, ?2, ?3, ?4, 1)
       ON CONFLICT(day, game_id, event, lang) DO UPDATE SET count = count + 1`,
    )
      .bind(day, gameId, event, lang)
      .run();
  } else {
    await env.DB.prepare(
      `INSERT INTO search_daily (day, query, lang, count, zero_hits)
       VALUES (?1, ?2, ?3, 1, ?4)
       ON CONFLICT(day, query, lang) DO UPDATE SET count = count + 1, zero_hits = zero_hits + excluded.zero_hits`,
    )
      .bind(day, searchQuery, lang, zeroHits)
      .run();
  }

  if (cache) {
    const putPromise = cache.put(
      new Request(dedupKey),
      new Response('1', { headers: { 'Cache-Control': 'public, max-age=3600' } }),
    );
    if (options.waitUntil) {
      options.waitUntil(putPromise);
    } else {
      await putPromise;
    }
  }

  return noStore(204);
}

interface PopularityRow {
  game_id: string;
  plays_7d: number | null;
  plays_prev_7d: number | null;
  plays_30d: number | null;
  plays_total: number | null;
  upvotes_total?: number | null;
}

export async function handlePopularityGet(
  env: PagesEnv,
  now: Date = new Date(),
): Promise<Response> {
  if (!env.DB) {
    return new Response(JSON.stringify({ error: 'Database unavailable' }), {
      status: 503,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }

  const today = utcDay(now);
  const d7 = shiftUtcDay(today, -6);
  const d14 = shiftUtcDay(today, -13);
  const d30 = shiftUtcDay(today, -29);

  // Query game_daily only; search_daily is private and never exposed.
  const { results } = await env.DB.prepare(
    `SELECT
       game_id,
       SUM(CASE WHEN event IN ('play_start', 'open_external') AND day >= ?1 THEN count ELSE 0 END) AS plays_7d,
       SUM(CASE WHEN event IN ('play_start', 'open_external') AND day >= ?2 AND day < ?1 THEN count ELSE 0 END) AS plays_prev_7d,
       SUM(CASE WHEN event IN ('play_start', 'open_external') AND day >= ?3 THEN count ELSE 0 END) AS plays_30d,
       SUM(CASE WHEN event IN ('play_start', 'open_external') THEN count ELSE 0 END) AS plays_total,
       SUM(CASE WHEN event = 'upvote' THEN count ELSE 0 END) AS upvotes_total
     FROM game_daily
     WHERE event IN ('play_start', 'open_external', 'upvote')
     GROUP BY game_id
     HAVING plays_total > 0 OR upvotes_total > 0
     ORDER BY game_id ASC`,
  )
    .bind(d7, d14, d30)
    .all<PopularityRow>();

  const games: Record<
    string,
    {
      plays_7d: number;
      plays_prev_7d: number;
      plays_30d: number;
      plays_total: number;
      upvotes_total?: number;
    }
  > = {};

  for (const row of results) {
    const upvotes = Number(row.upvotes_total ?? 0);
    games[row.game_id] = {
      plays_7d: Number(row.plays_7d ?? 0),
      plays_prev_7d: Number(row.plays_prev_7d ?? 0),
      plays_30d: Number(row.plays_30d ?? 0),
      plays_total: Number(row.plays_total ?? 0),
      ...(upvotes > 0 ? { upvotes_total: upvotes } : {}),
    };
  }

  return new Response(
    JSON.stringify({
      updated_at: now.toISOString(),
      games,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=300, s-maxage=3600',
        'X-Content-Type-Options': 'nosniff',
      },
    },
  );
}
