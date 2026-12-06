import { SITE_URL } from './data';
import { gamePath, localePath, type Lang } from '../i18n';

export const BADGE_PATH: Record<Lang, string> = {
  en: '/badge/play-on-stub.svg',
  zh: '/badge/play-on-stub-zh.svg',
};

export const BADGE_DIMENSIONS: Record<Lang, { width: number; height: number }> = {
  en: { width: 148, height: 28 },
  zh: { width: 164, height: 28 },
};

export function badgeImageUrl(lang: Lang): string {
  return `${SITE_URL}${BADGE_PATH[lang]}`;
}

export function badgeAlt(lang: Lang): string {
  return lang === 'zh' ? '在票根试玩 · Stub' : 'Play on Stub';
}

export function badgeTargetUrl(lang: Lang, slug: string): string {
  return `${SITE_URL}${localePath(lang, gamePath(slug))}`;
}

export function badgeMarkdown(lang: Lang, slug: string): string {
  return `[![${badgeAlt(lang)}](${badgeImageUrl(lang)})](${badgeTargetUrl(lang, slug)})`;
}

export function badgeHtml(lang: Lang, slug: string): string {
  return `<a href="${badgeTargetUrl(lang, slug)}"><img src="${badgeImageUrl(lang)}" alt="${badgeAlt(lang)}" height="28"></a>`;
}
