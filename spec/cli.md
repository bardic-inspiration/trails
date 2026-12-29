# Process and modes

Trails v1 · T1. One Rust binary, run at a Git worktree or any folder inside
it. The name `trails` is provisional (D-23). It needs Git and a writable local
filesystem, nothing else.

| Command | Effect |
|---|---|
| `trails init --agent claude\|codex\|both [--apply]` | Preview or enable this checkout |
| `trails disable --agent claude\|codex\|both [--apply]` | Preview or remove what `init` added |
| `trails doctor [--json]` | Show what is working, what is not, and dropped-event counts |
| `trails hook claude\|codex` | Handle one host event from stdin |
| `trails import --agent claude\|codex --input FILE… [--root DIR] [--apply]` | Preview or add walks from explicit logs |
| `trails compile [--rules v1] [--before OID] [--window N] [--min-walks N] [--min-support N]` | Build the index now |
| `trails query --file PATH… [--budget N] --json` | Read evidence for one or more files |

Paths given to `query` are literal and repo-relative. `--input` and `--file`
repeat. `--help` and `--version` work outside Git. Results go to stdout;
diagnostics, as fixed codes and counts, go to stderr.

| Exit | Meaning |
|---|---|
| 0 | Done, including a legitimately empty result |
| 2 | Wrong usage |
| 3 | Needed input is unavailable, such as no usable index |
| 4 | Invalid data or a conflict |
| 5 | I/O failure |

Bad arguments fail before anything is written. `trails hook` always exits 0. On
any failure, or an event it does not know, it prints nothing. It never returns
a permission decision or changes a tool call.

## Modes

Hooks do nothing until this checkout is enabled ([setup](setup.md)).
`TRAILS` then selects what happens:

| `TRAILS` | Records | Hints and query |
|---|---|---|
| `on`, or unset | Yes | From walks |
| `git` | Yes | From Git co-change only |
| `off` | Yes | None |
| `disabled`, or any other value | No | None |

`off` is the experiment's control. `disabled` is the privacy switch.
`TRAILS_OVERVIEW=1` adds the [prompt overview](overview.md) in `on` and `git`.
No tracked file can turn recording on.

## What runs by itself

Once enabled, hooks record events, seal walk files and refresh the index with
no command from the developer (D-19). A refresh is a one-shot child process
that exits when done ([index](index.md#freshness)). Nothing stays running
between events and nothing uses the network. `init`, `disable` and `import`
run only when asked.

## Build boundary

One Cargo package holding a library and the CLI, Rust 2024 edition, a pinned
stable toolchain, committed `Cargo.lock`, bundled SQLite. Targets are Linux
x86-64 and macOS arm64. The gate runs `cargo fmt --check`,
`cargo clippy --locked --all-targets -- -D warnings`, `cargo test --locked`
and the existing Node check, all offline. No test needs a host account.

The foundation owns the lockfile, command router, shared types and module
declarations, so later lanes do not edit the same files. A command that is not
built yet says so and exits 3.

**Author choice. Why:** One binary with one contract makes the same walk usable
from either host. Commands a developer would have to remember, such as
recovery and recompiling, happen on their own instead.
