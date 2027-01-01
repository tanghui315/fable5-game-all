#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, statSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DB_NAME = process.env.STUB_D1_DB || 'stubhall-events';

function printHelp() {
  console.log(`Usage: pnpm analytics:report [--help]

Summarize live D1 traffic, upvotes, Model Duel votes, and zero-hit searches from ${DB_NAME}.

Environment variables:
  WRANGLER_BIN   Path to wrangler binary (defaults to cached dlx or PATH 'wrangler')
  STUB_D1_DB     D1 database name (defaults to 'stubhall-events')`);
}

function dlxCacheRoots() {
  const home = os.homedir();
  const roots = [
    path.join(home, 'Library', 'Caches', 'pnpm', 'dlx'),
    path.join(home, '.cache', 'pnpm', 'dlx'),
  ];
  if (process.env.XDG_CACHE_HOME) {
    roots.push(path.join(process.env.XDG_CACHE_HOME, 'pnpm', 'dlx'));
  }
  return [...new Set(roots)];
}

function resolveWranglerBin() {
  if (process.env.WRANGLER_BIN) return process.env.WRANGLER_BIN;
  const candidates = [];
  for (const root of dlxCacheRoots()) {
    if (!existsSync(root)) continue;
    let hashDirs;
    try {
      hashDirs = readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory());
    } catch {
      continue;
    }
    for (const hashDir of hashDirs) {
      const hashPath = path.join(root, hashDir.name);
      let subDirs;
      try {
        subDirs = readdirSync(hashPath, { withFileTypes: true }).filter(
          (entry) => entry.isDirectory() || entry.isSymbolicLink(),
        );
      } catch {
        continue;
      }
      for (const subDir of subDirs) {
        const binPath = path.join(hashPath, subDir.name, 'node_modules', '.bin', 'wrangler');
        if (!existsSync(binPath)) continue;
        try {
          candidates.push({ binPath, mtimeMs: statSync(binPath).mtimeMs });
        } catch {
          // Skip unreadable entries.
        }
      }
    }
  }
  candidates.sort((a, b) => b.mtimeMs - a.mtimeMs);
  if (candidates[0]) return candidates[0].binPath;
  return 'wrangler';
}

