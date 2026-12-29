# Prompt lifecycle and persistence

Trails v1 · T7. Both adapters reduce to open, attach, begin, finish,
detach and close events. A child contributes to its originating prompt, even
if it has its own turn ID. Use the same reducer during import.

## Identity and order

A root key is (host, root session ID, root prompt or turn ID). Compute the
walk ID from the first 16 bytes of SHA-256 over the compact JSON array
`["trails-v1",host,session,promptId]` in UTF-8. These are opaque host-issued
IDs, **never prompt text**. Use lower hex. A proven user submit without a
stable ID may use a random local 128-bit ID, only with unambiguous sequential
boundaries. Mark it partial, exclude it from learning and never match by text.
An imported record without stable identity is skipped and counted.

Use a private SQLite journal `pending.db` under the per-worktree state root.
Key events by walk ID, hashed actor and tool IDs and phase. Store only the
sanitized event, correlation digests, UTC times, sequence, lease and delivery
counters. Unique keys handle retries. Serialize short transactions per
worktree with a 2 ms busy limit in a hook. On contention drop the event and
record a gap if possible. Never hold a lock while the host tool runs.
Concurrent tool intervals form a single batch by transitive overlap.
Sort within each by begin sequence, then tool digest, operation order and
UTF-8 path bytes. For logs without intervals group uncertain overlaps.
Only strictly earlier batches establish direction.

| State and input | Result |
|---|---|
| Idle + verified root submit | Open, remember HEAD or null and start time. A duplicate open is inert. |
| Open + child start | Bind child only with a proven parent mapping. Descendants inherit it. Ignore orphan events, count gaps. |
| Open + pre/post | Match by identity, including original host call ID. Validate path and result. A known failure cancels the receipt. No duplicate footsteps. |
| Open + child stop | Release only that child. Never seal the root. |
| Open + root stop | Seal complete if every receipt and child has settled. Otherwise seal partial. Late events count as lost, never enter a later prompt. |
| Interrupt / failure / session end without stop | Seal interrupted / failed / partial respectively. A later root submit in the same session seals an unclosed predecessor partial. |
| Resume / compaction / duplicate close | Resume by exact key only. No new prompt, replay or second file. |
| Process loss | Preserve pending rows. Explicit recovery previews abandoned keys idle for 24 hours. With `--apply` recheck the lease and seal partial. |

A worktree HEAD change during a prompt retains its original base for an
ordinary descendant commit. A switch to another ref or divergent history
marks the walk partial and requires fresh compilation. Never share active
state across worktrees, sessions or hosts.

## Publishing a walk locally

Freeze the ordered rows in one transaction. Write a private temporary file
in the destination directory, flush it and install atomically without
replacement. Sync the directory, then mark the journal entry sealed and
remove pending rows. After a crash repeat the same operation. Identical
content is success. A conflicting existing ID stays untouched, quarantined
in local diagnostics. Keep only IDs and terminal state for deduplication.
Interrupted, failed and partial walks preserve history but never train v1.

The user or an explicitly authorized agent reviews and stages selected
walks in the next ordinary commit. A read-only walk can wait. Uncommitted
walks can disappear with an abandoned checkout. Never auto-amend, auto-push,
rewrite history, hide diffs, expire walks or attempt to follow the developer
into another worktree.

**Author choice. Why:** Stable keys handle retries, while early sealing with
partial status prevents delayed children from contaminating a new prompt.
