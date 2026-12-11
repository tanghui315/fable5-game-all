import { describe, expect, it } from 'vitest';
import {
  buildPrefilledSubmitUrl,
  buildReceiptCardSvg,
  buildReceiptMarkdown,
  receiptTargetUrl,
  sanitizeFilename,
  svgToDataUri,
} from '../src/lib/receipt-card';
import { lookupToolEntry, normalizeToolName } from '../src/lib/tools';

describe('receipt-card utilities', () => {
  it('renders a CSP-safe 1200x675 SVG and escapes XML special characters', () => {
    const svg = buildReceiptCardSvg({
      title: 'Tiger <script> & "Vanguard"',
      author: 'anxiangsir',
      model: 'fable-5.2',
      tool: 'Claude Code',
      turns: 24,
      durationMin: 45,
      costUsd: 12.5,
      evidence: 'L3',
      slug: 'tiger-vanguard',
      lang: 'en',
    });

    expect(svg).toContain('<svg ');
    expect(svg).toContain('width="1200"');
    expect(svg).toContain('height="675"');
    expect(svg).not.toMatch(/<script/i);
    expect(svg).not.toMatch(/foreignObject/i);
    expect(svg.replace('xmlns="http://www.w3.org/2000/svg"', '')).not.toMatch(/https?:\/\//i);
    expect(svg).toContain('&lt;script&gt;');
    expect(svg).toContain('$12.50');
    expect(svg).toContain('stubhall.com/g/tiger-vanguard/');
    expect(svgToDataUri(svg).startsWith('data:image/svg+xml;charset=utf-8,')).toBe(true);
  });

  it('omits missing optional fields and supports Chinese copy cleanly', () => {
    const svg = buildReceiptCardSvg({
      title: '动力波雕塑',
      author: 'iammonzurul',
      model: 'fable-5.2',
      lang: 'zh',
    });

    expect(svg).toContain('作者 iammonzurul');
    expect(svg).toContain('公开制作记录');
    expect(svg).toContain('stubhall.com/zh/receipts/#maker');
    expect(svg).not.toContain('undefined');
  });

  it('formats Markdown snippets, filenames, and submit links accurately', () => {
    const md = buildReceiptMarkdown({
      title: 'Lantern Drift',
      author: 'jambocoder159',
      model: 'fable-5.2',
      durationMin: 47,
      slug: 'lantern-drift',
      lang: 'en',
    });
    expect(md).toContain('**Model**: `fable-5.2`');
    expect(md).toContain('https://stubhall.com/badge/play-on-stub.svg');
    expect(md).toContain('https://stubhall.com/g/lantern-drift/');

    expect(receiptTargetUrl({ lang: 'zh', slug: 'lantern-drift' })).toBe(
      'https://stubhall.com/zh/g/lantern-drift/',
    );
    expect(sanitizeFilename('Hello World! #1')).toBe('hello-world-1');
    expect(buildPrefilledSubmitUrl({
      title: 'Test Game',
      author: 'dev',
      model: 'fable-5.2',
      lang: 'en',
    })).toContain('template=submit-game.yml');
  });

  it('normalizes tool names across case variants', () => {
    expect(normalizeToolName('claude-code')).toBe('Claude Code');
    expect(normalizeToolName('Claude Code')).toBe('Claude Code');
    expect(lookupToolEntry('claude-code')?.officialUrl).toBe('https://www.anthropic.com/claude-code');
  });
});
