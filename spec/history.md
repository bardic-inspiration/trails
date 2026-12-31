# Git history

Trails v1 · T9. The compiler reads one frozen commit, the **snapshot**. The same
snapshot, options and depth of history give the same result on every machine,
whatever other commits or branches happen to be present locally.

## Reading history

Follow first parents, comparing each commit with its first parent once. Compare
regular files by exact path, applying the [path policy](paths.md). For each file
in the snapshot find:

- **Last changed:** the committer time of the latest commit that changed it.
- **Lifetime start:** the commit that added it most recently. A file deleted and
  added again is a new file. A move is a delete and an add in v1.

In a shallow clone history stops early. Files unchanged in the visible part
have an unknown change time, and their lifetime is taken to reach back past the
boundary. Everything still works on less evidence, and `doctor` says so.

## When a walk counts

A walk counts when its file is in the snapshot's tree. The commit that first
brought a part into first-parent history is where it **landed**. A squash merge
lands every part it contains.

A step is about one particular file: the one at that path in first-parent history
when the walk happened, or, if there was none yet, the next one added there. A
file made on a branch is the second case. The step counts when that is still the
file in the snapshot. So a deleted file drops out, and old steps never attach to
an unrelated new file with the same name, even in a late import.

"When the walk happened" is the earlier of its last `end` and its landing time.

`base` plays no role. It often names a commit that a squash merge threw away,
which other clones do not have.

Order walks by that same time, then by ID. A wrong clock therefore cannot place a walk in the future.

Changes on other branches, uncommitted walks and working-tree edits are not
seen. With no commit there is no evidence.

## Cutoff for experiments

`--before OID` takes a commit on HEAD's first-parent chain and uses its first
parent as the snapshot. Nothing in OID or later is visible, and a walk whose
`end` is not before OID's committer time is left out. Missing history, a shallow
boundary or an ambiguous commit is an error here, because an experiment with
quietly missing evidence is worse than none.

## Git-only arm

The baseline to beat. Each commit after the first that changes 1–30 eligible
files counts as one observation: every file in it changed together with every
other. A commit changing one file adds to that file's total and supports nothing,
just as a walk that only reads does. Larger commits are left out, as very large
walks are. The first commit gives change times but no pairs. The rules, window,
limits and wording are those of the [walk arm](index.md#rules-v1), with commits
in place of walks. It never reads walks and says nothing about reads or order.

**Author choice. Why:** Landing is a fact in shared history, so it survives
squash merges, late commits, imports and fresh clones. Two people compiling the
same commit get the same counts.
