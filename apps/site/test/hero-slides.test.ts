import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, describe, expect, it, vi } from 'vitest';

const here = path.dirname(fileURLToPath(import.meta.url));
const fixture = path.join(here, 'fixtures', 'hero');

/** `data.ts` caches its dataset per module instance, so reset between roots. */
async function loadDataModule(root: string): Promise<typeof import('../src/lib/data')> {
  process.env.DATA_ROOT = root;
  vi.resetModules();
  return import('../src/lib/data');
}

describe('heroSlides', () => {
  afterAll(() => {
    delete process.env.DATA_ROOT;
  });

  it('follows the curated order, skips ids it cannot show, then tops up', async () => {
    // The fixture lists alpha, an unknown id, gamma (no preview) and delta;
    // beta is not curated, so it fills the next free slot.
    const { heroSlides } = await loadDataModule(fixture);
    expect(heroSlides().map((view) => view.game.id)).toEqual([
      'alpha--repo--one',
      'delta--repo--four',
      'beta--repo--two',
    ]);
  });

  it('respects the slide limit', async () => {
    const { heroSlides } = await loadDataModule(fixture);
    expect(heroSlides(1).map((view) => view.game.id)).toEqual(['alpha--repo--one']);
  });

  it('fills with the newest previews when the file is empty', async () => {
    const tempBase = path.join(here, '.tmp');
    mkdirSync(tempBase, { recursive: true });
    const root = mkdtempSync(path.join(tempBase, 'hero-'));
    cpSync(fixture, root, { recursive: true });
    rmSync(path.join(root, 'data', 'featured.yaml'));
    try {
      const { heroSlides } = await loadDataModule(root);
      // Archived entries and entries without a preview never rotate.
      expect(heroSlides().map((view) => view.game.id)).toEqual([
        'beta--repo--two',
        'delta--repo--four',
        'alpha--repo--one',
      ]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it('prefers animated previews over newer cover-only games in auto-fill while honoring featured order', async () => {
    const tempBase = path.join(here, '.tmp');
    mkdirSync(tempBase, { recursive: true });
    const root = mkdtempSync(path.join(tempBase, 'hero-anim-'));
    cpSync(fixture, root, { recursive: true });
    const today = new Date().toISOString().slice(0, 10);
    const sample = readFileSync(path.join(root, 'data', 'games', 'beta--repo--two.yaml'), 'utf8');
    const freshCoverOnly = sample
      .replace(/^id: .+$/m, 'id: fresh--repo--cover')
      .replace(/^slug: .+$/m, 'slug: fresh-cover')
      .replace(/^\s+preview: .+$/m, '')
      .replace(/discovered_at:\s*\d{4}-\d{2}-\d{2}/, `discovered_at: ${today}`);
    writeFileSync(path.join(root, 'data', 'games', 'fresh--repo--cover.yaml'), freshCoverOnly);
    cpSync(
      path.join(root, 'media', 'beta--repo--two', 'cover.webp'),
      path.join(root, 'media', 'fresh--repo--cover', 'cover.webp'),
    );
    writeFileSync(path.join(root, 'data', 'featured.yaml'), '- fresh--repo--cover\n');
    try {
      const { heroSlides } = await loadDataModule(root);
      expect(heroSlides().map((view) => view.game.id)).toEqual([
        'fresh--repo--cover',
        'beta--repo--two',
        'delta--repo--four',
        'alpha--repo--one',
      ]);
      rmSync(path.join(root, 'data', 'featured.yaml'));
      const reloaded = await loadDataModule(root);
      expect(reloaded.heroSlides().map((view) => view.game.id)).toEqual([
        'beta--repo--two',
        'delta--repo--four',
        'alpha--repo--one',
        'fresh--repo--cover',
      ]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
