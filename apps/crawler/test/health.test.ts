import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { healthCheck } from '../src/health';

const here = path.dirname(fileURLToPath(import.meta.url));
const tempBase = path.join(here, '.tmp-health');

function createTempRoot(
  playUrl: string,
  previousHealth?: Record<string, unknown>,
): string {
  mkdirSync(tempBase, { recursive: true });
  const root = mkdtempSync(path.join(tempBase, 'health-'));
  // Stop findRepoRoot at the fixture directory so tests never load the real catalog.
  writeFileSync(path.join(root, 'pnpm-workspace.yaml'), 'packages:\n  - apps/*\n');
  mkdirSync(path.join(root, 'data', 'games'), { recursive: true });
  writeFileSync(
    path.join(root, 'data', 'games', 'tester--demo--web.yaml'),
    `id: tester--demo--web
slug: tester-demo
kind: game
status: published
title:
  zh: 测试游戏
  en: Test Game
summary:
  zh: 用于健康检查测试的示例游戏。
  en: Sample game for healthcheck tests.
author: tester
play:
  url: ${playUrl}
  embeddable: true
media:
  cover: media/tester--demo--web/cover.webp
genre: arcade
tags: [arcade]
controls: [keyboard]
mobile: false
model:
  name: fable-5.2
  evidence: L1
source:
  discovered_by: manual
  discovered_at: 2026-12-18
`,
  );
  if (previousHealth !== undefined) {
    mkdirSync(path.join(root, 'data', '_generated'), { recursive: true });
    writeFileSync(
      path.join(root, 'data', '_generated', 'health.json'),
      `${JSON.stringify(previousHealth, null, 2)}\n`,
    );
  }
  return root;
}

afterEach(() => {
  rmSync(tempBase, { recursive: true, force: true });
});

describe('healthCheck', () => {
  const playUrl = 'https://example.com/demo';

  it('marks HTTP 200 reachable games as ok with zero failures', async () => {
    const root = createTempRoot(playUrl);
    const result = await healthCheck({
      rootDir: root,
      retryDelayMs: 0,
      fetchImpl: async () => new Response('', { status: 200 }),
      logger: () => {},
    });

    expect(result.checked).toBe(1);
    expect(result.health[playUrl]?.status).toBe('ok');
    expect(result.health[playUrl]?.http_status).toBe(200);
    expect(result.health[playUrl]?.consecutive_failures).toBe(0);
    expect(result.failures).toEqual([]);
  });

  it('marks HTTP 404 twice as broken and records a failure alert', async () => {
    const root = createTempRoot(playUrl, {
      [playUrl]: {
        checked_at: '2026-12-17T10:00:00Z',
        status: 'broken',
        http_status: 404,
        embeddable: true,
        consecutive_failures: 1,
      },
    });
    const result = await healthCheck({
      rootDir: root,
      retryDelayMs: 0,
      fetchImpl: async () => new Response('', { status: 404 }),
      logger: () => {},
    });

    expect(result.health[playUrl]?.status).toBe('broken');
    expect(result.health[playUrl]?.http_status).toBe(404);
    expect(result.health[playUrl]?.consecutive_failures).toBe(2);
    expect(result.failures).toHaveLength(1);
    expect(result.failures[0]?.id).toBe('tester--demo--web');
    expect(result.failures[0]?.consecutiveFailures).toBe(2);
  });

  it('does not hide a game on a single failed health check', async () => {
    const root = createTempRoot(playUrl);
    const result = await healthCheck({
      rootDir: root,
      retryDelayMs: 0,
      fetchImpl: async () => new Response('', { status: 503 }),
      logger: () => {},
    });

    expect(result.health[playUrl]?.status).toBe('unknown');
    expect(result.health[playUrl]?.http_status).toBe(503);
    expect(result.health[playUrl]?.consecutive_failures).toBe(1);
    expect(result.failures).toEqual([]);
  });

  it('retries GET on HTTP 429 and preserves previous ok status and embeddable', async () => {
    const root = createTempRoot(playUrl, {
      [playUrl]: {
        checked_at: '2026-12-17T10:00:00Z',
        status: 'ok',
        http_status: 200,
        embeddable: false,
        note: "CSP frame-ancestors 'self'",
        consecutive_failures: 0,
      },
    });
    const methods: string[] = [];
    const result = await healthCheck({
      rootDir: root,
      retryDelayMs: 0,
      fetchImpl: async (_input, init) => {
        methods.push(init?.method ?? 'GET');
        return new Response('', { status: 429 });
      },
      logger: () => {},
    });

    expect(methods).toEqual(['HEAD', 'GET']);
    expect(result.health[playUrl]?.status).toBe('ok');
    expect(result.health[playUrl]?.embeddable).toBe(false);
    expect(result.health[playUrl]?.http_status).toBe(429);
    expect(result.health[playUrl]?.consecutive_failures).toBe(0);
    expect(result.health[playUrl]?.note).toBe('rate-limited (HTTP 429)');
    expect(result.failures).toEqual([]);
  });

  it('marks HTTP 429 without previous history as unknown instead of broken', async () => {
    const root = createTempRoot(playUrl);
    const result = await healthCheck({
      rootDir: root,
      retryDelayMs: 0,
      fetchImpl: async () => new Response('', { status: 429 }),
      logger: () => {},
    });

    expect(result.health[playUrl]?.status).toBe('unknown');
    expect(result.health[playUrl]?.http_status).toBe(429);
    expect(result.health[playUrl]?.consecutive_failures).toBe(0);
    expect(result.health[playUrl]?.note).toBe('rate-limited (HTTP 429)');
    expect(result.failures).toEqual([]);
  });

  it('treats itch.io 404 from bot protection as rate-limited, not broken', async () => {
    const itchUrl = 'https://tester.itch.io/demo';
    const root = createTempRoot(itchUrl);
    const result = await healthCheck({
      rootDir: root,
      retryDelayMs: 0,
      fetchImpl: async () => new Response('', { status: 404 }),
      logger: () => {},
    });

    expect(result.health[itchUrl]?.status).toBe('unknown');
    expect(result.health[itchUrl]?.http_status).toBe(404);
    expect(result.health[itchUrl]?.consecutive_failures).toBe(0);
    expect(result.health[itchUrl]?.note).toBe('rate-limited (HTTP 404 from itch.io)');
    expect(result.failures).toEqual([]);
  });
});
