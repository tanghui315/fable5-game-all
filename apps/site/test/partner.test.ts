import { describe, expect, it } from 'vitest';
import {
  VIBEASSET_BASE_URL,
  VIBEASSET_PARTNER_ID,
  buildPartnerHref,
  buildPartnerTargetId,
  isThreeDCollectionTag,
  isThreeDGameTags,
} from '../src/lib/partner';

describe('partner helpers', () => {
  it('identifies 3D collection and detail tags', () => {
    expect(isThreeDCollectionTag('3d')).toBe(true);
    expect(isThreeDCollectionTag('ThreeJS')).toBe(true);
    expect(isThreeDCollectionTag('webgpu')).toBe(true);
    expect(isThreeDCollectionTag('procedural')).toBe(true);
    expect(isThreeDCollectionTag('arcade')).toBe(false);

    expect(isThreeDGameTags(['puzzle', 'threejs'])).toBe(true);
    expect(isThreeDGameTags(['simulation', 'webgpu'])).toBe(true);
    expect(isThreeDGameTags(['procedural', 'arcade'])).toBe(false);
    expect(isThreeDGameTags(['pixel-art', 'card'])).toBe(false);
  });

  it('builds English and Chinese URLs with UTM parameters without duplicating lang', () => {
    const enHref = buildPartnerHref(VIBEASSET_BASE_URL, {
      lang: 'en',
      medium: 'maker_slot',
      campaign: 'receipts',
    });
    expect(enHref).toBe(
      'https://vibeasset.dev/threejs-3d-assets?utm_source=stubhall&utm_medium=maker_slot&utm_campaign=receipts',
    );

    const zhHref = buildPartnerHref(VIBEASSET_BASE_URL, {
      lang: 'zh',
      medium: 'detail_receipt',
      campaign: '3d_game',
      content: 'north-atlantic-lighthouse-storm',
    });
    const zhUrl = new URL(zhHref);
    expect(zhUrl.searchParams.get('lang')).toBe('zh-CN');
    expect(zhUrl.searchParams.get('utm_source')).toBe('stubhall');
    expect(zhUrl.searchParams.get('utm_medium')).toBe('detail_receipt');
    expect(zhUrl.searchParams.get('utm_campaign')).toBe('3d_game');
    expect(zhUrl.searchParams.get('utm_content')).toBe('north-atlantic-lighthouse-storm');

    const localizedZh = buildPartnerHref(`${VIBEASSET_BASE_URL}?lang=zh-CN`, {
      lang: 'zh',
      medium: 'maker_slot',
      campaign: 'tag_3d',
    });
    expect(new URL(localizedZh).searchParams.getAll('lang')).toEqual(['zh-CN']);
  });

  it('formats partner target IDs consistently', () => {
    expect(buildPartnerTargetId(VIBEASSET_PARTNER_ID, 'receipts')).toBe('vibeasset:receipts');
    expect(buildPartnerTargetId('vibeasset', 'detail_receipt')).toBe('vibeasset:detail_receipt');
  });
});
