# Import

Trails v1 · T13. `trails import` turns past sessions into walks, from log files
the developer names. It uses the live adapters' rules, path policy, reducer
and format.

```sh
trails import --agent codex --input rollout.jsonl --root /old/checkout
trails import --agent codex --input rollout.jsonl --root /old/checkout --apply
```

- **Input.** Regular files you own, at most 256 MiB together and 4 MiB per
  line, streamed. Pass related subagent logs by repeating `--input`. Trails
  never scans home folders, follows links or fetches anything.
- **Root.** `--root` names the folder the session ran in, when it differs from
  this checkout. It maps paths and is never opened. Refuse a log that does not
  clearly belong to this repo.
- **Preview.** Print counts and the relative paths per walk, and a count for
  each thing skipped: failed, unsupported, excluded, ambiguous, or an edit made
  through the shell. `--apply` repeats the checks and writes the files.
- **Time and base.** Use the log's own times. `base` is null unless the log
  states it. Missing base does not stop a walk from
  [counting](history.md#when-a-walk-counts). `closed_by` is `unknown` when the
  log does not show an ending.
- **No duplicates.** If any part of a walk's ID is already in the tree or the
  journal, skip that walk. The live copy is always the better one. Running the
  same import twice changes nothing.

Imported walks are working-tree files like any other: review them, then commit
the ones you want. Import never shows hints or touches a running session.

## Reading hook input

`trails hook` reads one JSON object of at most 4 MiB and depth 64. It checks
host, event and local consent before writing anything. Unknown host fields are
ignored. Duplicate keys, bad JSON and unsupported events are counted and
silent.

**Author choice. Why:** History is the quickest way past an empty start. It
was only worth having if imported walks could count without a hand-written
file of starting commits, so counting no longer needs one.
