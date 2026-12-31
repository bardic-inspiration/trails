# Gate 2 · Paired trials

Trails v1 · T26. Do agents finish real tasks for less, without doing worse
(D-13)? Runs cost money and start only after the owner approves a ceiling.

## Setup

Use ttrpg-library, and core as a second, different repo (D-33, D-39). Each needs
recorded walks first: at least 20 files with a link that would be shown, or its
walk arms would only measure silence. Tasks
include fixes, new features and refactors (D-29). Each has a starting commit,
hidden tests, and a list of files its change needs. Fix the tasks, model, client
version, options, repeats and stopping rule before running.

| Arm | Checkout | Mode |
|---|---|---|
| Control | No `.trails` folder | `off` |
| Git | No `.trails` folder | `git` |
| Walks | Walks from before the task, committed as a team would have them | `on` |
| Walks and overview | The same | `on`, `TRAILS_OVERVIEW=1` |

Walk arms use an ordinary checkout and an ordinary compile, so the trial
includes whatever clutter walk files cause. Walks come only from before the
task's starting commit. Every arm records, and trial walks are thrown away. Use
a fresh session and copy each time, mix the order of arms, and hide the arm from
anyone judging. No arm can reach another's data or later history.

## Two rounds

1. **Tuning.** About 10 tasks, four arms, both hosts, once each: about 80 runs.
   Learn how much results vary, then settle options. Keep the overview only if
   it beats plain walks on both average cost and read tokens, with no more
   failures or missed files. Ten tasks is thin evidence for that choice. The
   next round tests whichever variant was chosen.
2. **Confirmation.** New tasks and three arms: control, Git, and the chosen
   variant. Round 1 sets the size. Expect 60–120 matched sets, so 180–360 runs.
   Use at least 30 tasks.

## Pass

Compare matched runs, pooled over hosts and repos, resampling whole tasks with
the [cluster procedure](replay.md#paired-cluster-procedure).

| Measure | Compared with | Bar, at 95% confidence |
|---|---|---|
| Total cost | Control, and Git | Lower |
| Read tokens | Control, and Git | Lower |
| Solve rate | Control | No more than 10 points lower (D-35) |
| Share of needed files missed | Control | No more than 10 points higher |

Then look at each host and each repo alone (D-33). Trails is claimed to work for
one only if its own averages are cheaper than control and no more than 10 points
worse on solve rate. One that fails goes to the owner and is not hidden in the
total.

Failed or inconclusive stops the build. Limits do not change after results are
seen. A changed variant needs new tasks.

**Cost** covers cached, input and output tokens, subagents and hints. **Read
tokens** include repeated reads. A **missed** file is a needed file that existed
at the start and was never read, or first read after the first edit. Check reads
against the host's own log, failed runs included. **Before** figures cover the run up to its first edit. **First hit** is the turn
that first reads a needed file. **Outside files** are changed files that neither
the task's list nor its reference change contains, which is the drift measure. A
timeout is a failure. A run
without a full cost or log is run again in every arm, and counted.

## Scorer

`cargo run --locked --example score -- RESULTS.jsonl` reads one record per run
and starts nothing. Keys are `v:1`, `round`, `task`, `repo`, `kind`, `host`,
`arm` (`control`, `git`, `walks`, `walks-overview`), `repeat`, `read_tokens`,
`hint_tokens`, `cost_micros` (USD), `before_tokens`, `before_turns`,
`first_hit_turn` (or null), `missed`, `required`, `outside_files`, `timeout` and
`solved`. It checks that sets are complete and prints averages, differences,
bounds and pass, fail or inconclusive, overall and per host, repo and kind.

**Author choice. Why:** Requiring every host and repo to pass alone would take
1,200–2,400 runs. With no real change, a rule of "missed files no higher" on
averages would fail about half the time on each comparison. Pooling the
decision, and reporting every slice, keeps the test affordable and the
weaknesses visible.
