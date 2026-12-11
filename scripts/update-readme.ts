#!/usr/bin/env tsx
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadData, type Game, type RepoRecord } from '../packages/schema/src/index.ts';
import { tagLabel, type Lang } from '../apps/site/src/i18n/index.ts';

const SITE = 'https://stubhall.com';
const START_MARKER = '<!-- catalog:start -->';
const END_MARKER = '<!-- catalog:end -->';
const EXCLUDED_COLLECTION_TAGS = new Set(['fable', 'web']);
const MIN_COLLECTION_GAMES = 5;
const FEATURED_TABLE_LIMIT = 10;
const TOP_TAG_LIMIT = 12;

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');

interface ListedEntry {
  game: Game;
  stars: number;
  date: string;
  hasReceipt: boolean;
  hasQuantReceipt: boolean;
}

function hasReceipt(game: Game): boolean {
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

function hasQuantReceipt(game: Game): boolean {
  const gen = game.generation;
  if (!gen) return false;
  return gen.cost_usd !== undefined || gen.turns !== undefined;
}

function escapeCell(value: string): string {
  return value.replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim();
}

function truncateText(text: string, maxChars: number): string {
  const clean = escapeCell(text);
  if (clean.length <= maxChars) return clean;
  const slice = clean.slice(0, maxChars - 1);
  const lastSpace = slice.lastIndexOf(' ');
  // Respect word boundaries for space-delimited Latin prose; CJK cuts cleanly at char limit.
  const cut = lastSpace >= Math.floor(maxChars * 0.6) ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[.,;:!?，。；：、]+$/, '')}…`;
}

function pickCuratedGames(listed: ListedEntry[], featuredIds: string[]): ListedEntry[] {
  const byId = new Map(listed.map((entry) => [entry.game.id, entry]));
  const picked: ListedEntry[] = [];
  const seenIds = new Set<string>();
  const seenRepos = new Set<string>();

  for (const id of featuredIds) {
    if (picked.length >= FEATURED_TABLE_LIMIT) break;
    const entry = byId.get(id);
    if (!entry || seenIds.has(entry.game.id)) continue;
    picked.push(entry);
    seenIds.add(entry.game.id);
    if (entry.game.repo?.url) seenRepos.add(entry.game.repo.url);
  }

  const remaining = listed
    .filter((entry) => !seenIds.has(entry.game.id))
    .sort(
      (a, b) =>
        b.stars - a.stars ||
        Number(b.hasQuantReceipt) - Number(a.hasQuantReceipt) ||
        b.date.localeCompare(a.date) ||
        a.game.title.en.localeCompare(b.game.title.en, 'en'),
    );

  for (const entry of remaining) {
    if (picked.length >= FEATURED_TABLE_LIMIT) break;
    const repoUrl = entry.game.repo?.url;
    if (repoUrl && seenRepos.has(repoUrl)) continue;
    picked.push(entry);
    seenIds.add(entry.game.id);
    if (repoUrl) seenRepos.add(repoUrl);
  }

  return picked;
}

function formatMetaCell(entry: ListedEntry, lang: Lang): string {
  const { game, stars } = entry;
  const gen = game.generation;
  const parts: string[] = [];

  if (gen?.turns !== undefined) {
    parts.push(lang === 'zh' ? `${gen.turns} 轮` : `${gen.turns} turns`);
  }
  if (gen?.cost_usd !== undefined) {
    parts.push(`$${gen.cost_usd.toFixed(2)}`);
  }
  if (stars > 0) {
    parts.push(`${stars.toLocaleString('en-US')}★`);
  }
  if (gen?.prompt_url) {
    parts.push(`[${lang === 'zh' ? '提示词' : 'Prompt'}](${gen.prompt_url})`);
  }
  if (game.repo?.url) {
    parts.push(`[${lang === 'zh' ? '源码' : 'Source'}](${game.repo.url})`);
  }
  if (parts.length === 0) {
    parts.push(game.model.evidence);
  }
  return parts.join(' · ');
}

function buildSection(
  lang: Lang,
  stats: {
    listedCount: number;
    fable52Count: number;
    authorCount: number;
    receiptCount: number;
    duelCount: number;
    topModels: { model: string; count: number }[];
    topTags: { tag: string; count: number }[];
    curated: ListedEntry[];
  },
): string {
  const isZh = lang === 'zh';
  const tagLinks = stats.topTags.map(({ tag, count }) => {
    const label = tagLabel(lang, tag);
    const url = `${SITE}${isZh ? `/zh/t/${tag}/` : `/t/${tag}/`}`;
    return isZh ? `[${label}（${count}）](${url})` : `[${label} (${count})](${url})`;
  });

  const rows = stats.curated.map((entry) => {
    const { game } = entry;
    const title = escapeCell(isZh ? game.title.zh : game.title.en);
    const gameUrl = `${SITE}${isZh ? `/zh/g/${game.slug}/` : `/g/${game.slug}/`}`;
    const summary = truncateText(isZh ? game.summary.zh : game.summary.en, isZh ? 64 : 112);
    const meta = formatMetaCell(entry, lang);
    return `| [${title}](${gameUrl}) | \`${game.model.name}\` | ${summary} | ${meta} |`;
  });

  if (isZh) {
    return [
      START_MARKER,
      '## 精选入口与代表作品',
      '',
      `共收录 **${stats.listedCount} 款可玩网页游戏**（其中 **${stats.fable52Count} 款**使用 **Fable 5.2**），来自 **${stats.authorCount}** 位作者——**${stats.receiptCount} 款**公开了生成小票（提示词、轮数或 API 成本）。`,
      '',
      `- **全部作品试玩**：[stubhall.com/zh/](${SITE}/zh/)（[English](${SITE}/)）`,
      `- **同题多模型擂台**：[模型对比试玩与投票（${stats.duelCount} 组）](${SITE}/zh/duels/)`,
      `- **模型合集**：${stats.topModels.map(({ model, count }) => `[${model}（${count}）](${SITE}/zh/m/${model}/)`).join(' · ')}`,
      `- **成本与小票工坊**：[生成小票汇总与卡片生成器（${stats.receiptCount}）](${SITE}/zh/receipts/#maker)`,
      `- **热门标签专题**：${tagLinks.join(' · ')}`,
      `- **订阅与 AI/数据接口**：[RSS 订阅](${SITE}/zh/rss.xml) · [Catalog JSON](${SITE}/catalog.json) · [llms.txt](${SITE}/llms.txt) · [llms-full.txt](${SITE}/llms-full.txt)`,
      '',
      '| 作品 | 模型 | 简介 | 小票 / 源码 |',
      '| --- | --- | --- | --- |',
      ...rows,
      END_MARKER,
    ].join('\n');
  }

  return [
    START_MARKER,
    '## Browse & Featured Games',
    '',
    `**${stats.listedCount} playable browser games** (**${stats.fable52Count}** built with **Fable 5.2**) by **${stats.authorCount}** authors — **${stats.receiptCount}** with published generation receipts (prompts, turns, or API cost).`,
    '',
    `- **Play all games**: [stubhall.com](${SITE}/) ([中文版](${SITE}/zh/))`,
    `- **Model duels**: [Same-prompt AI game benchmarks & voting (${stats.duelCount} duels)](${SITE}/duels/)`,
    `- **Model hubs**: ${stats.topModels.map(({ model, count }) => `[${model} (${count})](${SITE}/m/${model}/)`).join(' · ')}`,
    `- **Benchmarks & receipt maker**: [Generation receipts & 1200×675 card maker (${stats.receiptCount})](${SITE}/receipts/#maker)`,
    `- **Topic hubs**: ${tagLinks.join(' · ')}`,
    `- **Feeds & AI/data endpoints**: [RSS](${SITE}/rss.xml) · [Catalog JSON](${SITE}/catalog.json) · [llms.txt](${SITE}/llms.txt) · [llms-full.txt](${SITE}/llms-full.txt)`,
    '',
    '| Game | Model | Highlight | Receipt / Source |',
    '| --- | --- | --- | --- |',
    ...rows,
    END_MARKER,
  ].join('\n');
}

