export type Lang = 'en' | 'zh';
export type PlayEvent = 'play_start' | 'open_external';
export type SwipeMetric =
  | 'open'
  | 'play_1'
  | 'play_2'
  | 'play_3'
  | 'depth_2'
  | 'depth_3'
  | 'depth_5'
  | 'depth_10'
  | 'depth_20'
  | 'filter_mobile'
  | 'share'
  | 'cta_banner'
  | 'cta_header'
  | 'cta_catalogue';

const MAX_SEARCH_CHARS = 64;

function normalizeQuery(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, ' ').slice(0, MAX_SEARCH_CHARS);
}

function claimSessionOnce(key: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.sessionStorage.getItem(key) === '1') return false;
    window.sessionStorage.setItem(key, '1');
    return true;
  } catch {
    return true;
  }
}

function postEvent(payload: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  const body = JSON.stringify(payload);

  if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
    try {
      const blob = new Blob([body], { type: 'application/json' });
      if (navigator.sendBeacon('/api/e', blob)) return;
    } catch {
      // Fall back to keepalive fetch if sendBeacon rejects.
    }
  }

  if (typeof fetch === 'function') {
    void fetch('/api/e', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {});
  }
}

export function trackPlay(gameId: string, event: PlayEvent, lang: Lang): void {
  if (!gameId) return;
  if (!claimSessionOnce(`stub:ev:${event}:${lang}:${gameId}`)) return;
  postEvent({ event, game_id: gameId, lang });
}

export function trackSearch(query: string, hits: number, lang: Lang): void {
  const normalized = normalizeQuery(query);
  if (normalized.length < 2) return;
  if (!claimSessionOnce(`stub:ev:search:${lang}:${normalized}`)) return;
  postEvent({ event: 'search', query: normalized, hits: Math.max(0, Math.trunc(hits)), lang });
}

export function trackPartnerClick(partnerId: string, placement: string, lang: Lang): void {
  const cleanPartner = partnerId.trim().toLowerCase();
  const cleanPlacement = placement.trim().toLowerCase();
  if (!cleanPartner || !cleanPlacement) return;
  const target = `${cleanPartner}:${cleanPlacement}`;
  if (!claimSessionOnce(`stub:ev:partner_click:${lang}:${target}`)) return;
  postEvent({ event: 'partner_click', target, lang });
}

export function trackSwipePlay(gameId: string, lang: Lang): void {
  if (!gameId) return;
  if (!claimSessionOnce(`stub:ev:swipe_play:${lang}:${gameId}`)) return;
  postEvent({ event: 'swipe_play', game_id: gameId, lang });
}

export function trackSwipeMetric(metric: SwipeMetric, lang: Lang): void {
  if (!claimSessionOnce(`stub:ev:swipe_metric:${metric}`)) return;
  postEvent({ event: 'swipe_metric', metric, lang });
}
