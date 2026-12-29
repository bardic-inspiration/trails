# Open questions

Everything still undecided, in one list. Don't build against these. Each
names where it came from and, where one exists, the recommendation on the
table. When the spec settles one, move the answer into `SPEC.md` and the
decision into `DECISIONS.md`.

## Raised directly with Reif, waiting on him

- **First test repo.** One with real Claude Code history already on disk makes
  `trails import` useful from the start. (Stack research, 2026-12-22.)
- **Repo growth on big teams.** Is ~1.2 MB a year per active developer
  acceptable, or should old raw walks expire after `trails pack`? (2026-12-22.)
- **The final name.** "trails" is the working name (D-23).

## What the report says

Reif: plumbing first, then test (D-11). Still to pin down for the spec:

- **What makes a trail "strong" enough to blaze.** Thresholds, and whether
  strength is shown to the agent as a count, a ratio or a level.
- **How a new prompt matches past walks.** By the files the agent opens (the
  blaze model), by the files or intent tag it passes to the query tool, or by
  words? Without a model, word matching is crude (R-16). Asked 2026-12-18,
  not answered. With prompts committed (D-27), plain keyword matching becomes
  possible (R-19).
- **What turns footprints into a trail:** repetition, recency, or how many
  separate walks agree? (Whiteboard question, 2026-12-18.) R-10 proposes
  support counted in walks and decay by later walks.
- **Prompt-time overview in v1?** D-31 agreed on layered delivery, which
  brings back prompt-time injection that R-16 left out of v1. In v1, or
  slice 2?
- **Recency details** (R-22): how change age is measured (added, last
  changed, or both), how much current-branch walks count, and where the
  region boundaries sit.
- **When Trails stays quiet** (R-25): the minimum walk count before it says
  anything, and whether that is relative to repo size.
- **Line ranges vs symbols** in footsteps and reports. v1 recommends line
  ranges only (R-16).

## Cairns and intent

- **Cairns in v1 at all?** Reif is on the fence (D-26). The middle path
  proposed on 2026-12-23: the store knows a cairn record and one command
  places it, nothing more; testing then shows whether decay ever buries
  something that mattered.
- **Model-written why, or a bare marker?** R-18's record has a capped "why".
  When an agent places a cairn, that is model-written text in the store
  (D-10, D-14). Asked 2026-12-23, not answered.
- **Do commit footers still count?** A cairn is now a tool call (D-25). Do the
  May 2026 `INTENT:` / `SCOPE:` footers, or a `Trail:` trailer, also count as
  cairns, or drop out?
- **Where walk intent labels come from.** R-4 proposes existing text only:
  commit message, branch, task title. Confirm.

## Prompts and trailheads

- **Default for the prompt switch** (D-27): full, keywords or off (R-20)?
- **What groups trailheads** (R-19): destination, branch or issue title,
  prompt keywords, or a mix? Reif asked whether trailheads should be cairns;
  the recommendation is no.
- **Private prompt store** (later version, D-28): where it lives and who holds
  the HMAC key (R-21). v1 only leaves room in the walk format.

## Store and history

- **Who commits walk files, and when.** "With the next ordinary commit, by the
  agent or the developer" is the recommendation. What about walks that end
  with no commit, or on a branch that's thrown away?
- **Moves and renames.** When `auth/` becomes `identity/`, do trails follow
  (git rename detection at compile time)?
- **Deleted code.** D-7 says deletions are trails and history is kept. Does a
  deleted file still appear in blazes or queries, and for how long?
- **Privacy of paths and line ranges.** R-5 keeps code out; prompts are a
  config switch (D-27). Is a record of which files were read, by walk,
  acceptable on public repos?

## Goals not yet designed

Reif's three goals are alignment, drift control and navigation (D-3). The
design serves navigation; for the other two only directions exist
([design sketch](design-sketch.md#the-three-goals-against-the-design)):

- **Drift control:** comparing a walk with trails and cairns during or after
  the work. Is this in v1 scope, or only a test metric?
- **Alignment:** checking footsteps against the walk's intent. Same question.

## Evaluation

- **The margin** for "without scoring significantly lower" (D-13). 2 points
  was suggested.
- **The missed-files limit** (R-24): how many late or missed files are
  acceptable for a given saving in read tokens.
- **Which benchmarks and repos.** Benchmarks with history, paired forks, or
  both; how many specs, repos and repeat runs ([`evaluation.md`](evaluation.md)).
- **How many real walks** before Trails beats a git-only co-change map, and
  whether warm-up runs are worth their token cost.

## Scope and positioning

- **Own project, CAC contribution, or Repowise feature?** (Whiteboard
  question.) D-12 says solve one vector and integrate; integration points are
  not designed.
- **Reading other tools' records** (Entire checkpoints, Agent Trace) as
  inputs: left out of v1 (R-16). Later?
- **Agents after Claude Code.** Codex next (needs shell-command parsing for
  reads), then others. Unverified: whether Codex fires hooks for a built-in
  read tool, whether Cursor's `postToolUse` fires on reads, whether Copilot
  CLI and Cursor accept Claude Code hook payloads unchanged.
