import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';
import {
  arenaPath,
  authorPath,
  comparePath,
  duelDetailPath,
  duelsPath,
  gamePath,
  leaderboardPath,
  localePath,
  modelPath,
  receiptsPath,
  reportPath,
  tagLabel,
  tagPath,
} from '../src/i18n';
import type { Duel, Game, HealthRecord } from '@fable5/schema';
import {
  X_URL,
  allDuels,
  evidenceLabel,
  getSiteData,
  listedGames,
  median,
  modelBenchmarkSummary,
  modelComparisonPairs,
  qualifyingModels,
  qualifyingTags,
  receiptStats,
  similarGames,
} from '../src/lib/data';
import {
  contenderMatchesModel,
  isDuelLive,
  modelDisplayName,
  orderComparisonPair,
} from '../src/lib/models.mjs';
import {
  aboutJsonLd,
  arenaJsonLd,
  collectionJsonLd,
  compareJsonLd,
  duelDetailJsonLd,
  duelsJsonLd,
  gameJsonLd,
  homeJsonLd,
  leaderboardJsonLd,
  receiptsJsonLd,
  reportJsonLd,
  safeJsonLd,
} from '../src/lib/seo';
import { collectHashes } from '../src/integrations/headers.mjs';
import { isNoindexHtml, walkHtml } from '../src/integrations/sitemap.mjs';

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
    expect(localePath('en', duelDetailPath('kinetic-wave'))).toBe('/duels/kinetic-wave/');
    expect(localePath('zh', duelDetailPath('kinetic-wave'))).toBe('/zh/duels/kinetic-wave/');
    expect(localePath('en', comparePath('gpt-6-3-vs-fable-5-2'))).toBe(
      '/compare/gpt-6-3-vs-fable-5-2/',
    );
    expect(localePath('zh', comparePath('gpt-6-3-vs-fable-5-2'))).toBe(
      '/zh/compare/gpt-6-3-vs-fable-5-2/',
    );
    expect(localePath('en', leaderboardPath())).toBe('/leaderboard/');
    expect(localePath('zh', leaderboardPath())).toBe('/zh/leaderboard/');
    expect(localePath('en', arenaPath())).toBe('/arena/');
    expect(localePath('zh', arenaPath())).toBe('/zh/arena/');
    expect(localePath('en', reportPath())).toBe('/report/');
    expect(localePath('zh', reportPath())).toBe('/zh/report/');
    expect(localePath('en', '/rss.xml')).toBe('/rss.xml');
    expect(localePath('zh', '/rss.xml')).toBe('/zh/rss.xml');
  });

  it('matches contender strings accurately and aggregates GEO comparisons', () => {
    expect(modelDisplayName('gpt-6.3')).toBe('GPT-6.3 Astra');
    expect(modelDisplayName('fable-5.2')).toBe('Claude Fable 5.2');
    expect(modelDisplayName('opus-5.6')).toBe('Claude Opus 5.6');
    expect(modelDisplayName('sonnet-5.6')).toBe('Claude Sonnet 5.6');
    expect(contenderMatchesModel('Claude Sonnet 5.6', 'sonnet-5.6')).toBe(true);
    expect(contenderMatchesModel('Claude Sonnet 5.6', 'sonnet-5.5')).toBe(false);
    expect(modelDisplayName('gemini-neon-4')).toBe('Gemini 4 Neon');
    expect(contenderMatchesModel('Claude Opus 5.6', 'opus-5.6')).toBe(true);
    expect(contenderMatchesModel('Claude Opus 5.6', 'opus-5.5')).toBe(false);
    expect(contenderMatchesModel('GPT-6.3 Astra', 'gpt-6.3')).toBe(true);
    expect(contenderMatchesModel('GPT-6.3 Astra', 'gpt-6')).toBe(false);
    expect(contenderMatchesModel('GPT-6.2 Astra', 'gpt-6')).toBe(false);
    expect(contenderMatchesModel('GPT-6 Astra', 'gpt-6')).toBe(true);
    expect(contenderMatchesModel('Gemini 4 Neon', 'gemini-neon-4')).toBe(true);
    expect(contenderMatchesModel('Gemini 4 Neon', 'gemini-4')).toBe(false);
    expect(contenderMatchesModel('Gemini 4 Carbon', 'gemini-4')).toBe(true);
    expect(contenderMatchesModel('Gemini 4 Carbon', 'gemini-neon-4')).toBe(false);

    const summary = modelBenchmarkSummary();
    expect(summary.length).toBeGreaterThan(0);
    for (const row of summary) {
      expect(typeof row.plays7d).toBe('number');
      expect(typeof row.playsTotal).toBe('number');
      expect(typeof row.upvotesTotal).toBe('number');
      expect(typeof row.avgPlaysPerGame).toBe('number');
    }
    const comparisons = modelComparisonPairs();
    expect(comparisons.some((p) => p.slug === 'gpt-6-3-vs-fable-5-2' && p.duels.length > 0)).toBe(
      true,
    );
  });

  it('orders comparison pairs deterministically regardless of game counts', () => {
    expect(
      orderComparisonPair(
        { model: 'gpt-6.3', count: 500 },
        { model: 'opus-5.6', count: 5 },
      ).map((row) => row.model),
    ).toEqual(['opus-5.6', 'gpt-6.3']);

    expect(
      orderComparisonPair(
        { model: 'fable-5.2', count: 999 },
        { model: 'opus-5.6', count: 1 },
      ).map((row) => row.model),
    ).toEqual(['opus-5.6', 'fable-5.2']);

    expect(
      orderComparisonPair(
        { model: 'zeta-1', count: 100 },
        { model: 'alpha-1', count: 1 },
      ).map((row) => row.model),
    ).toEqual(['alpha-1', 'zeta-1']);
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
    expect(tags.some((entry) => entry.tag === 'showcase')).toBe(true);
    const arcadeBucket = tags.find((entry) => entry.tag === 'arcade');
    const arcadeGenreOrTagCount = listedGames().filter(
      (v) => v.game.tags.includes('arcade') || v.game.genre === 'arcade',
    ).length;
    expect(arcadeBucket?.games.length).toBe(arcadeGenreOrTagCount);
    expect(tagLabel('zh', 'showcase')).toBe('技术展示');
    expect(tagLabel('zh', 'action')).toBe('动作');
    for (const entry of tags) {
      expect(entry.games.length).toBeGreaterThanOrEqual(5);
      expect(['fable', 'web']).not.toContain(entry.tag);
      expect(tagLabel('zh', entry.tag)).not.toBe(entry.tag);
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
    expect((home[1] as { sameAs: string[] }).sameAs).toContain(X_URL);
    expect((home[1] as { description: string }).description).toContain('Opus 5.6');
    expect((home[1] as { description: string }).description).toContain('GPT-6.3 Astra');

    const homeZh = homeJsonLd('zh', listed);
    expect((homeZh[1] as { description: string }).description).toContain('Opus 5.6');
    expect((homeZh[1] as { description: string }).description).toContain('GPT-6.3 Astra');

    const multiplayer = listed.find((v) => v.game.tags.includes('multiplayer'));
    expect(multiplayer).toBeDefined();
    if (multiplayer) {
      const mpLd = gameJsonLd('en', multiplayer, true);
      expect(mpLd[0]?.playMode).toBeTruthy();
      expect(String(mpLd[0]?.playMode)).toContain('MultiPlayer');
    }

    const singlePlayer = listed.find((v) => !v.game.tags.includes('multiplayer'));
    expect(singlePlayer).toBeDefined();
    if (singlePlayer) {
      const spLd = gameJsonLd('zh', singlePlayer, true);
      expect(spLd.map((item) => item['@type'])).toEqual(['VideoGame', 'BreadcrumbList']);
      expect(spLd[0]?.playMode).toBe('SinglePlayer');
      expect((spLd[0] as { url: string }).url).toMatch(/\/zh\/g\/[^/]+\/$/);
    }

    const aboutLd = aboutJsonLd('en');
    expect(aboutLd.map((item) => item['@type'])).toEqual(['AboutPage', 'FAQPage']);

    const collectionLd = collectionJsonLd('en', {
      title: 'GPT-6.3 Astra',
      description: 'desc',
      url: 'https://stubhall.com/m/gpt-6.3/',
      breadcrumbName: 'GPT-6.3 Astra',
      games: listed.slice(0, 3),
      faqs: [{ question: 'Q?', answer: 'A.' }],
    });
    expect(collectionLd.map((item) => item['@type'])).toEqual([
      'CollectionPage',
      'BreadcrumbList',
      'FAQPage',
    ]);

    const receiptsLd = receiptsJsonLd('en', 'https://stubhall.com/receipts/', 'desc', listed);
    expect(receiptsLd.map((item) => item['@type'])).toEqual([
      'CollectionPage',
      'Dataset',
      'BreadcrumbList',
    ]);

    const duels = allDuels();
    const duelsLd = duelsJsonLd('zh', 'https://stubhall.com/zh/duels/', 'desc', duels);
    expect(duelsLd.map((item) => item['@type'])).toEqual(['CollectionPage', 'BreadcrumbList']);

    const sampleDuel = duels[0];
    expect(sampleDuel).toBeDefined();
    if (sampleDuel) {
      const detailLd = duelDetailJsonLd(
        'en',
        sampleDuel,
        `https://stubhall.com/duels/${sampleDuel.id}/`,
        'desc',
      );
      expect(detailLd.map((item) => item['@type'])).toEqual(['WebPage', 'BreadcrumbList']);
    }

    const compLd = compareJsonLd('en', {
      slug: 'gpt-6-3-vs-fable-5-2',
      title: 'GPT-6.3 Astra vs Claude Fable 5.2',
      description: 'desc',
      modelAName: 'GPT-6.3',
      modelBName: 'Fable 5.2',
      duels: duels.slice(0, 2),
      faqs: [{ question: 'Q?', answer: 'A.' }],
    });
    expect(compLd.map((item) => item['@type'])).toEqual([
      'CollectionPage',
      'FAQPage',
      'BreadcrumbList',
    ]);

    const lbLd = leaderboardJsonLd('en', {
      title: 'AI browser game leaderboard',
      description: 'desc',
      url: 'https://stubhall.com/leaderboard/',
      topGames: listed.slice(0, 5),
      faqs: [{ question: 'Q?', answer: 'A.' }],
    });
    expect(lbLd.map((item) => item['@type'])).toEqual([
      'CollectionPage',
      'FAQPage',
      'BreadcrumbList',
    ]);

    const aLd = arenaJsonLd('en', {
      title: 'Blind AI game arena',
      description: 'desc',
      url: 'https://stubhall.com/arena/',
      matchupCount: 52,
      faqs: [{ question: 'Q?', answer: 'A.' }],
    });
    expect(aLd.map((item) => item['@type'])).toEqual([
      'CollectionPage',
      'FAQPage',
      'BreadcrumbList',
    ]);

    const rLd = reportJsonLd('zh', {
      title: 'AI 网页游戏数据基准报告',
      description: 'desc',
      url: 'https://stubhall.com/zh/report/',
      dateModified: '2026-12-30',
      faqs: [{ question: 'Q?', answer: 'A.' }],
    });
    expect(rLd.map((item) => item['@type'])).toEqual([
      'TechArticle',
      'Dataset',
      'FAQPage',
      'BreadcrumbList',
    ]);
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

  it('localizes evidence labels cleanly without leaking CJK notes into English pages', () => {
    const enFromCjk = evidenceLabel('en', 'L3', '作者公开了完整提示词');
    expect(enFromCjk).not.toMatch(/[\u3400-\u9fff]/);
    expect(enFromCjk).toContain('Evidence level L3 (Published process):');
    expect(enFromCjk).toContain(
      'Public prompt, run logs, or build metrics published by the author.',
    );

    const enFromEn = evidenceLabel('en', 'L2', 'Repo contains Co-Authored-By: Claude Sonnet 5.5.');
    expect(enFromEn).toBe(
      'Evidence level L2 (Checkable traces): Repo contains Co-Authored-By: Claude Sonnet 5.5.',
    );

    const zhFromCjk = evidenceLabel('zh', 'L3', '作者公开了完整提示词');
    expect(zhFromCjk).toBe('证据等级 L3（公开了生成过程）：作者公开了完整提示词');

    const zhDefault = evidenceLabel('zh', 'L1');
    expect(zhDefault).toBe(
      '证据等级 L1（作者自述）：作者在帖子、README 或提交说明中声明所用模型。',
    );
  });

  it('detects robots noindex meta tags without matching body text', () => {
    expect(isNoindexHtml('<head><meta name="robots" content="noindex, follow"></head>')).toBe(true);
    expect(
      isNoindexHtml("<head><meta content='NOINDEX' name='robots' /></head>"),
    ).toBe(true);
    expect(
      isNoindexHtml('<head><meta name="description" content="noindex test"></head><body>noindex</body>'),
    ).toBe(false);
  });

  it('omits noindex pages and 404.html when walking built HTML for the sitemap', () => {
    mkdirSync(tempBase, { recursive: true });
    const dir = mkdtempSync(path.join(tempBase, 'sitemap-'));
    mkdirSync(path.join(dir, 'g', 'live-game'), { recursive: true });
    mkdirSync(path.join(dir, 'g', 'archived-game'), { recursive: true });
    mkdirSync(path.join(dir, 'a', 'empty-author'), { recursive: true });
    mkdirSync(path.join(dir, 'pagefind'), { recursive: true });

    writeFileSync(path.join(dir, 'index.html'), '<html><head></head><body>home</body></html>');
    writeFileSync(path.join(dir, '404.html'), '<html><head><meta name="robots" content="noindex, follow"></head></html>');
    writeFileSync(path.join(dir, 'g', 'live-game', 'index.html'), '<html><head></head><body>live</body></html>');
    writeFileSync(
      path.join(dir, 'g', 'archived-game', 'index.html'),
      '<html><head><meta name="robots" content="noindex, follow"></head><body>archived</body></html>',
    );
    writeFileSync(
      path.join(dir, 'a', 'empty-author', 'index.html'),
      '<html><head><meta name="robots" content="noindex, follow"></head><body>empty</body></html>',
    );
    writeFileSync(path.join(dir, 'pagefind', 'index.html'), '<html><head></head></html>');

    expect(walkHtml(dir).sort()).toEqual(['/', '/g/live-game/']);
  });

  it('excludes archived and broken entries from listedGames()', () => {
    const data = getSiteData();
    const listedIds = new Set(listedGames().map((view) => view.game.id));
    for (const view of data.games) {
      if (view.game.status !== 'published' || view.isBroken) {
        expect(listedIds.has(view.game.id)).toBe(false);
      } else {
        expect(listedIds.has(view.game.id)).toBe(true);
      }
    }
  });

  it('excludes duels whose contender URLs or linked games are broken or archived', () => {
    const baseDuel = {
      id: 'sample-duel',
      contenders: [
        {
          id: 'a',
          model: 'GPT-6.3 Astra',
          game_id: 'game-a',
          play_url: 'https://example.com/a/',
        },
        {
          id: 'b',
          model: 'Claude Fable 5.2',
          game_id: 'game-b',
          play_url: 'https://example.com/b/',
        },
      ],
    } as unknown as Duel;

    const healthyGames = new Map<string, Pick<Game, 'status' | 'play'>>([
      ['game-a', { status: 'published', play: { url: 'https://example.com/a/', embeddable: true } }],
      ['game-b', { status: 'published', play: { url: 'https://example.com/b/', embeddable: true } }],
    ]);
    const okHealth: Record<string, Pick<HealthRecord, 'status'>> = {
      'https://example.com/a/': { status: 'ok' },
      'https://example.com/b/': { status: 'ok' },
    };

    expect(isDuelLive(baseDuel, healthyGames, okHealth)).toBe(true);
    expect(
      isDuelLive(baseDuel, healthyGames, {
        ...okHealth,
        'https://example.com/a/': { status: 'broken' },
      }),
    ).toBe(false);

    const archivedGames = new Map(healthyGames);
    archivedGames.set('game-b', {
      status: 'archived',
      play: { url: 'https://example.com/b/', embeddable: true },
    });
    expect(isDuelLive(baseDuel, archivedGames, okHealth)).toBe(false);

    const data = getSiteData();
    const gamesById = new Map(data.games.map((view) => [view.game.id, view]));
    for (const duel of allDuels()) {
      expect(duel.contenders.length).toBeGreaterThan(0);
      for (const contender of duel.contenders) {
        if (contender.game_id) {
          const linked = gamesById.get(contender.game_id);
          if (linked) {
            expect(linked.game.status).toBe('published');
            expect(linked.isBroken).toBe(false);
          }
        }
      }
    }
  });
});
