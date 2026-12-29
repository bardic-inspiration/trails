# Conservative shell capture

Trails v1 · T8. One shared parser serves both hosts and imports. The owner
includes shell access in v1. Count only an identifiable file operation.
No command is ever executed by the parser.

## Accepted grammar

Parse at most 16 KiB of POSIX command text as one simple foreground command
with at most 16 operands. Require literal arguments, allowing ordinary quoted
paths and `--` where the command supports it. Use the verified tool cwd.
Reject pipelines, command lists, substitutions, expansions, globs, aliases
known to be present, shell functions, wrappers, here documents, arbitrary
scripts, network tools and unknown flags. Skip the entire ambiguous command.
Never inspect output for path names. `rg`, `grep`, `find`, `ls`, `git grep`
and directory scans yield nothing even when their output includes source.

| Literal form | Evidence |
|---|---|
| `cat [--] FILE…` | A full read per eligible file, unknown range |
| `head -n N FILE`, `tail -n N FILE` | Positive decimal N. Head requests lines 1–N. Tail range unknown. |
| `sed -n 'A,Bp' FILE` or `sed -n 'Ap' FILE` | Positive inclusive decimal bounds A ≤ B |
| `printf LITERAL [LITERAL…] > FILE` or `>> FILE` | Destination create or edit only. Discard data. |
| `cp SRC DST`, `mv SRC DST`, `rm [--] FILE`, `touch FILE` | Only named regular operands. Copy does not mean the model read the source. Move is delete plus destination. Ignore mtime-only changes. |

Read operands must be verified existing, readable, regular and eligible.
Record the requested range as inferred when the actual span is unavailable.
A reported nonzero exit, failed tool, cancellation or background execution
yields nothing. Without structured process status, a synchronous post with
a proven eligible literal read can only be inferred. Never parse apparent
status from tool output. No verified completion means no read. Report
inferred share and rerun replay without inferred reads as a sensitivity test.

## Write receipts

At pre-use take existence, identity, size and a keyed digest of each declared
target, bounded to 1 MiB per file and 4 MiB per call. At post-use compare
again. Use ephemeral per-worktree secret material for local receipts only.
Pre/post absence→presence means create, presence→absence means delete,
different contents mean edit. Reject concurrent writers to one target,
unresolved identity changes, unbounded operations and unsupported paths.
No whole-tree diff. Known concurrent ambiguity or missing success evidence
drops the edit. On shells whose post lacks exit status, a verified changed
target proves the effect, not the command's exit code.

Use verified structured hunks for added and removed line counts. Count
non-context lines on each side excluding headers and EOF markers. For a
complete text create/delete count lines including an unterminated final line.
Otherwise use null counts. Never save before/after content or infer these
numbers from two commits. Binary changes have no range or counts.

**Author choice. Why:** These forms cover common reads without guessing what
an arbitrary program opened. For example `sed -n '4,9p' src/a.rs` counts,
`rg needle | head` and `cat "$file"` do not. The omissions are measurable.