function replaceMarkedBlock(content: string, block: string, filePath: string): string {
  const startIdx = content.indexOf(START_MARKER);
  const endIdx = content.indexOf(END_MARKER);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Missing ${START_MARKER} ... ${END_MARKER} markers in ${filePath}`);
  }
  return `${content.slice(0, startIdx)}${block}${content.slice(endIdx + END_MARKER.length)}`;
}

function main(): void {
  const checkOnly = process.argv.includes('--check');
  const data = loadData(repoRoot);
  const repos: Record<string, RepoRecord | undefined> = data.generated.repos;

  const listed: ListedEntry[] = data.games
    .filter((game) => game.status === 'published' && data.generated.health[game.play.url]?.status !== 'broken')
    .map((game) => ({
      game,
      stars: game.repo ? (repos[game.repo.url]?.stars ?? 0) : 0,
      date: game.source.published_at ?? game.source.discovered_at,
      hasReceipt: hasReceipt(game),
      hasQuantReceipt: hasQuantReceipt(game),
    }));

  const modelCounts = new Map<string, number>();
  for (const entry of listed) {
    modelCounts.set(entry.game.model.name, (modelCounts.get(entry.game.model.name) ?? 0) + 1);
  }
  const fable52Count = modelCounts.get('fable-5.2') ?? 0;
  const topModels = [...modelCounts.entries()]
    .filter(([, count]) => count >= MIN_COLLECTION_GAMES)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'en'))
    .map(([model, count]) => ({ model, count }));
  const receiptCount = listed.filter((entry) => entry.hasReceipt).length;

  const tagCounts = new Map<string, number>();
  for (const entry of listed) {
    for (const tag of new Set(entry.game.tags)) {
      if (EXCLUDED_COLLECTION_TAGS.has(tag)) continue;
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }
  }
  const topTags = [...tagCounts.entries()]
    .filter(([, count]) => count >= MIN_COLLECTION_GAMES)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'en'))
    .slice(0, TOP_TAG_LIMIT)
    .map(([tag, count]) => ({ tag, count }));

  const curated = pickCuratedGames(listed, data.featured);

  const stats = {
    listedCount: listed.length,
    fable52Count,
    authorCount: data.authors.length,
    receiptCount,
    duelCount: data.duels.length,
    topModels,
    topTags,
    curated,
  };

  const targets: { file: string; lang: Lang }[] = [
    { file: path.join(repoRoot, 'README.md'), lang: 'en' },
    { file: path.join(repoRoot, 'README.zh-CN.md'), lang: 'zh' },
  ];

  const stale: string[] = [];
  for (const { file, lang } of targets) {
    const prev = readFileSync(file, 'utf8');
    const block = buildSection(lang, stats);
    const next = replaceMarkedBlock(prev, block, file);
    if (next !== prev) {
      if (checkOnly) {
        stale.push(path.relative(repoRoot, file));
      } else {
        writeFileSync(file, next, 'utf8');
        console.log(`Updated ${path.relative(repoRoot, file)}`);
      }
    } else if (!checkOnly) {
      console.log(`Up to date: ${path.relative(repoRoot, file)}`);
    }
  }

  if (checkOnly && stale.length > 0) {
    console.error(`Out-of-date README catalog block in: ${stale.join(', ')}. Run \`pnpm readme:sync\`.`);
    process.exitCode = 1;
  }
}

main();
