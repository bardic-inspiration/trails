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
| **Record** | Claude Code hooks log each file read, edit, create and delete. Searches aren't logged. Subagents count. No model, no tokens. | D-10, D-14, D-17, D-18; hooks R-6 |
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
| Prompt-time overview, behind a switch (*choice 2*) | Cairns (*choice 3*) |
| A git-only version of the same hints, to compare against | Stored prompts (*choice 4*), private prompt store (D-28) |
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

1. **Replay, no agent runs.** Import past sessions and hold some back. From the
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
| Solve rate | Within the margin (*choice 1*) |
| Missed files: needed for the change, found late or never (R-24) | No higher than without Trails |
| Time added per file read | Under 10 ms for 95% of reads |

Results are reported per kind of repo, not as one average (D-33).

**The margin sets the bill (*new*).** Rerunning the same task flips 9 to 19% of
outcomes. At that noise, confirming a margin takes about this many paired runs
for each comparison, and more if they repeat only a few tasks (one-sided 5%
test, 80% power, no true difference):

| Margin | Paired runs |
|---|---|
| 2 points | 1,400 to 2,900 |
| 5 points | 220 to 470 |
| 10 points | 60 to 120 |

## Choices for Reif

Most important first. The spec can't settle these on its own.

1. **How much worse is still "not significantly lower"?** Suggested: 10 points
   for the MVP, stated openly, with missed files as the more sensitive warning.
   Tighten it once there's a reason to pay for more runs. The 2 points floated
   earlier is out of reach at this size.
2. **Is the prompt-time overview in?** Suggested: yes, built last and kept only
   if gate 2 favors it. A blaze appears only once a file is open, so without
   the overview nothing points to a new, unread file, which is the case D-29
   worries about. Cost: some tokens on every prompt.
3. **Do cairns ship?** Suggested: no, reserve the record only. The MVP tests
   whether behavior alone is enough, and hand-placed markers would blur the
   answer. Cost: important but rarely visited files can fade until cairns land.
4. **Are prompts stored?** D-27 allows it behind a switch. Suggested: not in
   the MVP. On a public repo a stored prompt is public for good, and storing
   them calls for a secret scan (R-20). The overview can match the prompt's
   words against file paths and commit messages instead. Cost: a rougher match.
5. **Which repo first?** Suggested: a mid-size open source repo whose Claude
   Code logs are still on disk, because gate 1 needs them. Logs from cloud
   sessions may be gone.
6. **The final name.** Needed before gate 3, not before the spec. After that,
   the folder and command names sit in other people's repos.

## For the spec to resolve

Gaps found while writing this. All *new*, each with a suggested answer.

- **Edit counts can't come from commits (R-9).** A prompt often ends before
  anything is committed, and squash merges drop the commits in between. Record
  lines added and removed from the edit itself.
- **Some reads go through the shell.** `cat` and `sed` don't trigger the Read
  hook. Measure how many reads that hides before settling what to capture.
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
