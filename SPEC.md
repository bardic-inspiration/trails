# Trails v1

The design for the first version, for Claude Code and Codex. When an agent opens
a file, Trails tells it where earlier work went from there and what changed
recently.

**Status:** in review. No Trails command exists yet. The plan is **Trails v1**;
T numbers are its draft sessions, not GitHub issues, and T1 builds this page's
shared foundation. The [brief](docs/mvp-brief.md) explains the bet. The
[decision log](docs/groundwork/decisions.md) holds the owner's decisions (D) and
earlier recommendations (R). An *Author choice* is a technical decision the
agents made and the owner can reverse.

## One example

A developer enables Trails for both agents in one checkout and asks Claude Code
to fix session expiry. Claude reads `src/session.rs`, and its background
subagent reads `docs/auth.md`. It edits `src/token.rs` with a script. Just
before it commits, one small file appears under `.trails/walks/`: two reads and
an edit, no prompt, no code. The search it ran is not in it. The file goes into
that commit and lands on `main` in the squash merge.

One walk says nothing. Later, 10 walks have read `src/session.rs` and 6 of them
went on to edit `src/token.rs`. A teammate's Codex opens `src/session.rs` in a
fresh clone and sees:

```text
Trails: 6 of the last 10 prompts that read src/session.rs went on to edit src/token.rs (changed 2 days ago).
```

Swap the two agents and the counts are the same.

## How it fits together

```mermaid
flowchart LR
  A[Claude Code] --> C[Adapter and path rules]
  B[Codex] --> C
  L[Named log files] --> C
  C --> P[Private session log]
  P -->|every pause and commit| W[Walk files in the tree]
  W -->|ordinary commit| G[Git history]
  G --> I[Index, refreshed at each prompt]
  I --> R[Line on a file read]
  I --> Q[Query]
  I --> O[Optional overview at a prompt]
```

There is no model, daemon, network call, telemetry, Git hook, automatic commit
or generated Markdown (D-10, D-14, D-15, R-6). Trails gives evidence and never
instructions, and never says what to skip (D-24, D-32). Data moves between
machines only through ordinary commits.

## The contracts

| Area | Read | What it settles |
|---|---|---|
| Command line | [Process and modes](spec/cli.md) | Commands, switches, what runs by itself |
| Safety | [Paths and privacy](spec/paths.md) · [Walk format](spec/walk.md) | What is recorded, and what never is |
| Recording | [Lifecycle](spec/lifecycle.md) · [Shell](spec/shell.md) | One prompt, one walk, whatever happens in between |
| Hosts | [Claude Code](spec/claude.md) · [Codex](spec/codex.md) | How each host's events map |
| Setup | [Setup](spec/setup.md) · [Import](spec/import.md) | Turning it on, cloud sessions, past sessions |
| Evidence | [Git history](spec/history.md) · [Index and ranking](spec/index.md) | When a walk counts, and when a link is shown |
| Delivery | [Blazes](spec/blazes.md) · [Query](spec/query.md) · [Overview](spec/overview.md) | What an agent sees |
| Proof | [Recording check](spec/recording-check.md) · [Replay](spec/replay.md) · [Paired trials](spec/trials.md) · [Outside use](spec/pilot.md) | When to stop |

Each contract owns its examples and tests. The PR that builds one moves it to
`docs/` and leaves a link at the old path while other lanes still need it.

## Order of building

1. **Record.** Build capture and setup, with no hints.
2. **Recording check.** Trails, ttrpg-library and core record real work by both
   agents.
3. **Gate 1, replay.** Do reads predict edits better than Git alone?
4. **Deliver.** Build hints, and turn them on in this repo first (D-43).
5. **Gate 2, paired trials.** Is it cheaper and no worse?
6. **Gate 3, outside use.** Do strangers keep it?

A failed step stops the build until the owner knows why. A review cannot
override it.

## Boundaries and open questions

v1 is for open source repos from one developer to a small-medium team (D-34). It
serves navigation. Drift is measured in the trials and not policed. Left for
later: symbols, line-level hints, other hosts, MCP, a skill, any UI, other tools'
records, packing or expiring old walks, following renames, cairns (D-37), stored
prompts (D-38) and a private prompt store (D-28).

Open, for the owner:

| Question | Needed by | Recommendation until answered |
|---|---|---|
| May cloud agents push walks before a person has looked at them? | Turning recording on (T15) | Yes for these three repos. Review happens in the pull request. |
| Are the [recording check bars](spec/recording-check.md#pass) right? | T15 | As written |
| Which past sessions may be imported for replay? | T21 | None assumed |
| Is one prompt the right unit (D-21), if plans and edits usually fall in different prompts? | Gate 1, which measures it | Keep D-21 |
| How much may the trials cost? | T31 | Nothing runs without an answer |
| What is the permanent name (D-23)? | Gate 3 | `trails` |

Open, for T2 and T3 to answer from running clients: which events hosted Codex and
Claude cloud sessions deliver, how Codex marks a turn no person typed, whether a
hook may leave a refresh running, and what share of real shell work the
[grammar](spec/shell.md) catches.
