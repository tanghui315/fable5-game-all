# Repository Guidelines (`fable5-game-all` / StubHall)

## Non-Negotiable Content Hard Gate: No China-Political Content

All entries in StubHall must pass this zero-tolerance policy before ingestion and during audits:

- **NEVER ingest** any game or demo involving China-related political content, including:
  - Chinese political figures, parties, or government/regime satire;
  - Sensitive political or historical events, protests, ideology, or censorship/firewall commentary;
  - Geopolitical or military conflict involving China;
  - World maps, globes, country quizzes, or capital lists that treat Taiwan, Hong Kong, or Macau as independent countries or national capitals.
- **Inspect live HTML/JS data before accepting** any world-map, atlas, globe, country-list, or capital-list game (metadata summaries often hide GeoJSON/country arrays).
- **Delete immediately if discovered** — do NOT merely set `status: archived`:
  1. Delete `data/games/<id>.yaml`, `media/<id>/`, and any now-unreferenced `data/authors/<id>.yaml`.
  2. Remove corresponding entries from `data/_generated/health.json`, `data/_generated/repos.json`, and any social queue (e.g. `priorityGames` outside the repo if applicable).
  3. Record open-source GitHub repositories in `data/rejected.yaml` with `reason: policy`.
- Reject PRs violating this rule with `reason:policy`.

See [docs/design.md](docs/design.md) §2.3 and [docs/admin.md](docs/admin.md) for full curation standards.

## Games-Only Curation Rule

Going forward, StubHall only ingests **real playable games** — do NOT add:

- Interactive educational pages, linguistics/science/history explorables, virtual museums, or emulators wrapped in documentation;
- Audio/synth/tuning labs, instrument toys, or visualization-only tools (`kind: demo` tools/labs);
- Text/table/dashboard-heavy interfaces whose cover looks like a web app or study sheet rather than a game, even if they bundle a few mini-quizzes or detective questions.

When inspecting a candidate, judge both mechanics (clear game loop/win-lose state) **and** first-impression cover screenshot before ingesting. Record rejected non-game repos in `data/rejected.yaml` with `reason: not-a-game`.

## Commands & Workspace Conventions

- Schema build: `pnpm --filter @fable5/schema build`
- Crawler build: `pnpm --filter crawler build`
- All tests: `pnpm -r test`
- Sync README counts: `pnpm readme:sync`
- Validate catalog data: `pnpm validate`
- Build static site (always use package filter `site`): `pnpm --filter site build`

## Git & Safety Notes

- Never stage, edit, or delete pre-existing untracked files such as `.claude/`, `apps/crawler/.tmp-check-search.mjs`, or `docs/promo/`.
- Keep `data/_generated/` edits minimal when updating individual entries.
