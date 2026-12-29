# Local index and ranking

Trails v1 · T12. Compile once outside the read hook. The SQLite index is
disposable and local to the worktree. It contains no raw host data.

## Inputs and storage

Validate the selected Git tree and stream each distinct walk through the
codec, using both hosts and both provenances. Include complete trusted-shape
records with verifiable bases only. Count exclusions by reason. Order by
`(end,id)` ascending. Keep bootstrapped imports and live records separable
for evaluation. Repeated observations within one walk cannot buy support.

Store `meta(schema, rules, head, snapshot, before, tree, params, inputs)`,
`files(path, age_days, walks, reads, edits, heat, added, removed, unknown_edits)`,
`edges(kind, seed, target, support, total, weight)`, `starts(path, count)`
and rejection counters. For Git mode also store distinct per-path commit
counts, including zero, so the overview never uses walk popularity. `inputs` fingerprints the ordered accepted blob
IDs and exclusions. Store both walk and Git rows with distinct kind keys.
Store Git path recency independently of walks. No message or prompt text.
Use indexed (kind, seed) lookups. Check schema and integrity before swapping
the completed private file into `<git-dir>/trails/index.db` atomically under
a single-writer lock. Preserve the prior good cache on failure. Never use
a database shipped in the worktree.

Recheck HEAD before publication and on each lookup. A changed HEAD, missing
index, corruption, unsupported version or locked reader yields silence in
hooks and code 3 for explicit query, with a diagnostic to recompile. For a
cutoff cache verify both the build HEAD and selected snapshot. Only already
committed evidence is active. A fresh clone needs local setup and compile.
Identical snapshots and options yield byte-identical JSON, regardless of
SQLite row order. Cache bytes need not match.

## Rules v1

For an observation with `k` newer eligible observations, weight is
`w = floor(1,000,000 / 2^floor(k/H))`, or zero after 19 halvings.
Default `H=100`, configurable `--half-life 1..100000`. Use checked 64-bit
integer sums and wide products for comparisons. Age never enters heat.

- `walks` counts distinct prompts touching the path. `reads` and `edits`
  count prompts with at least one respective action. Create/delete count
  as edits. Sum known line counts separately, and count unknown edits.
  Heat adds `w` for a read and `2w` for an edit at most once each per walk.
  Track each of the first three distinct reads once in `starts`.
- For seed A, denominator N is all eligible walks reading A, including
  read-only walks. Support S(A,B) is the number with any edit of B in a
  strictly later batch than a read of A, A ≠ B. Weight W is the sum of w
  for those walks. A read after the edit and a same-batch edit add no
  support. Exclude walks with over 128 distinct paths from the entire
  training set to bound pair expansion. Count them separately.
- Default minimum support M=3 (`--min-support 1..1000`). Require N ≥ 5,
  S ≥ M, 2S ≥ N and W ≥ 1,000,000. Rank per seed by W descending, S
  descending, then target UTF-8 bytes ascending. A repeated read in one
  prompt cannot rescue a 2/5 edge. A 3/5 edge from three recent prompts
  qualifies. Git substitutes eligible commits for walks in these rules.
  These initial thresholds are experiment settings, not measured optima.

**Author choice. Why:** Integer decay is reproducible across platforms and
idle years cost no weight. Raw fractions explain the sample. Profile-specific
tuning uses training data only. No branch boost or adaptive tuning at lookup.