function queryD1(wranglerBin, sql) {
  const out = execFileSync(
    wranglerBin,
    ['d1', 'execute', DB_NAME, '--remote', '--yes', '--json', '--command', sql],
    {
      encoding: 'utf8',
      cwd: fileURLToPath(new URL('../apps/site', import.meta.url)),
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  );
  const parsed = JSON.parse(out);
  const first = Array.isArray(parsed) ? parsed[0] : parsed;
  if (!first || first.success === false) {
    throw new Error(`D1 query failed: ${out}`);
  }
  return first.results || [];
}

function printSection(title, headers, rows) {
  console.log(`\n### ${title}`);
  if (rows.length === 0) {
    console.log('(no rows yet)');
    return;
  }
  console.log(`| ${headers.join(' | ')} |`);
  console.log(`| ${headers.map(() => '---').join(' | ')} |`);
  for (const row of rows) {
    console.log(`| ${row.map((cell) => String(cell ?? '').replace(/\|/g, '\\|')).join(' | ')} |`);
  }
}

function main() {
  if (process.argv.includes('--help') || process.argv.includes('-h')) {
    printHelp();
    return;
  }

  const wranglerBin = resolveWranglerBin();
  const topPlays = queryD1(
    wranglerBin,
    `SELECT game_id,
            SUM(CASE WHEN day >= date('now', '-6 days') THEN count ELSE 0 END) AS plays_7d,
            SUM(CASE WHEN day >= date('now', '-29 days') THEN count ELSE 0 END) AS plays_30d,
            SUM(count) AS plays_total
     FROM game_daily
     WHERE event IN ('play_start', 'open_external')
     GROUP BY game_id
     ORDER BY plays_total DESC, game_id ASC
     LIMIT 15;`,
  );

  const topUpvotes = queryD1(
    wranglerBin,
    `SELECT game_id, SUM(count) AS upvotes
     FROM game_daily
     WHERE event = 'upvote'
     GROUP BY game_id
     ORDER BY upvotes DESC, game_id ASC
     LIMIT 15;`,
  );

  const duelVotes = queryD1(
    wranglerBin,
    `SELECT duel_id, contender_id, SUM(count) AS votes
     FROM duel_votes
     GROUP BY duel_id, contender_id
     ORDER BY duel_id ASC, votes DESC;`,
  );

  const zeroHits = queryD1(
    wranglerBin,
    `SELECT query, lang, SUM(zero_hits) AS misses, SUM(count) AS searches, MAX(day) AS last_seen
     FROM search_daily
     WHERE zero_hits > 0 AND day >= date('now', '-29 days')
     GROUP BY query, lang
     ORDER BY misses DESC, last_seen DESC
     LIMIT 20;`,
  );

  const partnerClicks = queryD1(
    wranglerBin,
    `SELECT game_id AS target,
            lang,
            SUM(CASE WHEN day >= date('now', '-6 days') THEN count ELSE 0 END) AS clicks_7d,
            SUM(CASE WHEN day >= date('now', '-29 days') THEN count ELSE 0 END) AS clicks_30d,
            SUM(count) AS clicks_total
     FROM game_daily
     WHERE event = 'partner_click'
     GROUP BY game_id, lang
     ORDER BY clicks_total DESC, game_id ASC, lang ASC;`,
  );

  const dailyPlays = queryD1(
    wranglerBin,
    `SELECT day,
            SUM(count) AS plays_total,
            SUM(CASE WHEN lang = 'en' THEN count ELSE 0 END) AS en_plays,
            SUM(CASE WHEN lang = 'zh' THEN count ELSE 0 END) AS zh_plays,
            COUNT(DISTINCT game_id) AS unique_games
     FROM game_daily
     WHERE event IN ('play_start', 'open_external') AND day >= date('now', '-6 days')
     GROUP BY day
     ORDER BY day ASC;`,
  );

  const swipeShareRows = queryD1(
    wranglerBin,
    `SELECT
       SUM(CASE WHEN event = 'swipe_play' AND day >= date('now', '-6 days') THEN count ELSE 0 END) AS swipe_7d,
       SUM(CASE WHEN event = 'play_start' AND day >= date('now', '-6 days') THEN count ELSE 0 END) AS all_7d,
       SUM(CASE WHEN event = 'swipe_play' AND day >= date('now', '-29 days') THEN count ELSE 0 END) AS swipe_30d,
       SUM(CASE WHEN event = 'play_start' AND day >= date('now', '-29 days') THEN count ELSE 0 END) AS all_30d,
       SUM(CASE WHEN event = 'swipe_play' THEN count ELSE 0 END) AS swipe_total,
       SUM(CASE WHEN event = 'play_start' THEN count ELSE 0 END) AS all_total
     FROM game_daily
     WHERE event IN ('swipe_play', 'play_start');`,
  );

  const swipeFunnel = queryD1(
    wranglerBin,
    `SELECT game_id AS metric,
            lang,
            SUM(CASE WHEN day >= date('now', '-6 days') THEN count ELSE 0 END) AS count_7d,
            SUM(CASE WHEN day >= date('now', '-29 days') THEN count ELSE 0 END) AS count_30d,
            SUM(count) AS count_total
     FROM game_daily
     WHERE event = 'swipe_metric'
     GROUP BY game_id, lang
     ORDER BY game_id ASC, lang ASC;`,
  );

  const formatShare = (swipe, total) => {
    const s = Number(swipe ?? 0);
    const t = Number(total ?? 0);
    return t > 0 ? `${((s / t) * 100).toFixed(1)}%` : '—';
  };
  const sRow = swipeShareRows[0] ?? {};

  console.log(`# Stub D1 Analytics Report (${new Date().toISOString()})`);
  printSection(
    'Daily Plays (Last 7d)',
    ['day', 'plays_total', 'en', 'zh', 'unique_games'],
    dailyPlays.map((r) => [r.day, r.plays_total, r.en_plays, r.zh_plays, r.unique_games]),
  );
  printSection(
    'Swipe Play Share (/play/ vs All)',
    ['window', 'swipe_plays', 'all_play_starts', 'share'],
    [
      ['7d', Number(sRow.swipe_7d ?? 0), Number(sRow.all_7d ?? 0), formatShare(sRow.swipe_7d, sRow.all_7d)],
      ['30d', Number(sRow.swipe_30d ?? 0), Number(sRow.all_30d ?? 0), formatShare(sRow.swipe_30d, sRow.all_30d)],
      ['total', Number(sRow.swipe_total ?? 0), Number(sRow.all_total ?? 0), formatShare(sRow.swipe_total, sRow.all_total)],
    ],
  );
  printSection(
    'Swipe Play Funnel (/play/)',
    ['metric', 'lang', 'count_7d', 'count_30d', 'count_total'],
    swipeFunnel.map((r) => [r.metric, r.lang, r.count_7d, r.count_30d, r.count_total]),
  );
  printSection(
    'Top Played Games',
    ['game_id', 'plays_7d', 'plays_30d', 'plays_total'],
    topPlays.map((r) => [r.game_id, r.plays_7d, r.plays_30d, r.plays_total]),
  );
  printSection(
    'Top Upvoted Games',
    ['game_id', 'upvotes'],
    topUpvotes.map((r) => [r.game_id, r.upvotes]),
  );
  printSection(
    'Model Duel Votes',
    ['duel_id', 'contender_id', 'votes'],
    duelVotes.map((r) => [r.duel_id, r.contender_id, r.votes]),
  );
  printSection(
    'Top Zero-Hit Searches (Last 30d)',
    ['query', 'lang', 'misses', 'searches', 'last_seen'],
    zeroHits.map((r) => [r.query, r.lang, r.misses, r.searches, r.last_seen]),
  );
  printSection(
    'Partner Clicks',
    ['target', 'lang', 'clicks_7d', 'clicks_30d', 'clicks_total'],
    partnerClicks.map((r) => [r.target, r.lang, r.clicks_7d, r.clicks_30d, r.clicks_total]),
  );
}

try {
  main();
} catch (error) {
  console.error(
    `analytics:report failed: ${error instanceof Error ? error.message : String(error)}`,
  );
  console.error(
    'Ensure wrangler is authenticated (`wrangler login` or CLOUDFLARE_API_TOKEN) and WRANGLER_BIN points to wrangler.',
  );
  process.exitCode = 1;
}
