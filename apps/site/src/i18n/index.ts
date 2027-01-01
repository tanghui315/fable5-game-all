import { en, type MessageKey } from './en';
import { zh } from './zh';

export type { MessageKey };
export { en, zh };

export type Lang = 'en' | 'zh';

export const LANGS: readonly Lang[] = ['en', 'zh'] as const;

/** BCP 47 tag for `<html lang>` and hreflang. */
export const HTML_LANG: Record<Lang, string> = {
  en: 'en',
  zh: 'zh-CN',
};

const DICTIONARIES: Record<Lang, Record<MessageKey, string>> = { en, zh };

export type MessageParams = Record<string, string | number>;

/** Look up `key` in `lang`, filling `{name}` placeholders from `params`. */
export function t(lang: Lang, key: MessageKey, params?: MessageParams): string {
  let value: string = DICTIONARIES[lang][key];
  if (params) {
    for (const [name, replacement] of Object.entries(params)) {
      value = value.split(`{${name}}`).join(String(replacement));
    }
  }
  return value;
}

/** Switch between the two supported locales. */
export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'zh' : 'en';
}

const FILE_EXT_RE = /\.(?:xml|txt|json|html)$/i;

/**
 * Prefix a locale-neutral path (`/g/slug/`) for a locale. English is
 * unprefixed; Chinese lives under `/zh/`. Page paths always end in `/` to
 * match Cloudflare Pages canonical URLs without 308 redirects.
 */
export function localePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const normalized = clean.endsWith('/') || FILE_EXT_RE.test(clean) ? clean : `${clean}/`;
  if (lang === 'en') return normalized;
  return normalized === '/' ? '/zh/' : `/zh${normalized}`;
}

/** Locale-neutral path for a game detail page. */
export function gamePath(slug: string): string {
  return `/g/${slug}/`;
}

/** Locale-neutral path for an author page. */
export function authorPath(id: string): string {
  return `/a/${id}/`;
}

/** Locale-neutral path for a model collection page. */
export function modelPath(model: string): string {
  return `/m/${model}/`;
}

/** Locale-neutral path for a tag collection page. */
export function tagPath(tag: string): string {
  return `/t/${tag}/`;
}

/** Locale-neutral path for the generation receipts page. */
export function receiptsPath(): string {
  return '/receipts/';
}

/** Locale-neutral path for the Model Duels comparison page. */
export function duelsPath(): string {
  return '/duels/';
}

/** Locale-neutral path for a dedicated same-prompt Model Duel detail page. */
export function duelDetailPath(id: string): string {
  return `/duels/${id}/`;
}

/** Locale-neutral path for a head-to-head model comparison page. */
export function comparePath(slug: string): string {
  return `/compare/${slug}/`;
}

/** Locale-neutral path for the AI models & games leaderboard page. */
export function leaderboardPath(): string {
  return '/leaderboard/';
}

/** Locale-neutral path for the Blind AI Model Arena page. */
export function arenaPath(): string {
  return '/arena/';
}

/** Locale-neutral path for the swipe-to-play continuous game feed page. */
export function playPath(): string {
  return '/play/';
}

/** Locale-neutral path for the AI Browser Games benchmark report. */
export function reportPath(): string {
  return '/report/';
}

function lookup(lang: Lang, key: string, fallback: string): string {
  const dictionary = DICTIONARIES[lang] as Record<string, string | undefined>;
  return dictionary[key] ?? fallback;
}

export function kindLabel(lang: Lang, kind: string): string {
  return lookup(lang, `kind.${kind}`, kind);
}

export function controlLabel(lang: Lang, control: string): string {
  return lookup(lang, `control.${control}`, control);
}

export function evidenceName(lang: Lang, level: string): string {
  return lookup(lang, `evidence.${level}`, level);
}

/** Known tag values get a localized label; unknown values pass through. */
export function tagLabel(lang: Lang, tag: string): string {
  return lookup(lang, `tag.${tag}`, tag);
}

/** Known genre values get a localized label; unknown values pass through. */
export function genreLabel(lang: Lang, genre: string): string {
  return lookup(lang, `genre.${genre}`, genre);
}
