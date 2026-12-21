import { type RefObject, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import type { ModelFacet, TagFacet } from '../lib/filter-facets';

export interface FilterStrings {
  kindLabel: string;
  all: string;
  game: string;
  demo: string;
  modelsLabel: string;
  allModels: string;
  tagsLabel: string;
  scrollPrev: string;
  scrollNext: string;
  moreShort: string;
  lessShort: string;
  filters: string;
  controlsLabel: string;
  deviceLabel: string;
  mobile: string;
  reset: string;
  sort: string;
  latest: string;
  popular: string;
  rising: string;
  stars: string;
  empty: string;
  clear: string;
  controls: { value: string; label: string }[];
}

export type SortMode = 'latest' | 'popular' | 'rising' | 'stars';

interface FilterState {
  kind: 'game' | 'demo' | 'all';
  model: string;
  tags: string[];
  controls: string[];
  mobileOnly: boolean;
  sort: SortMode;
}

const DEFAULT_STATE: FilterState = {
  kind: 'all',
  model: '',
  tags: [],
  controls: [],
  mobileOnly: false,
  sort: 'latest',
};

const CONTROL_VALUES = ['keyboard', 'mouse', 'touch', 'gamepad'];

/** Chips visible inline in the tag rail before moving overflow into "+ More". */
const TAG_LIMIT = 8;

function readState(
  knownModels: Set<string>,
  knownTags: Set<string>,
  allowedSorts: Set<SortMode>,
): FilterState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  const params = new URLSearchParams(window.location.search);
  const kindParam = params.get('kind');
  const kind =
    kindParam === 'demo' || kindParam === 'game' || kindParam === 'all' ? kindParam : 'all';
  const modelParam = (params.get('model') ?? '').trim();
  const model = knownModels.has(modelParam) ? modelParam : '';
  const tags = (params.get('tag') ?? '')
    .split(',')
    .map((tag) => tag.trim())
    .filter((tag) => tag !== '' && knownTags.has(tag));
  const controls = (params.get('controls') ?? '')
    .split(',')
    .map((control) => control.trim())
    .filter((control) => CONTROL_VALUES.includes(control));
  const sortParam = params.get('sort') as SortMode | null;
  const sort = sortParam && allowedSorts.has(sortParam) ? sortParam : 'latest';
  return {
    kind,
    model,
    tags,
    controls,
    mobileOnly: params.get('mobile') === '1',
    sort,
  };
}

function writeState(state: FilterState) {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams();
  if (state.kind !== DEFAULT_STATE.kind) params.set('kind', state.kind);
  if (state.model !== '') params.set('model', state.model);
  if (state.tags.length > 0) params.set('tag', state.tags.join(','));
  if (state.controls.length > 0) params.set('controls', state.controls.join(','));
  if (state.mobileOnly) params.set('mobile', '1');
  if (state.sort !== DEFAULT_STATE.sort) params.set('sort', state.sort);
  const query = params.toString();
  window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname);
}

function cardNumber(element: HTMLElement, attribute: string): number {
  const value = Number(element.dataset[attribute]);
  return Number.isFinite(value) ? value : -1;
}

const RAIL_EDGE_EPSILON = 2;
const RAIL_FADE_PAD = 48;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Scroll only the horizontal rail so clicked or deep-linked items sit clear of
 * the edge fade masks without scrolling the outer page.
 */
function scrollItemIntoRail(rail: HTMLElement | null, item: HTMLElement, instant = false) {
  if (!rail || rail.scrollWidth <= rail.clientWidth) return;
  const railRect = rail.getBoundingClientRect();
  const itemRect = item.getBoundingClientRect();
  const behavior: ScrollBehavior = instant || prefersReducedMotion() ? 'auto' : 'smooth';
  if (itemRect.left < railRect.left + RAIL_FADE_PAD) {
    rail.scrollBy({ left: itemRect.left - (railRect.left + RAIL_FADE_PAD), behavior });
  } else if (itemRect.right > railRect.right - RAIL_FADE_PAD) {
    rail.scrollBy({ left: itemRect.right - (railRect.right - RAIL_FADE_PAD), behavior });
  }
}

