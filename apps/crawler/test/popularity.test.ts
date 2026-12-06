import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { syncPopularity } from '../src/popularity';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..', '..');
const fixture = path.join(repoRoot, 'packages', 'schema', 'test', 'fixtures', 'valid');
const tempBase = path.join(here, '.tmp-popularity');

function copyValidRoot(): string {
  mkdirSync(tempBase, { recursive: true });
  const root = mkdtempSync(path.join(tempBase, 'root-'));
  cpSync(fixture, root, { recursive: true });
  return root;
}

afterEach(() => {
  rmSync(tempBase, { recursive: true, force: true });
});

describe('syncPopularity', () => {
  it('filters to known game ids, writes sorted popularity.json, and skips unchanged rewrites', async () => {
    const root = copyValidRoot();
    const fetchImpl: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          updated_at: '2026-12-06T12:00:00Z',
          games: {
            'unknown--repo--entry': { plays_7d: 9, plays_prev_7d: 1, plays_30d: 9, plays_total: 9 },
            'wquguru--fable52-fps-repro--04-fps': {
              plays_7d: 6,
              plays_prev_7d: 2,
              plays_30d: 10,
              plays_total: 12,
            },
          },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );

    const first = await syncPopularity({
      rootDir: root,
      url: 'https://stubhall.com/api/popularity',
      write: true,
      fetchImpl,
      logger: () => {},
    });
    expect(first.updated).toBe(true);
    expect(first.gamesCount).toBe(1);
    const written = JSON.parse(
      readFileSync(path.join(root, 'data', '_generated', 'popularity.json'), 'utf8'),
    );
    expect(Object.keys(written.games)).toEqual(['wquguru--fable52-fps-repro--04-fps']);

    const second = await syncPopularity({
      rootDir: root,
      url: 'https://stubhall.com/api/popularity',
      write: true,
      fetchImpl,
      logger: () => {},
    });
    expect(second.updated).toBe(false);
    expect(second.gamesCount).toBe(1);
  });

  it('preserves existing popularity data when bestEffort is true and endpoint fails', async () => {
    const root = copyValidRoot();
    const outFile = path.join(root, 'data', '_generated', 'popularity.json');
    mkdirSync(path.dirname(outFile), { recursive: true });
    writeFileSync(
      outFile,
      JSON.stringify({
        updated_at: '2026-12-05T12:00:00Z',
        games: {
          'wquguru--fable52-fps-repro--04-fps': {
            plays_7d: 4,
            plays_prev_7d: 1,
            plays_30d: 4,
            plays_total: 4,
          },
        },
      }),
    );

    const logs: string[] = [];
    const result = await syncPopularity({
      rootDir: root,
      url: 'https://stubhall.com/api/popularity',
      write: true,
      bestEffort: true,
      fetchImpl: async () => new Response('down', { status: 502 }),
      logger: (msg) => logs.push(msg),
    });

    expect(result.updated).toBe(false);
    expect(result.gamesCount).toBe(1);
    expect(result.popularity.games['wquguru--fable52-fps-repro--04-fps']?.plays_total).toBe(4);
    expect(logs[0]).toContain('skipped');
  });
});
