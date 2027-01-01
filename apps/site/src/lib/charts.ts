import type { Duel } from '@fable5/schema';
import { isBlindDuelEligible } from './arena';

export interface ChartCandidate {
  game: { id: string };
  popularScore: number;
  risingScore: number;
  popularity?: {
    plays_7d?: number;
    plays_total?: number;
  };
}

export interface HomeChartsResult<T extends ChartCandidate> {
  popularTop: T[];
  risingTop: T[];
}

export function selectHomeCharts<T extends ChartCandidate>(
  games: readonly T[],
  limit = 5,
): HomeChartsResult<T> {
  const popularTop = [...games]
    .filter((view) => (view.popularity?.plays_7d ?? 0) >= 1)
    .sort(
      (a, b) =>
        (b.popularity?.plays_7d ?? 0) - (a.popularity?.plays_7d ?? 0) ||
        b.popularScore - a.popularScore ||
        (b.popularity?.plays_total ?? 0) - (a.popularity?.plays_total ?? 0),
    )
    .slice(0, limit);

  const topPopularIds = new Set(popularTop.slice(0, 3).map((v) => v.game.id));
  const risingCandidates = [...games]
    .filter((view) => view.risingScore > 0 && (view.popularity?.plays_7d ?? 0) >= 2)
    .sort(
      (a, b) =>
        b.risingScore - a.risingScore ||
        (b.popularity?.plays_7d ?? 0) - (a.popularity?.plays_7d ?? 0),
    );
  const risingDistinct = risingCandidates.filter((v) => !topPopularIds.has(v.game.id));
  const risingTop = [
    ...risingDistinct,
    ...risingCandidates.filter((v) => topPopularIds.has(v.game.id)),
  ].slice(0, limit);

  return { popularTop, risingTop };
}

export function selectFeaturedHomeDuels(
  duels: readonly Duel[],
  kindByGameId: ReadonlyMap<string, 'game' | 'demo'>,
  limit = 3,
): Duel[] {
  const tier1: Duel[] = [];
  const tier2: Duel[] = [];
  const tier3: Duel[] = [];

  for (const duel of duels) {
    const blindEligible = isBlindDuelEligible(duel);
    const hasPlayableGame = duel.contenders.some(
      (c) => Boolean(c.game_id) && kindByGameId.get(c.game_id!) === 'game',
    );
    if (blindEligible && hasPlayableGame) {
      tier1.push(duel);
    } else if (blindEligible) {
      tier2.push(duel);
    } else {
      tier3.push(duel);
    }
  }

  return [...tier1, ...tier2, ...tier3].slice(0, limit);
}
