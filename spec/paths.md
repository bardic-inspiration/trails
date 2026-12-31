# Repository and privacy boundary

Trails v1 · T4. Every producer and consumer uses this policy. Checkouts,
events, logs, commit messages, paths and walks are all untrusted input.

## Which paths count

1. **Inside the repo.** Resolve a tool's path against its reported working
   directory, then make it relative to the worktree root. Reject anything
   outside the root, bare repositories, submodules, nested repositories and
   remote tool targets. Never store an absolute path.
2. **Well formed.** Nonempty UTF-8 components separated by `/`, case kept, at
   most 1,024 bytes. Reject traversal, backslashes, drive prefixes, control
   and bidirectional formatting characters.
3. **A regular file.** Reject symlinks in any component, and devices. Open
   without following links.
4. **Not private.** Exclude, ignoring ASCII case, `.git`, `.trails`, `.claude`,
   `.codex`, `.agents`, `.env`, `.env.*`, `*.pem`, `*.key`, `id_rsa` and
   `id_ed25519` at any depth. Exclude ignored files.
5. **Known to Git.** The file is tracked now, or was tracked at any HEAD in the
   session's log, or was created by a walk logged in this worktree. A create
   needs only a nonignored file. So a file made in one prompt and edited in the
   next counts, and so does one left behind on another branch.

Rules 1–4 are checked in the hook without starting Git, except for ignored
files. That check and rule 5 run when a walk is [sealed](lifecycle.md#sealing),
where a few Git calls cover every path. Until then a candidate path waits only
in private state, and a rejected one is erased from the log at sealing. Failure to prove eligibility means the path is left out.

## Where data lives

- Private state is `<git-dir>/trails/`, per worktree, directories 0700 and
  files 0600. Refuse links and files owned by someone else.
- Sealed walks go to `.trails/walks/` in the working tree (D-20). Nothing else
  Trails writes there except the two small files `init` adds.
- Run Git read-only, with no lazy fetch, external diff, text conversion,
  replacement objects or repository-supplied programs. Pass paths literally.

## What is never stored

Prompts or words from them, transcripts, commands, tool output, file contents,
patches, user identity and raw host IDs. This covers caches, diagnostics, crash
reports and temporary files. Read input in memory, keep the derived fact, drop
the rest.

A walk still discloses which files were opened, when, and for how long. Setup
says so before enabling, and again before an import is shared.

## What agents see

Hints name only files that are tracked in the index's snapshot and present on
disk. Displayed paths are limited to ASCII letters, digits and
`_ . - / + @ $ ~ = [ ] ( )`, at most 200 bytes. Those cover common framework
routes such as `[id]` and `(group)`. No spaces, so a path cannot form a
sentence. No commit messages, no text from walks, no markup.

A contributor who commits false walks can still bias counts. Walk files are
ordinary reviewed files, and a count is never described as trust.

**Author choice. Why:** Checking Git once per walk instead of once per read is
what keeps a read hook inside its time budget.
