# Walk format

Trails v1 · T5. A walk is everything done for one human prompt (D-21). It is
stored as one or more **parts**. Each part is a file written once and never
edited, at `.trails/walks/YYYY-MM/<id>-<part>.jsonl`, using the UTC month the
walk started.

```jsonl
{"v":1,"id":"d16a859ac007b36b1bdc33b9d108c79e","part":1,"host":"codex","source":"live","start":"2026-12-29T12:00:00.000Z","end":"2026-12-29T12:00:09.000Z","base":null,"closed_by":"stop","gaps":0,"prompt":null,"prompt_key":null,"cairns":[]}
{"op":"read","path":"src/session.rs","from_ms":1200,"to_ms":1260,"lines":[4,18],"via":"shell"}
{"op":"edit","path":"src/token.rs","from_ms":5100,"to_ms":5190,"lines":null,"via":"tool"}
```

## Header

| Field | Value |
|---|---|
| `v` | 1 |
| `id` | 32 lowercase hex digits, the same in every part of a walk |
| `part` | 1, 2, 3… |
| `host` | `claude` or `codex` |
| `source` | `live` or `import` |
| `start`, `end` | UTC, milliseconds. When the walk started, and when this part was sealed. |
| `base` | Full commit ID at the start of the walk, or null. Informational. Counting never depends on it. |
| `closed_by` | `stop`, `interrupt`, `failure`, `session_end`, `prompt`, `recovered` or `unknown` |
| `gaps` | How many events are known to be missing |
| `prompt`, `prompt_key`, `cairns` | Reserved. v1 accepts only the empty values shown (D-28, D-37, D-38). |

## Steps

| Field | Value |
|---|---|
| `op` | `read`, `edit`, `create` or `delete` |
| `path` | Per the [path policy](paths.md) |
| `from_ms`, `to_ms` | When the action began and finished, counted from `start` |
| `lines` | For a read with a known span, `[first,last]`, starting at 1. Otherwise null. |
| `via` | `tool` for a structured tool result, `shell` for a parsed command, `diff` for an observed file change |

Step A came **before** step B only when A's `to_ms` ≤ B's `from_ms`. Steps that
overlap have no order. Sort steps by `from_ms`, `to_ms`, path bytes, then `op`.

## Rules

- UTF-8, one JSON object per line, LF endings, no blank lines, no duplicate or
  unknown keys. Writers use compact JSON in the order shown. Readers accept
  any key order.
- At most 4,096 steps, 1 MiB per part and 8 KiB per line. Past a limit, start
  a new part.
- No file for a part without steps.
- A malformed, oversized, misplaced or unsupported file is skipped whole and
  counted. Two different files claiming the same `id` and `part` are both
  skipped. Never repair input.

Added and removed line counts are not stored. Git has them exactly (D-7, R-9).
Read spans are stored though v1 gives no line-level hints, because a span that
is not recorded cannot be recovered later.

**Author choice. Why:** Parts let work be saved every time the agent pauses,
without ever editing a committed file. Times on each step give an exact
before-and-after even when several agents work at once.
