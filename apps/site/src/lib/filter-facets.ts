import type { Lang } from '../i18n';
import type { GameView } from './data';
import { modelShortName } from './models.mjs';

/**
 * Tags omitted from the homepage tag strip because they duplicate either the
 * model tabs (`fable`) or the controls/device drawer (`mobile`, `touch`), or
 * carry no filtering signal on a browser-game archive (`web`).
 */
export const HIDDEN_FILTER_TAGS = new Set(['fable', 'web', 'mobile', 'touch']);

export interface ModelFacet {
  id: string;
  label: string;
  count: number;
}

export interface TagFacet {
  id: string;
  label: string;
  count: number;
}

/**
 * Aggregate published catalog models for the first-class homepage model tabs,
 * ordered by entry count descending.
 */
export function buildModelFacets(games: readonly GameView[]): ModelFacet[] {
  const counts = new Map<string, number>();
  for (const view of games) {
    const modelId = view.game.model.name;
    counts.set(modelId, (counts.get(modelId) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([id, count]) => ({
      id,
      label: modelShortName(id),
      count,
    }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'en'));
}

/**
 * Build deduplicated, frequency-ordered homepage tag facets without duplicating
 * model or control/device filters, dropping one-off noise on large catalogs.
 */
export function buildTagFacets(
  games: readonly GameView[],
  lang: Lang,
  getTagLabel: (lang: Lang, tag: string) => string,
): TagFacet[] {
  const counts = new Map<string, number>();
  for (const view of games) {
    for (const tag of view.game.tags) {
      if (HIDDEN_FILTER_TAGS.has(tag)) continue;
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  const minCount = games.length >= 20 ? 3 : 1;
  const locale = lang === 'zh' ? 'zh-CN' : 'en';
  return [...counts.entries()]
    .filter(([, count]) => count >= minCount)
    .map(([id, count]) => ({
      id,
      label: getTagLabel(lang, id),
      count,
    }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, locale));
}
