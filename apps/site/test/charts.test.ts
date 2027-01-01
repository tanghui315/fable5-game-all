import { describe, expect, it } from 'vitest';
import { selectHomeCharts, type ChartCandidate } from '../src/lib/charts';

function makeGame(
  id: string,
  plays7d: number,
  popularScore: number,
  risingScore: number,
  playsTotal = plays7d,
): ChartCandidate {
  return {
    game: { id },
    popularScore,
    risingScore,
    popularity: { plays_7d: plays7d, plays_total: playsTotal },
  };
}

describe('selectHomeCharts', () => {
  it('orders popularTop strictly by plays_7d descending before popularScore', () => {
    const games = [
      makeGame('a', 25, 100, 0),
      makeGame('b', 58, 90, 0),
      makeGame('c', 28, 70, 0),
      makeGame('d', 37, 80, 0),
      makeGame('e', 34, 75, 0),
      makeGame('f', 0, 50, 0),
    ];
    const { popularTop } = selectHomeCharts(games, 5);
    expect(popularTop.map((g) => g.game.id)).toEqual(['b', 'd', 'e', 'c', 'a']);
  });

  it('uses popularScore and plays_total as deterministic tiebreakers', () => {
    const games = [
      makeGame('tie-low', 20, 40, 0, 100),
      makeGame('tie-high-total', 20, 50, 0, 200),
      makeGame('tie-high-score', 20, 50, 0, 50),
    ];
    const { popularTop } = selectHomeCharts(games, 5);
    expect(popularTop.map((g) => g.game.id)).toEqual([
      'tie-high-total',
      'tie-high-score',
      'tie-low',
    ]);
  });

  it('prioritizes distinct rising games outside popular top 3 and backfills if needed', () => {
    const games = [
      makeGame('pop1', 60, 100, 99),
      makeGame('pop2', 50, 90, 95),
      makeGame('pop3', 40, 80, 90),
      makeGame('breakout1', 22, 60, 80),
      makeGame('breakout2', 18, 50, 75),
      makeGame('breakout3', 15, 40, 70),
    ];
    const { popularTop, risingTop } = selectHomeCharts(games, 5);
    expect(popularTop.slice(0, 3).map((g) => g.game.id)).toEqual(['pop1', 'pop2', 'pop3']);
    expect(risingTop.map((g) => g.game.id)).toEqual([
      'breakout1',
      'breakout2',
      'breakout3',
      'pop1',
      'pop2',
    ]);
  });

  it('excludes rising candidates with fewer than 2 7d plays or zero risingScore', () => {
    const games = [
      makeGame('pop1', 20, 100, 0),
      makeGame('one-play', 1, 10, 99),
      makeGame('no-rise', 12, 50, 0),
      makeGame('valid', 5, 30, 10),
    ];
    const { risingTop } = selectHomeCharts(games, 5);
    expect(risingTop.map((g) => g.game.id)).toEqual(['valid']);
  });
});
