export const VIBEASSET_PARTNER_ID = 'vibeasset';
export const VIBEASSET_BASE_URL = 'https://vibeasset.dev/threejs-3d-assets';

export const THREE_D_COLLECTION_TAGS = new Set(['3d', 'threejs', 'webgpu', 'procedural']);
export const THREE_D_DETAIL_TAGS = new Set(['3d', 'threejs', 'webgpu']);

export function isThreeDCollectionTag(tag: string): boolean {
  return THREE_D_COLLECTION_TAGS.has(tag.trim().toLowerCase());
}

export function isThreeDGameTags(tags: readonly string[]): boolean {
  return tags.some((tag) => THREE_D_DETAIL_TAGS.has(tag.trim().toLowerCase()));
}

export function buildPartnerTargetId(partnerId: string, placement: string): string {
  return `${partnerId}:${placement}`;
}

export interface PartnerHrefOptions {
  lang?: 'en' | 'zh';
  medium: string;
  campaign: string;
  content?: string;
}

export function buildPartnerHref(baseUrl: string, opts: PartnerHrefOptions): string {
  const url = new URL(baseUrl);
  if (opts.lang === 'zh' && !url.searchParams.has('lang')) {
    url.searchParams.set('lang', 'zh-CN');
  }
  url.searchParams.set('utm_source', 'stubhall');
  url.searchParams.set('utm_medium', opts.medium);
  url.searchParams.set('utm_campaign', opts.campaign);
  if (opts.content) {
    url.searchParams.set('utm_content', opts.content);
  }
  return url.toString();
}
