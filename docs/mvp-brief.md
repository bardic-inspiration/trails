# Trails MVP brief

What the first version of Trails is, who it's for, and how we'll know it
works. See the [v1 contracts](../SPEC.md) for exact behavior.

`status: draft, 2026-12-29` · "trails" is a working name (D-23)

**How settled each point is:** `D-n` is Reif's decision. `R-n` is a
recommendation he hasn't confirmed. *New* is proposed here for the first time.
D and R entries live in [`groundwork/decisions.md`](groundwork/decisions.md).

## The problem and the bet

Every coding agent session starts by rebuilding its picture of the repo:
listing folders, searching, opening files that turn out not to matter. Nothing
carries over to the next session.

Trails records which files agents read and edit. Developers choose which
walks to commit with their code. The next agent sees relevant evidence. The bet is that what
earlier agents opened predicts what the next one needs, and does so better than
git history alone, which only knows what changed.

**Win condition (D-13):** cheaper, without scoring significantly lower.

## Who it's for

Open source projects, from a solo developer up to a small-medium team (D-34),
using Claude Code, Codex or both (D-40). Teams this size build up data slowly, so how soon
Trails becomes useful matters as much as how useful it gets (R-27).

It has to stay out of the way: fast, cheap, easy to use, and soon forgotten
(D-19).

## How it works

| Stage | What happens | Status |
|---|---|---|
| **Record** | Claude Code and Codex hooks record eligible reads and changes, including literal shell operations. Searches aren't logged. Subagents count. No model, no tokens. | D-10, D-14, D-17, D-18; shell scope D-41 |
| **Store** | Each prompt with recorded steps becomes a *walk*: one or more small files under `.trails/`, written when the agent pauses or commits. No code, prompts or transcripts. Developers choose which to commit. | D-6, D-20, D-21, D-42; format R-5, R-7 |
| **Compile** | A local index is refreshed from the walks and Git history at each prompt. It links a file to the ones edited after it was read, over the 20 most recent walks that read it. How often agents use a file and how recently it changed stay separate numbers. | D-8, D-29, D-30; based on R-8, R-10, R-22 |
| **Deliver** | Small facts, in layers: an overview at prompt time, a one-line note when a file is opened (a *blaze*), and a query command for more. | D-16, D-31; rules R-11, R-12 |

It ships as one Rust binary (D-22) with no background process (R-6).

What the agent sees is information, not a contract (D-32): plain numbers with
their sample size, where to look first and never what to skip (R-23), and
nothing at all while the evidence is thin (R-14, R-25). For example:

```
Trails: 14 of the last 17 prompts that read session.ts went on to edit token.ts (changed 3 days ago).
```

## What's in and what's out

| In the MVP | Later |
|---|---|
| `trails init`, Claude Code and Codex hooks, `trails compile` | Other agents |
| `trails import`: build walks from explicit Claude Code or Codex exports | MCP server and skill |
| Blazes and `trails query` (command line, JSON) | Packing old walks |
| Prompt-time overview, built last, behind a switch (D-36) | Cairns (D-37) |
| A git-only version of the same hints, to compare against | Stored prompts (D-38), private prompt store (D-28) |
| Test switches: hints off; history cut off at a commit | Symbols, line-level hints, any UI |

The [specification](../SPEC.md) defines the shared capture and delivery contracts. The
walk format leaves room for prompts, prompt keys and cairns, so none of them
needs a format change later.

**Not goals:** telling agents how to work (D-24), mapping what the code is
(D-5), visualization (D-3), generated markdown (D-15), a model inside Trails
(D-14), large enterprise repos (D-34).

## How we'll know it works

First a [recording check](../spec/recording-check.md): Trails records its own
development (D-43), ttrpg-library and core, to show that real work is captured. Then
three gates, cheapest first (*new* as a sequence). A failure stops the build
until we know why.

1. **Replay, no agent runs.** Start with ttrpg-library (D-39). Use recorded walks and permitted past sessions, and hold out whole tasks.
   From the first files a held-back walk opened, does Trails predict the files it went
   on to edit better than git co-change does? If not, recording reads adds
   nothing, and we find out before building delivery.
2. **Paired runs.** Same repo, model, spec and exit criteria, with and without
   Trails, plus a git-only arm
   ([test design](groundwork/evaluation.md#paired-forks)). Include new-feature
   and refactor tasks, where Trails is most likely to hurt (D-29).
   The decision pools hosts and repos. Results are also reported for each.
3. **Real use.** Install it on outside open source repos and see whether it
   stays installed.

| Measure in gate 2 | Pass |
|---|---|
| Read tokens, and total cost | Lower than without Trails, and lower than git-only |
| Solve rate | No more than 10 points lower (D-35) |
| Share of needed files missed: found late or never (R-24) | No more than 10 points higher (*new*) |
| Time added per file read | Under 10 ms for 95% of reads |

Results are reported per kind of repo as well as together (D-33).

**Why 10 points.** Rerunning the same task flips 9 to 19% of outcomes. At that
noise, confirming a margin takes about this many paired runs
for each comparison, and more if they repeat only a few tasks (one-sided 5%
test, 80% power, no true difference):

| Margin | Paired runs |
|---|---|
| 2 points | 1,400 to 2,900 |
| 5 points | 220 to 470 |
| 10 points | 60 to 120 |

## What to verify

The [specification](../SPEC.md#order-of-building) gives the order, and each
check has a page: [recording](../spec/recording-check.md),
[replay](../spec/replay.md), [paired trials](../spec/trials.md) and
[outside use](../spec/pilot.md). The owner's
[open questions](../SPEC.md#boundaries-and-open-questions) say when each answer
is needed.
