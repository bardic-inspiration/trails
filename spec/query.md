# Query

Trails v1 · T24. The same evidence as a hint, on request. It serves developers,
scripts, and hosts that cannot show hints.

```sh
trails query --file src/session.rs --budget 800 --json
```

```json
{"v":1,"mode":"on","snapshot":"2f1c…","results":[{"seed":"src/session.rs","path":"src/token.rs","unit":"walk","support":6,"total":10,"changed":"2026-12-27"}]}
```

- 1–16 `--file` values. Drop duplicates, keeping order. An unsafe path exits 2.
  A file without evidence adds no rows.
- Take each seed's targets in rank order, one per seed per round, at most three
  per seed. Show a target once, under the first seed that reaches it. Leave out
  the seeds themselves.
- `changed` is the UTC date of the target's last change, or null. `unit` is
  `commit` in `git` mode. `snapshot` is the full commit ID.
- `--budget` limits the whole reply in bytes, 256–8192, default 800. Stop
  before the row that would not fit.
- In `off` and `disabled` the result list is empty and nothing is read.

Field order and encoding are fixed, with one trailing newline. The same index
gives the same bytes on any day.

Nothing tells an agent this command exists. A team that wants agents to use it
says so in its own instructions. An MCP server and a skill are later work.

**Author choice. Why:** Bytes can be counted without a tokenizer. A date is the
same fact as an age and does not go stale.
