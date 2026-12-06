import { describe, expect, it } from 'vitest';
import {
  handleEventPost,
  handlePopularityGet,
  normalizeSearchQuery,
} from '../functions/_analytics';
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
});
