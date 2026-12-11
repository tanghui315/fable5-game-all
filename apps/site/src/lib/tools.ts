export interface ToolCatalogEntry {
  key: string;
  label: string;
  officialUrl: string;
  /** Optional affiliate override when an approved partner link is active. */
  affiliateUrl: string | null;
  category: {
    en: string;
    zh: string;
  };
}

export const TOOL_CATALOG: readonly ToolCatalogEntry[] = [
  {
    key: 'claude-code',
    label: 'Claude Code',
    officialUrl: 'https://www.anthropic.com/claude-code',
    affiliateUrl: null,
    category: { en: 'Agentic coding CLI', zh: '命令行编程 Agent' },
  },
  {
    key: 'codex',
    label: 'Codex',
    officialUrl: 'https://openai.com/codex',
    affiliateUrl: null,
    category: { en: 'Coding agent', zh: '编程 Agent' },
  },
  {
    key: 'cursor',
    label: 'Cursor',
    officialUrl: 'https://www.cursor.com/',
    affiliateUrl: null,
    category: { en: 'AI code editor', zh: 'AI 代码编辑器' },
  },
];

export function normalizeToolName(raw: string): string {
  const trimmed = raw.trim();
  const lower = trimmed.toLowerCase();
  if (lower === 'claude-code' || lower === 'claude code') return 'Claude Code';
  if (lower === 'codex' || lower === 'openai codex') return 'Codex';
  if (lower === 'cursor') return 'Cursor';
  return trimmed;
}

export function lookupToolEntry(name: string): ToolCatalogEntry | null {
  const normalized = normalizeToolName(name).toLowerCase();
  return (
    TOOL_CATALOG.find(
      (entry) => entry.key === normalized || entry.label.toLowerCase() === normalized,
    ) ?? null
  );
}
