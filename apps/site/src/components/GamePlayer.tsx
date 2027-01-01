import { useCallback, useEffect, useRef, useState } from 'react';
import { trackPlay } from '../lib/analytics';
import {
  loadShufflePool,
  pickNextShuffleGame,
  readPlayedIds,
  recordPlayedId,
  shuffleHref,
  shuffleItemTitle,
  type ShuffleItem,
} from '../lib/shuffle';
import UpvoteButton, { type UpvoteButtonStrings } from './UpvoteButton';

export type Lang = 'en' | 'zh';

/** Localized copy handed to the island so it ships no dictionary of its own. */
export interface GamePlayerStrings {
  coverAlt: string;
  iframeTitle: string;
  start: string;
  fullscreen: string;
  open: string;
  exit: string;
  escHint: string;
  loading: string;
  loaded: string;
  notEmbeddable: string;
  needsDesktop: string;
  openAnyway: string;
}

export interface NextGameTarget {
  id: string;
  slug: string;
  title: string;
  href: string;
}

export interface ShuffleStrings {
  nextPrefix: string;
  nextShort: string;
  another: string;
  anotherAria: string;
  announced: string;
}

export interface GamePlayerProps {
  lang: Lang;
  gameId: string;
  strings: GamePlayerStrings;
  coverUrl: string;
  playUrl: string;
  embeddable: boolean;
  controls: string[];
  initialUpvotes?: number | undefined;
  upvoteStrings?: (UpvoteButtonStrings & { postPlayHint: string }) | undefined;
  genre?: string | undefined;
  fallbackNext?: NextGameTarget | null | undefined;
  shuffleStrings?: ShuffleStrings | undefined;
  duelCta?: { href: string; label: string } | undefined;
}