function stepScrollRail(rail: HTMLElement | null, direction: -1 | 1) {
  if (!rail) return;
  const distance = Math.max(160, Math.round(rail.clientWidth * 0.55));
  rail.scrollBy({
    left: direction * distance,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
}

/**
 * Track horizontal rail overflow edges for prev/next buttons and sync fallback
 * fade classes in browsers lacking CSS `animation-timeline: scroll()`.
 */
function useHorizontalRail(
  ref: RefObject<HTMLDivElement | null>,
  depsKey: number,
): { canStart: boolean; canEnd: boolean } {
  const [edges, setEdges] = useState({ canStart: false, canEnd: false });

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;
    let cancelled = false;
    const needsFadeFallback =
      typeof CSS === 'undefined' || !CSS.supports('animation-timeline', 'scroll()');

    const measure = () => {
      if (cancelled) return;
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const canStart = el.scrollLeft > RAIL_EDGE_EPSILON;
      const canEnd = el.scrollLeft < maxScroll - RAIL_EDGE_EPSILON;
      if (needsFadeFallback) {
        el.classList.toggle('more-start', canStart);
        el.classList.toggle('more-end', canEnd);
      }
      setEdges((prev) =>
        prev.canStart === canStart && prev.canEnd === canEnd ? prev : { canStart, canEnd },
      );
    };

    measure();
    el.addEventListener('scroll', measure, { passive: true });
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro) {
      ro.observe(el);
    } else {
      window.addEventListener('resize', measure);
    }
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(measure);
    }

    return () => {
      cancelled = true;
      el.removeEventListener('scroll', measure);
      ro?.disconnect();
      if (!ro) window.removeEventListener('resize', measure);
    };
  }, [ref, depsKey]);

  return edges;
}

function RailArrow({
  direction,
  label,
  onClick,
}: {
  direction: 'prev' | 'next';
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      tabIndex={-1}
      className={`filter-rail-arrow filter-rail-arrow-${direction}`}
      aria-label={label}
      onClick={onClick}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={direction === 'prev' ? 'M9.75 3.5 5.25 8l4.5 4.5' : 'M6.25 3.5 10.75 8l-4.5 4.5'} />
      </svg>
    </button>
  );
}

