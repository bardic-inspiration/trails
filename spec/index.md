# Index and ranking

Trails v1 · T16. The index is a local SQLite file at
`<git-dir>/trails/index.db`. It is disposable, never committed, and never read
from the working tree.

## Contents

| Table | Holds |
|---|---|
| `meta` | Schema, rules, snapshot, options, cutoff time if any, counts of skipped inputs by reason |
| `files` | Path, last-changed time, walks touching it, commits of 1–30 files changing it |
| `edges` | `walk` or `git`, seed, target, support, total, rank |
| `starts` | Path, and how many recent walks had it among their first three reads |
| `terms` | Lowercase words from paths and recent commit subjects, and their paths |

Join a walk's parts by ID before counting, so a walk counts once however many
parts it has. A missing part only hides evidence. Skip walks touching more than
128 files, and count them.

Build in a private file, check it, then swap it in under a single-writer lock.
Keep the old index if anything fails. A build may reuse earlier results only if
the outcome equals a full build, which a test compares.

## Freshness

An index is **usable** while its snapshot is HEAD or an ancestor of HEAD, so
evidence survives new commits. After a switch to a line of history that does
not contain the snapshot, it is not.

At each human prompt, compare the snapshot with HEAD. If they differ or there is
no index, start one background refresh and carry on. The refresh is a single
process that takes the writer lock or exits, runs at most 60 seconds, and ends.

That check records whether the index is usable, so a read hook never starts
Git. A refresh or `compile` updates the record when it finishes, so hints begin
during the first prompt and not at the second. `init --apply` builds the index
before it returns.

A refresh reuses the options the index was built with. It never replaces an index
built with `--before`, so an experiment cannot see later history. A target must
still exist on disk when it is shown.

Hooks are silent without a usable index. `query` exits 3.

The compiler here owns the refresh. The delivery session (T25) starts it from
the prompt hook. T2 and T3 check that each host lets a hook leave a child
running. If one does not, refresh in the stop hook, inside its
[time limit](setup.md#what-init-does).

## Rules v1

For seed A, take the **20 most recent walks that read A**, its window. For
another file B:

- **Total** is the number of walks in the window.
- **Support** is how many of them edited, created or deleted B after a read of A
  finished. Reading A again does not add support. Neither does a read that came
  after the edit or overlapped it.
- **Show B** when total ≥ 5, support ≥ 3, and support is at least half of total.
- **Rank** by support, highest first, then by the most recent supporting walk,
  then by path bytes.

The hint states exactly these two numbers. As new walks arrive old ones leave
the window, so a link fades when work moves elsewhere and never because time
passed (D-29, R-3). An idle repo keeps its trails.

`--window` (5–200), `--min-walks` and `--min-support` change the defaults for
experiments. The defaults are starting values, not measured ones. Gate 1 tunes
them on training data only.

**Author choice. Why:** A window is easier to explain and check than decaying
weights, and it lets recent work overturn an old habit. With lifetime totals, a
file read 50 times before a refactor would need about 50 more walks before a new
link could show.
