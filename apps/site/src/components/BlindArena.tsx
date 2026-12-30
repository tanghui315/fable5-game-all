import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { trackPlay } from '../lib/analytics';
import { BLIND_LABELS, formatBlindScoreShare, shuffleContenders } from '../lib/arena';

export interface BlindContenderItem {
  id: string;
  model: string;
  title: string;
  playUrl: string;
  gameId?: string | undefined;
  detailHref?: string | undefined;
  turnsLabel?: string | undefined;
  durationLabel?: string | undefined;
  costLabel?: string | undefined;
}

export interface BlindDuelItem {
  id: string;
  blindTitle: string;
  fullTitle: string;
  promptSummary: string;
  summary: string;
  date: string;
  detailHref: string;
  authorName: string;
  authorHref: string;
  contenders: BlindContenderItem[];
}

export interface BlindArenaStrings {
  buildLabel: string;
  promptLabel: string;
  byAuthor: string;
  progress: string;
  roundsLabel: string;
  roundsLabelOne: string;
  copyScore: string;
  copiedScore: string;
  resetScore: string;
  nextDuel: string;
  prevDuel: string;
  playBlind: string;
  blindStageHint: string;
  blindToolbarHint: string;
  skipReveal: string;
  fullscreen: string;
  exit: string;
  openNewTab: string;
  viewOnStub: string;
  openDuelDetail: string;
  votePrompt: string;
  voteBuild: string;
  votedBuild: string;
  revealPicked: string;
  revealNeutral: string;
  communityVotes: string;
  totalVotes: string;
  votesUnit: string;
  iframeBlindTitle: string;
  iframeRevealedTitle: string;
  tablistLabel: string;
  voteRecorded: string;
  voteAlready: string;
  scoreboardLabel: string;
}

interface StoredScore {
  rounds: number;
  picks: Record<string, number>;
}

const SCORE_STORAGE_KEY = 'stub:arena:score';

function fill(template: string, values: Record<string, string | number>): string {
  let out = template;
  for (const [k, v] of Object.entries(values)) {
    out = out.split(`{${k}}`).join(String(v));
  }
  return out;
}

function readStoredScore(): StoredScore {
  if (typeof window === 'undefined') return { rounds: 0, picks: {} };
  try {
    const raw = window.localStorage.getItem(SCORE_STORAGE_KEY);
    if (!raw) return { rounds: 0, picks: {} };
    const parsed = JSON.parse(raw) as Partial<StoredScore>;
    if (!parsed || typeof parsed !== 'object') return { rounds: 0, picks: {} };
    const picks: Record<string, number> = {};
    if (parsed.picks && typeof parsed.picks === 'object') {
      for (const [k, v] of Object.entries(parsed.picks)) {
        if (typeof v === 'number' && Number.isFinite(v) && v > 0) picks[k] = v;
      }
    }
    const rounds =
      typeof parsed.rounds === 'number' && Number.isFinite(parsed.rounds) && parsed.rounds >= 0
        ? Math.trunc(parsed.rounds)
        : 0;
    return { rounds, picks };
  } catch {
    return { rounds: 0, picks: {} };
  }
}

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below.
    }
  }
  if (typeof document === 'undefined') return false;
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.top = '-9999px';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } finally {
    area.remove();
  }
  return ok;
}

