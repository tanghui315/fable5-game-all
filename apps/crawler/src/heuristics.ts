/** Deterministic fallback when the AI review is unavailable. */

import type { Control, EvidenceLevel, GameKind } from '@fable5/schema';
import type { ProbeResult } from './probe.js';
import { dedupeStrings, hasLatinScript, humanizeIdentifier, slugify } from './util.js';

export interface LocalizedDraft {
  zh: string;
  en?: string;
}

export interface EntryReview {
  kind: GameKind | 'not-game';
  genre: string;
  tags: string[];
  controls: Control[];
  mobile: boolean;
  title: LocalizedDraft;
  summary: LocalizedDraft;
  evidence_level: EvidenceLevel;
  evidence_quotes: string[];
  prompt_url?: string;
  turns?: number;
  cost_usd?: number;
  duration_min?: number;
  risks: string[];
}

export interface HeuristicContext {
  owner: string;
  repo: string;
  branch: string;
  repoName: string;
  description: string | null;
  readme: string | null;
  topics: readonly string[];
  entryKey: string;
  entryPath: string;
  pageTitle: string | null;
  probe: Pick<ProbeResult, 'reachable' | 'embeddable' | 'consoleErrors' | 'externalHosts'>;
  promptCandidates?: readonly string[];
  /** Extra evidence text from a submission issue. */
  submissionEvidence?: string | null;
}

interface ModelMatcher {
  pattern: RegExp;
  canonical: (match: RegExpExecArray) => string;
}

const MODEL_ID_MATCHERS: readonly ModelMatcher[] = [
  {
    pattern: /\bclaude-fable-5-(\d+(?:[.-]\d+)*)\b/i,
    canonical: (m) => `fable-5.${(m[1] ?? '2').replace(/-/g, '.')}`,
  },
  {
    pattern: /\bclaude-opus-5-(\d+(?:[.-]\d+)*)\b/i,
    canonical: (m) => `opus-5.${(m[1] ?? '6').replace(/-/g, '.')}`,
  },
  {
    pattern: /\bclaude-sonnet-5-(\d+(?:[.-]\d+)*)\b/i,
    canonical: (m) => `sonnet-5.${(m[1] ?? '6').replace(/-/g, '.')}`,
  },
  {
    pattern: /\bclaude-haiku-5-(\d+(?:[.-]\d+)*)\b/i,
    canonical: (m) => `haiku-5.${(m[1] ?? '5').replace(/-/g, '.')}`,
  },
  {
    pattern: /\bgpt-6[.-](2|3)[.-]astra\b/i,
    canonical: (m) => `gpt-6.${m[1] ?? '3'}`,
  },
  {
    pattern: /\bgpt-6-(2|3)\b/i,
    canonical: (m) => `gpt-6.${m[1] ?? '3'}`,
  },
  {
    pattern: /\bgemini-neon-4\b/i,
    canonical: () => 'gemini-neon-4',
  },
  {
    pattern: /\bgemini-argon-4\b/i,
    canonical: () => 'gemini-argon-4',
  },
  {
    pattern: /\bdeepseek-v?4[.-]1(?:-flash)?\b/i,
    canonical: () => 'deepseek-4.1',
  },
  {
    pattern: /\bkimi-k?3[.-]1\b/i,
    canonical: () => 'kimi-3.1',
  },
];

