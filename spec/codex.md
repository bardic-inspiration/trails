# Codex adapter

Trails v1 · T11. Codex records and receives hints exactly as Claude Code does.
The reference is Codex CLI 0.180.0. T3 checks the CLI and hosted Codex
separately and assumes nothing about whether hosted Codex runs project hooks.

| Hook | Use |
|---|---|
| `UserPromptSubmit` | `session_id` and `turn_id` identify the prompt. A turn known not to come from a person is a machine turn. T3 finds how Codex marks one. Without a mark, every submit is human. |
| `SubagentStart`, `SubagentStop` | Bind the child to its parent's walk only on a verified link. Its tool events carry their own turn IDs. |
| `PreToolUse` | The begin time, and for shell the picture before a command and the seal before a commit |
| `PostToolUse` | One finished action, paired by `tool_use_id`. Use the effective `cwd`. |
| `Stop`, `Interrupt`, `SessionEnd` | Seal |

Ignore review-only requests and `tool_target_is_remote=true`. If a call does
not say whether it was local, require proof that it was.

## Tools

- **`exec_command`** arrives as `Bash` with `tool_input.command` and uses
  [shell capture](shell.md). A process still running has not finished. A later
  finish after `write_stdin` uses the original ID, and polling is not a read.
  Output can be truncated and proves nothing about the exit code.
- **`apply_patch`** is a patch in `tool_input.command`. Parse it in memory with
  valid begin and end framing. Add, Update and Delete become `create`, `edit`
  and `delete`. A move is a delete and a create. Record a path only when the
  file on disk agrees. When a patch runs inside a shell command, keep the
  native event and drop the shell one named by `parent_tool_use_id`.
- A `Write` or `Edit` matcher alias does not mean the payload has Claude's
  shape. Nothing else records.

## Import profile

- Read rollout JSONL with `timestamp`, `type` and `payload`. Take identity,
  directory, client version and parent from `session_meta`.
- T3 finds the log field that equals the hook's `turn_id`. Without it, treat the
  log as the [Claude profile](claude.md#import-profile) treats one.
- A real user message opens a walk. Task start, complete and `turn_aborted`
  close turns.
- Prefer completed items: `CommandExecution` with its arguments, directory and
  status, and `FileChange` with explicit changes and success. For older logs
  join `response_item` calls to outputs by `call_id`.
- Drop duplicates of the same action before reducing. An unknown outcome is not
  a success.

**Author choice. Why:** Parity is shown by tests on each surface, not assumed.
Where hooks cannot run, import and query still work, and that is reported as
reduced coverage.

**Evidence checked 2026-12-29.** [OpenAI source at cc8ab2e](https://github.com/openai/codex/tree/cc8ab2ea5654c15673ca3095fee461c88429a0c3/codex-rs):
`hooks/src/schema.rs`, `hooks/src/engine/discovery.rs`,
`core/src/tools/context.rs`, `core/src/hook_runtime.rs`,
`rollout/src/policy.rs`, `protocol/src`, and the unified exec and apply-patch
handler tests. T3 confirms what a running client stores, trusts and delivers.
