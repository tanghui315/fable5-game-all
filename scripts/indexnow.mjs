#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = 'stubhall.com';
const KEY = '9c4a7e1f8b2d406ea5c3d91b74f208e6';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const CHUNK_SIZE = 10_000;

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');

function parseArgs(argv) {
  let sitemap = path.join(repoRoot, 'apps', 'site', 'dist', 'sitemap-0.xml');
  let dryRun = false;
  let bestEffort = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dry-run') dryRun = true;
    else if (arg === '--best-effort') bestEffort = true;
    else if (arg === '--sitemap' && argv[i + 1]) {
      sitemap = path.resolve(argv[i + 1]);
      i += 1;
    } else if (arg.startsWith('--sitemap=')) {
      sitemap = path.resolve(arg.slice('--sitemap='.length));
    } else {
      throw new Error(`unknown argument: ${arg}`);
    }
  }
  return { sitemap, dryRun, bestEffort };
}

function extractUrls(xml) {
  const urls = [];
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    urls.push(match[1].trim());
  }
  return urls;
}

async function main() {
  const { sitemap, dryRun, bestEffort } = parseArgs(process.argv.slice(2));
  const xml = readFileSync(sitemap, 'utf8');
  const urls = extractUrls(xml);

  if (urls.length === 0) {
    console.log('indexnow: no URLs in sitemap; skipping');
    return;
  }

  if (dryRun) {
    console.log(`indexnow: dry-run — ${urls.length} URL(s) from ${sitemap}`);
    return;
  }

  for (let i = 0; i < urls.length; i += CHUNK_SIZE) {
    const urlList = urls.slice(i, i + CHUNK_SIZE);
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        signal: AbortSignal.timeout(15_000),
        body: JSON.stringify({
          host: HOST,
          key: KEY,
          keyLocation: KEY_LOCATION,
          urlList,
        }),
      });
      if (!response.ok) {
        const text = await response.text().catch(() => '');
        const msg = `indexnow: HTTP ${response.status} ${text.slice(0, 200)}`;
        if (bestEffort) {
          console.warn(msg);
          return;
        }
        throw new Error(msg);
      }
      console.log(`indexnow: submitted ${urlList.length} URL(s) (HTTP ${response.status})`);
    } catch (error) {
      if (bestEffort) {
        console.warn(`indexnow: skipped (${error instanceof Error ? error.message : String(error)})`);
        return;
      }
      throw error;
    }
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
