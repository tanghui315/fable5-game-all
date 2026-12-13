import { allDuels, getSiteData, modelComparisonPairs, qualifyingModels, qualifyingTags } from './data';

/** getStaticPaths helper shared by the English and Chinese detail wrappers. */
export function gameStaticPaths() {
  return getSiteData().games.map((view) => ({
    params: { slug: view.game.slug },
    props: { id: view.game.id },
  }));
}

/** getStaticPaths helper shared by the English and Chinese author wrappers. */
export function authorStaticPaths() {
  return getSiteData().authors.map((author) => ({
    params: { author: author.id },
    props: { id: author.id },
  }));
}

/** getStaticPaths helper shared by English and Chinese model collection pages. */
export function modelStaticPaths() {
  return qualifyingModels().map(({ model }) => ({
    params: { model },
    props: { kind: 'model' as const, value: model },
  }));
}

/** getStaticPaths helper shared by English and Chinese tag collection pages. */
export function tagStaticPaths() {
  return qualifyingTags().map(({ tag }) => ({
    params: { tag },
    props: { kind: 'tag' as const, value: tag },
  }));
}

/** getStaticPaths helper shared by English and Chinese duel detail pages. */
export function duelStaticPaths() {
  return allDuels().map((duel) => ({
    params: { id: duel.id },
    props: { id: duel.id },
  }));
}

/** getStaticPaths helper shared by English and Chinese model comparison pages. */
export function compareStaticPaths() {
  return modelComparisonPairs().map((pair) => ({
    params: { slug: pair.slug },
    props: { slug: pair.slug },
  }));
}
