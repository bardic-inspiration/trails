# Claude Code adapter

Trails v1 · T10. The target is the Claude Code 2.1.358 hook family. T2 records
what a specific build really sends before this is implemented.

| Hook | Use |
|---|---|
| `UserPromptSubmit` | `session_id` and `prompt_id` identify the prompt. `source` of `user` or `sdk` is human. `system`, `loop_wakeup` and `schedule_wakeup` are machine turns. `poll_event` is ignored, since it fires before delivery. When `source` is missing, treat the turn as a machine turn and count it. |
| `SubagentStart`, `SubagentStop` | Bind `agent_id` to the walk that is current when it starts. `agent_type` does not identify a child. |
| `PreToolUse` | Bash only: the picture before a command, and the seal before a commit |
| `PostToolUse`, `PostToolUseFailure` | One finished action. A failed Bash command still counts its [edits](shell.md#edits). Use `tool_use_id`, `agent_id`, `tool_name`, `tool_input`, `tool_response`, `cwd` and `duration_ms`. |
| `Stop`, `StopFailure`, `Interrupt`, `SessionEnd` | Seal |

`prompt_id` on a tool event names the session's latest prompt, not the prompt
that started a background subagent. Use the `agent_id` binding for children.

A `Stop` can come while background subagents still work. `background_tasks`
lists them. It seals what is settled and the walk goes on
([lifecycle](lifecycle.md#sealing)). Subagents run in the background by
default, so this is the ordinary case and needs a test of its own. So does a
stop hook that sends the agent back to work (`stop_hook_active`).

## Tools

| Tool | Records |
|---|---|
| Read | `file_path`, with `file.startLine` and `file.numLines` from the result as the span. Nothing for an empty or non-text result. |
| Edit, Write, NotebookEdit | `file_path` or `notebook_path` as `edit`, or `create` when the result says the file is new. Nothing for a no-op. |
| Bash | [Shell capture](shell.md) |
| Everything else, including Grep and Glob | Nothing |

## Import profile

- Read one local JSONL log. Follow the `uuid` and `parentUuid` chain of the
  one unambiguous leaf. Reject cycles.
- A human text message opens a walk. Tool results, reminders and task
  notifications do not.
- T2 finds the log field that equals the hook's `prompt_id`. For logs without it,
  use the message's own `uuid`, and skip a session that already has a live walk
  over the same time.
- Join `tool_use` to `tool_result` by ID, and use their timestamps as the
  interval. Drop errors.
- Shell edits cannot be recovered, because nothing observed the tree. Count
  them, so a coverage figure for imports stays honest.
- Take subagent logs only when passed explicitly with a provable parent. Never
  open the hook's `transcript_path` or look for sibling files.

**Author choice. Why:** Reading the finish event's duration saves a second
process on every file read. Machine turns joining the current walk keeps
"one prompt, one walk" true for the way sessions now run.

**Evidence checked 2026-12-29.**
[Claude Agent SDK 0.3.358](https://www.npmjs.com/package/@anthropic-ai/claude-agent-sdk/v/0.3.358)
`sdk.d.ts` for the hook inputs, `source` values, `duration_ms` and
`background_tasks`, and `sdk-tools.d.ts` for the subagent default. The
[changelog](https://github.com/anthropics/claude-code/blob/08bd28b3ed83384be527538d2451e99cdc5db250/CHANGELOG.md)
covers versions. Log files are not a stable contract. T2 verifies both against
a running client.
