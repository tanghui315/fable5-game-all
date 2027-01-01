import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  truncateSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import {
  COVER_MAX_BYTES,
  PREVIEW_MAX_BYTES,
  validateData,
  type ValidationResult,
} from '../src/index';

const here = path.dirname(fileURLToPath(import.meta.url));
const fixtures = path.join(here, 'fixtures');
const tempBase = path.join(here, '.tmp');
const validCover = path.join(
  'media',
  'wquguru--fable52-fps-repro--04-fps',
  'cover.webp',
);
const validPreview = path.join(
  'media',
  'wquguru--fable52-fps-repro--04-fps',
  'preview.webp',
);

function copyFixture(name: string): string {
  mkdirSync(tempBase, { recursive: true });
  const target = mkdtempSync(path.join(tempBase, `${name}-`));
  cpSync(path.join(fixtures, name), target, { recursive: true });
  return target;
}

function messages(result: ValidationResult): string {
  return result.errors.map((issue) => `${issue.file}: ${issue.message}`).join('\n');
}

async function runFixture(
  name: string,
  options: Omit<Parameters<typeof validateData>[0], 'rootDir'> = {},
): Promise<ValidationResult> {
  return validateData({ rootDir: copyFixture(name), ...options });
}

afterEach(() => {
  rmSync(tempBase, { recursive: true, force: true });
});

