import { describe, expect, it } from 'vitest';
import type { Game } from '@fable5/schema';
import {
  buildGameSearchKeywords,
  rankFallbackResults,
  splitCjkFallbackTokens,
  splitSearchTokens,
} from '../src/lib/search-keywords';

const sampleMobaGame: Game = {
  id: 'kevintngo--starglade--web',
  slug: 'starglade',
  kind: 'game',
  status: 'published',
  title: { zh: 'Starglade · 星林竞技场', en: 'Starglade' },
  summary: { zh: '1v1 俯视角 MOBA。', en: 'A 1v1 top-down MOBA.' },
  author: 'kevin-t-ngo',
  play: { url: 'https://kevintngo.github.io/starglade/', embeddable: true },
  media: { cover: 'media/kevintngo--starglade--web/cover.webp' },
  genre: 'strategy',
  tags: ['strategy', 'moba', 'pixel-art'],
  controls: ['keyboard', 'mouse'],
  mobile: false,
  model: { name: 'gpt-6.3', evidence: 'L3' },
  generation: { tool: 'Codex' },
  source: { discovered_by: 'manual', discovered_at: '2026-12-11' },
};

describe('search keywords & fallback helpers', () => {
  it('expands model display names, aliases, and MOBA/DOTA synonyms without leaking CJK into EN', () => {
    const enKeywords = buildGameSearchKeywords(sampleMobaGame, 'en');
    expect(enKeywords).not.toMatch(/[\u3400-\u9fff]/);
    expect(enKeywords).toContain('GPT-6.3 Astra');
    expect(enKeywords.toLowerCase()).toContain('moba');
    expect(enKeywords.toLowerCase()).toContain('dota');

    const zhKeywords = buildGameSearchKeywords(sampleMobaGame, 'zh');
    expect(zhKeywords).toContain('GPT-6.3 Astra');
    expect(zhKeywords.toLowerCase()).toContain('dota');
    expect(zhKeywords).toContain('类MOBA');
    expect(zhKeywords).toContain('Starglade');
  });

  it('includes Gemini 4 Neon aliases when model is gemini-neon-4', () => {
    const neonGame: Game = {
      ...sampleMobaGame,
      id: 'mitfleg--pulsecore-ai-battle--antigravity',
      slug: 'pulsecore-gemini-neon',
      model: { name: 'gemini-neon-4', evidence: 'L3' },
      tags: ['arcade', 'model-duel'],
      genre: 'arcade',
    };
    const keywords = buildGameSearchKeywords(neonGame, 'en');
    expect(keywords).toContain('Gemini 4 Neon');
    expect(keywords.toLowerCase()).toContain('model duel');
  });

  it('includes compact model aliases and author handles without leaking CJK into EN', () => {
    const author = { id: 'kevin-t-ngo', github: 'kevintngo', x: 'kevintngo_x' };
    const enKeywords = buildGameSearchKeywords(sampleMobaGame, 'en', author);
    expect(enKeywords).not.toMatch(/[\u3400-\u9fff]/);
    expect(enKeywords).toContain('gpt6.3');
    expect(enKeywords).toContain('kevin-t-ngo');
    expect(enKeywords).toContain('kevintngo');
    expect(enKeywords).toContain('kevintngo_x');

    const fableGame: Game = { ...sampleMobaGame, model: { name: 'fable-5.2', evidence: 'L3' } };
    const zhKeywords = buildGameSearchKeywords(fableGame, 'zh', author);
    expect(zhKeywords).toContain('fable5.2');
    expect(zhKeywords).toContain('kevintngo');
  });

  it('splits multi-word and punctuation-joined queries cleanly into unique tokens of length >= 2', () => {
    expect(splitSearchTokens('  starglade   astra  a  starglade ')).toEqual(['starglade', 'astra']);
    expect(splitSearchTokens('starglade,astra')).toEqual(['starglade', 'astra']);
    expect(splitSearchTokens('starglade/fable-5.2')).toEqual(['starglade', 'fable-5.2']);
    expect(splitSearchTokens('星林·fable')).toEqual(['星林', 'fable']);
    expect(splitSearchTokens('dota')).toEqual(['dota']);
    expect(splitSearchTokens('   ')).toEqual([]);
  });

  it('expands wuxia, shooter, and open-world synonyms without leaking CJK into EN', () => {
    const richGame: Game = {
      ...sampleMobaGame,
      tags: ['wuxia', 'shooter', 'open-world'],
      genre: 'shooter',
    };
    const enKeywords = buildGameSearchKeywords(richGame, 'en');
    expect(enKeywords).not.toMatch(/[\u3400-\u9fff]/);
    expect(enKeywords.toLowerCase()).toContain('gta');

    const zhKeywords = buildGameSearchKeywords(richGame, 'zh');
    expect(zhKeywords).toContain('武侠');
    expect(zhKeywords).toContain('山门');
    expect(zhKeywords).toContain('枪战');
    expect(zhKeywords).toContain('开放世界');
    expect(zhKeywords.toLowerCase()).toContain('gta');
  });

  it('splits pure CJK queries of length >= 4 into capped deduplicated bigrams', () => {
    expect(splitCjkFallbackTokens('雾隐山门')).toEqual(['雾隐', '隐山', '山门']);
    expect(splitCjkFallbackTokens('雾锁')).toEqual([]);
    expect(splitCjkFallbackTokens('starglade')).toEqual([]);
    expect(splitCjkFallbackTokens('雾锁山门江湖传奇测试')).toHaveLength(6);
  });

  it('ranks OR-fallback results with IDF weighting regardless of word order', () => {
    const makeItems = (prefix: string, count: number) =>
      Array.from({ length: count }, (_, idx) => ({ id: `${prefix}-${idx}` }));

    // Case 1: broad model token first (20 results), rare title token second (1 result).
    const broadFirst = rankFallbackResults(
      [makeItems('astra', 20), [{ id: 'starglade' }]],
      12,
    );
    expect(broadFirst).toHaveLength(12);
    expect(broadFirst[0]?.id).toBe('starglade');

    // Case 2: 1 rare title token vs 2 broad tokens (50 results each) overlapping on unrelated games.
    const overlap = makeItems('overlap', 50);
    const rareVsDoubleBroad = rankFallbackResults(
      [[{ id: 'starglade' }], overlap, overlap],
      12,
    );
    expect(rareVsDoubleBroad[0]?.id).toBe('starglade');

    // Case 3: deduplication and tie-breaking — matching two medium-rarity tokens outranks one.
    const mediumA = [{ id: 'a-1' }, { id: 'shared' }, { id: 'a-2' }, { id: 'a-3' }];
    const mediumB = [{ id: 'b-1' }, { id: 'b-2' }, { id: 'shared' }, { id: 'b-3' }];
    const tied = rankFallbackResults([mediumA, mediumB], 12);
    expect(tied[0]?.id).toBe('shared');
    expect(tied.filter((item) => item.id === 'shared')).toHaveLength(1);
  });
});
