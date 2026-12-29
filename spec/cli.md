# Process and modes

Trails v1 · T1. The developer runs one Rust binary at a Git worktree or a
subdirectory. The name `trails` is provisional. Git and a writable local
filesystem are the only runtime prerequisites.

| Command | Effect |
|---|---|
| `trails init --agent claude\|codex\|both [--apply]` | Preview or enable checkout-local integration |
| `trails doctor [--json]` | Show readiness and dropped-event counts |
| `trails disable --agent claude\|codex\|both [--apply]` | Preview or remove owned registrations |
| `trails hook claude\|codex` | Consume one JSON event on stdin |
| `trails recover [--apply]` | Inspect or seal abandoned pending prompts |
| `trails import --agent claude\|codex --input FILE [--root DIR] [--manifest FILE] [--apply]` | Preview or add walks from an explicit log |
| `trails compile [--rules v1] [--before OID] [--min-support N] [--half-life N]` | Build one snapshot offline |
| `trails query --file PATH … [--budget N] --json` | Read evidence for one or more seeds |

Alternatives separated by `|` take one value. Use argv without interpolation.
`--help` and `--version` work outside Git. Paths for query are literal
repo-relative strings. A CLI request writes its result to stdout, fixed
diagnostic codes and counts to stderr. Exit 0 includes a legitimate empty
result, 2 means usage, 3 unavailable or stale inputs, 4 invalid data or
conflict, 5 I/O failure. Fail before mutation on bad arguments. No network
fallback. Hook failures always return 0 with empty stdout, including unknown
events. Neither permission decisions nor tool mutations are valid responses.

## Controls

Local enablement is necessary for hooks. `TRAILS=on` (default) records and
delivers using walks. `TRAILS=git` records identically and delivers only Git
facts. `TRAILS=off` records but suppresses **all** hints, including query
results. `TRAILS=disabled` bypasses recording and delivery, including pending
writes. Unknown values behave as disabled. Explicit setup, recovery, compile
and import do not run implicitly in any mode. `TRAILS_OVERVIEW=1` requests
the experimental prompt layer only for on/git. Unset means off.
No tracked file may turn recording on or relax these controls.

## Build boundary

Use a single Cargo package with library and CLI, Rust 2024 edition, a pinned
tested stable toolchain with rustfmt and Clippy, committed Cargo.lock and
bundled SQLite. Start with Linux x86-64 and macOS arm64. Gate on
`cargo fmt --check`, `cargo clippy --locked --all-targets -- -D warnings`,
`cargo test --locked` and the existing Node check. Use offline fixtures in
CI. A host account is never a test dependency. Verify release builds on both
platforms before pilot. Keep the lockfile, command router, shared types and
module declarations in the foundation. Define typed boundaries for event
normalization, storage, Git snapshots, ranking and optional context replies.
Unavailable subcommands fail explicitly until implemented. Each later module
owns its own tests and examples.

**Author choice. Why:** One host-neutral contract and one binary make the same
walk usable across tools. Distinct off and disabled modes separate the
experiment from a privacy opt-out. Setup never installs a model or host.
