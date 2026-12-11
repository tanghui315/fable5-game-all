import {
  BOT_UA_RE,
  GAME_ID_RE,
  MAX_BODY_CHARS,
  MAX_GAME_ID_CHARS,
  clientIp,
  isAllowedOrigin,
  noStore,
  resolveDefaultCache,
  sha256Hex,
  utcDay,
  type EventPostOptions,
} from './_analytics';
import type { PagesEnv } from './_types';

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_SLUG_CHARS = 64;

function jsonResponse(body: unknown, status: number, cacheControl: string): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function isValidSlug(value: unknown): value is string {
  return typeof value === 'string' && value.length <= MAX_SLUG_CHARS && SLUG_RE.test(value);
}

interface GameUpvoteRow {
  game_id: string;
  upvotes: number | null;
}

interface DuelVoteRow {
  duel_id: string;
  contender_id: string;
  votes: number | null;
}

/**
 * Public read endpoint for login-free game upvotes and duel votes.
 * Only reads aggregate counts from `game_daily` (`event = 'upvote'`) and `duel_votes`.
 */
export async function handleVotesGet(
  request: Request,
  env: PagesEnv,
  now: Date = new Date(),
): Promise<Response> {
  if (!env.DB) {
    return jsonResponse({ error: 'Database unavailable' }, 503, 'no-store');
  }

  const url = new URL(request.url);
  const gameId = url.searchParams.get('game_id');
  const scope = url.searchParams.get('scope');
  const cacheHeader = 'public, max-age=15, s-maxage=30';

  if (gameId !== null) {
    if (gameId.length > MAX_GAME_ID_CHARS || !GAME_ID_RE.test(gameId)) {
      return noStore(400, 'Invalid game_id');
    }
    const { results } = await env.DB.prepare(
      `SELECT SUM(count) AS upvotes
       FROM game_daily
       WHERE game_id = ?1 AND event = 'upvote'`,
    )
      .bind(gameId)
      .all<{ upvotes: number | null }>();
    const upvotes = Number(results[0]?.upvotes ?? 0);
    return jsonResponse({ game_id: gameId, upvotes }, 200, cacheHeader);
  }

  const duels: Record<string, Record<string, number>> = {};
  const duelRows = await env.DB.prepare(
    `SELECT duel_id, contender_id, SUM(count) AS votes
     FROM duel_votes
     GROUP BY duel_id, contender_id
     HAVING votes > 0
     ORDER BY duel_id ASC, contender_id ASC`,
  ).all<DuelVoteRow>();

  for (const row of duelRows.results) {
    duels[row.duel_id] ??= {};
    duels[row.duel_id]![row.contender_id] = Number(row.votes ?? 0);
  }

  if (scope === 'duels') {
    return jsonResponse({ updated_at: now.toISOString(), duels }, 200, cacheHeader);
  }

  const games: Record<string, number> = {};
  const gameRows = await env.DB.prepare(
    `SELECT game_id, SUM(count) AS upvotes
     FROM game_daily
     WHERE event = 'upvote'
     GROUP BY game_id
     HAVING upvotes > 0
     ORDER BY game_id ASC`,
  ).all<GameUpvoteRow>();

  for (const row of gameRows.results) {
    games[row.game_id] = Number(row.upvotes ?? 0);
  }

  return jsonResponse({ updated_at: now.toISOString(), games, duels }, 200, cacheHeader);
}

/**
 * Login-free vote submission for game upvotes (`kind: 'game'`) and Model Duel
 * matchups (`kind: 'duel'`), deduplicated per IP + UTC day via edge cache.
 */
