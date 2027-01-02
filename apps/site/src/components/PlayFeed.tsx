import { useCallback, useEffect, useRef, useState } from 'react';
import {
  trackPlay,
  trackSwipeMetric,
  trackSwipePlay,
  type Lang,
  type SwipeMetric,
} from '../lib/analytics';

const DEPTH_MILESTONES: ReadonlyArray<readonly [number, SwipeMetric]> = [
  [2, 'depth_2'],
  [3, 'depth_3'],
  [5, 'depth_5'],
  [10, 'depth_10'],
  [20, 'depth_20'],
];

const PLAY_MILESTONES: ReadonlyArray<readonly [number, SwipeMetric]> = [
  [1, 'play_1'],
  [2, 'play_2'],
  [3, 'play_3'],
];
import { modelShortName } from '../lib/models.mjs';
import {
  appendFeedBatch,
  buildInitialFeedQueue,
  buildPlayDeepLink,
  loadPlayFeedPool,
  type FeedFilter,
  type PlayFeedItem,
} from '../lib/play-feed';
import { readPlayedIds, recordPlayedId } from '../lib/shuffle';

export interface PlayFeedStrings {
  title: string;
  backHome: string;
  filterAll: string;
  filterMobile: string;
  feedLabel: string;
  tapToPlay: string;
  playing: string;
  stopToSwipe: string;
  prev: string;
  next: string;
  upvote: string;
  upvoted: string;
  info: string;
  closeInfo: string;
  share: string;
  copied: string;
  fullscreen: string;
  openDetails: string;
  openNewTab: string;
  desktopHint: string;
  playAnyway: string;
  keysHint: string;
  receiptTurns: string;
  receiptDuration: string;
  factModel: string;
  factAuthor: string;
  factReceipt: string;
  plays7d: string;
  originalBadge: string;
  by: string;
  endNote: string;
  restart: string;
  coverAlt: string;
  iframeTitle: string;
  langToggleLabel: string;
}

export interface PlayFeedProps {
  lang: Lang;
  basePath: string;
  homeHref: string;
  counterpartBasePath: string;
  totalAll: number;
  totalMobile: number;
  initialItems: PlayFeedItem[];
  strings: PlayFeedStrings;
}

function formatText(template: string, params: Record<string, string | number>): string {
  let out = template;
  for (const [k, v] of Object.entries(params)) {
    out = out.split(`{${k}}`).join(String(v));
  }
  return out;
}

function itemTitle(item: PlayFeedItem, lang: Lang): string {
  return (lang === 'zh' ? item.title.zh : item.title.en) || item.title.en;
}

function itemSummary(item: PlayFeedItem, lang: Lang): string {
  return (lang === 'zh' ? item.summary.zh : item.summary.en) || item.summary.en;
}

function detailHref(slug: string, lang: Lang): string {
  return lang === 'zh' ? `/zh/g/${slug}/` : `/g/${slug}/`;
}

function readUpvotedFlag(gameId: string): boolean {
  try {
    return window.localStorage.getItem(`stub:upvote:${gameId}`) === '1';
  } catch {
    return false;
  }
}

function writeUpvotedFlag(gameId: string): void {
  try {
    window.localStorage.setItem(`stub:upvote:${gameId}`, '1');
  } catch {
    // Ignore private-mode storage errors.
  }
}

function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => false);
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-9999px';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return Promise.resolve(ok);
  } catch {
    return Promise.resolve(false);
  }
}