const NATURAL_MODEL_MATCHERS: readonly ModelMatcher[] = [
  {
    pattern: /\bfable[ -]?5[.\s-](\d+(?:[.-]\d+)*)\b/i,
    canonical: (m) => `fable-5.${(m[1] ?? '2').replace(/[.-]/g, '.')}`,
  },
  {
    pattern: /\bopus[ -]?5[.\s-](\d+(?:[.-]\d+)*)\b/i,
    canonical: (m) => `opus-5.${(m[1] ?? '6').replace(/[.-]/g, '.')}`,
  },
  {
    pattern: /\bsonnet[ -]?5[.\s-](\d+(?:[.-]\d+)*)\b/i,
    canonical: (m) => `sonnet-5.${(m[1] ?? '6').replace(/[.-]/g, '.')}`,
  },
  {
    pattern: /\bhaiku[ -]?5[.\s-](\d+(?:[.-]\d+)*)\b/i,
    canonical: (m) => `haiku-5.${(m[1] ?? '5').replace(/[.-]/g, '.')}`,
  },
  {
    pattern: /\bgpt[\s.-]?6[.\s-](2|3)\b/i,
    canonical: (m) => `gpt-6.${m[1] ?? '3'}`,
  },
  {
    pattern: /\bastra[\s.-]?6[.\s-](2|3)\b/i,
    canonical: (m) => `gpt-6.${m[1] ?? '3'}`,
  },
  {
    pattern: /\bgemini[\s.-]?4[\s.-]?neon\b/i,
    canonical: () => 'gemini-neon-4',
  },
  {
    pattern: /\bgemini[\s.-]?4[\s.-]?argon\b/i,
    canonical: () => 'gemini-argon-4',
  },
  {
    pattern: /\bgemini[\s.-]?4\b/i,
    canonical: () => 'gemini-4',
  },
  {
    pattern: /\bdeepseek[\s.-]?v?4\.1\b/i,
    canonical: () => 'deepseek-4.1',
  },
  {
    pattern: /\bkimi[\s.-]?k?3\.1\b/i,
    canonical: () => 'kimi-3.1',
  },
];

const MODEL_QUOTE_RE =
  /\b(?:fable|opus|sonnet|haiku|gpt[\s.-]?6|astra[\s.-]?6|gemini[\s.-]?(?:neon|argon|4)|deepseek[\s.-]?v?4|kimi[\s.-]?k?3)\b/i;

const GAME_WORDS =
  /\b(fps|shooter|platformer|puzzle|rogue(?:lite)?|runner|racer|racing|rpg|game|games)\b/i;
const SUSPICIOUS_IP =
  /\b(minecraft|mario|pokemon|zelda|doom|halo|fortnite|among us|tetris|pac-?man|sonic|star wars|marvel|disney)\b/i;
const SUSPICIOUS_HOSTS = /(coinhive|cryptonight|miner|mining|coin-hive)/i;
const CHINA_POLITICAL_RISK =
  /\b(ccp|cpc|tiananmen|june\s*4|tank\s*man|cultural\s*revolution|xi\s*jinping|mao\s*zedong|falun\s*gong|dalai\s*lama|uyghur|uighur|xinjiang|south\s*china\s*sea|taiwan\s*strait|free\s*tibet|free\s*hong\s*kong|umbrella\s*movement|social\s*credit|great\s*firewall|republic\s*of\s*china)\b|(中共|共产党|天安门|六四|坦克人|文革|毛泽东|习近平|法轮功|达赖|维吾尔|新疆|台独|港独|藏独|反送中|雨伞运动|社会信用|防火墙|台海|南海冲突|中华民国|光复香港)/i;
const WORLD_MAP_COUNTRY_RISK =
  /\b(world\s*map|earth\s*atlas|globe|country\s*(?:quiz|list|guess\w*)|countries|capitals?|geoguess\w*)\b|(世界地图|地球仪|全球国家|国家列表|猜国家|各国首都)/i;

function matchModel(text: string, matchers: readonly ModelMatcher[]): string | null {
  for (const matcher of matchers) {
    const match = matcher.pattern.exec(text);
    if (match !== null) return matcher.canonical(match);
  }
  return null;
}

function modelLabel(canonical: string): string {
  const labels: Record<string, string> = {
    'fable-5.2': 'Fable 5.2',
    'fable-5.1': 'Fable 5.1',
    'opus-5.6': 'Opus 5.6',
    'opus-5.5': 'Opus 5.5',
    'sonnet-5.6': 'Sonnet 5.6',
    'sonnet-5.5': 'Sonnet 5.5',
    'haiku-5.5': 'Haiku 5.5',
    'gpt-6.3': 'GPT-6.3 Astra',
    'gpt-6.2': 'GPT-6.2 Astra',
    'gemini-neon-4': 'Gemini 4 Neon',
    'gemini-argon-4': 'Gemini 4 Argon',
    'gemini-4': 'Gemini 4',
    'deepseek-4.1': 'DeepSeek 4.1',
    'kimi-3.1': 'Kimi 3.1',
  };
  return labels[canonical] ?? canonical;
}

