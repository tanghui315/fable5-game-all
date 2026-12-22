import { useEffect, useRef, useState } from 'react';
import { trackPlay } from '../lib/analytics';

export interface DuelContenderItem {
  id: string;
  model: string;
  title: string;
  playUrl: string;
  embeddable: boolean;
  gameId?: string | undefined;
  detailHref?: string | undefined;
  coverUrl?: string | undefined;
  repoPath?: string | undefined;
  turnsLabel?: string | undefined;
  durationLabel?: string | undefined;
  note?: string | undefined;
}

export interface DuelItem {
  id: string;
  detailHref?: string | undefined;
  title: string;
  summary: string;
  promptSummary: string;
  promptUrl?: string | undefined;
  repoUrl: string;
  authorName: string;
  authorHref: string;
  date: string;
  contenders: DuelContenderItem[];
}

export interface DuelArenaStrings {
  promptLabel: string;
  byAuthor: string;
  viewPrompt: string;
  viewSource: string;
  openDetail?: string | undefined;
  viewOnStub: string;
  playModel: string;
  openNewTab: string;
  fullscreen: string;
  exit: string;
  notEmbeddable: string;
  iframeTitle: string;
  voteHeading: string;
  voteAction: string;
  votedAction: string;
  quickVote?: string | undefined;
  quickVoted?: string | undefined;
  afterPlayVoteHint?: string | undefined;
  votesUnit: string;
  totalVotes: string;
  voteRecorded: string;
  voteAlready: string;
  stageEmptyHint: string;
}

export interface DuelArenaProps {
  lang: 'en' | 'zh';
  duels: DuelItem[];
  strings: DuelArenaStrings;
}

