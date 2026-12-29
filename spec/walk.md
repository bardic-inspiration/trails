# Immutable walk format

Trails v1 · T5. A nonempty prompt seals one UTF-8, LF-terminated JSONL
file at `.trails/walks/YYYY-MM/<id>.jsonl`. The directory uses the UTC start
month. No BOM, blank lines, duplicate keys or unrecognized fields. Canonical
writers use compact JSON and the field order below. Parsers accept key order
variations. A short example follows.

```jsonl
{"v":1,"id":"d16a859ac007b36b1bdc33b9d108c79e","host":"codex","source":"live","start":"2026-12-29T12:00:00.000Z","end":"2026-12-29T12:00:05.000Z","base":null,"status":"complete","prompt":null,"prompt_key":null,"cairns":[]}
{"n":1,"batch":1,"actor":0,"op":"read","path":"src/session.rs","lines":[4,18],"added":null,"removed":null,"evidence":"inferred"}
{"n":2,"batch":2,"actor":1,"op":"edit","path":"src/token.rs","lines":null,"added":3,"removed":1,"evidence":"confirmed"}
```

- Header appears exactly once. `v` is integer 1. `id` is 32 lowercase hex
  digits. `host` is `claude|codex`. `source` is `live|import`. Start and end
  are UTC with millisecond precision and end ≥ start. `base` is the full
  lowercase 40/64 hex HEAD at prompt start or null if unknown/unborn.
  `status` is `complete|interrupted|failed|partial`. The last three fields
  accept only the shown empty values. Future nonempty forms require explicit
  reader support. No v1 prompt hashes, cairn effects or secret switches.
- `n` starts at 1 and increments by one. `batch` starts at 1 and is equal to
  the preceding value or one greater. A batch groups concurrent or unordered
  evidence. `actor` is a walk-local unsigned ordinal, 0 for root and 1–255
  for children in first observation order. `op` is `read|edit|create|delete`.
  `path` follows the repository policy. `lines` is null or a closed, 1-based
  pair [first,last], first ≤ last, in the preimage for reads/deletes and
  postimage for writes. Noncontiguous or unknown ranges are null.
- Counts are both null or both nonnegative integers. Reads always have null
  counts. Creates remove zero, deletes add zero when known. Each numeric
  field fits unsigned 32 bits. Unknown is never zero. `evidence` is
  `confirmed|inferred`. Only reads may be inferred. Repeated genuine reads
  survive. Retries of the same event do not.
- Limit one walk to 4,096 steps, 8 KiB per line and 1 MiB total. On capture
  overflow stop accepting steps and seal the valid prefix as partial.
  Exclude empty prompts from disk and metrics except diagnostic counters.
  Reject a malformed, oversize, mismatched path/header or unsupported-version
  file as a unit. Conflicting copies of an ID exclude all its variants.
  Count exact duplicates once. Report counts by reason. Never repair inputs.

**Author choice. Why:** Flat, closed records make disclosure review and merge
behavior predictable. Grouping concurrent steps prevents false causal links.
A stable ID makes retries and mixed imports less likely to double-count.
