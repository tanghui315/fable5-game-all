import { describe, expect, it } from 'vitest';
import { tagLabel } from '../src/i18n';
import type { GameView } from '../src/lib/data';
import { buildModelFacets, buildTagFacets } from '../src/lib/filter-facets';

function makeGameView(id: string, model: string, tags: string[]): GameView {
  return {
    game: {
      id,
      slug: id,
      kind: 'game',
      status: 'published',
      title: { en: id, zh: id },
      summary: { en: 'Summary', zh: '简介' },
      author: 'author',
      play: { url: 'https://example.com/', embeddable: true },
      media: { cover: 'media/cover.webp' },
      genre: 'arcade',
      tags,
      controls: ['keyboard'],
      mobile: false,
      model: { name: model, evidence: 'L1' },
      source: { discovered_by: 'manual', discovered_at: '2026-12-15' },
    },
  } as unknown as GameView;
}

describe('homepage filter facets', () => {
  it('aggregates model counts and orders descending by frequency', () => {
    const games = [
      makeGameView('g1', 'gpt-6.3', ['3d']),
      makeGameView('g2', 'fable-5.2', ['3d']),
      makeGameView('g3', 'fable-5.2', ['arcade']),
      makeGameView('g4', 'opus-5.5', ['arcade']),
      makeGameView('g5', 'fable-5.2', ['fps']),
    ];

    expect(buildModelFacets(games)).toEqual([
      { id: 'fable-5.2', label: 'Fable 5.2', count: 3 },
      { id: 'gpt-6.3', label: 'GPT-6.3 Astra', count: 1 },
      { id: 'opus-5.5', label: 'Opus 5.5', count: 1 },
    ]);
  });

  it('strips duplicated/noise tags and applies frequency threshold on catalogs >= 20 games', () => {
    const games: GameView[] = [];
    for (let i = 0; i < 20; i++) {
      const tags = ['fable', 'web', 'mobile', 'touch', '3d'];
      if (i < 4) tags.push('arcade');
      if (i === 0) tags.push('rare-one');
      if (i < 2) tags.push('rare-two');
      games.push(makeGameView(`g-${i}`, 'fable-5.2', tags));
    }

    const facets = buildTagFacets(games, 'en', tagLabel);
    const ids = facets.map((f) => f.id);

    expect(ids).toEqual(['3d', 'arcade']);
    expect(ids).not.toContain('fable');
    expect(ids).not.toContain('web');
    expect(ids).not.toContain('mobile');
    expect(ids).not.toContain('touch');
    expect(ids).not.toContain('rare-one');
    expect(ids).not.toContain('rare-two');
  });

  it('keeps low-frequency tags when catalog has fewer than 20 entries', () => {
    const games = [makeGameView('g1', 'deepseek-4.1', ['fps', 'web', 'mobile'])];
    expect(buildTagFacets(games, 'en', tagLabel)).toEqual([
      { id: 'fps', label: 'FPS', count: 1 },
    ]);
  });
});
