# Shell capture

Trails v1 · T8. Both hosts do much of their work through the shell. In nine
sampled Claude Code sessions, nearly every read and no edit used the
dedicated tools (R-28). **Reads** are parsed from the command. **Edits** are
observed by comparing the working tree before and after, because no parser
can tell what a script will write.

Parsing never runs anything. Unclear means skipped and counted by reason.

## Reads

Split a command of at most 16 KiB on `&&`, `||`, `;` and newlines, outside
quotes, and judge each segment in order.

- A leading `cd LITERAL` into an existing folder sets the directory for what
  follows.
- After `;` or a newline a segment always runs, so its reads count even when the
  command as a whole fails.
- After `&&` a segment counts only when the whole command succeeded. A `cd`
  before it does not matter.
- After `||` nothing counts, except that a trailing `|| true` is ignored.
- Stop at `<<`, a function, a loop, a condition, `set`, `exit`, or anything else
  that changes what later segments mean. Reads already found stand. Text inside
  a here-document is never parsed.

| Segment | Records |
|---|---|
| `cat [-n] FILE…`, `nl [-ba] FILE` | Each file, span unknown |
| `head FILE`, `head -N FILE`, `head -n N FILE` | Lines 1–N, N = 10 by default |
| `tail FILE`, `tail -N FILE`, `tail -n N FILE` | Span unknown |
| `sed -n 'A,Bp' FILE…`, `sed -n 'Ap' FILE…`, several ranges with `;` | One range: that span. Several: unknown. |

- Arguments must be literal, plain or quoted. No globs, variables or
  substitutions.
- Allow `2>/dev/null` and `2>&1`.
- Allow a pipe from one of these commands into `head`, `tail`, `sed -n`,
  `nl` or `cat`, with no file of its own. Its span is unknown. A pipe into
  anything else is a search or a transformation and records nothing.
- `rg`, `grep`, `git grep`, `find`, `ls` and other listings never record
  (D-17). Never take paths from output.

A read needs an existing regular file, both when parsed and when the command
finishes, and a command that was not cancelled and is not still running.
All shell reads have `via:"shell"`, so [replay](replay.md) can drop them and
compare.

## Edits

Before a command that is not made up entirely of recognized reads, take a
cheap picture of the tree: HEAD, plus path, size, modification time and content
digest for each file Git reports as changed or untracked. Take it again
afterwards. Each eligible path whose content differs is one step with
`via:"diff"`: absent to present is `create`, present to absent is `delete`,
otherwise `edit`. A move is a delete and a create.

**A failed or interrupted command still counts its edits.** Editing and then
running a test that fails is ordinary work, and the files did change.

Record no edits, and count why, when:

- The command runs `git` with `checkout`, `switch`, `restore`, `reset`, `stash`,
  `clean`, `merge`, `pull`, `rebase`, `cherry-pick` or `revert`. Those move the
  tree and are not work on files. Creating a branch where you stand
  (`git checkout -b NAME`, `git switch -c NAME`) is fine.
- HEAD names a different commit for any reason but new commits, by Git's HEAD
  log. After new commits also check the files they contain, and count one only
  if its content differs from before the command. Committing earlier edits is
  then not a second edit.
- More than 30 files changed. That is a formatter, generator or install, not
  steps on a path.
- Taking the picture went over its limit of 250 ms.

Take the picture with `GIT_OPTIONAL_LOCKS=0`, so the agent's own Git commands
never find the index locked, and list untracked files one by one.

**Work at the same time.** Two commands in one walk that overlap and see the same
change make one step covering both. Across walks, reduce with every session log
in the worktree at hand:

- A file changed by another walk's structured tool in the interval belongs to
  that walk. Remove it from the comparison.
- A file seen changing by commands of two walks belongs to neither. A command
  still running counts as overlapping.
- A command made up only of recognized reads never overlaps.

Digests are keyed with a per-worktree secret and never leave private state.
Digest at most 1 MiB per file and 4 MiB per command. Beyond that, size and time
decide. A background command records nothing, because its end is not observed.

## Coverage comes first

T2 and T3 run this grammar by hand over real, permitted sessions before the
parser is built, and report the share of reads and of edited files it would
catch, with the commonest misses. Extend the table from that evidence. The
[recording check](recording-check.md) sets the bar.

**Author choice. Why:** A comparison took about 9 ms at 3,000 files in a test,
small next to most commands. Without edits there are no links to learn, so
missing them is worse than the cost.
