# Trails MVP brief

What the first version of Trails is, who it's for, and how we'll know it
works. The spec gets written from this.

`status: draft, 2026-12-29` · "trails" is a working name (D-23)

**How settled each point is:** `D-n` is Reif's decision. `R-n` is a
recommendation he hasn't confirmed. *New* is proposed here for the first time.
D and R entries live in [`groundwork/decisions.md`](groundwork/decisions.md).

## The problem and the bet

Every coding agent session starts by rebuilding its picture of the repo:
listing folders, searching, opening files that turn out not to matter. Nothing
carries over to the next session.

Trails records which files agents read and edit, commits that record with the
code, and shows the relevant part to the next agent. The bet is that what
earlier agents opened predicts what the next one needs, and does so better than
git history alone, which only knows what changed.

**Win condition (D-13):** cheaper, without scoring significantly lower.

## Who it's for

Open source projects, from a solo developer up to a small-medium team (D-34),
using Claude Code (R-6). Teams this size build up data slowly, so how soon
Trails becomes useful matters as much as how useful it gets (R-27).

It has to stay out of the way: fast, cheap, easy to use, and soon forgotten
(D-19).

## How it works

| Stage | What happens | Status |
|---|---|---|
| **Record** | Claude Code hooks log each file read, edit, create and delete, including those done through the shell. Searches aren't logged. Subagents count. No model, no tokens. | D-10, D-14, D-17, D-18; hooks R-6, shell R-28 |
| **Store** | Each prompt produces one small file (a *walk*) under `.trails/`, committed with the code. No code or transcripts in it. | D-6, D-20, D-21; format R-5, R-7 |
| **Compile** | A local index is rebuilt from the walks and `git log`. Per file it keeps two numbers apart: how much agents use it, weighted to recent walks, and how recently it changed. It also links files read before an edit to the file edited. | D-8, D-29, D-30; rules R-8, R-10, R-22 |
| **Deliver** | Small facts, in layers: an overview at prompt time, a one-line note when a file is opened (a *blaze*), and a query command for more. | D-16, D-31; rules R-11, R-12 |

It ships as one Rust binary (D-22) with no background process (R-6).

What the agent sees is information, not a contract (D-32): plain numbers with
their sample size, where to look first and never what to skip (R-23), and
nothing at all while the evidence is thin (R-14, R-25). For example:

```
session.ts: 17 walks, changed 3 days ago. 14 of them went on to edit token.ts.
```

## What's in and what's out

| In the MVP | Later |
|---|---|
| `trails init`, the Claude Code hooks, `trails compile` | Codex and other agents |
| `trails import`: build walks from existing Claude Code logs | MCP server and skill |
| Blazes and `trails query` (command line, JSON) | Packing old walks |
| Prompt-time overview, built last, behind a switch (D-36) | Cairns (D-37) |
| A git-only version of the same hints, to compare against | Stored prompts (D-38), private prompt store (D-28) |
| Test switches: hints off; history cut off at a commit | Symbols, any UI |

The base is the [thin first slice](groundwork/stack.md#thin-first-slice). The
walk format leaves room for prompts, prompt keys and cairns, so none of them
needs a format change later.

**Not goals:** telling agents how to work (D-24), mapping what the code is
(D-5), visualization (D-3), generated markdown (D-15), a model inside Trails
(D-14), large enterprise repos (D-34).

## How we'll know it works

Three gates, cheapest first (*new* as a sequence). A failed gate stops the
build until we know why.

1. **Replay, no agent runs.** Start with ttrpg-library (D-39). Import past sessions and hold some back. From the
   first files a held-back walk opened, does Trails predict the files it went
   on to edit better than git co-change does? If not, recording reads adds
   nothing, and we find out before building delivery.
2. **Paired runs.** Same repo, model, spec and exit criteria, with and without
   Trails, plus a git-only arm
   ([test design](groundwork/evaluation.md#paired-forks)). Include new-feature
   and refactor tasks, where Trails is most likely to hurt (D-29).
3. **Real use.** Install it on outside open source repos and see whether it
   stays installed.

| Measure in gate 2 | Pass |
|---|---|
| Read tokens, and total cost | Lower than without Trails, and lower than git-only |
| Solve rate | No more than 10 points lower (D-35) |
| Missed files: needed for the change, found late or never (R-24) | No higher than without Trails |
| Time added per file read | Under 10 ms for 95% of reads |

Results are reported per kind of repo, not as one average (D-33).

**Why 10 points.** Rerunning the same task flips 9 to 19% of outcomes. At that
noise, confirming a margin takes about this many paired runs
for each comparison, and more if they repeat only a few tasks (one-sided 5%
test, 80% power, no true difference):

| Margin | Paired runs |
|---|---|
| 2 points | 1,400 to 2,900 |
| 5 points | 220 to 470 |
| 10 points | 60 to 120 |

## Still open for Reif

1. **Is shell capture in the first version (R-28)?** Suggested: yes. In a
   sample of real sessions, nearly every read and edit went through the shell,
   so hooks on the Read and Edit tools alone would record almost nothing. Cost:
   a parser to build and keep up, and some reads it won't recognize.
2. **The final name** (D-23). Needed before gate 3, not before the spec. After
   that, the folder and command names sit in other people's repos.

## For the spec to resolve

Gaps found while writing this. All *new*, each with a suggested answer.

- **Edit counts can't come from commits (R-9).** A prompt often ends before
  anything is committed, and squash merges drop the commits in between. Take
  them from the working tree before and after each edit, as R-28 does.
- **Most logs for gate 1 are in the cloud.** The ttrpg-library sessions checked
  ran in cloud containers, so their logs aren't on a local disk. The transcripts
  still exist, tool calls included; `trails import` needs a way to get them as files.
- **Prompts don't always end cleanly.** Claude Code's `Stop` hook doesn't run
  after an interrupt or an API error, and its prompt hook also runs when a
  background subagent reports back
  ([hooks reference](https://code.claude.com/docs/en/hooks), read 2026-12-29).
  Close walks on `Interrupt` and `StopFailure` too, and don't count those
  automatic prompts as new ones.
- **Walk files can come from strangers.** On an open source repo they arrive in
  pull requests and feed what agents read. Show only numbers and paths that
  exist in the repo, never free text from a walk file.
- **Cloud sessions start from a fresh clone.** Trails has to be installed and
  the index rebuilt each time, and a walk that isn't committed is lost.
- **"Usually not needed" breaks R-23.** The query output (R-12) and the
  dead-end blaze still tell an agent what to skip. Keep dead ends in the index
  for testing and out of what agents see.

Smaller questions, such as thresholds, renames and deleted files, stay in
[`groundwork/open-questions.md`](groundwork/open-questions.md).
