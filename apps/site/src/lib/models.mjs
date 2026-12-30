/**
 * Canonical model metadata & duel contender matching helpers.
 * Authored as `.mjs` (paired with `models.d.ts`) so both Astro TypeScript
 * views and Node-only build integrations (`feeds.mjs`, `sitemap.mjs`) share
 * one source of truth.
 */

export const MODEL_CATALOG = {
  'fable-5.2': {
    id: 'fable-5.2',
    displayName: 'Claude Fable 5.2',
    shortName: 'Fable 5.2',
    vendor: 'Anthropic',
    aliases: ['claude fable 5.2', 'fable 5.2', 'fable-5.2', 'fable 5-2'],
  },
  'sonnet-5.6': {
    id: 'sonnet-5.6',
    displayName: 'Claude Sonnet 5.6',
    shortName: 'Sonnet 5.6',
    vendor: 'Anthropic',
    aliases: ['claude sonnet 5.6', 'sonnet 5.6', 'sonnet-5.6', 'sonnet 5-6', 'claude-sonnet-5-6'],
  },
  'opus-5.6': {
    id: 'opus-5.6',
    displayName: 'Claude Opus 5.6',
    shortName: 'Opus 5.6',
    vendor: 'Anthropic',
    aliases: ['claude opus 5.6', 'opus 5.6', 'opus-5.6', 'opus 5-6', 'claude-opus-5-6'],
  },
  'opus-5.5': {
    id: 'opus-5.5',
    displayName: 'Claude Opus 5.5',
    shortName: 'Opus 5.5',
    vendor: 'Anthropic',
    aliases: ['claude opus 5.5', 'opus 5.5', 'opus-5.5', 'opus 5-5'],
  },
  'gpt-6.3': {
    id: 'gpt-6.3',
    displayName: 'GPT-6.3 Astra',
    shortName: 'GPT-6.3 Astra',
    vendor: 'OpenAI',
    aliases: ['gpt-6.3 astra', 'gpt 6.3 astra', 'gpt-6.3', 'gpt 6.3', 'gpt-6-3', 'astra 6.3'],
  },
  'sonnet-5.5': {
    id: 'sonnet-5.5',
    displayName: 'Claude Sonnet 5.5',
    shortName: 'Sonnet 5.5',
    vendor: 'Anthropic',
    aliases: ['claude sonnet 5.5', 'sonnet 5.5', 'sonnet-5.5', 'sonnet 5-5'],
  },
  'haiku-5.5': {
    id: 'haiku-5.5',
    displayName: 'Claude Haiku 5.5',
    shortName: 'Haiku 5.5',
    vendor: 'Anthropic',
    aliases: ['claude haiku 5.5', 'haiku 5.5', 'haiku-5.5', 'haiku 5-5'],
  },
  'gpt-6.2': {
    id: 'gpt-6.2',
    displayName: 'GPT-6.2 Astra',
    shortName: 'GPT-6.2 Astra',
    vendor: 'OpenAI',
    aliases: ['gpt-6.2 astra', 'gpt 6.2 astra', 'gpt-6.2', 'gpt 6.2', 'gpt-6-2', 'astra 6.2'],
  },
  'fable-5.1': {
    id: 'fable-5.1',
    displayName: 'Claude Fable 5.1',
    shortName: 'Fable 5.1',
    vendor: 'Anthropic',
    aliases: ['claude fable 5.1', 'fable 5.1', 'fable-5.1'],
  },
  'gpt-6': {
    id: 'gpt-6',
    displayName: 'GPT-6 Astra',
    shortName: 'GPT-6 Astra',
    vendor: 'OpenAI',
    aliases: ['gpt-6 astra', 'gpt 6 astra', 'gpt-6', 'gpt 6'],
  },
  'deepseek-4.1': {
    id: 'deepseek-4.1',
    displayName: 'DeepSeek V4.1 Flash',
    shortName: 'DeepSeek 4.1',
    vendor: 'DeepSeek',
    aliases: ['deepseek v4.1 flash', 'deepseek 4.1', 'deepseek-4.1', 'deepseek v4.1'],
  },
  'gemini-4': {
    id: 'gemini-4',
    displayName: 'Gemini 4 Carbon',
    shortName: 'Gemini 4 Carbon',
    vendor: 'Google',
    aliases: ['gemini 4 carbon', 'gemini-4-carbon', 'gemini-4'],
  },
  'gemini-neon-4': {
    id: 'gemini-neon-4',
    displayName: 'Gemini 4 Neon',
    shortName: 'Gemini 4 Neon',
    vendor: 'Google',
    aliases: ['gemini 4 neon', 'gemini-4-neon', 'gemini-neon-4', 'neon 4'],
  },
  'gemini-argon-4': {
    id: 'gemini-argon-4',
    displayName: 'Gemini 4 Argon',
    shortName: 'Gemini 4 Argon',
    vendor: 'Google',
    aliases: ['gemini 4 argon', 'gemini-4-argon', 'gemini-argon-4', 'argon 4'],
  },
  'gemini-3.8': {
    id: 'gemini-3.8',
    displayName: 'Gemini 3.8 Flash',
    shortName: 'Gemini 3.8',
    vendor: 'Google',
    aliases: ['gemini 3.8 flash', 'gemini 3.8', 'gemini-3.8'],
  },
  'kimi-3.1': {
    id: 'kimi-3.1',
    displayName: 'Kimi K3.1 Pro',
    shortName: 'Kimi 3.1',
    vendor: 'Moonshot AI',
    aliases: ['kimi k3.1 pro', 'kimi 3.1 pro', 'kimi k3.1', 'kimi 3.1', 'kimi-3.1', 'kimi-k3.1'],
  },
  'muse-spark-1.3': {
    id: 'muse-spark-1.3',
    displayName: 'Muse Spark 1.3',
    shortName: 'Muse Spark 1.3',
    vendor: 'Meta',
    aliases: ['muse spark 1.3', 'muse-spark-1.3', 'muse spark', 'muse-spark'],
  },
  'qwen-4': {
    id: 'qwen-4',
    displayName: 'Qwen4 35B A3B',
    shortName: 'Qwen4 35B',
    vendor: 'Alibaba',
    aliases: ['qwen4 35b a3b', 'qwen4 35b', 'qwen4', 'qwen-4', 'qwen 4'],
  },
  'mistral-5': {
    id: 'mistral-5',
    displayName: 'Mistral 5 Nano',
    shortName: 'Mistral 5 Nano',
    vendor: 'Mistral AI',
    aliases: [
      'mistral 5 nano',
      'mistral 5 nemo chonk nano',
      'mistral 5 nemochonk nano',
      'mistral-5',
      'mistral 5',
    ],
  },
};