export default function DuelArena({ lang, duels, strings }: DuelArenaProps) {
  const [selectedByDuel, setSelectedByDuel] = useState<Record<string, string>>(() =>
    Object.fromEntries(duels.map((d) => [d.id, d.contenders[0]?.id ?? ''])),
  );
  // Keep at most ONE live iframe across the page so WebGL contexts never collide.
  const [activePlay, setActivePlay] = useState<{ duelId: string; contenderId: string } | null>(
    null,
  );
  const [votesByDuel, setVotesByDuel] = useState<Record<string, Record<string, number>>>({});
  const [votedByDuel, setVotedByDuel] = useState<Record<string, string>>({});
  const [playedByDuel, setPlayedByDuel] = useState<Record<string, boolean>>({});
  const [announcement, setAnnouncement] = useState('');
  const stageRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const initialVoted: Record<string, string> = {};
    for (const duel of duels) {
      try {
        const stored = window.localStorage.getItem(`stub:duel:${duel.id}`);
        if (stored) initialVoted[duel.id] = stored;
      } catch {
        // Ignore storage errors.
      }
    }
    setVotedByDuel(initialVoted);

    let cancelled = false;
    fetch('/api/votes?scope=duels')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { duels?: Record<string, Record<string, number>> } | null) => {
        if (!cancelled && data?.duels) {
          setVotesByDuel(data.duels);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [duels]);

  const selectContender = (duelId: string, contenderId: string) => {
    setSelectedByDuel((prev) => ({ ...prev, [duelId]: contenderId }));
    if (activePlay && activePlay.duelId === duelId && activePlay.contenderId !== contenderId) {
      setActivePlay(null);
    }
  };

  const startPlay = (duelId: string, contender: DuelContenderItem) => {
    if (!contender.embeddable) return;
    if (contender.gameId) {
      trackPlay(contender.gameId, 'play_start', lang);
    }
    setSelectedByDuel((prev) => ({ ...prev, [duelId]: contender.id }));
    setPlayedByDuel((prev) => ({ ...prev, [duelId]: true }));
    setActivePlay({ duelId, contenderId: contender.id });
  };

  const stopPlay = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    }
    setActivePlay(null);
  };

  const toggleFullscreen = (duelId: string) => {
    const el = stageRefs.current[duelId];
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
      return;
    }
    void el.requestFullscreen?.().catch(() => {});
  };

  const castVote = async (duelId: string, contender: DuelContenderItem) => {
    const existingVote = votedByDuel[duelId];
    if (existingVote) {
      setAnnouncement(strings.voteAlready);
      return;
    }

    setVotedByDuel((prev) => ({ ...prev, [duelId]: contender.id }));
    setVotesByDuel((prev) => {
      const current = prev[duelId] ?? {};
      return {
        ...prev,
        [duelId]: {
          ...current,
          [contender.id]: (current[contender.id] ?? 0) + 1,
        },
      };
    });

    try {
      window.localStorage.setItem(`stub:duel:${duelId}`, contender.id);
    } catch {
      // Ignore storage errors.
    }

    try {
      const res = await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'duel',
          duel_id: duelId,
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
          setVotesByDuel((prev) => ({ ...prev, [duelId]: data.counts! }));
        }
        setAnnouncement(
          data.deduped
            ? strings.voteAlready
            : strings.voteRecorded.replace('{model}', contender.model),
        );
      } else {
        setAnnouncement(strings.voteRecorded.replace('{model}', contender.model));
      }
    } catch {
      setAnnouncement(strings.voteRecorded.replace('{model}', contender.model));
    }
  };

  return (
    <div className="duel-list">
      {duels.map((duel) => {
        const selectedId = selectedByDuel[duel.id] ?? duel.contenders[0]?.id;
        const selected =
          duel.contenders.find((c) => c.id === selectedId) ?? duel.contenders[0]!;
        const isPlaying =
          activePlay?.duelId === duel.id && activePlay.contenderId === selected.id;
        const counts = votesByDuel[duel.id] ?? {};
        const totalVotes = duel.contenders.reduce((sum, c) => sum + (counts[c.id] ?? 0), 0);
        const votedId = votedByDuel[duel.id];

        return (
          <article key={duel.id} id={duel.id} className="duel-card">
            <header className="duel-head">
              <div className="duel-head-main">
                <p className="duel-meta">
                  <a href={duel.authorHref}>{strings.byAuthor.replace('{author}', duel.authorName)}</a>
                  <span aria-hidden="true">·</span>
                  <span className="mono">{duel.date}</span>
                  <span aria-hidden="true">·</span>
                  <a href={duel.repoUrl} target="_blank" rel="noopener noreferrer">
                    {strings.viewSource}
                  </a>
                  {duel.promptUrl && (
                    <>
                      <span aria-hidden="true">·</span>
                      <a href={duel.promptUrl} target="_blank" rel="noopener noreferrer">
                        {strings.viewPrompt}
                      </a>
                    </>
                  )}
                  {duel.detailHref && strings.openDetail && (
                    <>
                      <span aria-hidden="true">·</span>
                      <a href={duel.detailHref}>{strings.openDetail}</a>
                    </>
                  )}
                </p>
                <h2 className="duel-title">
                  {duel.detailHref ? <a href={duel.detailHref}>{duel.title}</a> : duel.title}
                </h2>
                <p className="duel-summary">{duel.summary}</p>
              </div>
              <div className="duel-prompt-box">
                <p className="duel-prompt-label">{strings.promptLabel}</p>
                <p className="duel-prompt-text">{duel.promptSummary}</p>
              </div>
            </header>

            <div className="duel-contenders" role="group" aria-label={duel.title}>
              {duel.contenders.map((contender) => {
                const active = contender.id === selected.id;
                const specs = [contender.turnsLabel, contender.durationLabel].filter(Boolean).join(' · ');
                return (
                  <button
                    key={contender.id}
                    type="button"
                    className={`duel-tab${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => selectContender(duel.id, contender.id)}
                  >
                    <span className="duel-tab-model">{contender.model}</span>
                    <span className="duel-tab-title">{contender.title}</span>
                    {specs && <span className="duel-tab-specs mono">{specs}</span>}
                  </button>
                );
              })}
            </div>

            <div className="duel-body">
              <div
                className="duel-stage"
                ref={(el) => {
                  stageRefs.current[duel.id] = el;
                }}
              >
                {isPlaying && selected.embeddable ? (
                  <iframe
                    className="player-frame"
                    src={selected.playUrl}
                    title={strings.iframeTitle
                      .replace('{title}', selected.title)
                      .replace('{model}', selected.model)}
                    allow="fullscreen; pointer-lock; gamepad; autoplay"
                    sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-popups"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="duel-preview">
                    {selected.coverUrl ? (
                      <img
                        className="duel-cover"
                        src={selected.coverUrl}
                        alt={selected.title}
                        width="1200"
                        height="750"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="duel-placeholder" aria-hidden="true">
                        <span className="duel-placeholder-model">{selected.model}</span>
                        <span className="duel-placeholder-title">{selected.title}</span>
                      </div>
                    )}
                    <div className="player-overlay">
                      {selected.embeddable ? (
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => startPlay(duel.id, selected)}
                        >
                          {strings.playModel.replace('{model}', selected.model)}
                        </button>
                      ) : (
                        <a
                          className="btn btn-primary"
                          href={selected.playUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            setPlayedByDuel((prev) => ({ ...prev, [duel.id]: true }));
                            if (selected.gameId) trackPlay(selected.gameId, 'open_external', lang);
                          }}
                        >
                          {strings.openNewTab}
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="duel-toolbar">
                <div className="duel-toolbar-info">
                  {selected.note ? (
                    <p className="duel-note">{selected.note}</p>
                  ) : (
                    <p className="duel-note">{strings.stageEmptyHint}</p>
                  )}
                </div>
                <div className="duel-toolbar-actions">
                  {isPlaying && (
                    <>
                      <button
                        type="button"
                        className="btn btn-on-dark"
                        onClick={() => toggleFullscreen(duel.id)}
                      >
                        {strings.fullscreen}
                      </button>
                      <button type="button" className="btn btn-on-dark" onClick={stopPlay}>
                        {strings.exit}
                      </button>
                    </>
                  )}
                  {strings.quickVote && strings.quickVoted && (
                    <button
                      type="button"
                      className={`duel-quick-vote${votedId === selected.id ? ' is-voted' : ''}${
                        playedByDuel[duel.id] && !votedId ? ' is-prompted' : ''
                      }`}
                      aria-pressed={votedId === selected.id}
                      onClick={() => castVote(duel.id, selected)}
                    >
                      <span>
                        {(votedId === selected.id ? strings.quickVoted : strings.quickVote).replace(
                          '{model}',
                          selected.model,
                        )}
                      </span>
                      <span className="duel-quick-vote-count mono">{counts[selected.id] ?? 0}</span>
                    </button>
                  )}
                  <a
                    className="btn btn-ghost"
                    href={selected.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setPlayedByDuel((prev) => ({ ...prev, [duel.id]: true }));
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
                </div>
              </div>

              <div className="duel-votes">
                <div className="duel-votes-head">
                  <span className="duel-votes-label">
                    {strings.voteHeading}
                    {playedByDuel[duel.id] && !votedId && strings.afterPlayVoteHint && (
                      <span className="duel-votes-prompt"> · {strings.afterPlayVoteHint}</span>
                    )}
                  </span>
                  <span className="duel-votes-total mono">
                    {strings.totalVotes.replace('{count}', String(totalVotes))}
                  </span>
                </div>
                <div className="duel-vote-rows">
                  {duel.contenders.map((contender) => {
                    const count = counts[contender.id] ?? 0;
                    const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                    const isVoted = votedId === contender.id;
                    return (
                      <div key={contender.id} className="duel-vote-row">
                        <button
                          type="button"
                          className={`duel-vote-btn${isVoted ? ' is-voted' : ''}`}
                          aria-pressed={isVoted}
                          onClick={() => castVote(duel.id, contender)}
                        >
                          <span className="duel-vote-model">{contender.model}</span>
                          <span className="duel-vote-cta">
                            {isVoted ? strings.votedAction : strings.voteAction}
                          </span>
                        </button>
                        <div className="duel-vote-meter" aria-hidden="true">
                          <div className="duel-vote-fill" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="duel-vote-stat mono">
                          {strings.votesUnit
                            .replace('{count}', String(count))
                            .replace('{pct}', String(pct))}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>
        );
      })}
      <span className="visually-hidden" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}
