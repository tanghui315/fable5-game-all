import { describe, expect, it } from 'vitest';
import type { Game } from '@fable5/schema';
import { buildGameSearchKeywords, splitSearchTokens } from '../src/lib/search-keywords';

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

  it('splits multi-word queries cleanly into unique tokens of length >= 2', () => {
    expect(splitSearchTokens('  starglade   astra  a  starglade ')).toEqual(['starglade', 'astra']);
    expect(splitSearchTokens('dota')).toEqual(['dota']);
    expect(splitSearchTokens('   ')).toEqual([]);
  });
});