export const MODEL_COMPARE_ORDER = [
  'opus-5.6',
  'gpt-6.3',
  'opus-5.5',
  'gemini-neon-4',
  'sonnet-5.6',
  'deepseek-4.1',
  'gemini-4',
  'sonnet-5.5',
  'gpt-6.2',
  'gpt-6',
  'gemini-argon-4',
  'kimi-3.1',
  'muse-spark-1.3',
  'qwen-4',
  'mistral-5',
  'haiku-5.5',
  'gemini-3.8',
  'fable-5.1',
  'fable-5.2',
];
const MODEL_COMPARE_RANK = new Map(MODEL_COMPARE_ORDER.map((id, idx) => [id, idx]));

function fallbackDisplayName(modelId) {
  return modelId
    .split('-')
    .map((part) => (/^\d/.test(part) ? part : part.charAt(0).toUpperCase() + part.slice(1)))
    .join(' ');
}

export function getModelMeta(modelId) {
  return MODEL_CATALOG[modelId] ?? null;
}

export function modelDisplayName(modelId) {
  return MODEL_CATALOG[modelId]?.displayName ?? fallbackDisplayName(modelId);
}

export function modelShortName(modelId) {
  return MODEL_CATALOG[modelId]?.shortName ?? fallbackDisplayName(modelId);
}

export function modelVendor(modelId) {
  return MODEL_CATALOG[modelId]?.vendor ?? null;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Match free-form contender strings like `"Claude Fable 5.2"` or `"GPT-6 Astra"`
 * against a canonical model ID without allowing `"gpt-6"` to match `"gpt-6.3"`.
 */
export function contenderMatchesModel(contenderModel, modelId) {
  const hay = contenderModel.trim().toLowerCase();
  const meta = MODEL_CATALOG[modelId];
  const candidates = meta ? meta.aliases : [modelId.toLowerCase(), modelId.replace(/-/g, ' ').toLowerCase()];
  return candidates.some((alias) => {
    const pattern = new RegExp(`(?:^|[^a-z0-9.])${escapeRegex(alias)}(?:$|[^0-9.])`, 'i');
    return pattern.test(hay);
  });
}

export function compareSlug(modelA, modelB) {
  const slugify = (m) => m.toLowerCase().replace(/\./g, '-');
  return `${slugify(modelA)}-vs-${slugify(modelB)}`;
}

/**
 * Order comparison pairs deterministically so `/compare/` URLs never drift as
 * game counts change. Challengers always appear before the incumbent `fable-5.2`,
 * and all other pairs follow `MODEL_COMPARE_ORDER` then model ID.
 */
export function orderComparisonPair(rowA, rowB) {
  if (rowA.model === 'fable-5.2' && rowB.model !== 'fable-5.2') return [rowB, rowA];
  if (rowB.model === 'fable-5.2' && rowA.model !== 'fable-5.2') return [rowA, rowB];
  const rankA = MODEL_COMPARE_RANK.get(rowA.model) ?? Number.POSITIVE_INFINITY;
  const rankB = MODEL_COMPARE_RANK.get(rowB.model) ?? Number.POSITIVE_INFINITY;
  if (rankA !== rankB) return rankA < rankB ? [rowA, rowB] : [rowB, rowA];
  return rowA.model.localeCompare(rowB.model, 'en') <= 0 ? [rowA, rowB] : [rowB, rowA];
}

/**
 * True when every contender in a duel points to a reachable URL and (if linked)
 * a published, non-broken catalog game.
 */
export function isDuelLive(duel, gamesById, health) {
  return duel.contenders.every((contender) => {
    if (health[contender.play_url]?.status === 'broken') return false;
    if (contender.game_id) {
      const game = gamesById.get(contender.game_id);
      if (game && (game.status !== 'published' || health[game.play.url]?.status === 'broken')) {
        return false;
      }
    }
    return true;
  });
}
