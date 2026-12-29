# Trails v1

**Design for Claude Code and Codex.** Trails answers a narrow question for an
agent reading a repository. Which other files did people end up changing
after their agents read this one, and what has changed recently?

**Status** · Proposed for implementation. No Trails command ships yet.
The plan is **Trails v1 · Claude Code and Codex**. T numbers identify its
draft sessions, not GitHub issues. This page is the product contract and
index (T1). The [brief](docs/mvp-brief.md) explains the bet. The
[decision log](docs/groundwork/decisions.md) preserves the owner's D numbers.
The owner's v1 scope includes both hosts, conservative shell capture and
reviewable opt-in sharing. Each *Author choice* below and in the linked
contracts is a reversible technical decision by Codex.

## One example

A developer enables both adapters in one checkout. Claude Code reads
`src/session.rs` twice and edits `src/token.rs`. Its subagent's read of
`docs/auth.md` belongs to that prompt. Searching the tree adds nothing.
The developer reviews the resulting walk and commits it with the fix.
A collaborator clones the repo, enables Codex and compiles the shared history.

One walk alone produces silence. Later, across ten eligible walks that read
`src/session.rs`, six subsequently edit `src/token.rs`. The next successful
Codex read can return this line with the tool result.

```text
"src/session.rs" · 10 walks read · "src/token.rs" edited later in 6/10 · changed 2 days ago
```

The age refers to the target. If a new guide changed yesterday and has zero
walks, the optional overview can still surface it. An interrupted prompt, a
branch change or a broken cache must never prevent the developer's next tool
call. A reversed Codex-to-Claude fixture must yield the same counts.

## Runtime graph

```mermaid
flowchart LR
  A[Claude Code] --> C[Adapter and path filter]
  B[Codex] --> C
  L[Explicit local log import] --> C
  C --> P[Private prompt state]
  P --> W[Immutable walk files]
  W -->|review and ordinary commit| G[Git tree]
  G --> I[Compile a snapshot]
  G --> H[Git co-change baseline]
  H --> I
  I --> D[(Local index)]
  D --> Q[Bounded query]
  D --> R[Read blaze]
  D --> O[Optional overview]
  R --> X[Host context if supported]
  O --> X
```

Trails never asks a model to record, rank or summarize. There is no daemon,
outbound request, telemetry, Git hook, automatic staging or generated Markdown
map. Behaviors are observations. No emitted text directs a search, identifies
a dead end, assigns intent or prescribes a process (D-3–10, D-14–18, D-24,
D-32). Data crosses machines only through a developer's ordinary Git actions.

## Contracts by responsibility

| Area | Design | What a user can verify |
|---|---|---|
| CLI | [Process and modes](spec/cli.md) | Disable delivery without changing the experiment |
| Safety | [Paths](spec/paths.md) · [Walk format](spec/walk.md) | Inspect the exact disclosure before sharing |
| Recording | [Lifecycle](spec/lifecycle.md) · [Shell](spec/shell.md) | One prompt, bounded capture, no search results |
| Adapters | [Claude Code](spec/claude.md) · [Codex](spec/codex.md) | Both contribute and consume evidence |
| Backfill | [Hook dispatch and import](spec/import.md) | Recover only supportable events, without duplicates |
| History | [Git snapshots](spec/history.md) · [Ranking](spec/index.md) | Reproduce counts and inspect cold starts |
| Installation | [Setup and diagnostics](spec/setup.md) | Enable either host or both, then remove cleanly |
| Delivery | [Query](spec/query.md) · [Blazes](spec/blazes.md) · [Overview](spec/overview.md) | Compare like-for-like, bounded facts |
| Acceptance | [Replay](spec/replay.md) · [Paired runs](spec/trials.md) · [Outside use](spec/pilot.md) | Demonstrate lower cost without concealing failures |

Each contract owns its examples and tests. In the implementing PR move it to
`docs/`, leave a link at the old path for concurrent lanes and consolidate this
index at closeout. The issue flow owns dependencies. Passing a review cannot
override a failed evidence gate.

## Boundaries and open questions

The target is open source repos from solo to small and medium teams (D-34).
v1 measures drift and late discovery. It does not police alignment. Symbols,
embeddings, other hosts, MCP, UI, other vendors' records, remote log retrieval,
packing, expiration, manual cairns and any prompt store wait. D-28, D-37 and
D-38 reserve space only. There is no legacy published Trails format to migrate.

The permanent name (D-23), trial spend, access to private logs, pilot consent
and the winning overview setting require the owner or evidence at the named
gates. No test assumes consent, a winning result, a registry name or a
hosted feature. Future cairn policy, long-term retention and private prompt
storage have no v1 consumer.