export function detectModelName(text: string): string {
  return (
    matchModel(text, MODEL_ID_MATCHERS) ??
    matchModel(text, NATURAL_MODEL_MATCHERS) ??
    'fable-5.2'
  );
}

export function detectEvidence(text: string): EvidenceLevel {
  if (matchModel(text, MODEL_ID_MATCHERS) !== null) return 'L2';
  return 'L1';
}

/** Up to three short lines that mention the model, used as evidence quotes. */
export function extractEvidenceQuotes(text: string, limit = 3): string[] {
  const quotes: string[] = [];
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/^[\s#>*_-]+/, '').trim();
    if (line.length < 6 || line.length > 240) continue;
    if (
      !MODEL_QUOTE_RE.test(line) &&
      matchModel(line, MODEL_ID_MATCHERS) === null &&
      matchModel(line, NATURAL_MODEL_MATCHERS) === null
    ) {
      continue;
    }
    quotes.push(line);
    if (quotes.length >= limit) break;
  }
  return dedupeStrings(quotes);
}

function detectKind(entryText: string, descriptionText: string): GameKind | 'not-game' {
  if (/\b(not[- ]a[- ]game|library|sdk|toolkit|documentation)\b/i.test(entryText))
    return 'not-game';
  // The entry name/page title is stronger evidence than the repository blurb.
  if (
    /\b(audio|sound|music|material|materials|model|models|shader|demo|visual|tech)\b/i.test(
      entryText,
    )
  ) {
    return 'demo';
  }
  if (GAME_WORDS.test(entryText)) return 'game';
  return GAME_WORDS.test(descriptionText) ? 'game' : 'demo';
}

function detectGenre(
  entryText: string,
  descriptionText: string,
  kind: GameKind | 'not-game',
): string {
  const entryGenre = (text: string): string | null => {
    if (/\baudio|sound|music\b/i.test(text)) return 'audio-demo';
    if (/\bmaterial|materials|shader|lighting\b/i.test(text)) return 'graphics-demo';
    if (/\bmodel|models|asset|procedural\b/i.test(text)) return 'procedural-demo';
    if (/\bfps\b|first[- ]person/i.test(text)) return 'shooter';
    if (/\bracing|racer|driving\b/i.test(text)) return 'racing';
    if (/\bpuzzle\b/i.test(text)) return 'puzzle';
    if (/\bplatformer|jump/i.test(text)) return 'platformer';
    if (/\brpg|role[- ]playing/i.test(text)) return 'rpg';
    return null;
  };
  return (
    entryGenre(entryText) ??
    entryGenre(descriptionText) ??
    (kind === 'game' ? 'arcade' : 'tech-demo')
  );
}

function splitSummary(description: string): { zh: string; en?: string } {
  const parts = description.split(/\s+\/\s+/);
  if (parts.length >= 2) {
    const zh = (parts[0] ?? '').trim();
    const en = parts.slice(1).join(' / ').trim();
    if (zh !== '') return { zh, ...(en !== '' ? { en } : {}) };
  }
  return { zh: description.trim() };
}

/** Pick the prompt file most closely matching the entry. */
export function pickPromptUrl(
  candidates: readonly string[],
  owner: string,
  repo: string,
  branch: string,
  entryKey: string,
): string | undefined {
  const files = candidates.filter((file) => /\.(md|txt|markdown)$/i.test(file));
  if (files.length === 0) return undefined;
  const scored = files
    .map((file) => {
      let score = 0;
      const lower = file.toLowerCase();
      if (lower.includes(entryKey.toLowerCase())) score += 4;
      if (/prompt/i.test(lower)) score += 2;
      if (lower.includes('readme')) score -= 3;
      return { file, score };
    })
    .sort((a, b) => b.score - a.score);
  const best = scored[0];
  if (best === undefined) return undefined;
  return `https://github.com/${owner}/${repo}/blob/${branch}/${best.file}`;
}

