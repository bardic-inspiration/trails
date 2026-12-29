# Repository and privacy boundary

Trails v1 · T4. Every producer and consumer uses the same path policy.
Treat a checkout, event, log, commit message, path and walk as untrusted.

1. Discover the top level and per-worktree absolute Git directory using Git.
   Reject bare repositories, unresolved roots, remote tool targets and
   untrusted ownership. Resolve tool operands relative to the reported tool
   cwd. Inside-root absolute operands may become relative. Never persist an
   absolute path. Untrusted walk paths must already be canonical.
2. Require nonempty case-preserving UTF-8 slash-separated components, total
   at most 1,024 bytes. Reject traversal, empty components, backslashes, drive
   prefixes, control and bidi formatting characters, symlinks in any component,
   submodules, nested repositories, devices and paths outside the root. Use
   anchored no-follow I/O and recheck identity across writes. A delete uses a
   validated preimage. Historical objects use regular blob modes only.
3. Exclude Git metadata, `.trails`, host configuration directories
   (`.claude`, `.codex`, `.agents`), ignored paths, `.env` and `.env.*`,
   `*.pem`, `*.key`, `id_rsa` and `id_ed25519` anywhere, ASCII case-insensitively.
   Only indexed regular files qualify for reads. A new nonignored regular
   file may be recorded by an observed create. Flag it in local review.
   Import requires the file in the declared tree or a verified prior blob.
4. Keep state in `<git-dir>/trails/` per worktree, directories 0700, files
   0600. Refuse links and non-owned state. Only sealed walks can be written
   under `.trails/walks/`. Do not follow checkout-provided executables,
   filters, diff drivers or pagers. Use read-only Git plumbing without lazy
   fetch, external diff, text conversion or replacement objects. Bound paths
   passed to Git with literal path handling.
5. Never store prompts, keywords from prompts, identity metadata, raw
   host IDs, transcripts, commands, outputs, patches or file contents. This
   includes caches, diagnostics, crash reports and temporary files. Inspect
   input in memory only. Derive numeric edits or digests and discard bytes.
   Diagnostics use fixed codes and counts. A path itself can disclose private
   information. Preview this risk before opt-in and before sharing imports.

Hints show **only** validated current tracked regular paths, present on disk
and in the selected tree. Restrict displayed components to ASCII letters,
digits, `_`, `.` and `-`, with `/` separators and a 200-byte total. Quote as
JSON strings even in plain context. No messages, arbitrary fields or rendered
markup. A malicious contributor can still bias counts. Surface the snapshot
and source counts to reviewers. Never confer trust through popularity.

**Author choice. Why:** A narrow display alphabet and tracked-read rule lose
coverage on some projects. They keep agent-facing data bounded and avoid
exposing unrelated local files. Failure to prove eligibility means omission.
