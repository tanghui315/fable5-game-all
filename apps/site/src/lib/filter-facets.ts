import { kindLabel, t, type Lang } from '../i18n';
import type { FilterStrings } from '../components/FilterBar';
import type { GameView } from './data';
import { modelShortName } from './models.mjs';

const CONTROL_VALUES = ['keyboard', 'mouse', 'touch', 'gamepad'] as const;

export function buildFilterStrings(lang: Lang): FilterStrings {
  return {
    kindLabel: t(lang, 'filter.kindLabel'),
    all: t(lang, 'filter.all'),
    game: kindLabel(lang, 'game'),
    demo: kindLabel(lang, 'demo'),
    modelsLabel: t(lang, 'filter.modelsLabel'),
    allModels: t(lang, 'filter.allModels'),
    tagsLabel: t(lang, 'filter.tagsLabel'),
    scrollPrev: t(lang, 'filter.scrollPrev'),
    scrollNext: t(lang, 'filter.scrollNext'),
    moreShort: t(lang, 'filter.moreShort'),
    lessShort: t(lang, 'filter.lessShort'),
    filters: t(lang, 'filter.filters'),
    controlsLabel: t(lang, 'filter.controlsLabel'),
    deviceLabel: t(lang, 'filter.deviceLabel'),
    mobile: t(lang, 'filter.mobile'),
    reset: t(lang, 'filter.reset'),
    sort: t(lang, 'filter.sort'),
    latest: t(lang, 'filter.latest'),
    popular: t(lang, 'filter.popular'),
    rising: t(lang, 'filter.rising'),
    stars: t(lang, 'filter.stars'),
    empty: t(lang, 'filter.empty'),
    clear: t(lang, 'filter.clear'),
    controls: CONTROL_VALUES.map((value) => ({
      value,
      label: t(lang, `control.${value}`),
    })),
  };
}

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
