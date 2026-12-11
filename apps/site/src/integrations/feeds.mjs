import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadData } from '@fable5/schema';
import { resolveDataRoot } from '../lib/data-root.mjs';

const SITE = 'https://stubhall.com';
const EXCLUDED_COLLECTION_TAGS = new Set(['fable', 'web']);
const MIN_COLLECTION_GAMES = 5;
const RSS_LIMIT = 50;

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function calcMedian(values) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function summarize(values) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  return {
    count: sorted.length,
    min: sorted[0],
    median: calcMedian(sorted),
    max: sorted[sorted.length - 1],
  };
}

function hasReceipt(game) {
  const gen = game.generation;
  if (!gen) return false;
  return (
    gen.turns !== undefined ||
    gen.cost_usd !== undefined ||
    gen.duration_min !== undefined ||
    gen.prompt_url !== undefined ||
    gen.tool !== undefined
  );
}

function buildRss(lang, listed, authorMap) {
  const isZh = lang === 'zh';
  const feedUrl = `${SITE}${isZh ? '/zh/rss.xml' : '/rss.xml'}`;
  const siteLink = `${SITE}${isZh ? '/zh/' : '/'}`;
  const title = isZh ? '票根 Stub - AI 网页游戏收录' : 'Stub - AI-made browser games';
  const description = isZh
    ? '非官方 AI 网页游戏收录（以 Fable 5.2 为主），打开即玩并查看提示词、轮数与成本小票。'
    : 'An unofficial community archive of browser games made with AI models (mostly Fable 5.2), playable in place with prompts, turns, and cost receipts.';
  const items = listed.slice(0, RSS_LIMIT).map((game) => {
    const link = `${SITE}${isZh ? `/zh/g/${game.slug}/` : `/g/${game.slug}/`}`;
    const gameTitle = isZh ? game.title.zh : game.title.en;
    const summary = isZh ? game.summary.zh : game.summary.en;
    const author = authorMap.get(game.author)?.name ?? game.author;
    const date = game.source.published_at ?? game.source.discovered_at;
    const pubDate = new Date(`${date}T00:00:00Z`).toUTCString();
    const parts = [
      summary,
      `Model: ${game.model.name} (${game.model.evidence})`,
      `Author: ${author}`,
    ];
    if (game.generation?.turns !== undefined) parts.push(`Turns: ${game.generation.turns}`);
    if (game.generation?.cost_usd !== undefined) {
      parts.push(`API cost: $${game.generation.cost_usd.toFixed(2)}`);
    }
    return [
      '    <item>',
      `      <title>${escapeXml(gameTitle)}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
      `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
      `      <description>${escapeXml(parts.join(' · '))}</description>`,
      '    </item>',
    ].join('\n');
  });

  const lastBuild = new Date().toUTCString();
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(title)}</title>`,
    `    <link>${escapeXml(siteLink)}</link>`,
    `    <description>${escapeXml(description)}</description>`,
    `    <language>${isZh ? 'zh-CN' : 'en-US'}</language>`,
    `    <lastBuildDate>${escapeXml(lastBuild)}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}