export default function FilterBar({
  totalCount,
  models,
  tags,
  hasPopular,
  hasRising,
  strings,
}: {
  totalCount: number;
  models: ModelFacet[];
  tags: TagFacet[];
  hasPopular: boolean;
  hasRising: boolean;
  strings: FilterStrings;
}) {
  const [state, setState] = useState<FilterState>(DEFAULT_STATE);
  const [visibleCount, setVisibleCount] = useState(totalCount);
  const [tagsExpanded, setTagsExpanded] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const modelsRailRef = useRef<HTMLDivElement>(null);
  const tagsRailRef = useRef<HTMLDivElement>(null);
  const filtersDrawerId = useId();
  const tagsDrawerId = useId();

  const knownModels = useMemo(() => new Set(models.map((m) => m.id)), [models]);
  const knownTags = useMemo(() => new Set(tags.map((t) => t.id)), [tags]);
  const allowedSorts = useMemo(() => {
    const set = new Set<SortMode>(['latest', 'stars']);
    if (hasPopular) set.add('popular');
    if (hasRising) set.add('rising');
    return set;
  }, [hasPopular, hasRising]);

  const pinnedIds = useMemo(() => {
    const pinned = new Set(tags.slice(0, TAG_LIMIT).map((t) => t.id));
    for (const tag of state.tags) {
      if (knownTags.has(tag)) pinned.add(tag);
    }
    return pinned;
  }, [tags, state.tags, knownTags]);

  const pinnedTags = useMemo(() => tags.filter((t) => pinnedIds.has(t.id)), [tags, pinnedIds]);
  const extraTags = useMemo(() => tags.filter((t) => !pinnedIds.has(t.id)), [tags, pinnedIds]);
  const showTagToggle = extraTags.length > 0;

  const activeSecondaryCount = state.controls.length + (state.mobileOnly ? 1 : 0);
  const hasActiveFilter =
    state.kind !== 'all' ||
    state.model !== '' ||
    state.tags.length > 0 ||
    state.controls.length > 0 ||
    state.mobileOnly ||
    state.sort !== 'latest';

  const apply = useCallback(
    (next: FilterState) => {
      const grid = document.querySelector<HTMLElement>('[data-game-grid]');
      if (!grid) return;
      grid.dataset.sort = next.sort;
      const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-game-card]'));
      const visible: HTMLElement[] = [];

      for (const card of cards) {
        const kind = card.dataset.kind ?? '';
        const model = card.dataset.model ?? '';
        const cardTags = (card.dataset.tags ?? '').split(',').filter(Boolean);
        const cardControls = (card.dataset.controls ?? '').split(',').filter(Boolean);
        const matchesKind = next.kind === 'all' || kind === next.kind;
        const matchesModel = next.model === '' || model === next.model;
        const matchesTags = next.tags.length === 0 || next.tags.some((tag) => cardTags.includes(tag));
        const matchesControls =
          next.controls.length === 0 ||
          next.controls.every((control) => cardControls.includes(control));
        const matchesMobile = !next.mobileOnly || card.dataset.mobile === 'true';
        const visibleCard =
          matchesKind && matchesModel && matchesTags && matchesControls && matchesMobile;
        card.hidden = !visibleCard;
        if (visibleCard) visible.push(card);
      }

      visible.sort((a, b) => {
        if (next.sort === 'popular') {
          const byPopular = cardNumber(b, 'popular') - cardNumber(a, 'popular');
          if (byPopular !== 0) return byPopular;
          const byPlays = cardNumber(b, 'plays') - cardNumber(a, 'plays');
          if (byPlays !== 0) return byPlays;
        } else if (next.sort === 'rising') {
          const byRising = cardNumber(b, 'rising') - cardNumber(a, 'rising');
          if (byRising !== 0) return byRising;
          const byPopular = cardNumber(b, 'popular') - cardNumber(a, 'popular');
          if (byPopular !== 0) return byPopular;
        } else if (next.sort === 'stars') {
          const byStars = cardNumber(b, 'stars') - cardNumber(a, 'stars');
          if (byStars !== 0) return byStars;
        }
        return cardNumber(b, 'date') - cardNumber(a, 'date');
      });
      for (const card of visible) grid.append(card);

      const hasFilteredCriteria =
        next.kind !== 'all' ||
        next.model !== '' ||
        next.tags.length > 0 ||
        next.controls.length > 0 ||
        next.mobileOnly;
      const counter = document.querySelector<HTMLElement>('[data-catalogue-count]');
      if (counter) {
        counter.textContent = hasFilteredCriteria
          ? `${visible.length} / ${totalCount}`
          : String(totalCount);
      }

      setVisibleCount(visible.length);
    },
    [totalCount],
  );

  useEffect(() => {
    const initial = readState(knownModels, knownTags, allowedSorts);
    setState(initial);
    if (initial.controls.length > 0 || initial.mobileOnly) {
      setFiltersOpen(true);
    }
    apply(initial);
    if (initial.model === '') return;
    const rafId = window.requestAnimationFrame(() => {
      const rail = modelsRailRef.current;
      if (!rail) return;
      const target = Array.from(rail.querySelectorAll<HTMLElement>('[data-model-id]')).find(
        (el) => el.dataset.modelId === initial.model,
      );
      if (target) scrollItemIntoRail(rail, target, true);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [knownModels, knownTags, allowedSorts, apply]);

  const modelsRail = useHorizontalRail(modelsRailRef, models.length);
  const tagsRail = useHorizontalRail(tagsRailRef, pinnedTags.length);

  const update = (patch: Partial<FilterState>) => {
    const next = { ...state, ...patch };
    setState(next);
    writeState(next);
    apply(next);
  };

  const toggleTag = (tagId: string) => {
    const selected = state.tags.includes(tagId)
      ? state.tags.filter((value) => value !== tagId)
      : [...state.tags, tagId];
    update({ tags: selected });
  };

  const toggleControl = (control: string) => {
    const selected = state.controls.includes(control)
      ? state.controls.filter((value) => value !== control)
      : [...state.controls, control];
    update({ controls: selected });
  };

  const clear = () => {
    setState(DEFAULT_STATE);
    writeState(DEFAULT_STATE);
    apply(DEFAULT_STATE);
  };

  return (
    <div className="filter-bar">
      <div className="filter-primary">
        <div className="filter-seg" role="group" aria-label={strings.kindLabel}>
          <button
            type="button"
            className="filter-seg-btn"
            aria-pressed={state.kind === 'all'}
            onClick={() => update({ kind: 'all' })}
          >
            {strings.all}
          </button>
          <button
            type="button"
            className="filter-seg-btn"
            aria-pressed={state.kind === 'game'}
            onClick={() => update({ kind: 'game' })}
          >
            {strings.game}
          </button>
          <button
            type="button"
            className="filter-seg-btn"
            aria-pressed={state.kind === 'demo'}
            onClick={() => update({ kind: 'demo' })}
          >
            {strings.demo}
          </button>
        </div>

        <label className="filter-sort">
          <span className="filter-sort-label">{strings.sort}</span>
          <select
            value={state.sort}
            onChange={(event) => {
              const value = event.target.value as SortMode;
              update({ sort: allowedSorts.has(value) ? value : 'latest' });
            }}
          >
            <option value="latest">{strings.latest}</option>
            {hasPopular && <option value="popular">{strings.popular}</option>}
            {hasRising && <option value="rising">{strings.rising}</option>}
            <option value="stars">{strings.stars}</option>
          </select>
        </label>

        <button
          type="button"
          className="chip filter-mobile-chip"
          aria-pressed={state.mobileOnly}
          onClick={() => update({ mobileOnly: !state.mobileOnly })}
        >
          {strings.mobile}
        </button>
      </div>

      {models.length > 0 && (
        <div className="filter-rail-wrap filter-models-wrap">
          {modelsRail.canStart && (
            <RailArrow
              direction="prev"
              label={strings.scrollPrev}
              onClick={() => stepScrollRail(modelsRailRef.current, -1)}
            />
          )}
          <div className="filter-models" ref={modelsRailRef} role="group" aria-label={strings.modelsLabel}>
            <button
              type="button"
              className="filter-model-tab"
              aria-pressed={state.model === ''}
              onClick={(event) => {
                update({ model: '' });
                scrollItemIntoRail(modelsRailRef.current, event.currentTarget);
              }}
            >
              <span>{strings.allModels}</span>
              <span className="filter-tab-count">{totalCount}</span>
            </button>
            {models.map((model) => (
              <button
                key={model.id}
                type="button"
                className="filter-model-tab"
                data-model-id={model.id}
                aria-pressed={state.model === model.id}
                onClick={(event) => {
                  update({ model: state.model === model.id ? '' : model.id });
                  scrollItemIntoRail(modelsRailRef.current, event.currentTarget);
                }}
              >
                <span>{model.label}</span>
                <span className="filter-tab-count">{model.count}</span>
              </button>
            ))}
          </div>
          {modelsRail.canEnd && (
            <RailArrow
              direction="next"
              label={strings.scrollNext}
              onClick={() => stepScrollRail(modelsRailRef.current, 1)}
            />
          )}
        </div>
      )}

      <div className="filter-toolbar">
        {pinnedTags.length > 0 && (
          <div className="filter-rail-wrap filter-tag-rail-wrap">
            {tagsRail.canStart && (
              <RailArrow
                direction="prev"
                label={strings.scrollPrev}
                onClick={() => stepScrollRail(tagsRailRef.current, -1)}
              />
            )}
            <div className="filter-tag-rail" ref={tagsRailRef} role="group" aria-label={strings.tagsLabel}>
              {pinnedTags.map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  className="chip"
                  aria-pressed={state.tags.includes(tag.id)}
                  onClick={(event) => {
                    toggleTag(tag.id);
                    scrollItemIntoRail(tagsRailRef.current, event.currentTarget);
                  }}
                >
                  {tag.label}
                </button>
              ))}
            </div>
            {tagsRail.canEnd && (
              <RailArrow
                direction="next"
                label={strings.scrollNext}
                onClick={() => stepScrollRail(tagsRailRef.current, 1)}
              />
            )}
          </div>
        )}

        <div className="filter-actions">
          {showTagToggle && (
            <button
              type="button"
              className="chip filter-more"
              aria-expanded={tagsExpanded}
              aria-controls={tagsDrawerId}
              onClick={() => setTagsExpanded((value) => !value)}
            >
              {tagsExpanded ? strings.lessShort : strings.moreShort}
            </button>
          )}
          <button
            type="button"
            className="filter-toggle"
            aria-expanded={filtersOpen}
            aria-controls={filtersDrawerId}
            data-active={activeSecondaryCount > 0 ? 'true' : undefined}
            onClick={() => setFiltersOpen((value) => !value)}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 4h12M4.5 8h7M7 12h2" />
            </svg>
            <span>{strings.filters}</span>
            {activeSecondaryCount > 0 && (
              <span className="filter-badge">{activeSecondaryCount}</span>
            )}
          </button>
          {hasActiveFilter && (
            <button type="button" className="filter-reset" onClick={clear}>
              {strings.reset}
            </button>
          )}
        </div>
      </div>

      <div
        id={filtersDrawerId}
        className={filtersOpen ? 'filter-drawer filter-drawer-controls is-open' : 'filter-drawer filter-drawer-controls'}
      >
        <div className="filter-drawer-group" role="group" aria-label={strings.controlsLabel}>
          <span className="filter-drawer-label">{strings.controlsLabel}</span>
          {strings.controls.map((option) => (
            <button
              key={option.value}
              type="button"
              className="chip"
              aria-pressed={state.controls.includes(option.value)}
              onClick={() => toggleControl(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="filter-drawer-group" role="group" aria-label={strings.deviceLabel}>
          <span className="filter-drawer-label">{strings.deviceLabel}</span>
          <button
            type="button"
            className="chip"
            aria-pressed={state.mobileOnly}
            onClick={() => update({ mobileOnly: !state.mobileOnly })}
          >
            {strings.mobile}
          </button>
        </div>
      </div>

      {showTagToggle && (
        <div
          id={tagsDrawerId}
          className={tagsExpanded ? 'filter-drawer filter-drawer-tags is-open' : 'filter-drawer filter-drawer-tags'}
          role="group"
          aria-label={strings.moreShort}
        >
          {extraTags.map((tag) => (
            <button
              key={tag.id}
              type="button"
              className="chip"
              aria-pressed={state.tags.includes(tag.id)}
              onClick={() => toggleTag(tag.id)}
            >
              {tag.label}
            </button>
          ))}
        </div>
      )}

      {visibleCount === 0 && (
        <div className="filter-empty" role="status">
          <p>{strings.empty}</p>
          <button type="button" className="btn btn-ghost" onClick={clear}>
            {strings.clear}
          </button>
        </div>
      )}
    </div>
  );
}
