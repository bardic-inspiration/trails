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
  not answered.
- **What turns footprints into a trail:** repetition, recency, or how many
  separate walks agree? (Whiteboard question, 2026-12-18.) R-10 proposes
  support counted in walks and decay by later walks.
- **Layering.** Reif floated a layered map "so you can narrow in" (D-4). Does
  that become query parameters (scope, budget), or something else?
- **Line ranges vs symbols** in footsteps and reports. v1 recommends line
  ranges only (R-16).

## Cairns and intent

- **Cairn format.** The May 2026 idea was `INTENT:` / `SCOPE:` commit footers;
  the stack research assumed a `Trail:` git trailer (R-10). Which, and what it
  holds?
- **Who places a cairn.** An agent, a person, or both? Must it be
  deliberate (D-2 says "intentional")?
- **Where walk intent labels come from.** R-4 proposes existing text only:
  commit message, branch, task title. Confirm.

## Store and history

- **Who commits walk files, and when.** "With the next ordinary commit, by the
  agent or the developer" is the recommendation. What about walks that end
  with no commit, or on a branch that's thrown away?
- **Moves and renames.** When `auth/` becomes `identity/`, do trails follow
  (git rename detection at compile time)?
- **Deleted code.** D-7 says deletions are trails and history is kept. Does a
  deleted file still appear in blazes or queries, and for how long?
- **Privacy of paths and line ranges.** R-5 keeps prompts and code out. Is a
  record of which files were read, by walk, acceptable on public repos?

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
