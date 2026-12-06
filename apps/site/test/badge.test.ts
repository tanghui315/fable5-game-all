import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  BADGE_DIMENSIONS,
  BADGE_PATH,
  badgeAlt,
  badgeHtml,
  badgeImageUrl,
  badgeMarkdown,
  badgeTargetUrl,
} from '../src/lib/badge';

const here = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(here, '../public');

describe('Play on Stub badges', () => {
  it('builds canonical trailing-slash Markdown and HTML snippets for EN and ZH', () => {
    expect(badgeImageUrl('en')).toBe('https://stubhall.com/badge/play-on-stub.svg');
    expect(badgeImageUrl('zh')).toBe('https://stubhall.com/badge/play-on-stub-zh.svg');

    expect(badgeTargetUrl('en', 'tiger-vanguard')).toBe(
      'https://stubhall.com/g/tiger-vanguard/',
    );
    expect(badgeTargetUrl('zh', 'tiger-vanguard')).toBe(
      'https://stubhall.com/zh/g/tiger-vanguard/',
    );

    expect(badgeMarkdown('en', 'tiger-vanguard')).toBe(
      '[![Play on Stub](https://stubhall.com/badge/play-on-stub.svg)](https://stubhall.com/g/tiger-vanguard/)',
    );
    expect(badgeMarkdown('zh', 'tiger-vanguard')).toBe(
      '[![在票根试玩 · Stub](https://stubhall.com/badge/play-on-stub-zh.svg)](https://stubhall.com/zh/g/tiger-vanguard/)',
    );

    expect(badgeHtml('en', 'tiger-vanguard')).toBe(
      `<a href="https://stubhall.com/g/tiger-vanguard/"><img src="https://stubhall.com/badge/play-on-stub.svg" alt="${badgeAlt('en')}" height="28"></a>`,
    );
    expect(badgeHtml('zh', 'tiger-vanguard')).toBe(
      `<a href="https://stubhall.com/zh/g/tiger-vanguard/"><img src="https://stubhall.com/badge/play-on-stub-zh.svg" alt="${badgeAlt('zh')}" height="28"></a>`,
    );
  });

  it('ships self-contained GitHub-Camo-safe SVG assets for both locales', () => {
    for (const lang of ['en', 'zh'] as const) {
      const file = path.join(publicDir, BADGE_PATH[lang].slice(1));
      const svg = readFileSync(file, 'utf8');
      const dim = BADGE_DIMENSIONS[lang];
      expect(svg).toContain('<svg');
      expect(svg).toContain(`width="${dim.width}"`);
      expect(svg).toContain(`height="${dim.height}"`);
      expect(svg).toContain('<title>');
      expect(svg).not.toMatch(/<script/i);
      expect(svg).not.toMatch(/foreignObject/i);
      expect(svg.replace('xmlns="http://www.w3.org/2000/svg"', '')).not.toMatch(/https?:\/\//i);
    }
  });
});
