# Codex adapter

Trails v1 · T11. Codex is a full producer and consumer. T3 checks CLI and
hosted surfaces separately. The reference is Codex CLI 0.180.0. No assumption
that hosted Codex exposes the CLI filesystem or executes project hooks.

| Hook | Mapping |
|---|---|
| `UserPromptSubmit` | Root `session_id` and `turn_id` identify one prompt. Ignore child submissions and continuations without a verified user boundary. |
| `SubagentStart` / `SubagentStop` | Bind child `agent_id` to its originating parent turn only on a verified association. A child's tool events have their own turn IDs. Session equality alone is insufficient. |
| `PreToolUse` / `PostToolUse` | Pair `tool_use_id`, actor and turn. Use effective `cwd` and validate against the owning workspace. Ignore review-only requests and `tool_target_is_remote=true`. Unknown locality requires positive local proof. |
| `Stop` / `Interrupt` / `SessionEnd` | Close the root by turn. Best-effort session end without a turn only recovers an unambiguous pending root as partial. |

`exec_command` arrives as `Bash` with `tool_input.command`. Use the shared
parser. An outstanding process has no completed read. A delayed post after
`write_stdin` uses the original tool ID. Do not count polling as a new read.
A post can contain truncated output and cannot prove an exit code.

For `apply_patch` parse `tool_input.command` as a structured patch in memory.
Require valid Begin/End framing. Add, Update and Delete map to create, edit
and delete. Move emits a delete and create in one batch. Check every path
and match success against receipts. Do not emit hunks as text. When a patch
is intercepted inside shell, prefer its native event, suppress its
`parent_tool_use_id` shell duplicate. Write/Edit matcher aliases never
imply a Claude payload. No general MCP, search or assumed native read support.

## Import profile

Read versioned rollout JSONL with `timestamp`, `type` and `payload`.
Use `session_meta` identity, cwd, client version and parent metadata.
Recognize `event_msg` task start/complete or validated turn aliases and
`turn_aborted`. Require a real UserMessage. Prefer completed items
(CommandExecution with argv, cwd, status and optional exit code, or
FileChange with explicit changes and success). Parse only supported literal
argv or the payload of a verified shell launch. For legacy records join
`response_item` function/custom tool calls to corresponding outputs by
`call_id`. Decode exec arguments `cmd`/`workdir` or patch input. Unknown
completion stays unknown. Deduplicate alternate representations before the
reducer. Never require a saved exec-end event or a non-null transcript path.

**Author choice. Why:** CLI and hosted parity must be demonstrated by
capabilities. When hooks cannot run, explicit import and query remain useful
where users can export logs and run commands. That is reduced coverage.

**Evidence checked 2026-12-29.** [OpenAI source at cc8ab2e](https://github.com/openai/codex/tree/cc8ab2ea5654c15673ca3095fee461c88429a0c3/codex-rs)
including `hooks/src/schema.rs`, `hooks/src/engine/discovery.rs`,
`core/src/tools/context.rs`, `core/src/hook_runtime.rs`, the unified
exec and apply-patch handler tests, `rollout/src/policy.rs` and
`protocol/src`. T3 confirms actual persistence, trust and context delivery.