export default function GamePlayer({
  lang,
  gameId,
  strings,
  coverUrl,
  playUrl,
  embeddable,
  controls,
  initialUpvotes = 0,
  upvoteStrings,
  genre,
  fallbackNext = null,
  shuffleStrings,
  duelCta,
}: GamePlayerProps) {
  const [coarsePointer, setCoarsePointer] = useState(false);
  const [started, setStarted] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [nextGame, setNextGame] = useState<NextGameTarget | null>(fallbackNext);
  const [shuffleAnnouncement, setShuffleAnnouncement] = useState('');
  const stageRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | null>(null);
  const poolRef = useRef<ShuffleItem[]>([]);
  const seenSuggestionsRef = useRef<Set<string>>(new Set());
  const initialPickedRef = useRef(false);

  const toTarget = useCallback(
    (item: ShuffleItem): NextGameTarget => ({
      id: item.id,
      slug: item.slug,
      title: shuffleItemTitle(item, lang),
      href: shuffleHref(item.slug, lang),
    }),
    [lang],
  );

  const pickFromPool = useCallback(
    (
      pool: readonly ShuffleItem[],
      extraVisited: readonly string[] = [],
      extraExclude: readonly string[] = [],
    ): NextGameTarget | null => {
      if (pool.length === 0) return null;
      const preferMobile =
        typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
      const visited = [...readPlayedIds(), ...extraVisited];
      const picked = pickNextShuffleGame(pool, {
        currentId: gameId,
        excludeIds: extraExclude,
        visitedIds: visited,
        preferredGenre: genre,
        preferMobile,
      });
      return picked ? toTarget(picked) : null;
    },
    [gameId, genre, toTarget],
  );

  const ensurePoolAndPick = useCallback(
    async (reroll = false) => {
      if (!reroll && initialPickedRef.current) return;
      let pool = poolRef.current;
      if (pool.length === 0) {
        pool = await loadShufflePool();
        poolRef.current = pool;
      }
      if (pool.length === 0) return;
      if (!reroll && initialPickedRef.current) return;

      const prevId = nextGame?.id;
      const hardExclude = reroll && prevId ? [prevId] : [];
      const extraVisited = reroll ? [...seenSuggestionsRef.current] : [];
      if (reroll && prevId && !extraVisited.includes(prevId)) {
        extraVisited.push(prevId);
      }

      const candidate = pickFromPool(pool, extraVisited, hardExclude);
      if (!candidate) return;

      if (reroll) {
        if (seenSuggestionsRef.current.has(candidate.id)) {
          seenSuggestionsRef.current = new Set([candidate.id]);
          if (prevId) seenSuggestionsRef.current.add(prevId);
        } else {
          if (prevId) seenSuggestionsRef.current.add(prevId);
          seenSuggestionsRef.current.add(candidate.id);
        }
      } else {
        initialPickedRef.current = true;
        seenSuggestionsRef.current.add(candidate.id);
      }

      setNextGame(candidate);
      if (reroll && shuffleStrings) {
        setShuffleAnnouncement(shuffleStrings.announced.split('{title}').join(candidate.title));
      }
    },
    [nextGame, pickFromPool, shuffleStrings],
  );

  useEffect(() => {
    const query = window.matchMedia('(pointer: coarse)');
    const update = () => setCoarsePointer(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!shuffleStrings) return;
    let cancelled = false;
    const warm = () => {
      if (cancelled || initialPickedRef.current || poolRef.current.length > 0) return;
      void loadShufflePool().then((pool) => {
        if (cancelled || initialPickedRef.current || pool.length === 0) return;
        poolRef.current = pool;
        const picked = pickFromPool(pool);
        if (picked && !cancelled && !initialPickedRef.current) {
          initialPickedRef.current = true;
          seenSuggestionsRef.current.add(picked.id);
          setNextGame(picked);
        }
      });
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(warm, { timeout: 2000 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }
    const timer = window.setTimeout(warm, 800);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pickFromPool, shuffleStrings]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      delete document.documentElement.dataset.theater;
    };
  }, []);

  const needsDesktop = coarsePointer && !controls.includes('touch');
  const unavailable = !embeddable;

  const markPlayed = () => {
    recordPlayedId(gameId);
    setHasPlayed(true);
    if (shuffleStrings && poolRef.current.length === 0) {
      void ensurePoolAndPick(false);
    }
  };

  const start = () => {
    if (unavailable || needsDesktop) return;
    trackPlay(gameId, 'play_start', lang);
    markPlayed();
    setStarted(true);
    document.documentElement.dataset.theater = 'on';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // The stage is capped to the viewport while dimmed; bring it fully into view.
    stageRef.current?.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
    if (reduceMotion) {
      setMounted(true);
      return;
    }
    timerRef.current = window.setTimeout(() => setMounted(true), 400);
  };

  const exit = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    }
    setMounted(false);
    setStarted(false);
    delete document.documentElement.dataset.theater;
    window.setTimeout(() => startRef.current?.focus(), 0);
  };

  const goFullscreen = () => {
    const stage = stageRef.current;
    if (!stage) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
      return;
    }
    void stage.requestFullscreen?.().catch(() => {});
  };

  const recordNextClick = (targetId: string) => {
    recordPlayedId(gameId);
    recordPlayedId(targetId);
  };

  const showPostPlay = Boolean(
    hasPlayed && (upvoteStrings || duelCta || (nextGame && shuffleStrings)),
  );
  const renderPostPlay = () =>
    showPostPlay ? (
      <div className="player-postplay">
        {upvoteStrings && (
          <div className="player-postplay-vote">
            <span className="player-postplay-hint">{upvoteStrings.postPlayHint}</span>
            <UpvoteButton
              gameId={gameId}
              lang={lang}
              initialCount={initialUpvotes}
              strings={upvoteStrings}
              variant="toolbar"
            />
          </div>
        )}
        {(duelCta || (nextGame && shuffleStrings)) && (
          <div className="player-postplay-next">
            {duelCta && (
              <a className="btn btn-ghost player-duel-cta" href={duelCta.href}>
                {duelCta.label}
              </a>
            )}
            {nextGame && shuffleStrings && (
              <a
                className="btn btn-primary player-next-cta"
                href={nextGame.href}
                onClick={() => recordNextClick(nextGame.id)}
              >
                <span>{shuffleStrings.nextPrefix}</span>
                <span className="player-next-title">{nextGame.title}</span>
                <span aria-hidden="true">→</span>
              </a>
            )}
            {nextGame && shuffleStrings && (
              <button
                type="button"
                className="btn btn-ghost player-shuffle-btn"
                aria-label={shuffleStrings.anotherAria}
                onClick={() => void ensurePoolAndPick(true)}
              >
                {shuffleStrings.another}
              </button>
            )}
          </div>
        )}
        <span className="visually-hidden" aria-live="polite">
          {shuffleAnnouncement}
        </span>
      </div>
    ) : null;

  if (unavailable || needsDesktop) {
    return (
      <div className="game-player" data-pagefind-ignore data-lang={lang}>
        <div className="player-stage">
          <img
            className="player-cover"
            src={coverUrl}
            alt={strings.coverAlt}
            width="1200"
            height="750"
            decoding="async"
          />
        </div>
        <p className="player-message">
          {unavailable ? strings.notEmbeddable : strings.needsDesktop}
        </p>
        <div className="player-actions">
          {unavailable ? (
            <a
              className="btn btn-primary"
              href={playUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                markPlayed();
                trackPlay(gameId, 'open_external', lang);
              }}
            >
              {strings.open}
            </a>
          ) : (
            <a
              className="btn btn-ghost"
              href={playUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                markPlayed();
                trackPlay(gameId, 'open_external', lang);
              }}
            >
              {strings.openAnyway}
            </a>
          )}
          {duelCta && (
            <a className="btn btn-ghost player-duel-cta" href={duelCta.href}>
              {duelCta.label}
            </a>
          )}
          {nextGame && shuffleStrings && (
            <a
              className={
                needsDesktop
                  ? 'btn btn-primary player-next-cta'
                  : 'btn btn-ghost player-next-cta'
              }
              href={nextGame.href}
              onClick={() => recordNextClick(nextGame.id)}
            >
              <span>{shuffleStrings.nextPrefix}</span>
              <span className="player-next-title">{nextGame.title}</span>
              <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
        {renderPostPlay()}
      </div>
    );
  }

  return (
    <div className="game-player" data-pagefind-ignore data-lang={lang}>
      <div className="player-stage" ref={stageRef}>
        {mounted ? (
          <iframe
            className="player-frame"
            src={playUrl}
            title={strings.iframeTitle}
            allow="fullscreen; pointer-lock; gamepad; autoplay"
            sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-popups"
            referrerPolicy="no-referrer"
          />
        ) : (
          <>
            <img
              className="player-cover"
              src={coverUrl}
              alt={strings.coverAlt}
              width="1200"
              height="750"
              decoding="async"
            />
            {!started && (
              <div className="player-overlay">
                <button ref={startRef} type="button" className="btn btn-primary" onClick={start}>
                  {strings.start}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {started && (
        <div className="player-controls">
          <button type="button" className="btn btn-on-dark" onClick={goFullscreen}>
            {strings.fullscreen}
          </button>
          <a
            className="btn btn-on-dark"
            href={playUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackPlay(gameId, 'open_external', lang)}
          >
            {strings.open}
          </a>
          <button type="button" className="btn btn-on-dark" onClick={exit}>
            {strings.exit}
          </button>
          {nextGame && shuffleStrings && (
            <a
              className="btn btn-on-dark player-next-toolbar"
              href={nextGame.href}
              onClick={() => recordNextClick(nextGame.id)}
            >
              <span>{shuffleStrings.nextShort}</span>
              <span className="player-next-title">{nextGame.title}</span>
              <span aria-hidden="true">→</span>
            </a>
          )}
          {upvoteStrings && (
            <UpvoteButton
              gameId={gameId}
              lang={lang}
              initialCount={initialUpvotes}
              strings={upvoteStrings}
              variant="toolbar"
            />
          )}
          {duelCta && (
            <a className="btn btn-on-dark player-duel-toolbar" href={duelCta.href}>
              {duelCta.label}
            </a>
          )}
          <span className="player-hint">{strings.escHint}</span>
          <span className="visually-hidden" aria-live="polite">
            {mounted ? strings.loaded : strings.loading}
          </span>
        </div>
      )}

      {!started && renderPostPlay()}
    </div>
  );
}