export function heuristicReview(context: HeuristicContext): EntryReview {
  const evidenceText = [
    context.description ?? '',
    context.readme ?? '',
    context.submissionEvidence ?? '',
  ].join('\n');
  const haystack = [
    context.entryKey,
    context.entryPath,
    context.pageTitle ?? '',
    context.description ?? '',
    (context.readme ?? '').slice(0, 8_000),
  ].join('\n');

  const entryText = `${context.entryKey} ${context.entryPath} ${context.pageTitle ?? ''}`;
  const kind = detectKind(entryText, `${context.description ?? ''} ${context.repoName}`);
  const titleText = (context.pageTitle ?? '').trim();
  const fallbackTitle = context.entryKey === 'root' ? context.repoName : context.entryKey;
  const title = titleText !== '' && titleText.length <= 90 ? titleText : fallbackTitle;
  // The schema requires English copy. A Chinese page title or entry key (e.g.
  // 雾锁山门) gets the humanised entry name / repository name instead.
  const fallbackTitleEn = humanizeIdentifier(
    context.entryKey !== 'root' && hasLatinScript(context.entryKey)
      ? context.entryKey
      : context.repoName,
  );
  const titleEn = hasLatinScript(title) ? title : fallbackTitleEn;
  const detectedModel =
    matchModel(evidenceText, MODEL_ID_MATCHERS) ?? matchModel(evidenceText, NATURAL_MODEL_MATCHERS);
  const displayModel = detectedModel !== null ? modelLabel(detectedModel) : 'AI';
  const summaryParts =
    context.description !== null && context.description.trim() !== ''
      ? splitSummary(context.description)
      : { zh: `${displayModel} 网页作品：${title}` };
  const summary: LocalizedDraft = {
    zh: summaryParts.zh,
    en:
      summaryParts.en !== undefined && hasLatinScript(summaryParts.en)
        ? summaryParts.en
        : hasLatinScript(summaryParts.zh)
          ? summaryParts.zh
          : `A browser ${kind === 'game' ? 'game' : 'technical demo'} built with ${displayModel} — ${titleEn}.`,
  };
  const tags = dedupeStrings([
    ...context.topics.map((topic) => slugify(topic, 'topic', 30)),
    ...context.entryKey.split('-').filter((part) => part.length > 1),
    ...(kind === 'game' ? ['game'] : ['demo']),
  ]).slice(0, 10);

  const risks: string[] = [];
  if (detectedModel === null && !/\bfable-5\b/i.test(evidenceText)) {
    risks.push('README 与描述里没有明确的 AI 模型证据，需要人工确认（暂按 L1）。');
  }
  if (!context.probe.reachable) risks.push('Playwright 探测未能访问该入口。');
  if (context.probe.reachable && !context.probe.embeddable) {
    risks.push('响应头禁止跨域 iframe 嵌入，只能“新窗口打开”。');
  }
  if (context.probe.consoleErrors.length > 0) {
    risks.push(`探测发现 ${context.probe.consoleErrors.length} 条控制台错误。`);
  }
  if (context.probe.externalHosts.some((host) => SUSPICIOUS_HOSTS.test(host))) {
    risks.push('外部请求域名中出现疑似挖矿服务。');
  }
  if (SUSPICIOUS_IP.test(haystack)) risks.push('标题/简介疑似引用现有商业游戏 IP，请人工核对。');
  if (CHINA_POLITICAL_RISK.test(haystack)) {
    risks.push('[HARD-GATE:CHINA-POLITICS] 命中中国涉政敏感关键词，禁止收录，请按 reason:policy 驳回。');
  }
  if (WORLD_MAP_COUNTRY_RISK.test(haystack)) {
    risks.push(
      '[HARD-GATE:CHINA-POLITICS] 涉及世界地图/地球仪/国家或首都列表，收录前必须核查前端 JS 数据未将台湾/港澳列为独立国家或首都。',
    );
  }

  const promptUrl = pickPromptUrl(
    context.promptCandidates ?? [],
    context.owner,
    context.repo,
    context.branch,
    context.entryKey,
  );

  return {
    kind,
    genre: detectGenre(entryText, haystack, kind),
    tags,
    controls: kind === 'game' ? ['keyboard', 'mouse'] : ['mouse'],
    mobile: /\b(mobile|touch|phone|responsive)\b/i.test(haystack),
    title: { zh: title, en: titleEn },
    summary,
    evidence_level: detectEvidence(evidenceText),
    evidence_quotes: extractEvidenceQuotes(evidenceText),
    ...(promptUrl !== undefined ? { prompt_url: promptUrl } : {}),
    risks,
  };
}
