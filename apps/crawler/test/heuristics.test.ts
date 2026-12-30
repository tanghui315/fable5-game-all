import { describe, expect, it } from 'vitest';
import {
  detectEvidence,
  detectModelName,
  extractEvidenceQuotes,
  heuristicReview,
  type HeuristicContext,
} from '../src/heuristics.js';

function baseContext(overrides: Partial<HeuristicContext> = {}): HeuristicContext {
  return {
    owner: 'dev',
    repo: 'demo-game',
    branch: 'main',
    repoName: 'demo-game',
    description: 'A browser arcade game.',
    readme: '',
    topics: [],
    entryKey: 'root',
    entryPath: '',
    pageTitle: 'Demo Game',
    probe: {
      reachable: true,
      embeddable: true,
      consoleErrors: [],
      externalHosts: [],
    },
    ...overrides,
  };
}

describe('multi-model detection', () => {
  it('normalizes canonical model names across supported model families', () => {
    expect(detectModelName('Built with claude-opus-5-6')).toBe('opus-5.6');
    expect(detectModelName('Made with Opus 5.5')).toBe('opus-5.5');
    expect(detectModelName('Uses claude-sonnet-5-6')).toBe('sonnet-5.6');
    expect(detectModelName('Powered by gpt-6.3-astra')).toBe('gpt-6.3');
    expect(detectModelName('Built with Astra 6.3')).toBe('gpt-6.3');
    expect(detectModelName('Built with gpt-6.2')).toBe('gpt-6.2');
    expect(detectModelName('Generated via gemini-neon-4')).toBe('gemini-neon-4');
    expect(detectModelName('Generated with Gemini 4 Neon')).toBe('gemini-neon-4');
    expect(detectModelName('Using DeepSeek V4.1 Flash')).toBe('deepseek-4.1');
    expect(detectModelName('Using Kimi 3.1')).toBe('kimi-3.1');
    expect(detectModelName('Built with claude-fable-5-2')).toBe('fable-5.2');
    expect(detectModelName('Made with Fable 5.1')).toBe('fable-5.1');
    expect(detectModelName('No model mentioned')).toBe('fable-5.2');
  });

  it('distinguishes L2 explicit model IDs from L1 prose mentions', () => {
    expect(detectEvidence('model: claude-opus-5-6')).toBe('L2');
    expect(detectEvidence('model: claude-fable-5-2')).toBe('L2');
    expect(detectEvidence('model: claude-sonnet-5-6')).toBe('L2');
    expect(detectEvidence('model: gpt-6.3-astra')).toBe('L2');
    expect(detectEvidence('model: gemini-neon-4')).toBe('L2');
    expect(detectEvidence('model: deepseek-v4.1-flash')).toBe('L2');

    expect(detectEvidence('Made with Opus 5.6 in one shot')).toBe('L1');
    expect(detectEvidence('Built with GPT-6.3 Astra')).toBe('L1');
    expect(detectEvidence('Built with Astra 6.3')).toBe('L1');
    expect(detectEvidence('Created by Fable 5.2')).toBe('L1');
    expect(detectEvidence('Created by Gemini 4')).toBe('L1');
  });

  it('extracts evidence quotes across non-Fable models', () => {
    const readme = [
      '# Space Game',
      '',
      'A tiny WebGL shooter.',
      'Generated using claude-opus-5-6 in 40 minutes.',
      'Secondary test with GPT-6.3 Astra.',
      'Another line mentioning deepseek-4.1.',
      'Fourth line mentioning Fable 5.2.',
    ].join('\n');

    expect(extractEvidenceQuotes(readme, 3)).toEqual([
      'Generated using claude-opus-5-6 in 40 minutes.',
      'Secondary test with GPT-6.3 Astra.',
      'Another line mentioning deepseek-4.1.',
    ]);
  });
});

describe('heuristicReview', () => {
  it('uses detected non-Fable model in fallback summary and suppresses missing-evidence warning', () => {
    const review = heuristicReview(
      baseContext({
        description: null,
        readme: 'Built with claude-opus-5-6 and Three.js.',
      }),
    );

    expect(review.evidence_level).toBe('L2');
    expect(review.summary.zh).toContain('Opus 5.6');
    expect(review.risks.some((r) => r.includes('没有明确的 AI 模型证据'))).toBe(false);
  });

  it('warns when no model evidence is found', () => {
    const review = heuristicReview(
      baseContext({
        description: 'A browser arcade game.',
        readme: 'Just HTML and JavaScript.',
      }),
    );

    expect(review.evidence_level).toBe('L1');
    expect(review.risks.some((r) => r.includes('没有明确的 AI 模型证据'))).toBe(true);
  });

  it('retains the China-political and world-map hard-gate warnings', () => {
    const politics = heuristicReview(
      baseContext({
        description: 'A satire game about the Great Firewall.',
        readme: 'Built with GPT-6.3 Astra.',
      }),
    );
    expect(politics.risks.some((r) => r.includes('[HARD-GATE:CHINA-POLITICS]'))).toBe(true);

    const atlas = heuristicReview(
      baseContext({
        description: 'A world map quiz covering countries and capitals.',
        readme: 'Built with Opus 5.6.',
      }),
    );
    expect(atlas.risks.some((r) => r.includes('[HARD-GATE:CHINA-POLITICS]'))).toBe(true);
    expect(atlas.risks.some((r) => r.includes('台湾/港澳'))).toBe(true);
  });
});
