import { describe, expect, it } from 'vitest';
import {
  appendFeedBatch,
  buildInitialFeedQueue,
  buildPlayDeepLink,
  createSeededRandom,
  type PlayFeedItem,
} from '../src/lib/play-feed';

function makeItem(
  id: string,
  overrides: Partial<PlayFeedItem> = {},
): PlayFeedItem {
  return {
    id,
    slug: id,
    kind: 'game',
    title: { en: id, zh: id },
    summary: { en: '', zh: '' },
    model: 'opus-5.6',
    genre: 'arcade',
    mobile: true,
    controls: ['touch', 'mouse'],
    score: 10,
    hasPreview: false,
    playUrl: `https://example.com/${id}/`,
    coverUrl: `/media/${id}/cover.webp`,
    previewUrl: null,
    author: `author-${id}`,
    upvotes: 1,
    plays7d: 2,
    evidence: 'L2',
    receipt: null,
    ...overrides,
  };
}

describe('play feed helpers', () => {
  it('builds deep links with encoded slug', () => {
    expect(buildPlayDeepLink('/play', 'meadow-ride')).toBe('/play/?g=meadow-ride');
    expect(buildPlayDeepLink('/zh/play/', 'a b')).toBe('/zh/play/?g=a%20b');
  });

  it('pins startSlug at index 0 even when mobile filter is enabled', () => {
    const pool = [
      makeItem('desktop-game', { mobile: false, controls: ['keyboard'] }),
      makeItem('mobile-1', { mobile: true }),
      makeItem('mobile-2', { mobile: true }),
    ];
    const queue = buildInitialFeedQueue(pool, {
      startSlug: 'desktop-game',
      filter: 'mobile',
      initialSize: 3,
      random: createSeededRandom(42),
    });
    expect(queue[0]?.slug).toBe('desktop-game');
    expect(queue.slice(1).every((item) => item.mobile)).toBe(true);
    expect(queue).toHaveLength(3);
  });

  it('filters strictly to mobile items when no startSlug overrides', () => {
    const pool = [
      makeItem('d1', { mobile: false }),
      makeItem('m1', { mobile: true }),
      makeItem('m2', { mobile: true }),
      makeItem('d2', { mobile: false }),
    ];
    const queue = buildInitialFeedQueue(pool, {
      filter: 'mobile',
      initialSize: 10,
      random: createSeededRandom(7),
    });
    expect(queue.map((item) => item.id).sort()).toEqual(['m1', 'm2']);
  });

  it('strongly prefers animated preview games and unvisited entries', () => {
    const previewItems = Array.from({ length: 4 }, (_, i) =>
      makeItem(`prev-${i}`, {
        previewUrl: `/media/prev-${i}/preview.webp`,
        hasPreview: true,
        score: 80,
      }),
    );
    const staticItems = Array.from({ length: 8 }, (_, i) =>
      makeItem(`stat-${i}`, {
        previewUrl: null,
        hasPreview: false,
        score: 1,
      }),
    );
    const pool = [...staticItems, ...previewItems];
    const queue = buildInitialFeedQueue(pool, {
      visitedIds: ['prev-0'],
      initialSize: 4,
      random: createSeededRandom(123),
    });
    const prevCount = queue.filter((item) => item.id.startsWith('prev-')).length;
    expect(prevCount).toBeGreaterThanOrEqual(2);
    expect(queue.some((item) => item.id === 'prev-0')).toBe(false);
  });

  it('always opens on an animated preview item when no startSlug is specified', () => {
    const pool = [
      makeItem('hot-static-1', { score: 5000, previewUrl: null, hasPreview: false }),
      makeItem('hot-static-2', { score: 4000, previewUrl: null, hasPreview: false }),
      makeItem('cold-preview', {
        score: 1,
        previewUrl: '/media/cold-preview/preview.webp',
        hasPreview: true,
      }),
    ];
    for (const seed of [1, 7, 42, 99, 20270101]) {
      const queue = buildInitialFeedQueue(pool, {
        initialSize: 3,
        random: createSeededRandom(seed),
      });
      expect(queue[0]?.slug).toBe('cold-preview');
      expect(Boolean(queue[0]?.previewUrl)).toBe(true);
      expect(queue).toHaveLength(3);
    }
  });

  it('appends unseen items and returns [] when pool is exhausted', () => {
    const pool = [
      makeItem('a'),
      makeItem('b'),
      makeItem('c'),
      makeItem('d', { mobile: false }),
    ];
    const batch = appendFeedBatch(pool, new Set(['a']), {
      filter: 'mobile',
      batchSize: 5,
      random: createSeededRandom(99),
    });
    expect(batch.map((item) => item.id).sort()).toEqual(['b', 'c']);

    const empty = appendFeedBatch(pool, new Set(['a', 'b', 'c']), {
      filter: 'mobile',
      batchSize: 5,
      random: createSeededRandom(99),
    });
    expect(empty).toEqual([]);
  });
});
