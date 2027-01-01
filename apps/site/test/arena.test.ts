import { describe, expect, it } from 'vitest';
import {
  buildArenaDuelHref,
  formatBlindScoreShare,
  isBlindDuelEligible,
  sanitizeBlindTitle,
  selectArenaContenders,
  shuffleContenders,
} from '../src/lib/arena';
import { allDuels } from '../src/lib/data';

describe('blind arena helpers', () => {
  it('strips model names and vs hints from duel titles before reveal', () => {
    expect(
      sanitizeBlindTitle(
        'Minamo House: Claude Opus 5.6 vs GPT-6.3 Astra',
        'Anonymous Matchup',
      ),
    ).toBe('Minamo House');
    expect(
      sanitizeBlindTitle(
        'Minamo House · 水面居日式住宅：Opus 5.6 vs GPT-6.3 Astra',
        '匿名对决',
      ),
    ).toBe('Minamo House · 水面居日式住宅');
    expect(
      sanitizeBlindTitle('Space Invaders (GPT-6.3 vs Fable 5.2)', 'Anonymous Matchup'),
    ).toBe('Space Invaders');
    expect(
      sanitizeBlindTitle('Claude Opus 5.6 vs GPT-6.3 Astra', 'Anonymous Matchup'),
    ).toBe('Anonymous Matchup');
    expect(
      sanitizeBlindTitle('Opus vs Fable', '匿名对决'),
    ).toBe('匿名对决');
  });

  it('filters to embeddable distinct models and caps at maxContenders', () => {
    const contenders = [
      { id: 'c1', model: 'Claude Opus 5.6', embeddable: true },
      { id: 'c2', model: 'claude opus 5.6', embeddable: true },
      { id: 'c3', model: 'GPT-6.3 Astra', embeddable: false },
      { id: 'c4', model: 'Claude Sonnet 5.6', embeddable: true },
      { id: 'c5', model: 'Claude Fable 5.2', embeddable: true },
      { id: 'c6', model: 'DeepSeek V4.1 Flash', embeddable: true },
      { id: 'c7', model: 'Gemini 4 Carbon', embeddable: true },
    ];
    const picked = selectArenaContenders(contenders, 4);
    expect(picked.map((c) => c.id)).toEqual(['c1', 'c4', 'c5', 'c6']);

    expect(
      selectArenaContenders([
        { id: 'only1', model: 'Claude Opus 5.6', embeddable: true },
        { id: 'only2', model: 'Claude Opus 5.6', embeddable: true },
      ]),
    ).toEqual([]);
  });

  it('shuffles deterministically without mutating input', () => {
    const original = ['a', 'b', 'c', 'd'];
    const first = shuffleContenders(original, 42);
    const second = shuffleContenders(original, 42);
    expect(original).toEqual(['a', 'b', 'c', 'd']);
    expect(first).toEqual(second);
    expect([...first].sort()).toEqual(['a', 'b', 'c', 'd']);
  });

  it('formats EN and ZH blind score share copy accurately', () => {
    const en = formatBlindScoreShare(
      { 'Claude Opus 5.6': 3, 'GPT-6.3 Astra': 1 },
      4,
      'en',
      'https://stubhall.com',
    );
    expect(en).toContain('4 rounds');
    expect(en).toContain('Claude Opus 5.6: 3 · GPT-6.3 Astra: 1');
    expect(en).toContain('https://stubhall.com/arena/');

    const zh = formatBlindScoreShare(
      { 'Claude Opus 5.6': 2 },
      2,
      'zh',
      'https://stubhall.com/',
    );
    expect(zh).toContain('2 轮');
    expect(zh).toContain('Claude Opus 5.6：2 票');
    expect(zh).toContain('https://stubhall.com/zh/arena/');
  });

  it('does not leak model names in sanitized titles of live blind-eligible duels', () => {
    const leakRe =
      /\b(?:claude|opus|sonnet|haiku|fable|gpt(?:-\d+(?:\.\d+)?)?|astra|gemini|argon|neon|carbon|deepseek|kimi|muse\s*spark)\b|\bvs\.?\b/i;
    const blindDuels = allDuels().filter((d) => selectArenaContenders(d.contenders, 4).length >= 2);
    expect(blindDuels.length).toBeGreaterThanOrEqual(40);
    for (const duel of blindDuels) {
      const enTitle = sanitizeBlindTitle(duel.title.en, 'Anonymous Matchup');
      const zhTitle = sanitizeBlindTitle(duel.title.zh, '匿名对决');
      expect(leakRe.test(enTitle), `EN leak on ${duel.id}: "${enTitle}"`).toBe(false);
      expect(leakRe.test(zhTitle), `ZH leak on ${duel.id}: "${zhTitle}"`).toBe(false);
    }
  });

  it('checks blind eligibility and builds encoded arena deep-links', () => {
    expect(
      isBlindDuelEligible({
        contenders: [
          { embeddable: true, model: 'Claude Opus 5.6' },
          { embeddable: true, model: 'GPT-6.3 Astra' },
        ],
      }),
    ).toBe(true);
    expect(
      isBlindDuelEligible({
        contenders: [
          { embeddable: true, model: 'Claude Opus 5.6' },
          { embeddable: false, model: 'GPT-6.3 Astra' },
        ],
      }),
    ).toBe(false);
    expect(
      isBlindDuelEligible({
        contenders: [
          { embeddable: true, model: 'Claude Opus 5.6' },
          { embeddable: true, model: 'claude opus 5.6' },
        ],
      }),
    ).toBe(false);

    expect(buildArenaDuelHref('/arena/', 'broad-street')).toBe('/arena/?duel=broad-street');
    expect(buildArenaDuelHref('/zh/arena/', 'broad street/test')).toBe(
      '/zh/arena/?duel=broad%20street%2Ftest',
    );
  });
});
