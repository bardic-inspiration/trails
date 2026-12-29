# Design sketch

The system as it stands before the spec, in four stages. This file describes
how the pieces fit; the reasons and the status of each piece live in
[`decisions.md`](decisions.md), and implementation detail in
[`stack.md`](stack.md). Terms are defined in [`vocabulary.md`](vocabulary.md).

One rule runs through all four stages: hand the agent evidence, never process
(D-24). What it hands over is information, not a contract (D-32). The MVP
targets open source projects from a solo developer up to a small-medium team
(D-34).

```
 agent hooks ──► footsteps ──► walk file ──► git ──► compiler ──► index ──► blazes, query
  (capture)      (pending,      (.trails/,    (push,   (walks +     (local     (deliver)
                  local)         committed)    merge)   git log)     SQLite)
```

## 1. Capture

Agent hooks record footsteps as the agent works: reads, edits, creates and
deletes, with path and line range. Searches are not recorded (D-17). Every
agent counts, subagents included; a subagent's footsteps join its parent's
walk (D-18). One prompt opens and closes one walk (D-21). Nothing is written by
a model and the agent never sees the writing (D-10, D-14). Recommended:
Claude Code hooks only for v1, no daemon, no git hooks (R-6).

## 2. Store

When a walk ends, its footsteps are folded into one walk file in the working
tree, where it shows in `git status` and goes in with the next ordinary
commit (D-6, D-20). Recommended: one JSONL file per walk so merges never
conflict (R-7). Transcripts and code are never stored (R-5). Prompts are
stored or not by a config switch (D-27, R-20); a later version may keep them in
a private store behind keys (D-28, R-21).

## 3. Compile

A deterministic compiler reads every walk file plus `git log` and writes a
local index (D-8, R-8). Nothing is erased; fading is computed (D-7, R-3).
Recommended v1 outputs (R-10): heat, read-before-edit links, dead ends,
insertions and deletions from the diff, cairns slowing decay on their targets
(R-18), and a git co-change baseline. Recency counts (D-29): each file gets a
decayed walk count and a change age from git, kept apart (D-30, R-22), with
thresholds set from the repo's own statistics (R-25). Recording is the same in
every repo; only this stage adapts (R-26). Rules are versioned so one history can be recompiled while
testing.

## 4. Deliver

Layered, not one big map (D-31), all reading the same index, none producing
markdown (D-15):

- **Prompt-time overview** (D-31): a few hundred tokens of likely starting
  files and recently changed, little-walked files, keyword matched from the
  prompt. In the MVP, behind a switch (D-36).

- **Blazes** (D-16): when an agent opens a file, the same hook that records the
  read answers with a one- or two-line note if the trail is strong, and says
  nothing otherwise (R-11, R-14). The read is the query.
- **Query tool** (R-12): the agent passes starting points and a token budget
  and gets a ranked list back. CLI first, MCP later.

Proposed signals for all three, as plain numbers with sample sizes (R-23): trailheads, worn paths and overgrowth (R-17, R-19).
Cairns are stubbed in the first version (D-37); later they are placed through a
tool call (D-25) and show up as
blazes (R-18).

## Who provides what

Trails stays narrow (D-12) by leaning on what already exists.

| Who | Provides |
|---|---|
| Trails | Where agents went, where work started, what came along, dead ends |
| Git | Code, diffs, history, commit co-change |
| The agent | Understanding the prompt, choosing starting files, reading, deciding |
| Structure tools (repo maps, Repowise, language servers) | What calls what |
| Curated maps (CAC) | Where context lives, written on purpose; Trails could feed their routes |

## The three goals against the design

Reif named three goals (D-3). The design so far serves the first most
directly; the other two are not designed yet
([open questions](open-questions.md#goals-not-yet-designed)).

- **Efficient navigation:** blazes and the query tool cut the reads before the
  first useful edit. This is what the win condition measures (D-13).
- **Drift control:** proposed on Dec 18: compare a walk's footsteps with the
  trails and cairns, and treat walking against a cairn as the warning sign.
  Drift (diff outside the spec's scope) is also a test metric.
- **Alignment:** proposed on Dec 18: keep each walk next to its intent label,
  so footsteps outside what was asked show up as scope creep.
