import type { Duel } from '@fable5/schema';
import { describe, expect, it } from 'vitest';
import {
  selectFeaturedHomeDuels,
  selectHomeCharts,
  type ChartCandidate,
} from '../src/lib/charts';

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

function makeDuel(
  id: string,
  contenders: Array<{ id: string; game_id?: string; embeddable?: boolean }>,
): Duel {
  return {
    id,
    title: { zh: id, en: id },
    summary: { zh: id, en: id },
    prompt_summary: { zh: id, en: id },
    repo_url: 'https://github.com/example/repo',
    author: 'tester',
    date: '2026-12-30',
    contenders: contenders.map((c, idx) => ({
      id: c.id,
      model: idx === 0 ? 'Claude Opus 5.6' : `GPT-6.${idx} Astra`,
      title: { zh: c.id, en: c.id },
      play_url: `https://example.com/${id}/${c.id}/`,
      embeddable: c.embeddable ?? true,
      game_id: c.game_id,
    })),
  };
}

describe('selectFeaturedHomeDuels', () => {
  it('prioritizes blind-eligible game duels ahead of demo and non-blind duels', () => {
    const duels = [
      makeDuel('demo-blind-1', [
        { id: 'a', game_id: 'd1', embeddable: true },
        { id: 'b', game_id: 'd2', embeddable: true },
      ]),
      makeDuel('game-non-blind', [
        { id: 'a', game_id: 'g1', embeddable: false },
        { id: 'b', game_id: 'g2', embeddable: true },
      ]),
      makeDuel('game-blind-1', [
        { id: 'a', game_id: 'g1', embeddable: true },
        { id: 'b', game_id: 'g2', embeddable: true },
      ]),
      makeDuel('game-blind-2', [
        { id: 'a', game_id: 'g3', embeddable: true },
        { id: 'b', game_id: 'g4', embeddable: true },
      ]),
      makeDuel('demo-blind-2', [
        { id: 'a', game_id: 'd3', embeddable: true },
        { id: 'b', game_id: 'd4', embeddable: true },
      ]),
    ];
    const kindByGameId = new Map<string, 'game' | 'demo'>([
      ['d1', 'demo'],
      ['d2', 'demo'],
      ['d3', 'demo'],
      ['d4', 'demo'],
      ['g1', 'game'],
      ['g2', 'game'],
      ['g3', 'game'],
      ['g4', 'game'],
    ]);

    expect(selectFeaturedHomeDuels(duels, kindByGameId, 3).map((d) => d.id)).toEqual([
      'game-blind-1',
      'game-blind-2',
      'demo-blind-1',
    ]);
  });

  it('backfills with non-blind duels if fewer than limit blind duels exist', () => {
    const duels = [
      makeDuel('non-blind-1', [
        { id: 'a', game_id: 'g1', embeddable: false },
        { id: 'b', game_id: 'g2', embeddable: false },
      ]),
      makeDuel('non-blind-2', [
        { id: 'a', game_id: 'g3', embeddable: false },
        { id: 'b', game_id: 'g4', embeddable: false },
      ]),
    ];
    const kindByGameId = new Map<string, 'game' | 'demo'>([
      ['g1', 'game'],
      ['g2', 'game'],
      ['g3', 'game'],
      ['g4', 'game'],
    ]);
    expect(selectFeaturedHomeDuels(duels, kindByGameId, 3).map((d) => d.id)).toEqual([
      'non-blind-1',
      'non-blind-2',
    ]);
  });
});
