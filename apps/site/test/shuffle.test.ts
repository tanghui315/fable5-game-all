import { describe, expect, it } from 'vitest';
import {
  pickNextShuffleGame,
  shuffleHref,
  shuffleItemTitle,
  type ShuffleItem,
} from '../src/lib/shuffle';

function makeItem(overrides: Partial<ShuffleItem> & { id: string }): ShuffleItem {
  return {
    slug: overrides.id,
    kind: 'game',
    title: { en: `Title ${overrides.id}`, zh: `标题 ${overrides.id}` },
    model: 'opus-5.6',
    genre: 'arcade',
    mobile: false,
    score: 0,
    hasPreview: false,
    ...overrides,
  };
}

describe('shuffle helpers', () => {
  it('excludes currentId and returns null when no other game exists', () => {
    const only = makeItem({ id: 'a' });
    expect(pickNextShuffleGame([only], { currentId: 'a' })).toBeNull();
    expect(pickNextShuffleGame([], { currentId: 'a' })).toBeNull();

    const other = makeItem({ id: 'b' });
    expect(pickNextShuffleGame([only, other], { currentId: 'a' })?.id).toBe('b');
  });

  it('avoids visitedIds and wraps around when all non-current games are visited', () => {
    const pool = [makeItem({ id: 'a' }), makeItem({ id: 'b' }), makeItem({ id: 'c' })];

    const picked = pickNextShuffleGame(pool, {
      currentId: 'a',
      visitedIds: ['b'],
      random: () => 0,
    });
    expect(picked?.id).toBe('c');

    const wrapped = pickNextShuffleGame(pool, {
      currentId: 'a',
      visitedIds: ['b', 'c'],
      random: () => 0,
    });
    expect(wrapped).not.toBeNull();
    expect(wrapped?.id).not.toBe('a');
  });

  it('prefers games over demos when games exist, falling back to demos only when necessary', () => {
    const game = makeItem({ id: 'g1', kind: 'game', score: 0 });
    const demo = makeItem({ id: 'd1', kind: 'demo', score: 999 });

    expect(pickNextShuffleGame([game, demo], { random: () => 0.99 })?.id).toBe('g1');
    expect(pickNextShuffleGame([demo], { random: () => 0 })?.id).toBe('d1');
    expect(
      pickNextShuffleGame([game, demo], { preferGames: false, random: () => 0 })?.id,
    ).toBe('d1');
  });

  it('prefers mobile items when preferMobile is true and falls back cleanly', () => {
    const desktop = makeItem({ id: 'desk', mobile: false, score: 500 });
    const mobile = makeItem({ id: 'mob', mobile: true, score: 1 });

    expect(pickNextShuffleGame([desktop, mobile], { preferMobile: true, random: () => 0.5 })?.id).toBe(
      'mob',
    );
    expect(pickNextShuffleGame([desktop], { preferMobile: true, random: () => 0 })?.id).toBe(
      'desk',
    );
  });

  it('weights same-genre, higher-score, and previewed games higher', () => {
    const topGenrePreview = makeItem({
      id: 'hot-racing-preview',
      genre: 'racing',
      score: 120,
      hasPreview: true,
    });
    const coldOther = makeItem({
      id: 'cold-other',
      genre: 'puzzle',
      score: 0,
      hasPreview: false,
    });
    const pool = [coldOther, topGenrePreview];

    // Weighted order sorts topGenrePreview first; weight ratio is > 20:1,
    // so random 0.8 still selects the stronger candidate.
    expect(
      pickNextShuffleGame(pool, {
        preferredGenre: 'racing',
        random: () => 0.8,
      })?.id,
    ).toBe('hot-racing-preview');

    // Near 1.0 lands in the tail bucket (coldOther).
    expect(
      pickNextShuffleGame(pool, {
        preferredGenre: 'racing',
        random: () => 0.99,
      })?.id,
    ).toBe('cold-other');
  });

  it('formats EN and ZH game links and localized titles', () => {
    const item = makeItem({
      id: 'x',
      slug: 'bike-around-nyc',
      title: { en: 'Bike Around NYC', zh: '骑行纽约' },
    });
    expect(shuffleHref(item.slug, 'en')).toBe('/g/bike-around-nyc/');
    expect(shuffleHref(item.slug, 'zh')).toBe('/zh/g/bike-around-nyc/');
    expect(shuffleItemTitle(item, 'en')).toBe('Bike Around NYC');
    expect(shuffleItemTitle(item, 'zh')).toBe('骑行纽约');
  });

  it('strictly respects excludeIds even when visitedIds forces wrap-around', () => {
    const pool = [
      makeItem({ id: 'curr', kind: 'game', mobile: true, score: 100 }),
      makeItem({ id: 'prev-next', kind: 'game', mobile: true, score: 90 }),
      makeItem({ id: 'alt-game', kind: 'game', mobile: true, score: 10 }),
      makeItem({ id: 'demo-other', kind: 'demo', mobile: false, score: 500 }),
    ];

    const picked = pickNextShuffleGame(pool, {
      currentId: 'curr',
      excludeIds: ['prev-next'],
      visitedIds: ['alt-game', 'demo-other'],
      preferGames: true,
      preferMobile: true,
      random: () => 0,
    });
    expect(picked?.id).toBe('alt-game');

    expect(
      pickNextShuffleGame([makeItem({ id: 'curr' }), makeItem({ id: 'prev-next' })], {
        currentId: 'curr',
        excludeIds: ['prev-next'],
        visitedIds: ['prev-next'],
      }),
    ).toBeNull();
  });
});