describe('validateData', () => {
  it('passes on an empty data dir', async () => {
    const result = await runFixture('empty');
    expect(result.ok).toBe(true);
    expect(result.errors).toEqual([]);
    expect(result.games).toBe(0);
  });

  it('passes on a valid dataset', async () => {
    const result = await runFixture('valid');
    expect(messages(result)).toBe('');
    expect(result.ok).toBe(true);
    expect(result.games).toBe(1);
    expect(result.authors).toBe(1);
    expect(result.rejected).toBe(0);
  });

  it('reports schema errors with field paths', async () => {
    const result = await runFixture('schema-error');
    const text = messages(result);
    expect(result.ok).toBe(false);
    expect(text).toContain('slug');
    expect(text).toContain('kind');
    expect(text).toContain('model.name');
    expect(text).toContain('controls.1');
  });

  it('reports duplicate game ids', async () => {
    const result = await runFixture('duplicate-id');
    expect(messages(result)).toContain('duplicate game id "dup--repo--entry"');
  });

  it('reports duplicate slugs', async () => {
    const result = await runFixture('duplicate-slug');
    expect(messages(result)).toContain('duplicate slug "same-slug"');
  });

  it('reports an unknown author', async () => {
    const result = await runFixture('missing-author');
    expect(messages(result)).toContain('author "ghost-author" not found');
  });

  it('reports missing media files', async () => {
    const result = await runFixture('missing-media');
    const text = messages(result);
    expect(text).toContain('cover file not found: media/nomedia--repo--entry/cover.webp');
    expect(text).toContain('preview file not found: media/nomedia--repo--entry/preview.webp');
  });

  it('reports a cover larger than 150 KB', async () => {
    const root = copyFixture('valid');
    truncateSync(path.join(root, validCover), COVER_MAX_BYTES + 1);
    const result = await validateData({ rootDir: root });
    expect(messages(result)).toContain('cover file');
    expect(messages(result)).toContain('max 150.0 KB');
  });

  it('reports a preview larger than 1 MB', async () => {
    const root = copyFixture('valid');
    truncateSync(path.join(root, validPreview), PREVIEW_MAX_BYTES + 1);
    const result = await validateData({ rootDir: root });
    expect(messages(result)).toContain('preview file');
    expect(messages(result)).toContain('max 1.00 MB');
  });

  it('reports a file name that does not match the id', async () => {
    const result = await runFixture('filename-mismatch');
    expect(messages(result)).toContain('file name must be "mismatch--repo--entry.yaml"');
  });

  it('reports an invalid rejected reason', async () => {
    const result = await runFixture('invalid-rejected');
    expect(messages(result)).toContain('reason');
  });

  it('reports invalid generated data', async () => {
    const result = await runFixture('invalid-generated');
    expect(messages(result)).toContain('checked_at');
  });

  describe('data/featured.yaml', () => {
    const gameId = 'wquguru--fable52-fps-repro--04-fps';
    const gameFile = path.join('data', 'games', `${gameId}.yaml`);

    /** A copy of the valid fixture with `featured.yaml` holding `ids`. */
    function withFeatured(ids: string[]): string {
      const root = copyFixture('valid');
      const body = ids.map((id) => `- ${id}`).join('\n');
      writeFileSync(path.join(root, 'data', 'featured.yaml'), `${body}\n`);
      return root;
    }

    it('passes when every id is a published entry', async () => {
      const result = await validateData({ rootDir: withFeatured([gameId]) });
      expect(result.ok).toBe(true);
      expect(result.games).toBe(1);
    });

    it('reports duplicate ids', async () => {
      const result = await validateData({ rootDir: withFeatured([gameId, gameId]) });
      expect(messages(result)).toContain(`duplicate id "${gameId}"`);
    });

    it('reports an id with no matching game', async () => {
      const result = await validateData({ rootDir: withFeatured(['ghost--repo--entry']) });
      expect(messages(result)).toContain('id "ghost--repo--entry" not found in data/games');
    });

    it('reports an id that is not published', async () => {
      const root = withFeatured([gameId]);
      const file = path.join(root, gameFile);
      writeFileSync(file, readFileSync(file, 'utf8').replace('status: published', 'status: archived'));
      const result = await validateData({ rootDir: root });
      expect(messages(result)).toContain('the hero only shows published entries');
    });

    it('reports an id that is not a game id', async () => {
      const result = await validateData({ rootDir: withFeatured(['not-a-game-id']) });
      expect(messages(result)).toContain('featured.yaml');
      expect(result.ok).toBe(false);
    });
  });

  it('reports malformed popularity.json in _generated', async () => {
    const root = copyFixture('valid');
    mkdirSync(path.join(root, 'data', '_generated'), { recursive: true });
    writeFileSync(
      path.join(root, 'data', '_generated', 'popularity.json'),
      JSON.stringify({ games: { 'a--b--c': { plays_7d: -1, plays_prev_7d: 0, plays_30d: 0, plays_total: 0 } } }),
    );
    const result = await validateData({ rootDir: root });
    expect(result.ok).toBe(false);
    expect(messages(result)).toContain('popularity.json');
  });

  describe('data/duels.yaml & data/sponsors.yaml', () => {
    const validDuelYaml = `
- id: sample-duel
  title: { zh: 测试对决, en: Sample Duel }
  summary: { zh: 对决说明, en: Duel summary }
  prompt_summary: { zh: 做个游戏, en: Make a game }
  repo_url: https://github.com/example/duel
  author: wquguru
  date: "2026-12-01"
  contenders:
    - id: fable
      model: Fable 5.2
      title: { zh: Fable, en: Fable }
      play_url: https://example.com/fable/
      game_id: wquguru--fable52-fps-repro--04-fps
    - id: opus
      model: Opus 5.5
      title: { zh: Opus, en: Opus }
      play_url: https://example.com/opus/
`;

    it('passes when duel references valid author and published game_id', async () => {
      const root = copyFixture('valid');
      writeFileSync(path.join(root, 'data', 'duels.yaml'), validDuelYaml);
      const result = await validateData({ rootDir: root });
      expect(messages(result)).toBe('');
      expect(result.ok).toBe(true);
    });

    it('reports duplicate duel ids, missing authors, and missing game_id', async () => {
      const root = copyFixture('valid');
      writeFileSync(
        path.join(root, 'data', 'duels.yaml'),
        validDuelYaml
          .replace('author: wquguru', 'author: ghost-author')
          .replace('wquguru--fable52-fps-repro--04-fps', 'ghost--repo--entry') +
          validDuelYaml,
      );
      const result = await validateData({ rootDir: root });
      const text = messages(result);
      expect(result.ok).toBe(false);
      expect(text).toContain('author "ghost-author" not found');
      expect(text).toContain('game_id "ghost--repo--entry" not found');
      expect(text).toContain('duplicate duel id "sample-duel"');
    });

    it('enforces unique sponsor ids and https URLs', async () => {
      const root = copyFixture('valid');
      writeFileSync(
        path.join(root, 'data', 'sponsors.yaml'),
        `
- id: my-sponsor
  active: true
  placement: [home]
  name: Sponsor One
  tagline: { zh: 描述, en: Tagline }
  cta: { zh: 访问, en: Visit }
  url: http://insecure.example.com/
- id: my-sponsor
  active: false
  placement: [duels]
  name: Sponsor Two
  tagline: { zh: 描述, en: Tagline }
  cta: { zh: 访问, en: Visit }
  url: https://secure.example.com/
  localized_url:
    en: https://secure.example.com/en
    zh: http://insecure.example.com/zh
`,
      );
      const result = await validateData({ rootDir: root });
      const text = messages(result);
      expect(result.ok).toBe(false);
      expect(text).toContain('duplicate sponsor id "my-sponsor"');
      expect(text).toContain('must use https://');
      expect(text).toContain('localized_url.zh must use https://');
    });
  });

  describe('--online', () => {
    const fetchOk: typeof fetch = async () => new Response('', { status: 200 });

    it('passes when play.url returns 2xx', async () => {
      const result = await runFixture('valid', { online: true, fetchImpl: fetchOk });
      expect(result.ok).toBe(true);
    });

    it('reports a non-2xx/3xx play.url', async () => {
      const fetchNotFound: typeof fetch = async () => new Response('', { status: 404 });
      const result = await runFixture('valid', { online: true, fetchImpl: fetchNotFound });
      expect(result.ok).toBe(false);
      expect(messages(result)).toContain('play.url');
      expect(messages(result)).toContain('HTTP 404');
    });

    it('falls back to GET when HEAD is rejected', async () => {
      const calls: string[] = [];
      const fetchHeadRejected: typeof fetch = async (_input, init) => {
        const method = init?.method ?? 'GET';
        calls.push(method);
        return new Response('', { status: method === 'HEAD' ? 405 : 200 });
      };
      const result = await runFixture('valid', { online: true, fetchImpl: fetchHeadRejected });
      expect(result.ok).toBe(true);
      expect(calls).toEqual(['HEAD', 'GET']);
    });

    it('treats HTTP 429 rate limiting as reachable while still failing 404', async () => {
      const fetchRateLimited: typeof fetch = async () => new Response('', { status: 429 });
      const okResult = await runFixture('valid', { online: true, fetchImpl: fetchRateLimited });
      expect(okResult.ok).toBe(true);

      const fetchNotFound: typeof fetch = async () => new Response('', { status: 404 });
      const badResult = await runFixture('valid', { online: true, fetchImpl: fetchNotFound });
      expect(badResult.ok).toBe(false);
    });

    it('tolerates itch.io 404 from Cloudflare bot protection but not other 404s', async () => {
      const rootDir = copyFixture('valid');
      const gamesDir = path.join(rootDir, 'data', 'games');
      const file = readdirSync(gamesDir)[0];
      if (file === undefined) throw new Error('valid fixture has no game');
      const gameFile = path.join(gamesDir, file);
      writeFileSync(
        gameFile,
        readFileSync(gameFile, 'utf8').replace(
          'https://wquguru.github.io/fable52-fps-repro/demos/04-fps/',
          'https://tester.itch.io/demo',
        ),
      );
      const fetchNotFound: typeof fetch = async () => new Response('', { status: 404 });
      const result = await validateData({ rootDir, online: true, fetchImpl: fetchNotFound });
      expect(result.ok).toBe(true);
    });

    it('returns 3xx as reachable', async () => {
      const fetchRedirect: typeof fetch = async () => new Response('', { status: 302 });
      const result = await runFixture('valid', { online: true, fetchImpl: fetchRedirect });
      expect(result.ok).toBe(true);
    });

    it('skips archived entries even when their play.url is offline', async () => {
      const rootDir = copyFixture('valid');
      const gamesDir = path.join(rootDir, 'data', 'games');
      const file = readdirSync(gamesDir)[0];
      if (file === undefined) throw new Error('valid fixture has no game');
      const gameFile = path.join(gamesDir, file);
      writeFileSync(
        gameFile,
        readFileSync(gameFile, 'utf8').replace('status: published', 'status: archived'),
      );
      const fetchUnavailable: typeof fetch = async () => new Response('', { status: 503 });
      const result = await validateData({ rootDir, online: true, fetchImpl: fetchUnavailable });
      expect(result.ok).toBe(true);
    });
  });
});
