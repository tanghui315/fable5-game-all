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
