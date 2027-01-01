import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadData } from '@fable5/schema';
import { resolveDataRoot } from '../lib/data-root.mjs';
import {
  compareSlug,
  contenderMatchesModel,
  isDuelLive,
  modelDisplayName,
  modelVendor,
  orderComparisonPair,
} from '../lib/models.mjs';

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
    ? '非官方 AI 网页游戏收录（涵盖 Claude Opus 5.6、Fable 5.2、GPT-6.3 Astra 等），打开即玩并查看提示词、轮数与成本小票。'
    : 'An unofficial community archive of browser games made with AI models (Claude Opus 5.6, Fable 5.2, GPT-6.3 Astra & more), playable in place with prompts, turns, and cost receipts.';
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

        const modelBuckets = new Map();
        const tagCounts = new Map();
        const costs = [];
        const turns = [];
        const durations = [];
        let l3Count = 0;
        let receiptCount = 0;
        let latestDate = '';

        for (const game of listed) {
          const m = game.model.name;
          if (!modelBuckets.has(m)) {
            modelBuckets.set(m, {
              count: 0,
              mobile: 0,
              receipts: 0,
              l3: 0,
              costs: [],
              turns: [],
            });
          }
          const bucket = modelBuckets.get(m);
          bucket.count += 1;
          if (game.mobile) bucket.mobile += 1;
          if (game.model.evidence === 'L3') {
            l3Count += 1;
            bucket.l3 += 1;
          }
          const bucketKeys = new Set(game.tags);
          if (game.genre && game.genre !== 'other') bucketKeys.add(game.genre);
          for (const tag of bucketKeys) {
            if (EXCLUDED_COLLECTION_TAGS.has(tag)) continue;
            tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
          }
          if (hasReceipt(game)) {
            receiptCount += 1;
            bucket.receipts += 1;
          }
          if (game.generation?.cost_usd !== undefined) {
            costs.push(game.generation.cost_usd);
            bucket.costs.push(game.generation.cost_usd);
          }
          if (game.generation?.turns !== undefined) {
            turns.push(game.generation.turns);
            bucket.turns.push(game.generation.turns);
          }
          if (game.generation?.duration_min !== undefined) {
            durations.push(game.generation.duration_min);
          }
          const date = game.source.published_at ?? game.source.discovered_at;
          if (date > latestDate) latestDate = date;
        }

        const modelCounts = new Map([...modelBuckets.entries()].map(([m, b]) => [m, b.count]));
        const qualifyingModels = [...modelCounts.entries()]
          .filter(([, count]) => count >= MIN_COLLECTION_GAMES)
          .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
        const qualifyingTags = [...tagCounts.entries()]
          .filter(([, count]) => count >= MIN_COLLECTION_GAMES)
          .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

        const gamesById = new Map(games.map((g) => [g.id, g]));
        const sortedDuels = duels
          .filter((duel) => isDuelLive(duel, gamesById, generated.health))
          .sort(
            (a, b) => b.date.localeCompare(a.date) || a.title.en.localeCompare(b.title.en, 'en'),
          );

        const comparisons = [];
        for (let i = 0; i < qualifyingModels.length; i += 1) {
          for (let j = i + 1; j < qualifyingModels.length; j += 1) {
            const [mA, cA] = qualifyingModels[i];
            const [mB, cB] = qualifyingModels[j];
            const [first, second] = orderComparisonPair(
              { model: mA, count: cA },
              { model: mB, count: cB },
            );
            const shared = sortedDuels.filter(
              (d) =>
                d.contenders.some((c) => contenderMatchesModel(c.model, first.model)) &&
                d.contenders.some((c) => contenderMatchesModel(c.model, second.model)),
            );
            if (shared.length === 0) continue;
            const slug = compareSlug(first.model, second.model);
            comparisons.push({
              slug,
              url: `${SITE}/compare/${slug}/`,
              url_zh: `${SITE}/zh/compare/${slug}/`,
              model_a: first.model,
              model_b: second.model,
              model_a_name: modelDisplayName(first.model),
              model_b_name: modelDisplayName(second.model),
              count_a: first.count,
              count_b: second.count,
              shared_duels: shared.length,
            });
          }
        }

        const costStats = summarize(costs);
        const turnStats = summarize(turns);
        const durStats = summarize(durations);
        const generatedAt = new Date().toISOString();
        const asOfDate = latestDate || generatedAt.slice(0, 10);

        const modelBenchmarkRows = qualifyingModels.map(([model, count]) => {
          const b = modelBuckets.get(model);
          const mCost = calcMedian(b.costs);
          const mTurns = calcMedian(b.turns);
          const mDuels = sortedDuels.filter((d) =>
            d.contenders.some((c) => contenderMatchesModel(c.model, model)),
          ).length;
          return `| ${modelDisplayName(model)} | ${modelVendor(model) ?? '—'} | ${count} | ${b.mobile} (${Math.round((b.mobile / count) * 100)}%) | ${b.receipts} | ${b.l3} | ${mDuels} | ${mCost !== null ? `$${mCost.toFixed(2)}` : '—'} | ${mTurns !== null ? Math.round(mTurns) : '—'} | ${SITE}/m/${model}/ |`;
        });

        const llmsLines = [
          '# Stub (票根) — stubhall.com',
          '',
          '> Unofficial community benchmark archive of playable AI-generated browser games (Claude Opus 5.6, Claude Fable 5.2, GPT-6.3 Astra, Claude Sonnet 5.6, Gemini 4 & DeepSeek V4.1). Not affiliated with Anthropic, OpenAI, or StubHub.',
          '',
          'Every entry runs directly in the browser (no install or account required) and lists author attribution, source repository, verification tier (L1/L2/L3), and author-published generation receipts (prompts, turns, build duration, API cost).',
          '',
          '## Quick Citation Summary',
          `As of ${asOfDate}, Stub (stubhall.com) tracks **${listed.length}** live playable AI browser games across **${modelCounts.size}** models, including **${receiptCount}** entries with generation receipts (**${l3Count}** at L3 with public prompts or run logs) and **${sortedDuels.length}** same-prompt multi-model duels.`,
          ...(costStats
            ? [
                `Published API-equivalent cost across documented builds has a median of **$${costStats.median.toFixed(2)}** (range $${costStats.min.toFixed(2)} – $${costStats.max.toFixed(2)}, n=${costStats.count}).`,
              ]
            : []),
          ...(turnStats
            ? [
                `Published generation turns have a median of **${Math.round(turnStats.median)}** (range ${turnStats.min} – ${turnStats.max}, n=${turnStats.count}).`,
              ]
            : []),
          '',
          '## Model Benchmarks (Playable Browser Games)',
          '| Model | Vendor | Entries | Mobile | Receipts | L3 Prompts | Duels | Median Cost | Median Turns | Hub URL |',
          '| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |',
          ...modelBenchmarkRows,
          '',
          '## Head-to-Head Model Comparisons',
          ...comparisons.map(
            (c) =>
              `- [${c.model_a_name} vs ${c.model_b_name}](${c.url}): ${c.count_a} vs ${c.count_b} builds, ${c.shared_duels} same-prompt ${c.shared_duels === 1 ? 'duel' : 'duels'}`,
          ),
          '',
          '## Same-Prompt Model Duels',
          ...sortedDuels.map((d) => {
            const models = d.contenders.map((c) => c.model).join(', ');
            return `- [${d.title.en}](${SITE}/duels/${d.id}/) (${d.date}): ${models}`;
          }),
          '',
          '## Primary Pages',
          `- [Home (EN)](${SITE}/): Browse, filter, and sort all ${listed.length} listed AI browser games`,
          `- [首页 (中文)](${SITE}/zh/): 中文版 AI 网页游戏收录首页`,
          `- [AI Browser Games Leaderboard](${SITE}/leaderboard/): Live model rankings by builds, weekly plays, L3 receipts, and same-prompt duels`,
          `- [Blind AI Game Arena](${SITE}/arena/): Play same-prompt AI games with model names hidden until you vote`,
          `- [AI Browser Games Benchmark Report](${SITE}/report/): Empirical dataset report covering costs, turns, build times, genres, and real player telemetry`,
          `- [Model Duels](${SITE}/duels/): ${sortedDuels.length} same-prompt multi-model browser game benchmarks with live voting`,
          `- [Generation Receipts & Cost Benchmarks](${SITE}/receipts/): Aggregate cost, turns, duration stats, receipt maker and prompt links`,
          `- [About, Criteria & Sponsorship](${SITE}/about/): Inclusion criteria, L1/L2/L3 verification tiers and Game Jam partnerships`,
          ...qualifyingModels.map(
            ([model, count]) =>
              `- [${modelDisplayName(model)} Browser Games](${SITE}/m/${model}/): ${count} entries`,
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
          `Generated: ${generatedAt} · Total listed entries: ${listed.length} · Same-prompt duels: ${sortedDuels.length}`,
          '',
          '## Model Comparisons',
          ...comparisons.map(
            (c) => `- ${c.model_a_name} vs ${c.model_b_name}: ${c.url} (${c.shared_duels} shared duels)`,
          ),
          '',
          '## Same-Prompt Model Duels',
          ...sortedDuels.map(
            (d) =>
              `- ${d.title.en} (${d.title.zh}) · ${d.date} · URL: ${SITE}/duels/${d.id}/ · Contenders: ${d.contenders.map((c) => c.model).join(' vs ')} · Prompt: ${d.prompt_summary.en}`,
          ),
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
              `- Model: ${modelDisplayName(game.model.name)} (${game.model.name}, Evidence ${game.model.evidence})`,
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
            duels: sortedDuels.length,
            comparisons: comparisons.length,
            receipts: receiptCount,
            l3: l3Count,
            cost: costStats,
            turns: turnStats,
            duration: durStats,
            models: Object.fromEntries(modelCounts),
          },
          comparisons,
          duels: sortedDuels.map((duel) => ({
            id: duel.id,
            url: `${SITE}/duels/#${duel.id}`,
            url_zh: `${SITE}/zh/duels/#${duel.id}`,
            detail_url: `${SITE}/duels/${duel.id}/`,
            detail_url_zh: `${SITE}/zh/duels/${duel.id}/`,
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

        const dataRoot = resolveDataRoot();
        const resolveMediaUrl = (raw, fallback) => {
          if (!raw) return fallback;
          if (/^https?:\/\//.test(raw)) return raw;
          const clean = raw.startsWith('/') ? raw.slice(1) : raw;
          return existsSync(path.join(dataRoot, clean)) ? `/${clean}` : fallback;
        };

        const playFeedItems = listed
          .filter(
            (game) =>
              game.play.embeddable !== false &&
              generated.health[game.play.url]?.embeddable !== false,
          )
          .map((game) => {
            const pop = generated.popularity?.games?.[game.id];
            const score = pop
              ? (pop.plays_7d ?? 0) * 2 + (pop.plays_30d ?? 0) + (pop.upvotes_total ?? 0) * 3
              : 0;
            const coverUrl = resolveMediaUrl(game.media?.cover, '/cover-placeholder.svg');
            const previewUrl = resolveMediaUrl(game.media?.preview, null);
            const gen = game.generation;
            const receipt = gen
              ? {
                  ...(gen.tool ? { tool: gen.tool } : {}),
                  ...(gen.turns !== undefined ? { turns: gen.turns } : {}),
                  ...(gen.duration_min !== undefined ? { durationMin: gen.duration_min } : {}),
                  ...(gen.cost_usd !== undefined ? { costUsd: gen.cost_usd } : {}),
                }
              : null;
            return {
              id: game.id,
              slug: game.slug,
              kind: game.kind,
              ...(game.original ? { original: true } : {}),
              title: game.title,
              summary: game.summary,
              model: game.model.name,
              genre: game.genre,
              mobile: Boolean(game.mobile && game.controls.includes('touch')),
              controls: game.controls,
              score,
              hasPreview: Boolean(previewUrl),
              playUrl: game.play.url,
              coverUrl,
              previewUrl,
              author: authorMap.get(game.author)?.name ?? game.author,
              upvotes: pop?.upvotes_total ?? 0,
              plays7d: pop?.plays_7d ?? 0,
              evidence: game.model.evidence,
              receipt,
              _date: game.source.published_at ?? game.source.discovered_at,
            };
          })
          .sort(
            (a, b) =>
              b.score - a.score ||
              b._date.localeCompare(a._date) ||
              a.title.en.localeCompare(b.title.en, 'en'),
          )
          .map(({ _date, ...item }) => item);

        const shuffleItems = playFeedItems.map((item) => ({
          id: item.id,
          slug: item.slug,
          kind: item.kind,
          title: item.title,
          model: item.model,
          genre: item.genre,
          mobile: item.mobile,
          score: item.score,
          hasPreview: item.hasPreview,
        }));

        writeFileSync(
          path.join(outDir, 'shuffle.json'),
          JSON.stringify({ generated_at: generatedAt, items: shuffleItems }),
        );
        writeFileSync(
          path.join(outDir, 'play-feed.json'),
          JSON.stringify({ generated_at: generatedAt, items: playFeedItems }),
        );

        writeFileSync(path.join(outDir, 'rss.xml'), buildRss('en', listed, authorMap));
        const zhDir = path.join(outDir, 'zh');
        mkdirSync(zhDir, { recursive: true });
        writeFileSync(path.join(zhDir, 'rss.xml'), buildRss('zh', listed, authorMap));

        logger.info(
          `feeds: wrote llms.txt, llms-full.txt, catalog.json, shuffle.json, play-feed.json, and RSS (${listed.length} games, ${shuffleItems.length} shuffleable)`,
        );
      },
    },
  };
}
