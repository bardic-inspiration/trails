# Git snapshots and baseline

Trails v1 · T9. The compiler reads a frozen history. Pin the commit, tree,
Git object format, rules and parameters before selecting evidence. Use UTC
committer seconds from the snapshot as the reference clock. Results never
depend on today's date, checkout mtime, branch name or traversal races.

## Two snapshot modes

- Ordinary `compile` reads the HEAD tree, including committed walk blobs
  present there. Changes on other branches, pending walks, staged changes,
  untracked imports and unstaged modifications are invisible. After review,
  commit new walks and recompile. No HEAD means no evidence.
- `--before OID` requires a full locally available commit on HEAD's
  first-parent chain. Use its **first parent** as the snapshot, excluding
  OID and everything later. A root yields an empty snapshot. Missing
  history, a shallow boundary or an ambiguous/unreachable cutoff fails
  closed. A walk is available only when its blob is in that snapshot,
  it ended strictly before the cutoff's committer time and its known base
  is an ancestor of the snapshot. Unknown bases are excluded in this mode.
  Never backdate a late import. Private replay uses a separately partitioned
  training corpus and never installs a runtime index.

Traverse first parents newest first, with each merge compared to its first
parent once. Compare regular blobs by literal path, never consult a worktree
diff. A root establishes change ages but supplies no co-change pairs.
Ignore walk and configuration paths per the path policy. A path's age is
max(0, snapshot time − last changing commit time) divided by 86,400, rounded
down. Missing history means unknown. A delete ends an identity. A re-add
starts a new one. Retain past steps on disk but suppress links across this
boundary. Treat moves as delete/create in v1. Filter historical walk paths
by existence in the same lifetime at the walk's verified base except creates. With no
verifiable base, retain for inspection only. For a create, require absence at base and exactly one addition with
no later deletion before the selected snapshot. Unresolvable squash bases
are reported as excluded. Never silently retarget to the squash commit.

## Git-only arm

For each non-root commit with 2–30 eligible changed regular paths, count
one observation for each member and one directed pair in each direction
for every distinct pair. Count changes at the time of that commit, then
resolve live identities at the snapshot. A deletion contributes to history
but cannot be suggested. Example: two changes to {a,b}, one to {a,c}
give b support 2/3 from a. Use the same thresholds, age, caps, sorting
and presentation as walks, with commits as the unit of decay. Do not read
walks to choose Git parameters or candidates. Git mode labels every count
as commits. It makes no claim about reads or order.

**Author choice. Why:** First-parent deltas avoid merge double counting.
Literal lifetimes sacrifice some rename recall for predictable replay.
Use independent source histories in paired trials so a control cannot
discover walk files by exploring the checkout.