export async function handleVotesPost(
  request: Request,
  env: PagesEnv,
  options: EventPostOptions = {},
): Promise<Response> {
  if (!isAllowedOrigin(request)) {
    return noStore(403, 'Forbidden');
  }

  const userAgent = request.headers.get('user-agent') ?? '';
  if (userAgent.trim() === '' || BOT_UA_RE.test(userAgent)) {
    return jsonResponse({ ok: true, deduped: true }, 200, 'no-store');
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

  const kind = payload.kind;
  if (kind !== 'game' && kind !== 'duel') {
    return noStore(400, 'Invalid kind');
  }

  if (!env.DB) {
    return jsonResponse({ error: 'Database unavailable' }, 503, 'no-store');
  }

  const now = options.now ?? new Date();
  const day = utcDay(now);
  const ip = clientIp(request);
  const cache = 'cache' in options ? (options.cache ?? null) : resolveDefaultCache();

  if (kind === 'game') {
    const rawId = payload.game_id;
    if (typeof rawId !== 'string' || rawId.length > MAX_GAME_ID_CHARS || !GAME_ID_RE.test(rawId)) {
      return noStore(400, 'Invalid game_id');
    }

    const dedupKey = `https://dedup.stubhall.internal/${await sha256Hex(`${day}|${ip}|upvote|${rawId}`)}`;
    const alreadyVoted = cache ? Boolean(await cache.match(new Request(dedupKey))) : false;

    if (!alreadyVoted) {
      await env.DB.prepare(
        `INSERT INTO game_daily (day, game_id, event, lang, count)
         VALUES (?1, ?2, 'upvote', ?3, 1)
         ON CONFLICT(day, game_id, event, lang) DO UPDATE SET count = count + 1`,
      )
        .bind(day, rawId, lang)
        .run();

      if (cache) {
        const putPromise = cache.put(
          new Request(dedupKey),
          new Response('1', { headers: { 'Cache-Control': 'public, max-age=86400' } }),
        );
        if (options.waitUntil) options.waitUntil(putPromise);
        else await putPromise;
      }
    }

    const { results } = await env.DB.prepare(
      `SELECT SUM(count) AS upvotes
       FROM game_daily
       WHERE game_id = ?1 AND event = 'upvote'`,
    )
      .bind(rawId)
      .all<{ upvotes: number | null }>();
    const count = Number(results[0]?.upvotes ?? 0);
    return jsonResponse({ ok: true, deduped: alreadyVoted, count }, 200, 'no-store');
  }

  const duelId = payload.duel_id;
  const contenderId = payload.contender_id;
  if (!isValidSlug(duelId)) {
    return noStore(400, 'Invalid duel_id');
  }
  if (!isValidSlug(contenderId)) {
    return noStore(400, 'Invalid contender_id');
  }

  // Enforce 1 vote per duel per IP per UTC day.
  const dedupKey = `https://dedup.stubhall.internal/${await sha256Hex(`${day}|${ip}|duel_vote|${duelId}`)}`;
  const alreadyVoted = cache ? Boolean(await cache.match(new Request(dedupKey))) : false;

  if (!alreadyVoted) {
    await env.DB.prepare(
      `INSERT INTO duel_votes (day, duel_id, contender_id, lang, count)
       VALUES (?1, ?2, ?3, ?4, 1)
       ON CONFLICT(day, duel_id, contender_id, lang) DO UPDATE SET count = count + 1`,
    )
      .bind(day, duelId, contenderId, lang)
      .run();

    if (cache) {
      const putPromise = cache.put(
        new Request(dedupKey),
        new Response('1', { headers: { 'Cache-Control': 'public, max-age=86400' } }),
      );
      if (options.waitUntil) options.waitUntil(putPromise);
      else await putPromise;
    }
  }

  const { results } = await env.DB.prepare(
    `SELECT contender_id, SUM(count) AS votes
     FROM duel_votes
     WHERE duel_id = ?1
     GROUP BY contender_id`,
  )
    .bind(duelId)
    .all<{ contender_id: string; votes: number | null }>();

  const counts: Record<string, number> = {};
  for (const row of results) {
    counts[row.contender_id] = Number(row.votes ?? 0);
  }
  return jsonResponse({ ok: true, deduped: alreadyVoted, counts }, 200, 'no-store');
}
