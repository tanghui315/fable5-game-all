import { readdirSync, writeFileSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadData } from '@fable5/schema';
import { resolveDataRoot } from '../lib/data-root.mjs';
import { compareSlug, contenderMatchesModel, isDuelLive, orderComparisonPair } from '../lib/models.mjs';

const SITE = 'https://stubhall.com';
const EXCLUDED_COLLECTION_TAGS = new Set(['fable', 'web']);
const MIN_COLLECTION_GAMES = 5;

const META_TAG_RE = /<meta\b[^>]*>/gi;
const ROBOTS_NAME_RE = /\bname\s*=\s*(['"])robots\1/i;
const NOINDEX_CONTENT_RE = /\bcontent\s*=\s*(['"])[^'"]*\bnoindex\b[^'"]*\1/i;

export function isNoindexHtml(html) {
  for (const [tag] of html.matchAll(META_TAG_RE)) {
    if (ROBOTS_NAME_RE.test(tag) && NOINDEX_CONTENT_RE.test(tag)) return true;
  }
  return false;
}

export function walkHtml(dir, base = '') {
  const urls = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'pagefind') continue;
    const rel = path.posix.join(base, entry.name);
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      urls.push(...walkHtml(full, rel));
    } else if (entry.name === 'index.html') {
      if (!isNoindexHtml(readFileSync(full, 'utf8'))) {
        urls.push(`/${base ? `${base}/` : ''}`);
      }
    } else if (entry.name.endsWith('.html') && entry.name !== '404.html') {
      if (!isNoindexHtml(readFileSync(full, 'utf8'))) {
        urls.push(`/${rel}`);
      }
    }
  }
  return urls;
}

/** `/zh/g/x/` ⇄ `/g/x/` — every page has a mirror under the other locale. */
function counterpart(url) {
  return url.startsWith('/zh/') ? url.slice(3) || '/' : url === '/' ? '/zh/' : `/zh${url}`;
}

function escapeXml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function readSitemapIndex(outDir) {
  return readFileSync(path.join(outDir, 'sitemap-index.xml'), 'utf8');
}

function maxDate(map, key, date) {
  if (!date) return;
  const prev = map.get(key);
  if (!prev || date > prev) map.set(key, date);
}

function buildLastmodMap() {
  const { games, duels, generated } = loadData(resolveDataRoot());
  const gamesById = new Map(games.map((g) => [g.id, g]));
  const liveDuels = duels.filter((duel) => isDuelLive(duel, gamesById, generated.health));
  const map = new Map();
  const modelCounts = new Map();
  const modelDates = new Map();
  const tagCounts = new Map();
  const tagDates = new Map();
  let siteLatest = '';
  let receiptsLatest = '';
  let duelsLatest = '';

  for (const game of games) {
    const isBroken = generated.health[game.play.url]?.status === 'broken';
    if (game.status !== 'published' || isBroken) continue;

    const date = game.source.published_at ?? game.source.discovered_at;

    // Archived and broken entries are noindex and omitted from the sitemap.
    map.set(`/g/${game.slug}/`, date);
    map.set(`/zh/g/${game.slug}/`, date);

    if (date > siteLatest) siteLatest = date;
    maxDate(map, `/a/${game.author}/`, date);
    maxDate(map, `/zh/a/${game.author}/`, date);

    const model = game.model.name;
    modelCounts.set(model, (modelCounts.get(model) ?? 0) + 1);
    maxDate(modelDates, model, date);

    const bucketKeys = new Set(game.tags);
    if (game.genre && game.genre !== 'other') bucketKeys.add(game.genre);
    for (const tag of bucketKeys) {
      if (EXCLUDED_COLLECTION_TAGS.has(tag)) continue;
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
      maxDate(tagDates, tag, date);
    }

    const gen = game.generation;
    if (
      gen &&
      (gen.turns !== undefined ||
        gen.cost_usd !== undefined ||
        gen.duration_min !== undefined ||
        gen.prompt_url !== undefined ||
        gen.tool !== undefined)
    ) {
      if (date > receiptsLatest) receiptsLatest = date;
    }
  }

  if (siteLatest) {
    map.set('/', siteLatest);
    map.set('/zh/', siteLatest);
    map.set('/leaderboard/', siteLatest);
    map.set('/zh/leaderboard/', siteLatest);
    map.set('/arena/', siteLatest);
    map.set('/zh/arena/', siteLatest);
    map.set('/play/', siteLatest);
    map.set('/zh/play/', siteLatest);
    map.set('/report/', siteLatest);
    map.set('/zh/report/', siteLatest);
  }
  if (receiptsLatest) {
    map.set('/receipts/', receiptsLatest);
    map.set('/zh/receipts/', receiptsLatest);
  }
  for (const duel of liveDuels) {
    if (duel.date > duelsLatest) duelsLatest = duel.date;
    map.set(`/duels/${duel.id}/`, duel.date);
    map.set(`/zh/duels/${duel.id}/`, duel.date);
  }
  if (duelsLatest) {
    map.set('/duels/', duelsLatest);
    map.set('/zh/duels/', duelsLatest);
  }
  const qualModels = [...modelCounts.entries()]
    .filter(([, count]) => count >= MIN_COLLECTION_GAMES)
    .map(([model, count]) => ({ model, count }));
  for (const { model, count } of qualModels) {
    if (count < MIN_COLLECTION_GAMES) continue;
    const date = modelDates.get(model);
    if (date) {
      map.set(`/m/${model}/`, date);
      map.set(`/zh/m/${model}/`, date);
    }
  }
  for (let i = 0; i < qualModels.length; i += 1) {
    for (let j = i + 1; j < qualModels.length; j += 1) {
      const [first, second] = orderComparisonPair(qualModels[i], qualModels[j]);
      const shared = liveDuels.filter(
        (d) =>
          d.contenders.some((c) => contenderMatchesModel(c.model, first.model)) &&
          d.contenders.some((c) => contenderMatchesModel(c.model, second.model)),
      );
      if (shared.length === 0) continue;
      const slug = compareSlug(first.model, second.model);
      const dates = [
        modelDates.get(first.model),
        modelDates.get(second.model),
        ...shared.map((d) => d.date),
      ].filter(Boolean);
      const latest = dates.sort().pop();
      if (latest) {
        map.set(`/compare/${slug}/`, latest);
        map.set(`/zh/compare/${slug}/`, latest);
      }
    }
  }
  for (const [tag, count] of tagCounts) {
    if (count < MIN_COLLECTION_GAMES) continue;
    const date = tagDates.get(tag);
    if (date) {
      map.set(`/t/${tag}/`, date);
      map.set(`/zh/t/${tag}/`, date);
    }
  }
  return map;
}