export default function PlayFeed({
  lang,
  basePath,
  homeHref,
  counterpartBasePath,
  totalAll,
  totalMobile,
  initialItems,
  strings,
}: PlayFeedProps) {
  const [items, setItems] = useState<PlayFeedItem[]>(initialItems);
  const [filter, setFilter] = useState<FeedFilter>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [activePlayId, setActivePlayId] = useState<string | null>(null);
  const [infoOpenId, setInfoOpenId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [exhausted, setExhausted] = useState(false);
  const [coarsePointer, setCoarsePointer] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [overrideDesktopIds, setOverrideDesktopIds] = useState<Record<string, boolean>>({});
  const [voteCounts, setVoteCounts] = useState<Record<string, number>>({});
  const [votedIds, setVotedIds] = useState<Record<string, boolean>>({});
  const [statusMessage, setStatusMessage] = useState('');

  const scrollerRef = useRef<HTMLDivElement>(null);
  const poolRef = useRef<PlayFeedItem[]>([]);
  const filterRef = useRef<FeedFilter>('all');
  const itemsRef = useRef<PlayFeedItem[]>(initialItems);
  const activeIndexRef = useRef(0);
  const activePlayIdRef = useRef<string | null>(null);
  const exhaustedRef = useRef(false);
  const activeStageRef = useRef<HTMLDivElement | null>(null);
  const copiedTimerRef = useRef<number | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const pendingVotesRef = useRef<Set<string>>(new Set());
  const programmaticScrollRef = useRef(false);
  const initStartedRef = useRef(false);
  const viewedIdsRef = useRef<Set<string>>(
    new Set(initialItems[0] ? [initialItems[0].id] : []),
  );
  const playedInFeedRef = useRef<Set<string>>(new Set());

  itemsRef.current = items;
  filterRef.current = filter;
  activeIndexRef.current = activeIndex;
  activePlayIdRef.current = activePlayId;
  exhaustedRef.current = exhausted;

  const recordViewedSlide = useCallback(
    (gameId: string | undefined) => {
      if (!gameId) return;
      viewedIdsRef.current.add(gameId);
      const count = viewedIdsRef.current.size;
      for (const [threshold, metric] of DEPTH_MILESTONES) {
        if (count >= threshold) trackSwipeMetric(metric, lang);
      }
    },
    [lang],
  );

  const stopPlaying = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    }
    setActivePlayId(null);
  }, []);

  const syncUrlToItem = useCallback(
    (item: PlayFeedItem | undefined) => {
      if (!item || typeof window === 'undefined') return;
      const nextUrl = buildPlayDeepLink(basePath, item.slug);
      try {
        window.history.replaceState(null, '', nextUrl);
      } catch {
        // Ignore history restriction errors.
      }
    },
    [basePath],
  );

  const maybeAppendMore = useCallback((index: number) => {
    if (exhaustedRef.current) return;
    const pool = poolRef.current;
    const currentItems = itemsRef.current;
    if (pool.length === 0) return;
    if (index < currentItems.length - 3) return;

    const existing = new Set(currentItems.map((it) => it.id));
    const last = currentItems[currentItems.length - 1];
    const batch = appendFeedBatch(pool, existing, {
      filter: filterRef.current,
      batchSize: 10,
      lastAuthor: last?.author,
      lastGenre: last?.genre,
    });
    if (batch.length === 0) {
      setExhausted(true);
      return;
    }
    setItems((prev) => {
      const seen = new Set(prev.map((it) => it.id));
      const fresh = batch.filter((it) => !seen.has(it.id));
      if (fresh.length === 0) return prev;
      return [...prev, ...fresh];
    });
  }, []);

  const scrollToSlide = useCallback(
    (targetIndex: number) => {
      const currentItems = itemsRef.current;
      const clamped = Math.max(0, Math.min(currentItems.length - 1, targetIndex));
      const scroller = scrollerRef.current;
      stopPlaying();
      setInfoOpenId(null);
      setActiveIndex(clamped);
      recordViewedSlide(currentItems[clamped]?.id);
      syncUrlToItem(currentItems[clamped]);
      maybeAppendMore(clamped);

      if (!scroller) return;
      scroller.classList.remove('is-playing');
      const slide = scroller.querySelector<HTMLElement>(`[data-feed-index="${clamped}"]`);
      if (!slide) return;
      programmaticScrollRef.current = true;
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
      slide.scrollIntoView({
        block: 'start',
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      scrollTimerRef.current = window.setTimeout(() => {
        programmaticScrollRef.current = false;
        scrollTimerRef.current = null;
      }, reducedMotion ? 40 : 420);
    },
    [maybeAppendMore, recordViewedSlide, reducedMotion, stopPlaying, syncUrlToItem],
  );

  // Detect pointer & reduced-motion media preferences and hydrate full pool.
  useEffect(() => {
    const coarseMq = window.matchMedia('(pointer: coarse)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isCoarse = coarseMq.matches;
    setCoarsePointer(isCoarse);
    setReducedMotion(motionMq.matches);

    const onMotionChange = (ev: MediaQueryListEvent) => setReducedMotion(ev.matches);
    const onCoarseChange = (ev: MediaQueryListEvent) => setCoarsePointer(ev.matches);
    motionMq.addEventListener?.('change', onMotionChange);
    coarseMq.addEventListener?.('change', onCoarseChange);

    if (!initStartedRef.current) {
      initStartedRef.current = true;
      trackSwipeMetric('open', lang);
      const params = new URLSearchParams(window.location.search);
      const startSlug = params.get('g')?.trim() || undefined;
      const defaultFilter: FeedFilter = !startSlug && isCoarse ? 'mobile' : 'all';

      void loadPlayFeedPool().then((rawPool) => {
        if (rawPool.length === 0) return;
        poolRef.current = rawPool;

        const hasExplicitStart = Boolean(startSlug && initialItems[0]?.slug !== startSlug);
        const canAutoMobile =
          defaultFilter === 'mobile' &&
          activeIndexRef.current === 0 &&
          activePlayIdRef.current === null &&
          filterRef.current === 'all';

        if (hasExplicitStart || canAutoMobile) {
          const rebuilt = buildInitialFeedQueue(rawPool, {
            startSlug,
            filter: defaultFilter,
            visitedIds: readPlayedIds(),
            initialSize: 12,
          });
          if (rebuilt.length > 0) {
            if (viewedIdsRef.current.size <= 1) {
              viewedIdsRef.current = new Set(rebuilt[0] ? [rebuilt[0].id] : []);
            }
            setFilter(defaultFilter);
            setItems(rebuilt);
            setActiveIndex(0);
            setExhausted(false);
            syncUrlToItem(rebuilt[0]);
            if (scrollerRef.current) scrollerRef.current.scrollTop = 0;
            return;
          }
        }
        maybeAppendMore(activeIndexRef.current);
        syncUrlToItem(itemsRef.current[activeIndexRef.current]);
      });
    }

    return () => {
      motionMq.removeEventListener?.('change', onMotionChange);
      coarseMq.removeEventListener?.('change', onCoarseChange);
      if (copiedTimerRef.current !== null) window.clearTimeout(copiedTimerRef.current);
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
      if (document.fullscreenElement) {
        void document.exitFullscreen().catch(() => {});
      }
    };
  }, [initialItems, lang, maybeAppendMore, syncUrlToItem]);

  // Synchronize active slide using native scrollsnapchange with IntersectionObserver fallback.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const applyActiveIndex = (idx: number) => {
      if (Number.isNaN(idx) || idx < 0 || idx >= itemsRef.current.length) return;
      if (idx === activeIndexRef.current) return;
      if (activePlayIdRef.current !== null) {
        stopPlaying();
      }
      setInfoOpenId(null);
      setActiveIndex(idx);
      recordViewedSlide(itemsRef.current[idx]?.id);
      syncUrlToItem(itemsRef.current[idx]);
      maybeAppendMore(idx);
    };

    if ('onscrollsnapchange' in HTMLElement.prototype) {
      const onSnapChange = (ev: Event) => {
        if (programmaticScrollRef.current) return;
        const target = (ev as Event & { snapTargetBlock?: Element | null }).snapTargetBlock;
        if (!(target instanceof HTMLElement)) return;
        const rawIdx = target.dataset.feedIndex;
        if (rawIdx === undefined) return;
        applyActiveIndex(Number(rawIdx));
      };
      scroller.addEventListener('scrollsnapchange', onSnapChange);
      return () => scroller.removeEventListener('scrollsnapchange', onSnapChange);
    }

    const slides = scroller.querySelectorAll<HTMLElement>('[data-feed-slide]');
    const observer = new IntersectionObserver(
      (entries) => {
        if (programmaticScrollRef.current) return;
        let best: { idx: number; ratio: number } | null = null;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const rawIdx = el.dataset.feedIndex;
          if (rawIdx === undefined) continue;
          const idx = Number(rawIdx);
          if (!best || entry.intersectionRatio > best.ratio) {
            best = { idx, ratio: entry.intersectionRatio };
          }
        }
        if (best && best.ratio >= 0.55) {
          applyActiveIndex(best.idx);
        }
      },
      { root: scroller, threshold: [0.55, 0.85] },
    );
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [items.length, maybeAppendMore, recordViewedSlide, stopPlaying, syncUrlToItem]);

  // Sync live upvote count & localStorage voted flag for the active slide.
  const activeItem = items[activeIndex];
  useEffect(() => {
    if (!activeItem) return;
    const gameId = activeItem.id;
    if (readUpvotedFlag(gameId)) {
      setVotedIds((prev) => (prev[gameId] ? prev : { ...prev, [gameId]: true }));
    }
    let cancelled = false;
    fetch(`/api/votes?game_id=${encodeURIComponent(gameId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { upvotes?: number } | null) => {
        if (!cancelled && data && typeof data.upvotes === 'number') {
          setVoteCounts((prev) => ({
            ...prev,
            [gameId]: Math.max(prev[gameId] ?? activeItem.upvotes, data.upvotes!),
          }));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [activeItem?.id, activeItem?.upvotes]);

  // Keyboard shortcuts: ArrowDown/j, ArrowUp/k, Escape.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName ?? '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      if (event.key === 'Escape') {
        if (infoOpenId !== null) {
          event.preventDefault();
          setInfoOpenId(null);
          return;
        }
        if (activePlayIdRef.current !== null) {
          event.preventDefault();
          stopPlaying();
        }
        return;
      }
      if (activePlayIdRef.current !== null) return;
      if (infoOpenId === null && (event.key === 'Enter' || event.key === ' ')) {
        if (tag !== 'BUTTON' && tag !== 'A') {
          const current = itemsRef.current[activeIndexRef.current];
          if (current) {
            event.preventDefault();
            startPlaying(current);
          }
        }
        return;
      }
      if (event.key === 'ArrowDown' || event.key === 'j') {
        event.preventDefault();
        scrollToSlide(activeIndexRef.current + 1);
      } else if (event.key === 'ArrowUp' || event.key === 'k') {
        event.preventDefault();
        scrollToSlide(activeIndexRef.current - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [infoOpenId, scrollToSlide, stopPlaying]);

  const handleFilterChange = (nextFilter: FeedFilter) => {
    if (nextFilter === filter) return;
    stopPlaying();
    setInfoOpenId(null);
    setFilter(nextFilter);
    setExhausted(false);
    if (nextFilter === 'mobile') {
      trackSwipeMetric('filter_mobile', lang);
    }

    const pool = poolRef.current.length > 0 ? poolRef.current : initialItems;
    const rebuilt = buildInitialFeedQueue(pool, {
      filter: nextFilter,
      visitedIds: readPlayedIds(),
      initialSize: 12,
    });
    const nextList = rebuilt.length > 0 ? rebuilt : initialItems;
    setItems(nextList);
    setActiveIndex(0);
    syncUrlToItem(nextList[0]);
    if (scrollerRef.current) scrollerRef.current.scrollTop = 0;
  };

  const handleRestartQueue = () => {
    stopPlaying();
    setInfoOpenId(null);
    setExhausted(false);
    const pool = poolRef.current.length > 0 ? poolRef.current : initialItems;
    const rebuilt = buildInitialFeedQueue(pool, {
      filter,
      initialSize: 12,
    });
    if (rebuilt.length === 0) return;
    setItems(rebuilt);
    setActiveIndex(0);
    syncUrlToItem(rebuilt[0]);
    if (scrollerRef.current) scrollerRef.current.scrollTop = 0;
  };

  const startPlaying = (item: PlayFeedItem) => {
    setInfoOpenId(null);
    recordPlayedId(item.id);
    trackPlay(item.id, 'play_start', lang);
    trackSwipePlay(item.id, lang);
    playedInFeedRef.current.add(item.id);
    const playedCount = playedInFeedRef.current.size;
    for (const [threshold, metric] of PLAY_MILESTONES) {
      if (playedCount >= threshold) trackSwipeMetric(metric, lang);
    }
    setActivePlayId(item.id);
    setStatusMessage(`${strings.playing}: ${itemTitle(item, lang)}`);
  };

  const handleUpvote = async (item: PlayFeedItem) => {
    const gameId = item.id;
    const already = Boolean(votedIds[gameId]) || readUpvotedFlag(gameId);
    if (already || pendingVotesRef.current.has(gameId)) return;

    pendingVotesRef.current.add(gameId);
    const currentCount = voteCounts[gameId] ?? item.upvotes;
    setVotedIds((prev) => ({ ...prev, [gameId]: true }));
    setVoteCounts((prev) => ({ ...prev, [gameId]: currentCount + 1 }));
    writeUpvotedFlag(gameId);

    try {
      const res = await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'game', game_id: gameId, lang }),
      });
      if (res.ok) {
        const data = (await res.json()) as { count?: number };
        if (typeof data.count === 'number') {
          setVoteCounts((prev) => ({ ...prev, [gameId]: data.count! }));
        }
      }
    } catch {
      // Optimistic count stays visible.
    } finally {
      pendingVotesRef.current.delete(gameId);
    }
  };

  const handleShare = async (item: PlayFeedItem) => {
    const absUrl = `${window.location.origin}${buildPlayDeepLink(basePath, item.slug)}`;
    const ok = await copyText(absUrl);
    if (!ok) return;
    trackSwipeMetric('share', lang);
    setCopiedId(item.id);
    setStatusMessage(strings.copied);
    if (copiedTimerRef.current !== null) window.clearTimeout(copiedTimerRef.current);
    copiedTimerRef.current = window.setTimeout(() => setCopiedId(null), 1800);
  };

  const handleFullscreen = () => {
    const el = activeStageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
      return;
    }
    void el.requestFullscreen?.().catch(() => {});
  };

  const isPlayingAny = activePlayId !== null;
  const currentLangHref = activeItem
    ? buildPlayDeepLink(counterpartBasePath, activeItem.slug)
    : counterpartBasePath;

  return (
    <div className="play-shell" data-lang={lang} data-play-feed>
      <header className="play-topbar">
        <div className="play-topbar-left">
          <a className="play-back-link" href={homeHref} aria-label={strings.backHome}>
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 3.25 5.25 8 10 12.75" />
            </svg>
            <span className="play-back-label">{strings.backHome}</span>
          </a>
          <span className="play-topbar-title">{strings.title}</span>
        </div>
        <div className="play-topbar-right">
          <div className="play-filter-seg" role="group" aria-label={strings.feedLabel}>
            <button
              type="button"
              className="play-filter-btn"
              aria-pressed={filter === 'all'}
              onClick={() => handleFilterChange('all')}
            >
              {strings.filterAll} <span className="play-filter-count">{totalAll}</span>
            </button>
            <button
              type="button"
              className="play-filter-btn"
              aria-pressed={filter === 'mobile'}
              onClick={() => handleFilterChange('mobile')}
            >
              {strings.filterMobile} <span className="play-filter-count">{totalMobile}</span>
            </button>
          </div>
          <a
            className="play-lang-link"
            href={currentLangHref}
            onClick={() => {
              try {
                window.localStorage.setItem('stub.lang', lang === 'en' ? 'zh' : 'en');
              } catch {
                // Ignore private-mode storage errors.
              }
            }}
          >
            {strings.langToggleLabel}
          </a>
        </div>
      </header>

      <div
        ref={scrollerRef}
        className={`play-scroller${isPlayingAny ? ' is-playing' : ''}`}
        role="region"
        aria-label={strings.feedLabel}
        tabIndex={0}
      >
        {items.map((item, index) => {
          const title = itemTitle(item, lang);
          const summary = itemSummary(item, lang);
          const isActive = index === activeIndex;
          const isPlayingThis = isActive && activePlayId === item.id;
          const isInfoOpen = infoOpenId === item.id;
          const showPreview =
            isActive && !isPlayingThis && !reducedMotion && Boolean(item.previewUrl);
          const needsDesktopWarning =
            coarsePointer && !item.controls.includes('touch') && !overrideDesktopIds[item.id];
          const upvotes = voteCounts[item.id] ?? item.upvotes;
          const isVoted = Boolean(votedIds[item.id]);
          const isCopied = copiedId === item.id;
          const receiptBits: string[] = [];
          if (item.receipt?.tool) receiptBits.push(item.receipt.tool);
          if (item.receipt?.turns !== undefined) {
            receiptBits.push(formatText(strings.receiptTurns, { count: item.receipt.turns }));
          }
          if (item.receipt?.durationMin !== undefined) {
            receiptBits.push(
              formatText(strings.receiptDuration, { count: item.receipt.durationMin }),
            );
          }
          if (item.receipt?.costUsd !== undefined) {
            receiptBits.push(`$${item.receipt.costUsd.toFixed(2)}`);
          }

          return (
            <section
              key={item.id}
              className={`play-slide${isPlayingThis ? ' is-playing' : ''}`}
              data-feed-slide
              data-feed-index={index}
              data-feed-slug={item.slug}
              aria-label={title}
            >
              <div className="play-slide-inner">
                <div className="play-stage-col">
                  <div
                    className={`play-stage${isPlayingThis ? ' is-mounted' : ''}`}
                    ref={isActive ? activeStageRef : null}
                  >
                    {isPlayingThis ? (
                      <>
                        <div className="play-playing-bar">
                          <span className="play-playing-label">
                            <span className="play-live-dot" aria-hidden="true" />
                            {strings.playing}: <strong>{title}</strong>
                          </span>
                          <div className="play-playing-actions">
                            <button
                              type="button"
                              className="play-bar-btn play-bar-btn-fullscreen"
                              onClick={handleFullscreen}
                              aria-label={strings.fullscreen}
                            >
                              {strings.fullscreen}
                            </button>
                            <button
                              type="button"
                              className="play-bar-btn"
                              onClick={stopPlaying}
                            >
                              {strings.stopToSwipe}
                            </button>
                            {index < items.length - 1 && (
                              <button
                                type="button"
                                className="play-bar-btn is-primary"
                                onClick={() => scrollToSlide(index + 1)}
                              >
                                {strings.next} ↓
                              </button>
                            )}
                          </div>
                        </div>
                        <iframe
                          className="play-iframe"
                          src={item.playUrl}
                          title={formatText(strings.iframeTitle, { title })}
                          allow="fullscreen; pointer-lock; gamepad; autoplay"
                          sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-popups"
                          referrerPolicy="no-referrer"
                        />
                      </>
                    ) : (
                      <>
                        <img
                          className="play-backdrop"
                          src={item.coverUrl}
                          alt=""
                          aria-hidden="true"
                          width="1200"
                          height="750"
                          loading={index <= 1 ? 'eager' : 'lazy'}
                          decoding="async"
                        />
                        <img
                          className="play-cover"
                          src={item.coverUrl}
                          alt={formatText(strings.coverAlt, { title })}
                          width="1200"
                          height="750"
                          loading={index <= 1 ? 'eager' : 'lazy'}
                          decoding="async"
                        />
                        {showPreview && item.previewUrl && (
                          <img
                            className="play-preview"
                            src={item.previewUrl}
                            alt=""
                            width="1200"
                            height="750"
                            decoding="async"
                          />
                        )}
                        <div className="play-stage-scrim" aria-hidden="true" />
                        <div className="play-center-cta">
                          {needsDesktopWarning ? (
                            <div className="play-desktop-note">
                              <p>{strings.desktopHint}</p>
                              <div className="play-desktop-actions">
                                <button
                                  type="button"
                                  className="btn btn-primary play-tap-btn"
                                  onClick={() => {
                                    setOverrideDesktopIds((prev) => ({
                                      ...prev,
                                      [item.id]: true,
                                    }));
                                    startPlaying(item);
                                  }}
                                >
                                  {strings.playAnyway}
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-ghost play-tap-btn"
                                  onClick={() => scrollToSlide(index + 1)}
                                >
                                  {strings.next} ↓
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-primary play-tap-btn play-stage-trigger"
                              aria-label={`${strings.tapToPlay}: ${title}`}
                              onClick={() => {
                                if (isInfoOpen) {
                                  setInfoOpenId(null);
                                  return;
                                }
                                startPlaying(item);
                              }}
                            >
                              <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                                <path d="M4 2.75a.75.75 0 0 1 1.14-.64l8.5 5.25a.75.75 0 0 1 0 1.28l-8.5 5.25A.75.75 0 0 1 4 13.25V2.75Z" />
                              </svg>
                              <span>{strings.tapToPlay}</span>
                            </button>
                          )}
                        </div>
                        <div className="play-meta-overlay">
                          <div className="play-badges">
                            {item.original && (
                              <span className="play-pill is-original">
                                {strings.originalBadge}
                              </span>
                            )}
                            <span className="play-pill">{modelShortName(item.model)}</span>
                            <span className="play-pill is-subtle">{item.evidence}</span>
                            {item.plays7d > 0 && (
                              <span className="play-pill is-subtle">
                                {formatText(strings.plays7d, { count: item.plays7d })}
                              </span>
                            )}
                          </div>
                          <h2 className="play-game-title">{title}</h2>
                          <p className="play-game-sub">
                            {item.author && <span>{formatText(strings.by, { author: item.author })}</span>}
                            {summary && <span className="play-summary-inline">{summary}</span>}
                          </p>
                        </div>
                      </>
                    )}

                    {isInfoOpen && (
                      <div
                        className="play-info-sheet"
                        role="dialog"
                        aria-label={strings.info}
                      >
                        <div className="play-info-head">
                          <h3>{title}</h3>
                          <button
                            type="button"
                            className="play-info-close"
                            onClick={() => setInfoOpenId(null)}
                            aria-label={strings.closeInfo}
                          >
                            ×
                          </button>
                        </div>
                        {summary && <p className="play-info-summary">{summary}</p>}
                        <dl className="play-info-facts">
                          <div>
                            <dt>{strings.factModel}</dt>
                            <dd>{modelShortName(item.model)} ({item.evidence})</dd>
                          </div>
                          {item.author && (
                            <div>
                              <dt>{strings.factAuthor}</dt>
                              <dd>{item.author}</dd>
                            </div>
                          )}
                          {receiptBits.length > 0 && (
                            <div>
                              <dt>{strings.factReceipt}</dt>
                              <dd>{receiptBits.join(' · ')}</dd>
                            </div>
                          )}
                        </dl>
                        <div className="play-info-actions">
                          <a className="btn btn-primary" href={detailHref(item.slug, lang)}>
                            {strings.openDetails}
                          </a>
                          <a
                            className="btn btn-ghost"
                            href={item.playUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackPlay(item.id, 'open_external', lang)}
                          >
                            {strings.openNewTab} ↗
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                  <p className="play-keys-hint">{strings.keysHint}</p>
                </div>

                <aside className="play-rail" aria-label={title}>
                  <button
                    type="button"
                    className="play-rail-btn"
                    disabled={index === 0}
                    onClick={() => scrollToSlide(index - 1)}
                    aria-label={strings.prev}
                    title={strings.prev}
                  >
                    <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3.5 10 8 5.5 12.5 10" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="play-rail-btn"
                    disabled={index >= items.length - 1}
                    onClick={() => scrollToSlide(index + 1)}
                    aria-label={strings.next}
                    title={strings.next}
                  >
                    <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3.5 6 8 10.5 12.5 6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className={`play-rail-btn${isVoted ? ' is-active' : ''}`}
                    aria-pressed={isVoted}
                    aria-label={`${isVoted ? strings.upvoted : strings.upvote}: ${upvotes}`}
                    onClick={() => void handleUpvote(item)}
                  >
                    <svg viewBox="0 0 16 16" width="18" height="18" fill={isVoted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d="M8 13.4s-5.2-3.25-5.2-7.15A2.95 2.95 0 0 1 8 4.2a2.95 2.95 0 0 1 5.2 2.05c0 3.9-5.2 7.15-5.2 7.15Z" />
                    </svg>
                    <span className="play-rail-count">{upvotes}</span>
                  </button>
                  <button
                    type="button"
                    className={`play-rail-btn${isInfoOpen ? ' is-active' : ''}`}
                    aria-expanded={isInfoOpen}
                    aria-label={strings.info}
                    title={strings.info}
                    onClick={() => setInfoOpenId((cur) => (cur === item.id ? null : item.id))}
                  >
                    <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="2" width="10" height="12" rx="1.5" />
                      <path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className={`play-rail-btn${isCopied ? ' is-active' : ''}`}
                    aria-label={isCopied ? strings.copied : strings.share}
                    title={isCopied ? strings.copied : strings.share}
                    onClick={() => void handleShare(item)}
                  >
                    <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6.5 9.5 9.5 6.5" />
                      <path d="M8.5 4.5 10 3a2.12 2.12 0 1 1 3 3l-1.5 1.5" />
                      <path d="M7.5 11.5 6 13a2.12 2.12 0 1 1-3-3l1.5-1.5" />
                    </svg>
                    {isCopied && <span className="play-rail-count">{strings.copied}</span>}
                  </button>
                </aside>
              </div>
            </section>
          );
        })}

        {exhausted && (
          <section className="play-slide play-end-slide" aria-label={strings.endNote}>
            <div className="play-end-card">
              <p>{strings.endNote}</p>
              <button type="button" className="btn btn-primary" onClick={handleRestartQueue}>
                {strings.restart}
              </button>
            </div>
          </section>
        )}
      </div>

      <span className="visually-hidden" aria-live="polite">
        {statusMessage}
      </span>
    </div>
  );
}
