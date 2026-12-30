import { useEffect, useState, type MouseEvent } from 'react';
import {
  loadShufflePool,
  pickNextShuffleGame,
  readPlayedIds,
  recordPlayedId,
  shuffleHref,
  type Lang,
} from '../lib/shuffle';

export interface ShuffleButtonProps {
  lang: Lang;
  label: string;
  loadingLabel: string;
  ariaLabel: string;
  currentId?: string | undefined;
  preferredGenre?: string | undefined;
  fallbackHref?: string | undefined;
  variant?: 'primary' | 'ghost';
  className?: string | undefined;
}

export default function ShuffleButton({
  lang,
  label,
  loadingLabel,
  ariaLabel,
  currentId,
  preferredGenre,
  fallbackHref,
  variant = 'ghost',
  className,
}: ShuffleButtonProps) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const reset = () => setLoading(false);
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

  const preload = () => {
    void loadShufflePool();
  };

  const handleClick = async () => {
    if (loading) return;
    setLoading(true);
    let navigated = false;
    try {
      const pool = await loadShufflePool();
      const preferMobile =
        typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
      const picked = pickNextShuffleGame(pool, {
        currentId,
        visitedIds: readPlayedIds(),
        preferredGenre,
        preferMobile,
      });
      if (picked) {
        if (currentId) recordPlayedId(currentId);
        recordPlayedId(picked.id);
        navigated = true;
        window.location.assign(shuffleHref(picked.slug, lang));
        return;
      }
      if (fallbackHref) {
        navigated = true;
        window.location.assign(fallbackHref);
        return;
      }
    } finally {
      if (!navigated) setLoading(false);
    }
  };

  const classes = ['btn', variant === 'primary' ? 'btn-primary' : 'btn-ghost', 'shuffle-btn'];
  if (className) classes.push(className);

  const content = (
    <>
      <svg
        className="shuffle-icon"
        viewBox="0 0 20 20"
        width="16"
        height="16"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.5 3.5h2v2" />
        <path d="M14.5 14.5h2v2" />
        <path d="M3 6h2.8l8.7 10.5H16.5" />
        <path d="M16.5 3.5H14.5L11 7.7" />
        <path d="M3 14h2.8l2.5-3" />
      </svg>
      <span>{loading ? loadingLabel : label}</span>
    </>
  );

  if (fallbackHref) {
    return (
      <a
        href={fallbackHref}
        className={classes.join(' ')}
        aria-label={ariaLabel}
        aria-busy={loading || undefined}
        onPointerEnter={preload}
        onFocus={preload}
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          if (
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            event.button !== 0
          ) {
            return;
          }
          event.preventDefault();
          void handleClick();
        }}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes.join(' ')}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      onPointerEnter={preload}
      onFocus={preload}
      onClick={() => void handleClick()}
    >
      {content}
    </button>
  );
}
