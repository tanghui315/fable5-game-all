import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';
import {
  authorPath,
  duelsPath,
  gamePath,
  localePath,
  modelPath,
  receiptsPath,
  tagPath,
} from '../src/i18n';
import {
  allDuels,
  getSiteData,
  median,
  qualifyingModels,
  qualifyingTags,
  receiptStats,
  similarGames,
} from '../src/lib/data';
import {
  aboutJsonLd,
  duelsJsonLd,
  gameJsonLd,
  homeJsonLd,
  receiptsJsonLd,
  safeJsonLd,
} from '../src/lib/seo';
import { collectHashes } from '../src/integrations/headers.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const tempBase = path.join(here, '.tmp-seo');

afterAll(() => {
  rmSync(tempBase, { recursive: true, force: true });
});

describe('SEO helpers & JSON-LD', () => {
  it('normalizes trailing slashes for pages while preserving static file extensions', () => {
    expect(localePath('en', '/')).toBe('/');
    expect(localePath('zh', '/')).toBe('/zh/');
    expect(localePath('en', '/about')).toBe('/about/');
    expect(localePath('zh', '/about')).toBe('/zh/about/');
    expect(localePath('en', gamePath('tiger-vanguard'))).toBe('/g/tiger-vanguard/');
    expect(localePath('zh', authorPath('wquguru'))).toBe('/zh/a/wquguru/');
    expect(localePath('en', modelPath('fable-5.2'))).toBe('/m/fable-5.2/');
    expect(localePath('zh', modelPath('fable-5.2'))).toBe('/zh/m/fable-5.2/');
    expect(localePath('en', tagPath('3d'))).toBe('/t/3d/');
    expect(localePath('zh', receiptsPath())).toBe('/zh/receipts/');
    expect(localePath('en', duelsPath())).toBe('/duels/');
    expect(localePath('zh', duelsPath())).toBe('/zh/duels/');
    expect(localePath('en', '/rss.xml')).toBe('/rss.xml');
    expect(localePath('zh', '/rss.xml')).toBe('/zh/rss.xml');
  });

  it('computes medians accurately for odd and even arrays', () => {
    expect(median([])).toBeNull();
    expect(median([5])).toBe(5);
    expect(median([10, 2, 6])).toBe(6);
    expect(median([10, 2, 6, 4])).toBe(5);
  });

  it('enforces qualifying collection thresholds and excludes fable/web tags', () => {
    const models = qualifyingModels();
    expect(models.length).toBeGreaterThan(0);
    for (const entry of models) {
      expect(entry.games.length).toBeGreaterThanOrEqual(5);
    }

    const tags = qualifyingTags();
    expect(tags.length).toBeGreaterThan(0);
    for (const entry of tags) {
      expect(entry.games.length).toBeGreaterThanOrEqual(5);
      expect(['fable', 'web']).not.toContain(entry.tag);
    }

    const stats = receiptStats();
    expect(stats.receiptCount).toBeGreaterThan(0);
    expect(stats.totalListed).toBeGreaterThanOrEqual(stats.receiptCount);
  });

  it('finds similar games excluding self and same-repo games', () => {
    const data = getSiteData();
    const first = data.bySlug.get('tiger-vanguard') ?? data.games[0];
    expect(first).toBeDefined();
    if (!first) return;

    const similar = similarGames(first, 6);
    expect(similar.length).toBeGreaterThan(0);
    expect(similar.some((other) => other.game.id === first.game.id)).toBe(false);
    if (first.game.repo?.url) {
      expect(similar.some((other) => other.game.repo?.url === first.game.repo?.url)).toBe(false);
    }
  });

  it('generates XSS-safe JSON-LD with trailing-slash URLs', () => {
    expect(safeJsonLd({ text: '<script>' })).toBe('{"text":"\\u003cscript>"}');

    const data = getSiteData();
    const listed = data.games.filter((view) => view.game.status === 'published' && !view.isBroken);
    const home = homeJsonLd('en', listed);
    expect(home.map((item) => item['@type'])).toEqual(['WebSite', 'Organization', 'ItemList']);
    expect((home[0] as { url: string }).url).toBe('https://stubhall.com/');

    const sample = listed[0];
    expect(sample).toBeDefined();
    if (sample) {
      const gameLd = gameJsonLd('zh', sample, true);
      expect(gameLd.map((item) => item['@type'])).toEqual(['VideoGame', 'BreadcrumbList']);
      expect((gameLd[0] as { url: string }).url).toMatch(/\/zh\/g\/[^/]+\/$/);
    }

    const aboutLd = aboutJsonLd('en');
    expect(aboutLd.map((item) => item['@type'])).toEqual(['AboutPage', 'FAQPage']);

    const receiptsLd = receiptsJsonLd('en', 'https://stubhall.com/receipts/', 'desc', listed);
    expect(receiptsLd.map((item) => item['@type'])).toEqual([
      'CollectionPage',
      'Dataset',
      'BreadcrumbList',
    ]);

    const duelsLd = duelsJsonLd('zh', 'https://stubhall.com/zh/duels/', 'desc', allDuels());
    expect(duelsLd.map((item) => item['@type'])).toEqual(['CollectionPage', 'BreadcrumbList']);
  });

  it('skips application/ld+json script blocks when collecting CSP hashes', () => {
    mkdirSync(tempBase, { recursive: true });
    const dir = mkdtempSync(path.join(tempBase, 'csp-'));
    const htmlFile = path.join(dir, 'index.html');
    writeFileSync(
      htmlFile,
      [
        '<!doctype html><html><head>',
        '<script type="application/ld+json">{"@type":"WebSite"}</script>',
        "<script type='application/ld+json'>{\"@type\":\"VideoGame\"}</script>",
        '<script>console.log("inline");</script>',
        '<style>astro-island{display:contents}</style>',
        '</head><body></body></html>',
      ].join(''),
    );

    const hashes = collectHashes([htmlFile]);
    expect(hashes.scripts).toHaveLength(1);
    expect(hashes.styles).toHaveLength(1);
  });
});
