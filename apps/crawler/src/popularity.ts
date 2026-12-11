/** `crawler popularity`: sync aggregated play metrics into `data/_generated/popularity.json`. */

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import {
  PopularityFileSchema,
  listYamlFiles,
  loadGameFile,
  loadPopularityFile,
  type PopularityFile,
  type PopularityRecord,
} from '@fable5/schema';

export const DEFAULT_POPULARITY_URL = 'https://stubhall.com/api/popularity';

export interface PopularityOptions {
  rootDir: string;
  url?: string;
  write?: boolean;
  bestEffort?: boolean;
  fetchImpl?: typeof globalThis.fetch;
  timeoutMs?: number;
  logger?: (message: string) => void;
}

export interface PopularitySyncResult {
  popularity: PopularityFile;
  updated: boolean;
  gamesCount: number;
}

function loadKnownGameIds(rootDir: string): Set<string> {
  const ids = new Set<string>();
  for (const file of listYamlFiles(path.join(rootDir, 'data', 'games'))) {
    try {
      ids.add(loadGameFile(file).id);
    } catch {
      // Invalid files are surfaced by validate.
    }
  }
  return ids;
}

function sortGames(games: Record<string, PopularityRecord>): Record<string, PopularityRecord> {
  const sorted: Record<string, PopularityRecord> = {};
  for (const id of Object.keys(games).sort()) {
    const record = games[id];
    if (record !== undefined) sorted[id] = record;
  }
  return sorted;
}

function sameGames(
  a: Record<string, PopularityRecord>,
  b: Record<string, PopularityRecord>,
): boolean {
  const keysA = Object.keys(a).sort();
  const keysB = Object.keys(b).sort();
  if (keysA.length !== keysB.length) return false;
  for (let i = 0; i < keysA.length; i += 1) {
    const key = keysA[i];
    if (key === undefined || key !== keysB[i]) return false;
    const recA = a[key];
    const recB = b[key];
    if (!recA || !recB) return false;
    if (
      recA.plays_7d !== recB.plays_7d ||
      recA.plays_prev_7d !== recB.plays_prev_7d ||
      recA.plays_30d !== recB.plays_30d ||
      recA.plays_total !== recB.plays_total ||
      (recA.upvotes_total ?? 0) !== (recB.upvotes_total ?? 0)
    ) {
      return false;
    }
  }
  return true;
}

export async function syncPopularity(options: PopularityOptions): Promise<PopularitySyncResult> {
  const log = options.logger ?? ((message: string) => console.log(message));
  const rootDir = path.resolve(options.rootDir);
  const outFile = path.join(rootDir, 'data', '_generated', 'popularity.json');
  const existing = loadPopularityFile(outFile);
  const url = options.url ?? process.env.POPULARITY_URL ?? DEFAULT_POPULARITY_URL;
  const fetchImpl = options.fetchImpl ?? globalThis.fetch;
  const timeoutMs = options.timeoutMs ?? 15_000;

  let parsed: PopularityFile;
  try {
    const response = await fetchImpl(url, {
      method: 'GET',
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        accept: 'application/json',
        'user-agent': 'fable5-game-all-popularity/0.1',
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const raw: unknown = await response.json();
    parsed = PopularityFileSchema.parse(raw);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (options.bestEffort === true) {
      log(`popularity: skipped (${message})`);
      return {
        popularity: existing,
        updated: false,
        gamesCount: Object.keys(existing.games).length,
      };
    }
    throw error;
  }

  const knownIds = loadKnownGameIds(rootDir);
  const filtered: Record<string, PopularityRecord> = {};
  for (const id of Object.keys(parsed.games).sort()) {
    if (!knownIds.has(id)) continue;
    const record = parsed.games[id];
    if (record !== undefined) filtered[id] = record;
  }

  const fileExists = existsSync(outFile);
  const count = Object.keys(filtered).length;
  const unchanged =
    (count === 0 && !fileExists) || sameGames(sortGames(existing.games), filtered);

  if (unchanged) {
    log(`popularity: unchanged (${count} game(s))`);
    return {
      popularity: existing,
      updated: false,
      gamesCount: count,
    };
  }

  const next: PopularityFile = {
    updated_at: parsed.updated_at ?? new Date().toISOString(),
    games: filtered,
  };

  if (options.write === true) {
    mkdirSync(path.dirname(outFile), { recursive: true });
    writeFileSync(outFile, `${JSON.stringify(next, null, 2)}\n`);
    log(`popularity: wrote ${outFile} (${count} game(s))`);
  }

  return {
    popularity: next,
    updated: true,
    gamesCount: count,
  };
}