export default function feedsIntegration() {
  return {
    name: 'fable5-feeds',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const { authors, games, duels, generated } = loadData(resolveDataRoot());
        const authorMap = new Map(authors.map((a) => [a.id, a]));

        const listed = games
          .filter(
            (game) =>
              game.status === 'published' && generated.health[game.play.url]?.status !== 'broken',
          )
          .sort((a, b) => {
            const da = a.source.published_at ?? a.source.discovered_at;
            const db = b.source.published_at ?? b.source.discovered_at;
            return db.localeCompare(da) || a.title.en.localeCompare(b.title.en, 'en');
          });

        const modelCounts = new Map();
        const tagCounts = new Map();
        const costs = [];
        const turns = [];
        const durations = [];
        let l3Count = 0;
        let receiptCount = 0;

        for (const game of listed) {
          modelCounts.set(game.model.name, (modelCounts.get(game.model.name) ?? 0) + 1);
          if (game.model.evidence === 'L3') l3Count += 1;
          for (const tag of new Set(game.tags)) {
            if (EXCLUDED_COLLECTION_TAGS.has(tag)) continue;
            tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
          }
          if (hasReceipt(game)) receiptCount += 1;
          if (game.generation?.cost_usd !== undefined) costs.push(game.generation.cost_usd);
          if (game.generation?.turns !== undefined) turns.push(game.generation.turns);
          if (game.generation?.duration_min !== undefined) {
            durations.push(game.generation.duration_min);
          }
        }

        const qualifyingModels = [...modelCounts.entries()]
          .filter(([, count]) => count >= MIN_COLLECTION_GAMES)
          .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
        const qualifyingTags = [...tagCounts.entries()]
          .filter(([, count]) => count >= MIN_COLLECTION_GAMES)
          .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

        const costStats = summarize(costs);
        const turnStats = summarize(turns);
        const durStats = summarize(durations);
        const generatedAt = new Date().toISOString();

        const llmsLines = [
          '# Stub (票根) — stubhall.com',
          '',
          '> Unofficial community archive of playable browser games created with AI models (primarily Fable 5.2). Not affiliated with Anthropic or StubHub.',
          '',
          'Every entry runs directly in the browser (no install or account required) and lists author attribution, source repository, evidence level (L1/L2/L3), and author-published generation receipts (prompts, turns, build duration, API cost).',
          '',
          '## Key Facts',
          `- Listed playable entries: ${listed.length}`,
          `- Fable 5.2 entries: ${modelCounts.get('fable-5.2') ?? 0}`,
          `- Entries with generation receipts: ${receiptCount} (${l3Count} at L3 with public prompts or run logs)`,
          ...(costStats
            ? [
                `- Published API-equivalent cost: median $${costStats.median.toFixed(2)} (range $${costStats.min.toFixed(2)} – $${costStats.max.toFixed(2)}, n=${costStats.count})`,
              ]
            : []),
          ...(turnStats
            ? [
                `- Published generation turns: median ${Math.round(turnStats.median)} (range ${turnStats.min} – ${turnStats.max}, n=${turnStats.count})`,
              ]
            : []),
          '',
          '## Primary Pages',
          `- [Home (EN)](${SITE}/): Browse, filter, and sort all listed AI browser games`,
          `- [首页 (中文)](${SITE}/zh/): 中文版 AI 网页游戏收录首页`,
          `- [Model Duels](${SITE}/duels/): ${duels.length} same-prompt multi-model browser game benchmarks with live voting`,
          `- [Generation Receipts & Cost Benchmarks](${SITE}/receipts/): Aggregate cost, turns, duration stats, receipt maker and prompt links`,
          `- [About, Criteria & Sponsorship](${SITE}/about/): Inclusion criteria, L1/L2/L3 verification tiers and Game Jam partnerships`,
          ...qualifyingModels.map(
            ([model, count]) => `- [${model} Browser Games](${SITE}/m/${model}/): ${count} entries`,
          ),
          '',
          '## Top Tag Collections',
          ...qualifyingTags
            .slice(0, 12)
            .map(([tag, count]) => `- [${tag}](${SITE}/t/${tag}/): ${count} entries`),
          '',
          '## Machine-Readable Endpoints',
          `- [Full Game Catalog (Markdown)](${SITE}/llms-full.txt)`,
          `- [Full Game Catalog (JSON)](${SITE}/catalog.json)`,
          `- [RSS Feed (EN)](${SITE}/rss.xml)`,
          `- [RSS Feed (ZH)](${SITE}/zh/rss.xml)`,
          '',
        ];
        writeFileSync(path.join(outDir, 'llms.txt'), llmsLines.join('\n'));

        const fullLines = [
          '# Stub (stubhall.com) — Full Catalog',
          '',
          `Generated: ${generatedAt} · Total listed entries: ${listed.length}`,
          '',
          ...listed.flatMap((game) => {
            const author = authorMap.get(game.author)?.name ?? game.author;
            const date = game.source.published_at ?? game.source.discovered_at;
            const gen = game.generation;
            const receiptParts = [];
            if (gen?.tool) receiptParts.push(`tool=${gen.tool}`);
            if (gen?.turns !== undefined) receiptParts.push(`turns=${gen.turns}`);
            if (gen?.duration_min !== undefined) receiptParts.push(`duration_min=${gen.duration_min}`);
            if (gen?.cost_usd !== undefined) receiptParts.push(`cost_usd=$${gen.cost_usd.toFixed(2)}`);
            if (gen?.prompt_url) receiptParts.push(`prompt=${gen.prompt_url}`);
            return [
              `## ${game.title.en} (${game.title.zh})`,
              `- URL: ${SITE}/g/${game.slug}/`,
              `- URL (ZH): ${SITE}/zh/g/${game.slug}/`,
              `- Play: ${game.play.url}`,
              ...(game.repo?.url ? [`- Source: ${game.repo.url}`] : []),
              `- Author: ${author} (${SITE}/a/${game.author}/)`,
              `- Kind: ${game.kind} | Genre: ${game.genre} | Mobile: ${game.mobile} | Published: ${date}`,
              `- Model: ${game.model.name} (Evidence ${game.model.evidence})`,
              ...(receiptParts.length > 0 ? [`- Receipt: ${receiptParts.join(', ')}`] : []),
              `- Tags: ${game.tags.join(', ')}`,
              `- Summary (EN): ${game.summary.en}`,
              `- Summary (ZH): ${game.summary.zh}`,
              '',
            ];
          }),
        ];
        writeFileSync(path.join(outDir, 'llms-full.txt'), fullLines.join('\n'));

        const catalog = {
          generated_at: generatedAt,
          site: `${SITE}/`,
          stats: {
            listed: listed.length,
            duels: duels.length,
            receipts: receiptCount,
            l3: l3Count,
            cost: costStats,
            turns: turnStats,
            duration: durStats,
            models: Object.fromEntries(modelCounts),
          },
          duels: duels.map((duel) => ({
            id: duel.id,
            url: `${SITE}/duels/#${duel.id}`,
            url_zh: `${SITE}/zh/duels/#${duel.id}`,
            title: duel.title,
            summary: duel.summary,
            prompt_summary: duel.prompt_summary,
            prompt_url: duel.prompt_url ?? null,
            repo_url: duel.repo_url,
            author: duel.author,
            date: duel.date,
            contenders: duel.contenders,
          })),
          games: listed.map((game) => ({
            id: game.id,
            slug: game.slug,
            url: `${SITE}/g/${game.slug}/`,
            url_zh: `${SITE}/zh/g/${game.slug}/`,
            kind: game.kind,
            title: game.title,
            summary: game.summary,
            author: {
              id: game.author,
              name: authorMap.get(game.author)?.name ?? game.author,
              url: `${SITE}/a/${game.author}/`,
            },
            genre: game.genre,
            tags: game.tags,
            controls: game.controls,
            mobile: game.mobile,
            model: game.model,
            generation: game.generation ?? null,
            play_url: game.play.url,
            repo_url: game.repo?.url ?? null,
            published_at: game.source.published_at ?? game.source.discovered_at,
          })),
        };
        writeFileSync(path.join(outDir, 'catalog.json'), `${JSON.stringify(catalog, null, 2)}\n`);

        writeFileSync(path.join(outDir, 'rss.xml'), buildRss('en', listed, authorMap));
        const zhDir = path.join(outDir, 'zh');
        mkdirSync(zhDir, { recursive: true });
        writeFileSync(path.join(zhDir, 'rss.xml'), buildRss('zh', listed, authorMap));

        logger.info(`feeds: wrote llms.txt, llms-full.txt, catalog.json, and RSS (${listed.length} games)`);
      },
    },
  };
}
