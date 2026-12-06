import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { loadData } from '@fable5/schema';
import { resolveDataRoot } from '../lib/data-root.mjs';

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const BATCH_SIZE = 8;

/**
 * Resolve a game's local cover file on disk, or return null for remote/missing
 * covers so the OG generator can skip them cleanly.
 */
function resolveLocalCover(dataRoot, cover) {
  if (!cover || /^https?:\/\//i.test(cover)) return null;
  const clean = cover.replace(/^\.?\//, '');
  const direct = path.join(dataRoot, clean);
  if (existsSync(direct)) return direct;
  const underMedia = path.join(dataRoot, 'media', clean);
  return existsSync(underMedia) ? underMedia : null;
}

/**
 * Convert every game's WebP cover into a 1200x630 progressive JPEG at
 * `dist/og/<slug>.jpg` so social unfurlers that do not support WebP still
 * render full-bleed share cards.
 */
export default function ogIntegration() {
  return {
    name: 'fable5-og-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const ogDir = path.join(outDir, 'og');
        mkdirSync(ogDir, { recursive: true });

        const dataRoot = resolveDataRoot();
        const { games } = loadData(dataRoot);
        let generated = 0;

        for (let index = 0; index < games.length; index += BATCH_SIZE) {
          const batch = games.slice(index, index + BATCH_SIZE);
          await Promise.all(
            batch.map(async (game) => {
              const coverPath = resolveLocalCover(dataRoot, game.media.cover);
              if (!coverPath) return;
              const target = path.join(ogDir, `${game.slug}.jpg`);
              try {
                await sharp(coverPath)
                  .resize(OG_WIDTH, OG_HEIGHT, { fit: 'cover', position: 'centre' })
                  .flatten({ background: '#111016' })
                  .jpeg({ quality: 82, progressive: true })
                  .toFile(target);
                generated += 1;
              } catch (error) {
                logger.warn(
                  `og: skipped ${game.slug} (${error instanceof Error ? error.message : String(error)})`,
                );
              }
            }),
          );
        }

        logger.info(`og: generated ${generated} image(s)`);
      },
    },
  };
}
