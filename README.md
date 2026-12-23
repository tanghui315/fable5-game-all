English | [简体中文](README.zh-CN.md)

<img src="apps/site/public/logo.svg" width="62" height="40" alt="">

# Stub (票根)

> Repository: `fable5-game-all`
> Live site: <https://stubhall.com>

An **unofficial** community collection of browser games made with AI models, mostly Fable 5.x (Anthropic's). Each entry is playable in place and shows the author, the source repository and how the game was made: prompt, turns, cost and evidence level.

No database and no server. Submission, review, publishing and health checks all happen on GitHub:

- Publishing means merging a candidate PR, and the review trail is public.
- The site is a static Astro build that deploys to Cloudflare Pages on merge.
- A daily health check finds dead links; games that fail twice are hidden from listings and an issue is opened.

The site defaults to English at `/`, with a Chinese mirror under `/zh/`. Every game has an English and a Chinese title and summary, and both locales are indexed by Pagefind.

> **Unofficial**: this site is not affiliated with Anthropic and does not represent Anthropic's views. Every game remains the copyright of its author; this site only links and embeds. The name and logo must not suggest an official product.

<!-- catalog:start -->
## Browse & Featured Games

**389 playable browser games** (**187** built with **Fable 5.2**) by **238** authors — **186** with published generation receipts (prompts, turns, or API cost).

- **Play all games**: [stubhall.com](https://stubhall.com/) ([中文版](https://stubhall.com/zh/))
- **Model duels**: [Same-prompt AI game benchmarks & voting (35 duels)](https://stubhall.com/duels/)
- **Model hubs**: [fable-5.2 (187)](https://stubhall.com/m/fable-5.2/) · [gpt-6.3 (82)](https://stubhall.com/m/gpt-6.3/) · [opus-5.6 (39)](https://stubhall.com/m/opus-5.6/) · [opus-5.5 (33)](https://stubhall.com/m/opus-5.5/) · [gemini-neon-4 (10)](https://stubhall.com/m/gemini-neon-4/) · [deepseek-4.1 (9)](https://stubhall.com/m/deepseek-4.1/) · [sonnet-5.5 (8)](https://stubhall.com/m/sonnet-5.5/) · [gemini-4 (5)](https://stubhall.com/m/gemini-4/) · [gpt-6.2 (5)](https://stubhall.com/m/gpt-6.2/) · [sonnet-5.6 (5)](https://stubhall.com/m/sonnet-5.6/)
- **Benchmarks & receipt maker**: [Generation receipts & 1200×675 card maker (186)](https://stubhall.com/receipts/#maker)
- **Topic hubs**: [3D (235)](https://stubhall.com/t/3d/) · [Three.js (163)](https://stubhall.com/t/threejs/) · [Mobile (131)](https://stubhall.com/t/mobile/) · [Touch (108)](https://stubhall.com/t/touch/) · [Single file (82)](https://stubhall.com/t/single-file/) · [Single-player (80)](https://stubhall.com/t/single-player/) · [WebGL (78)](https://stubhall.com/t/webgl/) · [Model duel (77)](https://stubhall.com/t/model-duel/) · [Arcade (70)](https://stubhall.com/t/arcade/) · [Procedural (70)](https://stubhall.com/t/procedural/) · [One-prompt (64)](https://stubhall.com/t/one-prompt/) · [Atmospheric (54)](https://stubhall.com/t/atmospheric/)
- **Feeds & AI/data endpoints**: [RSS](https://stubhall.com/rss.xml) · [Catalog JSON](https://stubhall.com/catalog.json) · [llms.txt](https://stubhall.com/llms.txt) · [llms-full.txt](https://stubhall.com/llms-full.txt)

| Game | Model | Highlight | Receipt / Source |
| --- | --- | --- | --- |
| [SkyGlide](https://stubhall.com/g/skyglide/) | `gpt-6.3` | A 3D browser wingsuit flying game built with Three.js: leap from Mount Olympus (2,918 m) or Kestrel Pass… | 2★ · [Source](https://github.com/Joji228/SkyGlide) |
| [PulseCore (GPT-6.3 Astra)](https://stubhall.com/g/pulsecore-gpt-6-3/) | `gpt-6.3` | Built from the exact same shared prompt in 18m 19s with zero hand edits by ChatGPT Work (GPT-6.3 Astra… | [Prompt](https://github.com/mitfleg/pulsecore-ai-battle/blob/main/PROMPT.md) · [Source](https://github.com/mitfleg/pulsecore-ai-battle) |
| [Midnight Shift: Tokyo Night Driving](https://stubhall.com/g/midnight-shift/) | `gpt-6.3` | An original Tokyo night-driving and circuit-racing game crafted with OpenAI Codex (GPT-6.2 Astra and GPT-6.3… | 2★ · [Source](https://github.com/zhenzhenliu-propel/midnight-shift) |
| [Vesper — The Drowned Cathedral](https://stubhall.com/g/vesper-drowned-cathedral/) | `gpt-6` | A realtime study of a drowned cathedral — isometric camera, wet-floor reflections and an ink-quill cursor… | 2,860★ · [Prompt](https://github.com/achimala/dream-loop#example) · [Source](https://github.com/achimala/dream-loop) |
| [Mist-Locked Mountain Gate](https://stubhall.com/g/wumen-gate/) | `fable-5.2` | A wuxia encounter at a snowbound mountain gate — three-hit combos, parries, sword flight and a "ten thousand… | 658★ · [Source](https://github.com/op7418/guizang-game-skill) |
| [Cinderwatch](https://stubhall.com/g/cinderwatch/) | `fable-5.2` | A self-playing 3D isometric tower defense in a single HTML file: four upgradeable towers guard a ruined keep's… | 612★ · [Source](https://github.com/kevintngo/cinderwatch) |
| [Claude of Tanks](https://stubhall.com/g/claude-of-tanks/) | `opus-5.5` | A World of Tanks-style 3D armored combat simulator built with Three.js and Vite: 316 vehicles, 33 destructible… | 588★ · [Source](https://github.com/Kevin-Liu-01/Claude-of-Tanks) |
| [Papertrails](https://stubhall.com/g/papertrails/) | `fable-5.2` | An endless papercraft world built with Three.js where trees, roads and village buildings pop up like a… | 428★ · [Source](https://github.com/xikhar/papertrails) |
| [Standing Rain](https://stubhall.com/g/standing-rain/) | `opus-5.6` | An ultra-realistic single-file FPS set on a storm-battered offshore gas rig: hold Q to freeze every raindrop… | 389★ · [Prompt](https://github.com/RezAIT00/agent-demos/blob/main/prompts/standing-rain/prompt.md) · [Source](https://github.com/RezAIT00/agent-demos) |
| [Jungle Trail](https://stubhall.com/g/jungle-trail/) | `opus-5.5` | A first-person walk down a winding jungle trail to overgrown stone ruins and a waterfall in Three.js with zero… | 331★ · [Prompt](https://github.com/StarKnightt/jungle-trail/blob/main/PROMPT.md) · [Source](https://github.com/StarKnightt/jungle-trail) |
<!-- catalog:end -->

## Add a "Play on Stub" badge

If your game is listed on Stub, you can add a self-hosted badge to your repository README or project page linking directly to its playable page:

[![Play on Stub](apps/site/public/badge/play-on-stub.svg)](https://stubhall.com/)

```markdown
[![Play on Stub](https://stubhall.com/badge/play-on-stub.svg)](https://stubhall.com/g/<your-slug>/)
```

Chinese variant: [`play-on-stub-zh.svg`](https://stubhall.com/badge/play-on-stub-zh.svg) (each game page on `stubhall.com` also includes a one-click copy snippet below the receipt).

Want to list a game? [Submit via GitHub Issue](https://github.com/tanghui315/fable5-game-all/issues/new?template=submit-game.yml) or read the [submission guide](https://stubhall.com/submit/).

## Repository layout

```
packages/schema/     zod models (Game / Author / Rejected), validation and JSON Schema
apps/site/           Astro static site, builds to apps/site/dist (Pagefind index, _headers)
apps/crawler/        discovery, enrichment, probing, AI pre-review, PR opening, health checks
data/
  authors/<id>.yaml  authors (reviewed by hand)
  games/<id>.yaml    game entries (reviewed by hand)
  rejected.yaml      rejections, so the same repository is not nominated again
  _state/seen.json   crawler dedupe state (written by the bot)
  _generated/        stars and health status (written by the bot)
media/<game-id>/     covers and previews
.github/workflows/    validate / deploy / discover / submission / healthcheck
.github/ISSUE_TEMPLATE/  submission and takedown forms
docs/design.md       design and data model
docs/admin.md        admin review handbook
```

## Local development

Requires pnpm 9.12.3 and Node 22+.

```bash
pnpm install
pnpm validate              # schema / uniqueness / authors / media size
pnpm validate --online     # also check that play.url is reachable
pnpm readme:sync           # refresh README featured catalog & stats
pnpm --filter site dev     # local site
pnpm --filter site build   # build dist + Pagefind
pnpm --filter crawler build
pnpm --filter crawler test
```

### Crawler commands

```bash
# Enrich a repository or live URL; writes a YAML draft, screenshots and review.md
# (does not write to the repository or use the network for writes)
pnpm --filter crawler crawler enrich https://github.com/wquguru/fable52-fps-repro

# Open a candidate PR (needs GITHUB_REPOSITORY=owner/repo and a token with write access)
GITHUB_REPOSITORY=tanghui315/fable5-game-all \
GITHUB_TOKEN=... BOT_TOKEN=... \
  pnpm --filter crawler crawler enrich <url> --pr

# Daily discovery: inspect the ranking first, then actually open PRs
pnpm --filter crawler crawler discover --limit 10 --dry-run
GITHUB_REPOSITORY=tanghui315/fable5-game-all BOT_TOKEN=... \
  pnpm --filter crawler crawler discover --limit 10

# Review helper: read an X profile, one post, or search posts (no API key;
# FixTweet's public JSON API). `--limit` caps results, `--json` prints raw data.
pnpm --filter crawler crawler x @FiniYang
pnpm --filter crawler crawler x sanguo.finiyang.com
pnpm --filter crawler crawler x https://x.com/FiniYang/status/2121212247515287740

# Health check, writing data/_generated
pnpm --filter crawler crawler health --write

# Reproduce a submission locally
pnpm --filter crawler crawler submission --body /tmp/issue.md --issue 42 --pr
```

`ANTHROPIC_API_KEY` is optional. Without it, AI pre-review falls back to deterministic heuristics (`--no-ai` forces the fallback).

## How publishing works

```
submission issue ──► submission.yml ──► crawler enrich ──► candidate PR
daily GitHub/HN search ──► discover.yml ──────────────────┘   (review.md + YAML + screenshots)
                                                              │
                                              validate.yml ◄──┤ schema / media / live URL
                                                              ▼
                                          admin reviews the PR (edit YAML / merge / close)
                                                              │ merge = published
                                                              ▼
                     push to main / bot push completes ──► deploy.yml ──► Cloudflare Pages
                                                              ▲
                     daily healthcheck ──► data/_generated ───┘
                       (two failures in a row: hide from listings + open an issue)
```

Rejection: add the `rejected` and a `reason:*` label to a PR, then close it. `submission.yml` writes the repository to `data/rejected.yaml`, so it is not nominated again.

## Launch checklist

The steps below assume the repository is `tanghui315/fable5-game-all`. Replace the owner/repo if you fork it.

### 1. Push the repository and enable Actions

```bash
git remote add origin git@github.com:tanghui315/fable5-game-all.git
git push -u origin main
```

In **Settings → Actions → General**:

- Set Workflow permissions to **Read and write**.
- Enable **Allow GitHub Actions to create and approve pull requests** (only used as a fallback when `BOT_TOKEN` is not configured).

### 2. Create labels

The issue templates and the bot depend on these labels. Create them up front (safe to re-run; `--force` updates them):

```bash
gh label create submission --description "Submission issue" --color 0e8a16 --force
gh label create takedown   --description "Removal / correction request" --color b60205 --force
gh label create candidate  --description "Candidate PR opened by the bot" --color fbca04 --force
gh label create rejected   --description "Rejected; closing writes data/rejected.yaml" --color 5319e7 --force
gh label create healthcheck --description "Daily health check failure" --color B60205 --force

for reason in not-a-game no-evidence ip-clone broken malicious duplicate author-optout; do
  gh label create "reason:$reason" --description "Rejection reason: $reason" --color e99695 --force
done
for level in L1 L2 L3; do
  gh label create "evidence:$level" --description "Evidence level $level" --color 1d76db --force
done
gh label create kind:game --description "Game" --color c5def5 --force
gh label create kind:demo --description "Tech demo" --color d4c5f9 --force
```

### 3. Create the Cloudflare Pages project and credentials

```bash
# You can also create it in the Cloudflare dashboard; the production branch must be main
npx wrangler pages project create fable5-game-all --production-branch=main
```

Attach the custom domain `stubhall.com` (when the domain is in the same Cloudflare account, the DNS record is created automatically): Dashboard → Workers & Pages → `fable5-game-all` → Custom domains → Set up a custom domain → enter `stubhall.com`.

You can also deploy from your machine (without GitHub Actions):

```bash
pnpm --filter @fable5/schema build && pnpm --filter site build
cd apps/site && npx wrangler pages deploy dist --project-name=fable5-game-all --branch=main
```

Create a Cloudflare API token (permission: **Account → Cloudflare Pages → Edit**), then:

```bash
gh secret set CLOUDFLARE_API_TOKEN     # paste the Pages Edit token
gh secret set CLOUDFLARE_ACCOUNT_ID    # Account ID from the dashboard
gh secret set BOT_TOKEN                # see the table below
gh secret set GH_SEARCH_TOKEN          # optional, but recommended
gh secret set ANTHROPIC_API_KEY        # optional; without it only heuristics run

# Optional variable; defaults to fable5-game-all
gh variable set CF_PAGES_PROJECT --body fable5-game-all
```

| Secret / variable             | Used by                      | Purpose                                                                                                                                                                                | If missing                                                                                                      |
| ----------------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`        | deploy.yml                   | Deploy to Pages                                                                                                                                                                        | Builds, then fails the job with an explicit error — nothing is published                                        |
| `CLOUDFLARE_ACCOUNT_ID`       | deploy.yml                   | Selects the Cloudflare account                                                                                                                                                         | Same as above                                                                                                   |
| `BOT_TOKEN`                   | submission.yml, discover.yml | Creates branches/PRs as the bot so `pull_request` triggers validate; a fine-grained PAT or GitHub App token with `Contents` + `Pull requests` + `Issues` write on this repository only | Falls back to `GITHUB_TOKEN`: the PR still appears, but CI does not run automatically; trigger validate by hand |
| `GH_SEARCH_TOKEN`             | discover.yml                 | Read-only PAT that gives code/repository search its own quota                                                                                                                          | Falls back to `GITHUB_TOKEN`; search works but shares that quota                                                |
| `ANTHROPIC_API_KEY`           | submission.yml, discover.yml | AI pre-review                                                                                                                                                                          | Deterministic heuristics are used and the PR body says so                                                       |
| `CF_PAGES_PROJECT` (variable) | deploy.yml                   | Pages project name                                                                                                                                                                     | Defaults to `fable5-game-all`                                                                                   |

> Why `BOT_TOKEN`: branches pushed and PRs opened with `GITHUB_TOKEN` do **not** trigger `pull_request` workflows. The bot therefore writes PRs with a bot token. Its direct pushes to `data/` on main still use `GITHUB_TOKEN`, which is why deploy.yml also listens for `workflow_run`.

### 4. Protect main

**Settings → Rules → Rulesets → New branch ruleset** (or classic branch protection):

- Target branch: `main`.
- Enable **Require a pull request before merging** with Required approvals = **1**.
- Enable **Require status checks to pass** and add the `validate data` check from the `validate` workflow.
- Add **GitHub Actions** to the **Bypass list** (bypass mode: Always). The bot must push `data/_generated/`, `data/_state/seen.json` and `data/rejected.yaml` directly. In classic branch protection this is “Allow specified actors to bypass required pull requests → GitHub Actions”.
- Consider keeping `CODEOWNERS` review requirements for `data/` and `media/`.

### 5. End-to-end smoke test

1. Open **Issues → New issue → 投稿游戏** (submit a game), enter a real playable URL and the evidence, and submit.
2. Confirm the issue gets the `submission` label, the **submission** workflow succeeds, and a PR titled `Candidate:` appears. Its body should contain the `review.md` content, screenshots, the evidence level, the external request domains and the `candidate` / `evidence:*` / `kind:*` labels.
3. Confirm **validate** runs automatically on that PR and turns green. If it did not run: Actions → validate → Run workflow, set ref to `refs/pull/<PR number>/merge`.
4. Edit a YAML field in the PR (for example the title or evidence level), confirm validate passes again, and merge.
5. Confirm the linked issue closes automatically, the **deploy** workflow runs, and the game page at `https://stubhall.com/g/<slug>/` is reachable and playable. The Chinese mirror is at `https://stubhall.com/zh/g/<slug>/`.
6. Run **Actions → healthcheck → Run workflow** once. Confirm a bot commit lands in `data/_generated/` and deploy succeeds again through `workflow_run`.
7. (Optional) Test rejection: open a candidate PR, add `rejected` and `reason:no-evidence`, then close it. Confirm the repository appears in `data/rejected.yaml`.

The site is live at <https://stubhall.com>; keep the links in `.github/ISSUE_TEMPLATE/config.yml` pointing at that domain.