export default function sitemapIntegration() {
  return {
    name: 'fable5-sitemap',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const lastmodMap = buildLastmodMap();
        const urls = walkHtml(outDir)
          .filter(
            (url) =>
              !url.startsWith('/pagefind') && url !== '/search/' && url !== '/zh/search/',
          )
          .sort();

        const entries = urls.map((url) => {
          const other = counterpart(url);
          const lastmod = lastmodMap.get(url);
          const alternates = urls.includes(other)
            ? [
                `    <xhtml:link rel="alternate" hreflang="${url.startsWith('/zh/') ? 'zh-CN' : 'en'}" href="${SITE}${url}"/>`,
                `    <xhtml:link rel="alternate" hreflang="${other.startsWith('/zh/') ? 'zh-CN' : 'en'}" href="${SITE}${other}"/>`,
                `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${url.startsWith('/zh/') ? other : url}"/>`,
              ].join('\n')
            : '';
          return [
            '  <url>',
            `    <loc>${escapeXml(SITE + url)}</loc>`,
            lastmod ? `    <lastmod>${lastmod}</lastmod>` : '',
            alternates,
            '  </url>',
          ]
            .filter(Boolean)
            .join('\n');
        });

        writeFileSync(
          path.join(outDir, 'sitemap-0.xml'),
          [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
            ...entries,
            '</urlset>',
            '',
          ].join('\n'),
        );
        writeFileSync(
          path.join(outDir, 'sitemap-index.xml'),
          [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            '  <sitemap>',
            `    <loc>${SITE}/sitemap-0.xml</loc>`,
            '  </sitemap>',
            '</sitemapindex>',
            '',
          ].join('\n'),
        );

        // `/sitemap.xml` is the name people and SEO tools try first; it is the
        // same index, so write both rather than relying on the longer name.
        writeFileSync(path.join(outDir, 'sitemap.xml'), readSitemapIndex(outDir));

        writeFileSync(
          path.join(outDir, 'robots.txt'),
          [
            'User-agent: *',
            'Content-Signal: ai-train=yes, search=yes, ai-input=yes',
            'Allow: /',
            'Disallow: /api/',
            '',
            'User-agent: OAI-SearchBot',
            'Allow: /',
            '',
            'User-agent: ChatGPT-User',
            'Allow: /',
            '',
            'User-agent: PerplexityBot',
            'Allow: /',
            '',
            'User-agent: Claude-SearchBot',
            'Allow: /',
            '',
            'User-agent: ClaudeBot',
            'Allow: /',
            '',
            'User-agent: Googlebot',
            'Allow: /',
            '',
            'User-agent: Bingbot',
            'Allow: /',
            '',
            `# Machine-readable catalog: ${SITE}/llms.txt | ${SITE}/llms-full.txt | ${SITE}/catalog.json`,
            `Sitemap: ${SITE}/sitemap-index.xml`,
            `Sitemap: ${SITE}/sitemap.xml`,
            '',
          ].join('\n'),
        );

        logger.info(`sitemap: ${urls.length} url(s)`);
      },
    },
  };
}
