# Gate 1 · Held-out replay

Trails v1 · T16. Test whether recorded reads predict later edits better
than Git alone before building live delivery (D-11, D-39). No model runs.

## Inputs

A private development harness `cargo run --locked --example replay -- MANIFEST`
accepts UTF-8 JSON with `v:1`, `repo` (local path), `split` (full OID),
`groups` (array of `{group,host,base,walks}`) and `rules` (compiler option
values). A group is an opaque task/session cluster, host a supported host,
base a verified OID and walks a list of local sanitized walk files. No
transcripts, user identifiers or task text. Validate the same codec and
path rules. Reject duplicate IDs across partitions, inconsistent groups,
missing Git objects and overlap with held-out branches.

Start with `ttrpg-library`. The owner supplies authorized exports or newly
captured walks and an auditable mapping from sessions to pre-task revisions.
If unavailable, report the missing evidence and collect prospectively.
Never invent walks from commits. Include both producers in coverage reports.
Synthetic examples test the harness only.

## Procedure

1. Pre-register split, corpus, exclusions and parameter grid. Use an early
   consecutive training period and later entire held-out tasks. Remove
   groups crossing the boundary. Train only on walks demonstrably available
   before the split, with end before split time and base in the split's
   parent ancestry. Private imports must have independent dated evidence of
   availability. Freeze Git at the same parent, including candidate paths.
   Never read later names, ages, labels or messages into the predictors.
2. For each held-out complete walk with a later edit, take the first **two
   distinct** eligible reads strictly before the first edit (one suffices).
   Freeze those seeds. Rank at most three distinct non-seed targets per arm
   by round-robin seed order using identical budgets and eligibility. The
   outcome is the set of subsequent non-seed edits to files that existed
   at cutoff. Exclude unanswerable cases with counts, including all-new
   targets. Eligible cases with no predictions score zero.
3. Primary metric is mean per-walk recall@3, hits divided by outcome size,
   with a paired difference against Git. Report coverage, precision@3
   (hits/3), distinct groups, cold-start curve by training size, skipped
   operations, and results excluding inferred reads and by host. Emit
   aggregate JSON with `v,split,eligible,groups,excluded,arms,delta,lower95`
   and rules. No paths or session IDs in the public summary.
4. Use the paired cluster procedure below for uncertainty.
   Pass only if the primary lower bound is positive, both hosts have
   eligible cases and neither host's point estimate regresses. Sparse data
   is inconclusive. T19 reports evidence, T20 accepts a pass or keeps the
   gate open for diagnosis and a fresh held-out set. No automation waives it.

**Author choice. Why:** An early prefix models what an agent actually knows.
The same frozen candidates and counted abstentions prevent hindsight and
selective coverage from manufacturing a win.

## Paired cluster procedure

Resample whole task groups with replacement 10,000 times, maintaining pairs and repeats.
For replay recompute the per-walk mean over sampled groups. Sort group IDs
by bytes. For draw j use the first 64 bits, big-endian, of SHA-256 over
ASCII `trails-v1/<replicate>/<j>`, zero-based decimal indices, modulo group
count. Sort replicate means. Use the 500th and 9,500th values (1-based) as
one-sided 95% bounds. Fewer than 20 independent groups per decision stratum
is inconclusive. Precompute needed sample sizes with pilot discordance and
clustering. The brief's 60–120 pairs is a planning estimate, never proof.
