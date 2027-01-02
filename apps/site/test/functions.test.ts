import { describe, expect, it } from 'vitest';
import {
  handleEventPost,
  handlePopularityGet,
  normalizeSearchQuery,
} from '../functions/_analytics';
import { handleVotesGet, handleVotesPost } from '../functions/_votes';
import type { D1Database, D1PreparedStatement, D1Result, DedupCache } from '../functions/_types';

interface RecordedCall {
  sql: string;
  params: unknown[];
}

function createMockDb(rows: unknown[] = []): { db: D1Database; calls: RecordedCall[] } {
  const calls: RecordedCall[] = [];
  const db: D1Database = {
    prepare(sql: string): D1PreparedStatement {
      let params: unknown[] = [];
      const stmt: D1PreparedStatement = {
        bind(...values: unknown[]) {
          params = values;
          return stmt;
        },
        async run(): Promise<D1Result> {
          calls.push({ sql, params });
          return { results: [], success: true };
        },
        async all<T>(): Promise<D1Result<T>> {
          calls.push({ sql, params });
          return { results: rows as T[], success: true };
        },
      };
      return stmt;
    },
  };
  return { db, calls };
}

function createMemoryCache(): DedupCache {
  const store = new Map<string, Response>();
  return {
    async match(request: Request | string): Promise<Response | undefined> {
      const key = typeof request === 'string' ? request : request.url;
      return store.get(key);
    },
    async put(request: Request | string, response: Response): Promise<void> {
      const key = typeof request === 'string' ? request : request.url;
      store.set(key, response);
    },
  };
}

