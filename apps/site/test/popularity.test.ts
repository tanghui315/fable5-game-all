import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, describe, expect, it, vi } from 'vitest';
import {
  MIN_DISPLAY_PLAYS,
  MIN_RISING_PLAYS_7D,
  computePopularScore,
  computeRisingScore,
} from '../src/lib/data';

const here = path.dirname(fileURLToPath(import.meta.url));
const fixture = path.join(here, 'fixtures', 'hero');
const tempBase = path.join(here, '.tmp-popularity');

async function loadDataModule(root: string): Promise<typeof import('../src/lib/data')> {
  process.env.DATA_ROOT = root;
  vi.resetModules();
  return import('../src/lib/data');
}

describe('popularity scoring and loading', () => {
  afterAll(() => {
    delete process.env.DATA_ROOT;
    rmSync(tempBase, { recursive: true, force: true });
  });

  it('computes popular and rising scores with threshold and damping', () => {
    expect(MIN_RISING_PLAYS_7D).toBe(3);
    expect(MIN_DISPLAY_PLAYS).toBe(5);
    expect(computePopularScore(null)).toBe(0);
    expect(computeRisingScore(null)).toBe(0);

    expect(
      computePopularScore({ plays_7d: 5, plays_prev_7d: 1, plays_30d: 12, plays_total: 20 }),
    ).toBe(22);

    expect(
      computeRisingScore({ plays_7d: 2, plays_prev_7d: 0, plays_30d: 2, plays_total: 2 }),
    ).toBe(0);
    expect(
      computeRisingScore({ plays_7d: 3, plays_prev_7d: 0, plays_30d: 3, plays_total: 3 }),
    ).toBe(0.8);
    expect(
      computeRisingScore({ plays_7d: 9, plays_prev_7d: 5, plays_30d: 14, plays_total: 14 }),
    ).toBe(1);
  });

  it('loads popularity.json into GameView entries', async () => {
    mkdirSync(tempBase, { recursive: true });
    const root = mkdtempSync(path.join(tempBase, 'site-'));
    cpSync(fixture, root, { recursive: true });
    mkdirSync(path.join(root, 'data', '_generated'), { recursive: true });
    writeFileSync(
      path.join(root, 'data', '_generated', 'popularity.json'),
      JSON.stringify({
        updated_at: '2026-12-06T00:00:00Z',
        games: {
          'alpha--repo--one': {
            plays_7d: 4,
            plays_prev_7d: 1,
            plays_30d: 7,
            plays_total: 9,
          },
        },
      }),
    );

    const { getSiteData } = await loadDataModule(root);
    const data = getSiteData();
    const alpha = data.byId.get('alpha--repo--one');
    const beta = data.byId.get('beta--repo--two');

    expect(alpha?.popularity?.plays_total).toBe(9);
    expect(alpha?.popularScore).toBe(15);
    expect(alpha?.risingScore).toBe(0.8333);
    expect(beta?.popularity).toBeNull();
    expect(beta?.popularScore).toBe(0);
    expect(beta?.risingScore).toBe(0);
  });
});