export default function BlindArena({
  lang,
  duels,
  siteUrl,
  strings,
}: {
  lang: 'en' | 'zh';
  duels: BlindDuelItem[];
  siteUrl: string;
  strings: BlindArenaStrings;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [orderByDuel, setOrderByDuel] = useState<Record<string, string[]>>({});
  const [selectedSlot, setSelectedSlot] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [revealedByDuel, setRevealedByDuel] = useState<Record<string, boolean>>({});
  const [votedByDuel, setVotedByDuel] = useState<Record<string, string>>({});
  const [votesByDuel, setVotesByDuel] = useState<Record<string, Record<string, number>>>({});
  const [sessionScore, setSessionScore] = useState<StoredScore>({ rounds: 0, picks: {} });
  const [copied, setCopied] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const stageRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const initialVotes: Record<string, string> = {};
    const initialRevealed: Record<string, boolean> = {};
    const shuffledMap: Record<string, string[]> = {};
    const baseSeed = Math.floor(Math.random() * 0xffffffff);

    duels.forEach((duel, idx) => {
      const ids = duel.contenders.map((c) => c.id);
      shuffledMap[duel.id] = shuffleContenders(ids, baseSeed + idx * 2654435761);
      try {
        const storedVote = window.localStorage.getItem(`stub:duel:${duel.id}`);
        if (storedVote) {
          initialVotes[duel.id] = storedVote;
          initialRevealed[duel.id] = true;
        }
      } catch {
        // Ignore storage errors.
      }
    });

    setOrderByDuel(shuffledMap);
    setVotedByDuel(initialVotes);
    setRevealedByDuel(initialRevealed);
    setSessionScore(readStoredScore());

    const duelParam = new URLSearchParams(window.location.search).get('duel');
    if (duelParam) {
      const found = duels.findIndex((d) => d.id === duelParam);
      if (found >= 0) setCurrentIndex(found);
    }

    let cancelled = false;
    fetch('/api/votes?scope=duels')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { duels?: Record<string, Record<string, number>> } | null) => {
        if (!cancelled && data?.duels) setVotesByDuel(data.duels);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, [duels]);

  const duel = duels[currentIndex];
  if (!duel) return null;

  const orderIds = orderByDuel[duel.id] ?? duel.contenders.map((c) => c.id);
  const orderedContenders = orderIds
    .map((id) => duel.contenders.find((c) => c.id === id))
    .filter((item): item is BlindContenderItem => Boolean(item));

  const safeSlot = Math.min(selectedSlot, Math.max(0, orderedContenders.length - 1));
  const selected = orderedContenders[safeSlot] ?? orderedContenders[0]!;
  const selectedLabel = BLIND_LABELS[safeSlot] ?? String(safeSlot + 1);
  const isRevealed = revealedByDuel[duel.id] === true;
  const votedId = votedByDuel[duel.id] ?? null;
  const votedIndex = votedId ? orderedContenders.findIndex((c) => c.id === votedId) : -1;
  const votedContender = votedIndex >= 0 ? orderedContenders[votedIndex] : null;
  const votedLabel = votedIndex >= 0 ? (BLIND_LABELS[votedIndex] ?? String(votedIndex + 1)) : '';
  const counts = votesByDuel[duel.id] ?? {};
  const totalVotes = orderedContenders.reduce((sum, c) => sum + (counts[c.id] ?? 0), 0);

  const scoreEntries = Object.entries(sessionScore.picks)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'en'));

  const persistScore = (next: StoredScore) => {
    setSessionScore(next);
    try {
      window.localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors.
    }
  };

  const selectSlot = (slot: number) => {
    setSelectedSlot(slot);
    if (isPlaying) setIsPlaying(false);
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = orderedContenders.length;
    if (count < 2) return;
    let next = -1;
    if (event.key === 'ArrowRight') next = (index + 1) % count;
    else if (event.key === 'ArrowLeft') next = (index - 1 + count) % count;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = count - 1;
    if (next < 0) return;
    event.preventDefault();
    selectSlot(next);
    tabRefs.current[next]?.focus();
  };

  const startPlay = () => {
    if (selected.gameId) trackPlay(selected.gameId, 'play_start', lang);
    setIsPlaying(true);
  };

  const stopPlay = () => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    setIsPlaying(false);
  };

  const toggleFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
      return;
    }
    void el.requestFullscreen?.().catch(() => {});
  };

  const goToDuel = (index: number) => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    const wrapped = (index + duels.length) % duels.length;
    setCurrentIndex(wrapped);
    setSelectedSlot(0);
    setIsPlaying(false);
    const nextDuel = duels[wrapped];
    if (nextDuel && typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('duel', nextDuel.id);
      window.history.replaceState(null, '', `${url.pathname}?${url.searchParams.toString()}`);
    }
  };

  const revealOnly = () => {
    setRevealedByDuel((prev) => ({ ...prev, [duel.id]: true }));
    setAnnouncement(strings.revealNeutral);
  };

  const castBlindVote = async (contender: BlindContenderItem, slotIndex: number) => {
    const slotLabel = BLIND_LABELS[slotIndex] ?? String(slotIndex + 1);
    const already = votedByDuel[duel.id];
    setRevealedByDuel((prev) => ({ ...prev, [duel.id]: true }));
    if (already) {
      setAnnouncement(strings.voteAlready);
      return;
    }

    setVotedByDuel((prev) => ({ ...prev, [duel.id]: contender.id }));
    setVotesByDuel((prev) => {
      const current = prev[duel.id] ?? {};
      return { ...prev, [duel.id]: { ...current, [contender.id]: (current[contender.id] ?? 0) + 1 } };
    });

    const nextScore: StoredScore = {
      rounds: sessionScore.rounds + 1,
      picks: {
        ...sessionScore.picks,
        [contender.model]: (sessionScore.picks[contender.model] ?? 0) + 1,
      },
    };
    persistScore(nextScore);

    try {
      window.localStorage.setItem(`stub:duel:${duel.id}`, contender.id);
    } catch {
      // Ignore storage errors.
    }

    try {
      const res = await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'duel',
          duel_id: duel.id,
          contender_id: contender.id,
          lang,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          deduped?: boolean;
          counts?: Record<string, number>;
        };
        if (data.counts) {
          setVotesByDuel((prev) => ({ ...prev, [duel.id]: data.counts! }));
        }
        setAnnouncement(
          data.deduped
            ? strings.voteAlready
            : fill(strings.revealPicked, { label: slotLabel, model: contender.model }),
        );
      } else {
        setAnnouncement(fill(strings.revealPicked, { label: slotLabel, model: contender.model }));
      }
    } catch {
      setAnnouncement(fill(strings.revealPicked, { label: slotLabel, model: contender.model }));
    }
  };

  const handleCopyScore = async () => {
    const text = formatBlindScoreShare(sessionScore.picks, sessionScore.rounds, lang, siteUrl);
    const ok = await copyText(text);
    if (!ok) return;
    setCopied(true);
    setAnnouncement(strings.copiedScore);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const handleResetScore = () => {
    persistScore({ rounds: 0, picks: {} });
  };

  const activeSpecs = isRevealed
    ? [selected.turnsLabel, selected.durationLabel, selected.costLabel].filter(Boolean).join(' · ')
    : '';

  return (
    <div className="arena-shell">
      <section className="arena-scoreboard" aria-label={strings.scoreboardLabel}>
        <div className="arena-score-meta">
          <span className="arena-progress mono">
            {fill(strings.progress, { current: currentIndex + 1, total: duels.length })}
          </span>
          <span className="arena-rounds mono">
            {fill(sessionScore.rounds === 1 ? strings.roundsLabelOne : strings.roundsLabel, {
              count: sessionScore.rounds,
            })}
          </span>
        </div>
        {scoreEntries.length > 0 && (
          <div className="arena-score-pills">
            {scoreEntries.map(([model, count]) => (
              <span key={model} className="arena-score-pill mono">
                {model}: {count}
              </span>
            ))}
          </div>
        )}
        <div className="arena-score-actions">
          {sessionScore.rounds > 0 && (
            <>
              <button type="button" className="btn btn-ghost" onClick={handleCopyScore}>
                {copied ? strings.copiedScore : strings.copyScore}
              </button>
              <button type="button" className="filter-reset" onClick={handleResetScore}>
                {strings.resetScore}
              </button>
            </>
          )}
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => goToDuel(currentIndex - 1)}
          >
            {strings.prevDuel}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => goToDuel(currentIndex + 1)}
          >
            {strings.nextDuel}
          </button>
        </div>
      </section>

      <article className="duel-card arena-card">
        <header className="duel-head">
          <div className="duel-head-main">
            <p className="duel-meta">
              <a href={duel.authorHref}>{fill(strings.byAuthor, { author: duel.authorName })}</a>
              <span aria-hidden="true">·</span>
              <span className="mono">{duel.date}</span>
              {isRevealed && (
                <>
                  <span aria-hidden="true">·</span>
                  <a href={duel.detailHref}>{strings.openDuelDetail}</a>
                </>
              )}
            </p>
            <h2 className="duel-title">{isRevealed ? duel.fullTitle : duel.blindTitle}</h2>
            <p className="duel-summary">{isRevealed ? duel.summary : strings.blindToolbarHint}</p>
          </div>
          <div className="duel-prompt-box">
            <p className="duel-prompt-label">{strings.promptLabel}</p>
            <p className="duel-prompt-text">{duel.promptSummary}</p>
          </div>
        </header>

        <div className="arena-tabs" role="tablist" aria-label={strings.tablistLabel}>
          {orderedContenders.map((contender, idx) => {
            const label = BLIND_LABELS[idx] ?? String(idx + 1);
            const active = idx === safeSlot;
            const buildText = fill(strings.buildLabel, { label });
            const specs = isRevealed
              ? [contender.turnsLabel, contender.durationLabel].filter(Boolean).join(' · ')
              : '';
            return (
              <button
                key={contender.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`arena-tab-${duel.id}-${contender.id}`}
                type="button"
                role="tab"
                className={`arena-tab${active ? ' is-active' : ''}`}
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => selectSlot(idx)}
                onKeyDown={(e) => onTabKeyDown(e, idx)}
              >
                <span className="arena-tab-label">
                  {isRevealed ? `${buildText} · ${contender.model}` : buildText}
                </span>
                {isRevealed && specs && <span className="duel-tab-specs mono">{specs}</span>}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          aria-labelledby={`arena-tab-${duel.id}-${selected.id}`}
          className="arena-panel"
        >
          <div className="duel-stage" ref={stageRef}>
            {isPlaying ? (
              <iframe
                className="player-frame"
                src={selected.playUrl}
                title={
                  isRevealed
                    ? fill(strings.iframeRevealedTitle, {
                        label: selectedLabel,
                        model: selected.model,
                      })
                    : fill(strings.iframeBlindTitle, { label: selectedLabel })
                }
                allow="fullscreen; pointer-lock; gamepad; autoplay"
                sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-popups"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="arena-blind-stage">
                <p className="arena-blind-badge mono">
                  {isRevealed
                    ? `${fill(strings.buildLabel, { label: selectedLabel })} · ${selected.model}`
                    : fill(strings.buildLabel, { label: selectedLabel })}
                </p>
                {isRevealed && <p className="duel-placeholder-title">{selected.title}</p>}
                <p className="arena-blind-hint">{strings.blindStageHint}</p>
                <button type="button" className="btn btn-primary" onClick={startPlay}>
                  {fill(strings.playBlind, { label: selectedLabel })}
                </button>
              </div>
            )}
          </div>

          <div className="duel-toolbar">
            <div className="duel-toolbar-info">
              <p className="duel-note">
                {isRevealed
                  ? activeSpecs || `${selected.model} — ${selected.title}`
                  : strings.blindToolbarHint}
              </p>
            </div>
            <div className="duel-toolbar-actions">
              {isPlaying && (
                <>
                  <button type="button" className="btn btn-on-dark" onClick={toggleFullscreen}>
                    {strings.fullscreen}
                  </button>
                  <button type="button" className="btn btn-on-dark" onClick={stopPlay}>
                    {strings.exit}
                  </button>
                </>
              )}
              {!isRevealed ? (
                <button type="button" className="btn btn-ghost" onClick={revealOnly}>
                  {strings.skipReveal}
                </button>
              ) : (
                <>
                  <a
                    className="btn btn-ghost"
                    href={selected.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      if (selected.gameId) trackPlay(selected.gameId, 'open_external', lang);
                    }}
                  >
                    {strings.openNewTab}
                  </a>
                  {selected.detailHref && (
                    <a className="btn btn-ghost" href={selected.detailHref}>
                      {strings.viewOnStub}
                    </a>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {!isRevealed ? (
          <div className="arena-vote-section">
            <p className="duel-votes-label">{strings.votePrompt}</p>
            <div className="arena-vote-bar">
              {orderedContenders.map((contender, idx) => {
                const label = BLIND_LABELS[idx] ?? String(idx + 1);
                return (
                  <button
                    key={contender.id}
                    type="button"
                    className="btn btn-primary arena-vote-btn"
                    onClick={() => castBlindVote(contender, idx)}
                  >
                    {fill(strings.voteBuild, { label })}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="arena-reveal-wrap">
            <div className="arena-reveal" role="status">
              <p className="arena-reveal-text">
                {votedContender
                  ? fill(strings.revealPicked, {
                      label: votedLabel,
                      model: votedContender.model,
                    })
                  : strings.revealNeutral}
              </p>
              <div className="arena-nav-row">
                <a className="btn btn-ghost" href={duel.detailHref}>
                  {strings.openDuelDetail}
                </a>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => goToDuel(currentIndex + 1)}
                >
                  {strings.nextDuel}
                </button>
              </div>
            </div>

            <div className="duel-votes">
              <div className="duel-votes-head">
                <span className="duel-votes-label">{strings.communityVotes}</span>
                <span className="duel-votes-total mono">
                  {fill(strings.totalVotes, { count: totalVotes })}
                </span>
              </div>
              <div className="duel-vote-rows">
                {orderedContenders.map((contender, idx) => {
                  const label = BLIND_LABELS[idx] ?? String(idx + 1);
                  const count = counts[contender.id] ?? 0;
                  const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                  const isVoted = votedId === contender.id;
                  return (
                    <div key={contender.id} className="duel-vote-row">
                      <button
                        type="button"
                        className={`duel-vote-btn${isVoted ? ' is-voted' : ''}`}
                        aria-pressed={isVoted}
                        onClick={() => castBlindVote(contender, idx)}
                      >
                        <span className="duel-vote-model">
                          {fill(strings.buildLabel, { label })} · {contender.model}
                        </span>
                        <span className="duel-vote-cta">
                          {isVoted ? strings.votedBuild : strings.voteBuild.replace('{label}', label)}
                        </span>
                      </button>
                      <div className="duel-vote-meter" aria-hidden="true">
                        <div className="duel-vote-fill" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="duel-vote-stat mono">
                        {fill(strings.votesUnit, { count, pct })}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </article>

      <span className="visually-hidden" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}
