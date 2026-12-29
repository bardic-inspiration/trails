# Stack research for v1

Implementation research toward a first version, from 2026-12-22. Two choices
here are decided (Rust, D-22; walk files in the working tree, D-20); the rest
is a recommendation (R-6 to R-13 in [`decisions.md`](decisions.md)). The test
everything was picked against is Reif's bar (D-19): nothing to run in the
background, nothing that slows an agent down, nothing in git that can
conflict.

**Summary of the recommendation:** one small Rust binary with no daemon, no
git hooks and no model. Agent hooks call it on each file read (about 1.5 ms),
it writes one new file per walk under `.trails/`, and it answers with blazes
from a local SQLite index. Claude Code first, because its hooks can both
record a read and add a note next to it.

## Layers

| Layer | Pick for v1 | Why | Runner-up |
|---|---|---|---|
| Language | Rust, one static binary named `trails` (decided, D-22) | A hook spawns a process on every read, so start-up is the whole cost: 1.3 ms measured, vs 15 to 19 ms for Python, Node and Bun | Go: 1.6 ms |
| Install | Prebuilt binaries from GitHub Releases (built with dist), a Homebrew tap, `cargo install`, a Claude Code plugin bundling hooks and a skill | One command, no runtime, nothing that touches the user's toolchain | GoReleaser (Rust support marked alpha) |
| Capture | Agent hooks only, one adapter per agent in the binary (`trails hook claude`) | Agents already fire events on every read and edit; no git hooks means no clash with husky, lefthook or a repo's own hooks | A git post-commit hook |
| Edit detail | Read from git at compile time (walk's start and end commits) | Insertions and deletions come exact from the diff | Parsing each Edit call's text |
| Committed store | `.trails/walks/<year-month>/<walk id>.jsonl`, one new file per walk, never edited | Two branches never touch the same file, so merges are clean on every host | One shared log with `merge=union` (GitHub's web merge ignores it) |
| Local index | SQLite at `.git/trails/index.db`, rebuilt when the set of walk files changes | Never committed, shared by worktrees, 0.1 ms per lookup measured | Recompiling in memory per call |
| Compiler | Plain Rust over walk events plus `git log`; versioned rules, parameters as flags | Deterministic, recompilable while testing | A Datalog or SQL rules engine |
| Delivery | Blazes in the hook's own reply, plus `trails query` (CLI, JSON); MCP in slice 2 | The read that triggers the hook is the query | Prompt-time injection (added back by D-36 as a small overview) |

## Rust or Go

Decided 2026-12-21: Rust. Both meet the speed budget, so speed did not decide
it; the main reason is that a Rust core can later run inside Python and Node
tools such as Repowise. Go would be easier to build and release.

| Factor | Rust | Go | Edge |
|---|---|---|---|
| Start-up per hook call | 1.3 ms measured | 1.6 ms measured | Tie |
| Binary size, stripped (test hook) | 0.35 MB | 2.6 MB | Rust |
| SQLite | rusqlite with C SQLite bundled; cross-compiling needs a C toolchain (dist, cargo-zigbuild) | modernc.org/sqlite needs no C; ~1.6x slower inserts, about even on queries (Mar 2026 benchmark) | Go for ease |
| Git library, if shelling out to git proves slow | gitoxide (gix 0.90, pre-1.0) | go-git v5 stable | Go, slightly |
| MCP server | rmcp 3.12.1, official | go-sdk v1.8.0, official | Tie |
| Release builds for every platform | Per-target setup for the C parts | Built in | Go |
| Compile speed while iterating | Slower | Much faster | Go |
| Running inside other tools as a library | PyO3 (Python), napi-rs (Node), WebAssembly | C shared libraries, heavy, rarely done | Rust |
| Building it with coding agents | Compiler catches more, but agents can loop on ownership errors | Agents write it fluently, fewer compile-time checks | A wash |

What Rust costs: slower compiles in every agent build loop, and one-time setup
to cross-compile SQLite. Neither touches the person installing Trails.

## Capture across agents

Every major coding agent now has hooks, but only some can both see a read and
answer it with a note. v1 targets Claude Code alone and keeps the event format
agent-neutral.

| Agent | Sees file reads | Can add a blaze beside the read | Project hook file | In v1 |
|---|---|---|---|---|
| Claude Code | Yes: `PostToolUse` on Read, Edit, Write with `tool_input.file_path`; subagent calls fire the same hooks with `agent_id` | Yes: `additionalContext`, placed beside the tool result, up to 10,000 characters | `.claude/settings.json` or a plugin's `hooks/hooks.json` | Yes |
| Codex | Partly: hooks fire for shell, `apply_patch` and MCP tools; reads mostly happen through shell, so paths must be parsed from `cat`, `sed -n` and the like | Yes: `additionalContext` on `PostToolUse` | `.codex/hooks.json`; each hook trusted by hash | Slice 3 |
| Cursor | Yes: `beforeReadFile` gives `file_path` | Not on the read (allow or deny only); `postToolUse` has `additional_context` | `.cursor/hooks.json`; also loads Claude Code hooks | Later |
| Gemini CLI | Yes: `AfterTool` on `read_file` | Yes: `additionalContext` | `settings.json` | Later |
| Copilot CLI | Yes: `postToolUse` | Yes | `.github/hooks/*.json`; also reads `.claude/settings.json` | Later |
| OpenCode | Yes: `tool.execute.after` in a JS/TS plugin | Not documented | `.opencode/plugins/` | Later |

Capture rules that follow from the decisions:

- **Footsteps:** Read, Edit, Write and NotebookEdit calls (R-28 recommends
  adding reads and edits made through the shell), with repo-relative
  path and the read's line range. Grep, Glob and directory listings are not
  recorded (D-17).
- **Walks:** `UserPromptSubmit` opens a walk and `Stop` closes it, so one walk
  is one prompt (D-21). Subagent reads join the parent's walk through the
  shared session id (D-18).
- **Never stored:** tool output, file contents, absolute paths (R-5).
  Prompts depend on a config switch (D-27, R-20).

Not verified: whether Codex fires hooks for any built-in read tool, whether
Cursor's `postToolUse` fires on reads, and whether Copilot CLI and Cursor
accept Claude Code hook payloads unchanged.

## Store and merge

- During a walk, each footstep is appended to a pending file under
  `.git/trails/pending/`, one file per session and agent id, so parallel
  subagents never write to the same file. Nothing shows in `git status` yet.
- When the walk ends, pending events are folded to one line per file touched
  (counts, line ranges, order of first touch) and written to
  `.trails/walks/2026-12/<walk id>.jsonl`. Walk ids are time-ordered ULIDs.
- The walk file shows in `git status` (D-20) and is committed with the next
  ordinary commit, by the agent or the developer.

Why one file per walk: `merge=union` in `.gitattributes` is not honored by
GitHub's web merge (a community request open about five years, with replies
as late as Oct 2026), and a custom merge driver has the same problem plus
per-clone setup.

Example walk file (about 3.4 KB for 40 files touched, ~0.5 KB after git's
compression; field names are illustrative, not a format decision):

```json
{"v":1,"k":"walk","id":"01JFZ8Q3V7K2M9X4T6R1C5B8N0","agent":"claude-code","head0":"a1b2c3d","head1":"e4f5a6b","t0":"2026-12-22T04:25:05Z","t1":"2026-12-22T04:41:10Z"}
{"op":"r","p":"src/auth/session.ts","n":2,"l":[[1,200]],"o":3,"sub":true}
{"op":"e","p":"src/auth/token.ts","n":1,"o":7}
```

Keeping it out of the way (R-13): `.trails/** linguist-generated` hides walk
files in GitHub PR diffs; `.trails/** -diff` keeps them out of terminal diffs.
Later, `trails pack` folds old months into one file; ULIDs let the index drop
duplicates if two branches pack the same walks.

## Index and compiler

- The index lives in the git common directory, so it is never committed and
  every worktree shares it. It is rebuilt only when the walk folder's file
  list changes.
- rusqlite with SQLite bundled; nothing needed on the user's machine. Test:
  500,000 edges over 10,000 files, 0.11 ms median for open plus lookup
  (0.16 ms p95).
- Git is read by calling the `git` command; a pure-Rust git library can
  replace it if that proves slow.
- v1 rules are R-10 in [`decisions.md`](decisions.md#r-10--compiler-v1-rules).
  It was written assuming a `Trail:` git trailer in commit messages; since
  2026-12-23 a cairn is a tool call (D-25), with its shape in R-18.

## Delivery

- **Blazes (slice 1):** Claude Code's `PostToolUse` hook on Read returns
  `hookSpecificOutput.additionalContext`, placed beside the file's contents.
  Rules: R-11. Example:
  `trails: walks that read session.ts usually edit token.ts next (14 of 17); config/legacy.ts was a dead end (9 walks).`
- **Query (slice 1 CLI, slice 2 MCP):** `trails query --files a,b --budget 400 --json`;
  `trails mcp` serves the same query over stdio with rmcp. One tool, one
  schema. A short skill says when to call it: before broad exploration in an
  unfamiliar area.
- No `TRAILS.md` or other generated markdown (D-15).

## Budgets

Targets that make "you forget it's there" testable. Measurements from small
tests in a Linux cloud container on 2026-12-22; a laptop will differ.

| Budget | Target | Measured or estimated |
|---|---|---|
| Time added per file read (record plus blaze lookup) | < 10 ms p95 | ~1.5 ms (start 1.3 ms, lookup 0.1 ms) |
| Repo growth per active developer | < 5 MB a year | ~0.5 KB per walk compressed; at 10 walks a day ~1.2 MB a year (assumes 40 files per walk) |
| Tokens spent writing trails | 0 | 0, no model |
| Tokens added by blazes | < 1% of a walk's reads | ~60 to 80 per blaze, max 10 per walk; to measure |
| Binary size | < 10 MB | ~4 MB test binary, unstripped |
| Background processes, memory at rest | none | none |
| Index rebuild | < 1 s per 10,000 walks | not measured |

## Left out of v1

Each would add setup, a moving part or a second thing to keep in step before
there is proof that trails help.

- A daemon or background service (Claude Code's HTTP hooks could post to one,
  but a running process is what people notice).
- Git hooks; commits are read from `git log` at compile time.
- Agents other than Claude Code; Codex next because its reads need a
  shell-command parser.
- Symbols and parsing (tree-sitter, language servers); file plus line range
  first.
- Reading Entire checkpoints or Agent Trace records (Agent Trace 0.1.0 records
  edits by line, not reads).
- Any UI or visualization, and any generated markdown.
- Network calls and telemetry; nothing leaves the machine except through the
  user's own `git push`.
- Prompt-time injection; matching a prompt to trails without a model is too
  crude. Reopened 2026-12-23: D-31 adds a small keyword-matched overview at
  prompt time, and D-36 puts it in the MVP.
- Packing and pruning, until growth is measured on real use.

## Thin first slice

The smallest build that can run the paired-fork test
([`evaluation.md`](evaluation.md#paired-forks)). Done when one repo's control
and test forks can be compared on exploration tokens and pass rate.

- **`trails init`:** adds the two `.gitattributes` lines and the Claude Code
  hooks to `.claude/settings.json`. Nothing else changes.
- **`trails hook claude`:** records Read, Edit and Write footsteps to the
  pending file, opens a walk on `UserPromptSubmit`, writes the walk file on
  `Stop`.
- **`trails import`:** builds walks from existing Claude Code session logs
  (each hook receives the log's path as `transcript_path`). Trails on day one,
  and the way to build a fork's trails from history before the fork point.
- **`trails compile`:** heat, read-before-edit links, dead ends, plus the git
  co-change baseline, into the index.
- **Blazes** answered from the index inside the same `PostToolUse` call.
- **`trails query`:** CLI with JSON output.
- **Test switches:** `TRAILS=off` records but sends no blazes (the control
  fork); `--before <commit>` builds trails only from walks that started before
  a commit.

Then: slice 2 adds the MCP server and skill, `trails pack`, and cairns (R-18,
if they ship); slice 3 a Codex adapter, then whichever of Cursor, Copilot
CLI or Gemini CLI people ask for. Packaging (plugin, Homebrew, release
binaries) once slice 1 holds up.

## Name

"trails" is the working name (D-23). Registry check on 2026-12-22 (crates.io,
npm, PyPI only; GitHub orgs, Homebrew and trademarks not checked):

| Name | Status | Note |
|---|---|---|
| trails | Taken on crates.io (2022 placeholder), npm (Trails.js), a Go web toolkit; free on PyPI | Entire has a named feature "Trails" (goals, changes, sessions and review in one place): Reif's reason to rename eventually |
| trail | Taken on all three | Two coding-agent CLIs use the command: Trail-code ("self-learning context layer for coding agents") and adham90/trail |
| git-trail, git-trails | Taken | git-trails traces line movement through commits |
| cowpath | Taken on npm (0.1.14, Oct 2026) | Claude Code and Codex hooks plus MCP that turn repeated agent work into playbooks; same metaphor and hooks, different purpose |
| trailhead, trailmark, waymark, blaze, tread | Taken on all three | |
| desire-path, wayworn, footworn, trailworn, hollowway, readwear, gittrails, trails-cli, herdpath, gametrail, deerpath | Free on all three at the time | herdpath declined by Reif |

## Sources

Opened 2026-12-22; dates are the pages' own.

- Claude Code hooks reference: https://code.claude.com/docs/en/hooks
- Codex hooks: https://learn.chatgpt.com/docs/hooks
- Cursor hooks (served under Grok Build): https://docs.grok.com/build/agents-window/hooks
- Gemini CLI hooks: https://geminicli.com/docs/hooks/reference/
- Copilot CLI hooks: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-hooks-reference
- OpenCode plugins: https://opencode.ai/docs/en/plugins/
- GitHub discussion on `merge=union` in PRs: https://github.com/orgs/community/discussions/9288
- GitHub, how changed files appear: https://docs.github.com/en/repositories/working-with-files/managing-files/customizing-how-changed-files-appear-on-github
- Entire CLI: https://github.com/entireio/cli · Entire Trails: https://entire.com/features/trails
- git-ai performance FAQ: https://usegitai.com/docs/performance · Agent Trace: https://github.com/cursor/agent-trace
- rmcp 3.12.1: https://docs.rs/crate/rmcp/3.12.1 · Go MCP SDK: https://github.com/modelcontextprotocol/go-sdk/releases
- go-sqlite benchmark: https://github.com/cvilsmeier/go-sqlite-bench
- cowpath: https://cowpath.sh · Trail-code: https://github.com/trailhq/Trail-Code
- Own measurements: a hook-shaped program run 200 times per language; SQLite
  lookup on a 500,000-edge index; a synthetic 10-walk store, sized raw and
  compressed.
