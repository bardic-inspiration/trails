# Gate 1 · Replay

Trails v1 · T18. Do recorded reads predict later edits better than Git history
alone? If not, recording reads adds nothing and hints are not worth building
(D-11). No model runs.

## Inputs

The corpus is ttrpg-library: walks from the recording check, plus imports the
owner permits. Imported Claude Code walks have no shell edits, so report them
apart.

`cargo run --locked --example replay -- MANIFEST` reads JSON with `v:1`, `repo`,
`split` (a full commit ID), `rules` (compile options) and `groups`, a list of
`{group, host, walks}`. A group is one task or session, and `walks` lists walk
files. No transcripts, identities or task text. The harness gives training walks
to the compiler directly, each treated as having landed at its last `end`.

## Procedure

1. **Fix the plan first:** split, exclusions, options to try, and the groups
   held out. Whole groups go to one side. Drop groups that cross the split.
2. **Train on the past.** Use walks that ended before the split, with Git frozen
   at the split's first parent. A walk imported later still counts by its own
   times, since it would have been there had Trails been running. Tune options
   here only.
3. **Test on the future.** For each held-out walk that edits something, take its
   first two distinct reads before its first edit as seeds, or one if that is
   all. Each arm names up to three other files, taking the seeds' targets in turn as
   [query](query.md) does. The right answers are the files
   the walk edited afterwards that existed at the split and are not seeds.
   Naming nothing scores zero. Walks with no read before their first edit, or no possible right answer, are
   left out and counted.
4. **Score** the share of right answers named (recall at 3) per walk, and the
   difference from Git.

## Pass

The lower 95% bound of the difference is above zero, over at least 20 held-out
groups with both hosts pooled.

Always report each host alone. If one host's own average is below Git's, the
gate is not passed until the owner has seen why. A host with few groups is
reported as unproven and does not block. Too little data overall is
inconclusive: keep recording, then test on groups not yet looked at.

Also report:

- precision, how often each arm says anything, and results by amount of history,
  which shows how long a new repo waits before Trails helps (R-27)
- results without shell reads, without interrupted walks or walks with gaps, and
  without imports
- **edits whose only earlier read was in a previous prompt of the same group.**
  D-21 makes a walk one prompt, so plan-then-build sessions lose these links.
  This is the evidence for keeping or reopening that decision.

The public summary has totals only, no paths or session IDs.

**Author choice. Why:** The question is whether reads carry signal, which does
not depend on the host. Asking each host to prove it alone would double the data
needed. Whether each host *records* well is settled at the recording check.

## Paired cluster procedure

Resample whole groups with replacement 10,000 times, keeping pairs together, and
recompute the mean each time. Sort group IDs by bytes. Draw j of replicate r
picks the group numbered by the first 64 bits, big-endian, of SHA-256 over ASCII
`trails-v1/<r>/<j>`, counting from zero, modulo the number of groups. Sort the
means. The 500th and 9,500th are the one-sided 95% bounds.
