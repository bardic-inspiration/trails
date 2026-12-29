# Gate 2 · Paired trials

Trails v1 · T23. Measure whether agents solve real tasks more cheaply
(D-13, D-33–36). A local scorer accepts sanitized measurements. It never
starts paid runs. T28 requires explicit permission and a spending ceiling.

## Protocol

Use ttrpg-library first and a second distinct open-source profile such as
core. Include fixes, novel features and refactors. Freeze task, hidden tests,
required file sets, model, harness and version, repo snapshot, history,
budgets, pricing, repeat count and stopping rule **before** trials. Blind
judges to condition. Counterbalance order within each task, host and repeat.
Use fresh sessions and isolated disposable copies with identical visible
files. Build private indices from pre-task evidence only. Use the replay
harness to mount read-only frozen evidence for the trial HEAD in each
copy's private Git directory. Trial writes go to a separate private journal
and never the visible tree. This isolation is a harness responsibility,
never a production setting. Give each arm the
same recorder, disallow access to raw training data and do not incorporate
trial walks. Save metrics outside the trial tree. No reuse of prompt caches
or results between arms.

| Arm | Settings |
|---|---|
| Control | `TRAILS=off`, recording only |
| Git | `TRAILS=git`, Git associations and query |
| Walks | `TRAILS=on`, blazes and query |
| Walks with overview | Same plus `TRAILS_OVERVIEW=1` |
| Git with overview | Git plus the same switch to isolate lexical benefit |

Use tuning tasks for threshold sweeps, select the variant there and confirm
against untouched tasks. Prices include cached, input and output tokens and
all children. Count file read tokens including repeated reads and hint tokens
separately, along with total cost, turns and tokens before first edit,
first useful hit, out-of-scope edits, timeouts and blind pass/fail.
A missed file is a pre-existing required file (frozen reference edits or
test prerequisites) never read or first read after the first edit.
Count at most once per task. Absent edits use session end. Validate reads
against independent host traces, including failed tasks. Report capture
coverage and unknowns. A missing cost or unverifiable trace prevents a pass.

## Scorer and decision

`cargo run --locked --example score -- RESULTS.jsonl` reads one record per
arm and repeat. Required keys are `v:1`, opaque `task`, `profile`, `kind`,
`host`, `arm` (off/git/on/on-overview/git-overview), `repeat`,
`read_tokens`, `hint_tokens`, `cost_micros` (USD), `before_tokens`,
`before_turns`, nullable `first_hit_turn`, `missed`, `required`, `drift_files`,
`timeout` and `solved`. Counts are unsigned, flags Boolean. Timeouts fail.
Validate complete unique tuples and consistent denominators. Group repeats
within a task, then average paired differences equally over tasks. Report
arm means, deltas, sample sizes, bounds and pass/fail/inconclusive in JSON
per host and profile, plus task-kind slices. Never pool away a failing host.

Use the [shared cluster procedure](replay.md#paired-cluster-procedure)
for uncertainty.

For each host and required profile against control and matched Git arm,
require negative upper bounds on read-token and total cost differences,
solve-rate lower bound ≥ −0.10 absolute and mean missed-file count no higher.
Require the release latency check below. Keep overview only if it additionally
beats walks alone for cost and reads with the same quality protections.
Otherwise disable/remove it and qualify the plain variant independently.
T29 reports results. T30 pauses on a failed or inconclusive required comparison.
Any changed variant needs fresh confirmation. No retroactive margin changes.

## Overhead

On both target clients measure wall-clock hook overhead over at least 1,000
eligible reads per host on a fixed documented machine with a warm 10,000-walk
index. Include process launch, pre/post and lookup. Compare matched enabled
and no-hook operations, reporting nearest-rank p50, p95, p99, drops and
separate cold startup. Require p95 **under 10 ms** per read on each host.
Do not turn dropped captures into fast successes. Report binary size, bytes
per walk, projected annual growth, hint share and rebuild time separately.

**Author choice. Why:** Clustered repeats and a separate holdout reduce false
confidence. The owner sets the ten-point tolerance. The bounds, sample floor,
profile guard and operational missed-file definition are proposed defaults.