function postReq(
  body: unknown,
  headers: Record<string, string> = {},
  url = 'https://stubhall.com/api/e',
): Request {
  return new Request(url, {
    method: 'POST',
    headers: {
      Origin: 'https://stubhall.com',
      'Sec-Fetch-Site': 'same-origin',
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X) Chrome/131.0.0.0',
      'CF-Connecting-IP': '203.0.113.9',
      'Content-Type': 'application/json',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

describe('Pages Functions analytics', () => {
  it('normalizes search queries cleanly', () => {
    expect(normalizeSearchQuery('  Tiger   Vanguard  ')).toBe('tiger vanguard');
    expect(normalizeSearchQuery('a'.repeat(80))).toHaveLength(64);
  });

  it('rejects foreign origins and cross-site requests with 403', async () => {
    const { db } = createMockDb();
    const foreign = await handleEventPost(
      postReq({ event: 'play_start', game_id: 'a--b--c', lang: 'en' }, { Origin: 'https://evil.test' }),
      { DB: db },
      { cache: null },
    );
    expect(foreign.status).toBe(403);

    const crossSite = await handleEventPost(
      postReq(
        { event: 'play_start', game_id: 'a--b--c', lang: 'en' },
        { 'Sec-Fetch-Site': 'cross-site' },
      ),
      { DB: db },
      { cache: null },
    );
    expect(crossSite.status).toBe(403);
  });

  it('silently ignores bot user agents without writing to D1', async () => {
    const { db, calls } = createMockDb();
    const res = await handleEventPost(
      postReq(
        { event: 'play_start', game_id: 'a--b--c', lang: 'en' },
        { 'User-Agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)' },
      ),
      { DB: db },
      { cache: null },
    );
    expect(res.status).toBe(204);
    expect(calls).toHaveLength(0);
  });

  it('validates payloads and records play and search events into D1', async () => {
    const { db, calls } = createMockDb();
    const now = new Date('2026-12-06T10:00:00Z');

    const badId = await handleEventPost(
      postReq({ event: 'play_start', game_id: 'bad id', lang: 'en' }),
      { DB: db },
      { cache: null, now },
    );
    expect(badId.status).toBe(400);

    const shortSearch = await handleEventPost(
      postReq({ event: 'search', query: 'a', hits: 0, lang: 'zh' }),
      { DB: db },
      { cache: null, now },
    );
    expect(shortSearch.status).toBe(400);

    const tooLarge = await handleEventPost(
      postReq('x'.repeat(1025)),
      { DB: db },
      { cache: null, now },
    );
    expect(tooLarge.status).toBe(413);

    const playRes = await handleEventPost(
      postReq({ event: 'play_start', game_id: 'anxiangsir--wukong-tiger-engine--wukong-tiger-engine', lang: 'en' }),
      { DB: db },
      { cache: null, now },
    );
    expect(playRes.status).toBe(204);

    const searchRes = await handleEventPost(
      postReq({ event: 'search', query: '  Wukong  ', hits: 0, lang: 'zh' }),
      { DB: db },
      { cache: null, now },
    );
    expect(searchRes.status).toBe(204);

    expect(calls).toHaveLength(2);
    expect(calls[0]?.sql).toContain('INSERT INTO game_daily');
    expect(calls[0]?.params).toEqual([
      '2026-12-06',
      'anxiangsir--wukong-tiger-engine--wukong-tiger-engine',
      'play_start',
      'en',
    ]);
    expect(calls[1]?.sql).toContain('INSERT INTO search_daily');
    expect(calls[1]?.params).toEqual(['2026-12-06', 'wukong', 'zh', 1]);
  });

  it('records lang=zh play_start and open_external events for Chinese mobile and WeChat UAs', async () => {
    const { db, calls } = createMockDb();
    const now = new Date('2026-12-19T10:00:00Z');
    const userAgents = [
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1',
      'Mozilla/5.0 (Linux; Android 14; Pixel 8 Build/AP2A) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.54',
    ];

    for (const [idx, ua] of userAgents.entries()) {
      const event = idx % 2 === 0 ? 'play_start' : 'open_external';
      const res = await handleEventPost(
        postReq(
          { event, game_id: 'kevintngo--starglade--web', lang: 'zh' },
          { 'User-Agent': ua },
        ),
        { DB: db },
        { cache: null, now },
      );
      expect(res.status).toBe(204);
    }

    expect(calls).toHaveLength(3);
    expect(calls.map((c) => c.params)).toEqual([
      ['2026-12-19', 'kevintngo--starglade--web', 'play_start', 'zh'],
      ['2026-12-19', 'kevintngo--starglade--web', 'open_external', 'zh'],
      ['2026-12-19', 'kevintngo--starglade--web', 'play_start', 'zh'],
    ]);
  });

  it('deduplicates repeated events within the edge cache window', async () => {
    const { db, calls } = createMockDb();
    const cache = createMemoryCache();
    const now = new Date('2026-12-06T10:00:00Z');
    const body = { event: 'open_external', game_id: 'a--b--c', lang: 'en' };

    const first = await handleEventPost(postReq(body), { DB: db }, { cache, now });
    const second = await handleEventPost(postReq(body), { DB: db }, { cache, now });

    expect(first.status).toBe(204);
    expect(second.status).toBe(204);
    expect(calls).toHaveLength(1);
  });

  it('records and deduplicates partner_click events and rejects invalid targets', async () => {
    const { db, calls } = createMockDb();
    const cache = createMemoryCache();
    const now = new Date('2027-01-01T02:00:00Z');

    for (const bad of ['vibeasset', 'BAD:TARGET', 'a:b c']) {
      const res = await handleEventPost(
        postReq({ event: 'partner_click', target: bad, lang: 'en' }),
        { DB: db },
        { cache, now },
      );
      expect(res.status).toBe(400);
      expect(await res.text()).toBe('Invalid target');
    }

    const body = { event: 'partner_click', target: 'vibeasset:receipts', lang: 'zh' };
    const first = await handleEventPost(postReq(body), { DB: db }, { cache, now });
    const second = await handleEventPost(postReq(body), { DB: db }, { cache, now });

    expect(first.status).toBe(204);
    expect(second.status).toBe(204);
    expect(calls).toHaveLength(1);
    expect(calls[0]?.sql).toContain('INSERT INTO game_daily');
    expect(calls[0]?.params).toEqual(['2027-01-01', 'vibeasset:receipts', 'partner_click', 'zh']);
  });

  it('records and deduplicates swipe_play events and rejects invalid game_ids', async () => {
    const { db, calls } = createMockDb();
    const cache = createMemoryCache();
    const now = new Date('2027-01-01T09:00:00Z');

    const badId = await handleEventPost(
      postReq({ event: 'swipe_play', game_id: 'invalid id', lang: 'en' }),
      { DB: db },
      { cache, now },
    );
    expect(badId.status).toBe(400);
    expect(await badId.text()).toBe('Invalid game_id');

    const body = { event: 'swipe_play', game_id: 'cpfzone--driftgoat--web', lang: 'zh' };
    const first = await handleEventPost(postReq(body), { DB: db }, { cache, now });
    const second = await handleEventPost(postReq(body), { DB: db }, { cache, now });

    expect(first.status).toBe(204);
    expect(second.status).toBe(204);
    expect(calls).toHaveLength(1);
    expect(calls[0]?.sql).toContain('INSERT INTO game_daily');
    expect(calls[0]?.params).toEqual(['2027-01-01', 'cpfzone--driftgoat--web', 'swipe_play', 'zh']);
  });

  it('records and deduplicates swipe_metric events and enforces the allowlist', async () => {
    const { db, calls } = createMockDb();
    const cache = createMemoryCache();
    const now = new Date('2027-01-01T09:00:00Z');

    for (const bad of ['', 'open_x', 'depth_99', 'swipe:open', 'cta_unknown']) {
      const res = await handleEventPost(
        postReq({ event: 'swipe_metric', metric: bad, lang: 'en' }),
        { DB: db },
        { cache, now },
      );
      expect(res.status).toBe(400);
      expect(await res.text()).toBe('Invalid metric');
    }

    for (const metric of ['open', 'depth_5', 'play_2', 'cta_banner', 'cta_header', 'cta_catalogue']) {
      const body = { event: 'swipe_metric', metric, lang: 'en' };
      const first = await handleEventPost(postReq(body), { DB: db }, { cache, now });
      const second = await handleEventPost(postReq(body), { DB: db }, { cache, now });
      expect(first.status).toBe(204);
      expect(second.status).toBe(204);
    }

    expect(calls).toHaveLength(6);
    expect(calls.map((c) => c.params)).toEqual([
      ['2027-01-01', 'swipe:open', 'swipe_metric', 'en'],
      ['2027-01-01', 'swipe:depth_5', 'swipe_metric', 'en'],
      ['2027-01-01', 'swipe:play_2', 'swipe_metric', 'en'],
      ['2027-01-01', 'swipe:cta_banner', 'swipe_metric', 'en'],
      ['2027-01-01', 'swipe:cta_header', 'swipe_metric', 'en'],
      ['2027-01-01', 'swipe:cta_catalogue', 'swipe_metric', 'en'],
    ]);
  });

  it('aggregates game_daily windows in handlePopularityGet without touching search_daily', async () => {
    const { db, calls } = createMockDb([
      {
        game_id: 'a--b--c',
        plays_7d: 7,
        plays_prev_7d: 2,
        plays_30d: 12,
        plays_total: 18,
      },
    ]);
    const now = new Date('2026-12-06T10:00:00Z');
    const res = await handlePopularityGet({ DB: db }, now);

    expect(res.status).toBe(200);
    expect(res.headers.get('Cache-Control')).toContain('s-maxage=3600');
    expect(calls).toHaveLength(1);
    expect(calls[0]?.sql).toContain('FROM game_daily');
    expect(calls[0]?.sql).toContain("WHERE event IN ('play_start', 'open_external', 'upvote')");
    expect(calls[0]?.sql).not.toContain('swipe_play');
    expect(calls[0]?.sql).not.toContain('swipe_metric');
    expect(calls[0]?.sql).not.toContain('search_daily');
    expect(calls[0]?.params).toEqual(['2026-11-30', '2026-11-23', '2026-11-07']);

    const json = (await res.json()) as {
      updated_at: string;
      games: Record<string, { plays_7d: number; plays_prev_7d: number; plays_30d: number; plays_total: number }>;
    };
    expect(json).toEqual({
      updated_at: '2026-12-06T10:00:00.000Z',
      games: {
        'a--b--c': {
          plays_7d: 7,
          plays_prev_7d: 2,
          plays_30d: 12,
          plays_total: 18,
        },
      },
    });
  });

  it('includes upvotes_total in handlePopularityGet when positive', async () => {
    const { db } = createMockDb([
      {
        game_id: 'a--b--c',
        plays_7d: 4,
        plays_prev_7d: 1,
        plays_30d: 9,
        plays_total: 10,
        upvotes_total: 6,
      },
    ]);
    const now = new Date('2026-12-06T10:00:00Z');
    const res = await handlePopularityGet({ DB: db }, now);
    const json = (await res.json()) as { games: Record<string, { upvotes_total?: number }> };
    expect(json.games['a--b--c']?.upvotes_total).toBe(6);
  });

  it('validates and deduplicates game upvotes and duel votes in handleVotesPost', async () => {
    const now = new Date('2026-12-11T10:00:00Z');
    const cache = createMemoryCache();

    // Foreign origin rejected
    const { db: dbForeign } = createMockDb();
    const foreign = await handleVotesPost(
      postReq({ kind: 'game', game_id: 'a--b--c', lang: 'en' }, { Origin: 'https://evil.test' }, 'https://stubhall.com/api/votes'),
      { DB: dbForeign },
      { cache, now },
    );
    expect(foreign.status).toBe(403);

    // Bot UA ignored silently without DB write
    const { db: dbBot, calls: botCalls } = createMockDb();
    const botRes = await handleVotesPost(
      postReq({ kind: 'duel', duel_id: 'kinetic-wave', contender_id: 'fable-5-2', lang: 'en' }, { 'User-Agent': 'Googlebot/2.1' }, 'https://stubhall.com/api/votes'),
      { DB: dbBot },
      { cache, now },
    );
    expect(botRes.status).toBe(200);
    expect(botCalls).toHaveLength(0);

    // Invalid slugs rejected
    const badDuel = await handleVotesPost(
      postReq({ kind: 'duel', duel_id: 'BAD SLUG', contender_id: 'fable', lang: 'en' }, {}, 'https://stubhall.com/api/votes'),
      { DB: dbForeign },
      { cache, now },
    );
    expect(badDuel.status).toBe(400);

    // Game upvote writes + deduplicates repeat vote on same IP/day
    const { db: dbGame, calls: gameCalls } = createMockDb([{ upvotes: 3 }]);
    const firstGame = await handleVotesPost(
      postReq({ kind: 'game', game_id: 'a--b--c', lang: 'zh' }, {}, 'https://stubhall.com/api/votes'),
      { DB: dbGame },
      { cache, now },
    );
    expect(firstGame.status).toBe(200);
    expect(await firstGame.json()).toEqual({ ok: true, deduped: false, count: 3 });

    const secondGame = await handleVotesPost(
      postReq({ kind: 'game', game_id: 'a--b--c', lang: 'zh' }, {}, 'https://stubhall.com/api/votes'),
      { DB: dbGame },
      { cache, now },
    );
    expect(secondGame.status).toBe(200);
    expect(await secondGame.json()).toEqual({ ok: true, deduped: true, count: 3 });
    expect(gameCalls.filter((c) => c.sql.includes('INSERT INTO game_daily'))).toHaveLength(1);

    // Duel vote writes once per duel per IP/day even if another contender is clicked
    const { db: dbDuel, calls: duelCalls } = createMockDb([{ contender_id: 'fable-5-2', votes: 5 }]);
    const firstDuel = await handleVotesPost(
      postReq({ kind: 'duel', duel_id: 'kinetic-wave', contender_id: 'fable-5-2', lang: 'en' }, {}, 'https://stubhall.com/api/votes'),
      { DB: dbDuel },
      { cache, now },
    );
    expect(firstDuel.status).toBe(200);
    expect(await firstDuel.json()).toEqual({
      ok: true,
      deduped: false,
      counts: { 'fable-5-2': 5 },
    });

    const repeatDuel = await handleVotesPost(
      postReq({ kind: 'duel', duel_id: 'kinetic-wave', contender_id: 'opus-5-5', lang: 'en' }, {}, 'https://stubhall.com/api/votes'),
      { DB: dbDuel },
      { cache, now },
    );
    expect(await repeatDuel.json()).toEqual({
      ok: true,
      deduped: true,
      counts: { 'fable-5-2': 5 },
    });
    expect(duelCalls.filter((c) => c.sql.includes('INSERT INTO duel_votes'))).toHaveLength(1);
  });

  it('serves handleVotesGet for game_id, scope=duels, and full aggregates without touching search_daily', async () => {
    const now = new Date('2026-12-11T10:00:00Z');
    const { db: singleDb, calls: singleCalls } = createMockDb([{ upvotes: 11 }]);
    const singleRes = await handleVotesGet(
      new Request('https://stubhall.com/api/votes?game_id=a--b--c'),
      { DB: singleDb },
      now,
    );
    expect(singleRes.status).toBe(200);
    expect(await singleRes.json()).toEqual({ game_id: 'a--b--c', upvotes: 11 });
    expect(singleCalls[0]?.sql).not.toContain('search_daily');

    const { db: duelDb } = createMockDb([
      { duel_id: 'kinetic-wave', contender_id: 'fable-5-2', votes: 9 },
      { duel_id: 'kinetic-wave', contender_id: 'opus-5-5', votes: 4 },
    ]);
    const duelRes = await handleVotesGet(
      new Request('https://stubhall.com/api/votes?scope=duels'),
      { DB: duelDb },
      now,
    );
    expect(duelRes.status).toBe(200);
    expect(await duelRes.json()).toEqual({
      updated_at: '2026-12-11T10:00:00.000Z',
      duels: {
        'kinetic-wave': {
          'fable-5-2': 9,
          'opus-5-5': 4,
        },
      },
    });
  });
});
