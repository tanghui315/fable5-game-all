import { useEffect, useId, useState } from 'react';

export interface UpvoteButtonStrings {
  label: string;
  votedLabel: string;
  ariaLabel: string;
  statusAdded: string;
  statusAlready: string;
}

const SYNC_EVENT = 'stub:upvote-sync';

interface UpvoteSyncDetail {
  gameId: string;
  count: number;
  voted: boolean;
}

export interface UpvoteButtonProps {
  gameId: string;
  lang: 'en' | 'zh';
  initialCount: number;
  strings: UpvoteButtonStrings;
  variant?: 'default' | 'toolbar' | undefined;
}

export default function UpvoteButton({
  gameId,
  lang,
  initialCount,
  strings,
  variant = 'default',
}: UpvoteButtonProps) {
  const [count, setCount] = useState(initialCount);
  const [voted, setVoted] = useState(false);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState('');
  const hintId = useId();
  const storageKey = `stub:upvote:${gameId}`;

  useEffect(() => {
    try {
      if (window.localStorage.getItem(storageKey) === '1') {
        setVoted(true);
      }
    } catch {
      // Storage may be blocked in private browsing.
    }

    const onSync = (event: Event) => {
      const detail = (event as CustomEvent<UpvoteSyncDetail>).detail;
      if (!detail || detail.gameId !== gameId) return;
      setCount(detail.count);
      if (detail.voted) setVoted(true);
    };
    window.addEventListener(SYNC_EVENT, onSync);

    let cancelled = false;
    fetch(`/api/votes?game_id=${encodeURIComponent(gameId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { upvotes?: number } | null) => {
        if (!cancelled && data && typeof data.upvotes === 'number') {
          setCount((prev) => Math.max(prev, data.upvotes!));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      window.removeEventListener(SYNC_EVENT, onSync);
    };
  }, [gameId, storageKey]);

  const handleClick = async () => {
    if (pending) return;
    if (voted) {
      setStatus(strings.statusAlready);
      return;
    }

    const nextCount = count + 1;
    setPending(true);
    setVoted(true);
    setCount(nextCount);
    window.dispatchEvent(
      new CustomEvent<UpvoteSyncDetail>(SYNC_EVENT, {
        detail: { gameId, count: nextCount, voted: true },
      }),
    );
    try {
      window.localStorage.setItem(storageKey, '1');
    } catch {
      // Ignore storage errors.
    }

    try {
      const res = await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'game', game_id: gameId, lang }),
      });
      if (res.ok) {
        const data = (await res.json()) as { count?: number; deduped?: boolean };
        if (typeof data.count === 'number') {
          setCount(data.count);
          window.dispatchEvent(
            new CustomEvent<UpvoteSyncDetail>(SYNC_EVENT, {
              detail: { gameId, count: data.count, voted: true },
            }),
          );
        }
        setStatus(data.deduped ? strings.statusAlready : strings.statusAdded);
      } else {
        setStatus(strings.statusAdded);
      }
    } catch {
      setStatus(strings.statusAdded);
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="upvote-wrap" data-pagefind-ignore>
      <button
        type="button"
        className={`upvote-btn${variant === 'toolbar' ? ' upvote-btn-toolbar' : ''}`}
        aria-pressed={voted}
        aria-label={`${strings.ariaLabel}: ${count}`}
        aria-describedby={hintId}
        onClick={handleClick}
      >
        <svg className="upvote-icon" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
          <path
            fill="currentColor"
            d={
              voted
                ? 'M13.78 4.22a.75.75 0 0 1 0 1.06l-6.25 6.25a.75.75 0 0 1-1.06 0L3.22 8.28a.75.75 0 1 1 1.06-1.06L7 9.94l5.72-5.72a.75.75 0 0 1 1.06 0Z'
                : 'M8 2.25a.75.75 0 0 1 .58.27l4.25 5.25a.75.75 0 0 1-.58 1.23H9.75v4a.75.75 0 0 1-1.5 0V8.25a.75.75 0 0 1 .75-.75h1.68L8 4.19 5.32 7.5H7a.75.75 0 0 1 .75.75V13a.75.75 0 0 1-1.5 0V9H3.75a.75.75 0 0 1-.58-1.23l4.25-5.25A.75.75 0 0 1 8 2.25Z'
            }
          />
        </svg>
        <span className="upvote-label">{voted ? strings.votedLabel : strings.label}</span>
        <span className="upvote-count">{count}</span>
      </button>
      <span id={hintId} className="visually-hidden" aria-live="polite">
        {status}
      </span>
    </div>
  );
}
