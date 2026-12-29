# Claude Code adapter

Trails v1 · T10. Claude Code contributes walks and receives the same context
as Codex. T2 records capability evidence before implementation. Target the
Claude Code 2.1.358 hook family. Verify a specific client build with
synthetic inputs before marking it supported.

| Hook | Mapping |
|---|---|
| `UserPromptSubmit` | Root `session_id` and `prompt_id` identify a walk. Accept `source=user` or verified user-initiated `sdk` (including direct print mode). Reject system, polling, scheduled, loop and child submissions. Missing source requires a proven user boundary. |
| `SubagentStart` / `SubagentStop` | Bind `agent_id` to the identified parent prompt and release it. `agent_type` alone cannot identify a child. |
| `PreToolUse` / `PostToolUse` / `PostToolUseFailure` | Pair by `tool_use_id` and actor. Use `tool_name`, `tool_input`, structured `tool_response` and `cwd`. Failure discards a receipt. |
| `Stop` / `Interrupt` / `StopFailure` / `SessionEnd` | Root lifecycle rules. A duplicate `stop_hook_active` continuation never creates a prompt. Suspended work or outstanding background tasks prevent complete status. |

For Read use `file_path` and successful text result `file.startLine` plus
`file.numLines` for the actual span, end = start + count − 1. Skip zero,
failed and non-file results. For Edit, Write and NotebookEdit use
`file_path` or `notebook_path`, verify actual changes and ignore staged-only
or no-op responses. Trust structured edit counts only when complete.
Bash uses `command` and the shared grammar. Reject `backgroundTaskId`,
interrupted or deferred/empty acknowledgements without completion proof.
Other tools, including Glob and Grep, are silent.

## Import profile

For local JSONL follow the selected leaf's `uuid`/`parentUuid` chain,
reject cycles, and require a unique leaf or separate explicit export.
An actual user text message starts a prompt, never a tool result, reminder
or task notification. Use a stable prompt ID mapped to live identity.
Join assistant `tool_use` blocks to user `tool_result` by ID, ignore errors.
Only established success and paths qualify. Use confirmed structured write
operations when no preimage is available. Never infer a delete from a patch
request alone. Join explicit child records only with proven parentage.
Missing stop evidence seals partial. Do not follow `transcript_path` or
discover sibling files automatically.

**Author choice. Why:** Tool results and background messages can look like
new user turns. Source and ancestry checks prevent inflated support.

**Evidence checked 2026-12-29.** [Claude Code changelog](https://github.com/anthropics/claude-code/blob/08bd28b3ed83384be527538d2451e99cdc5db250/CHANGELOG.md)
and [Agent SDK 0.3.358](https://www.npmjs.com/package/@anthropic-ai/claude-agent-sdk/v/0.3.358)
`sdk.d.ts` and `sdk-tools.d.ts` describe the hooks and tools. The
[hook reference](https://code.claude.com/docs/en/hooks) was inaccessible
during planning. Raw log exports are version-specific, outside the stable
hook contract. T2 verifies the actual shape and absence cases.
