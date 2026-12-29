# Setup

Trails v1 · T12. Each worktree is enabled by its own developer. Trails is a
reviewed binary on a trusted `PATH`, outside the checkout.

```sh
trails init --agent both          # shows what would change
trails init --agent both --apply
trails doctor
```

That is all. Applying also builds the index.

## What `init` does

1. **Shows** each file and hook it would add, what a walk discloses, and that
   automated environments may [push walks](lifecycle.md#getting-walks-into-history)
   before anyone reads them.
2. **Registers hooks** in `.claude/settings.local.json` and
   `.codex/hooks.json`, for the events in each adapter's table.

   ```json
   {"hooks":{"PostToolUse":[{"hooks":[{"type":"command","command":"trails hook codex","timeout":1}]}]}}
   ```

   Tool and prompt hooks time out after 1 second. Bash hooks before a command,
   and hooks that seal, get 5.

   Claude Code uses `"command":"trails","args":["hook","claude"]`. Keep existing
   entries, order and file modes. Exclude a newly created host file through
   Git's `info/exclude`. If the file is already tracked, print the lines to add
   by hand.
3. **Adds two small files to commit once per repo,** if absent:
   - `.trails/.ignore` containing `*`, so ripgrep-based searches skip walk
     files. Without it an agent searching for a file name gets walks back.
   - `.trails/.gitattributes` containing `walks/** linguist-generated`, so
     GitHub folds walks in a pull request. They can still be opened.
4. **Records consent** in `<git-dir>/trails/install.json`, last. Hooks do
   nothing without it, so a clone of a repo with Trails files is inert.

Check every destination first. Refuse symlinks, malformed files and
conflicts. If a write fails, undo only what this run wrote. Running it again
changes nothing. Never change global settings, Git hooks or host trust.

`disable --apply` removes consent first, then only the entries `init` added.
Walks and other settings stay.

## Committing walks

Someone has to include walk files in a commit. `init` prints one line a team can
add to its own agent instructions if it wants agents to do it:

```text
Include new files under .trails/walks/ in your commits.
```

Trails never edits instruction files.

## Cloud sessions

A cloud environment starts from a fresh clone, so its setup script installs the
binary and runs `trails init --agent … --apply`. Writing that script is the
consent. Walks reach the repo only if the agent commits
and pushes them, so add the line above. Before any release exists, the script
builds the binary from a pinned commit of this repo.

Hosted support is claimed for a surface only after hooks, hints and a pushed
walk have been seen there.

## Doctor

`trails doctor --json` prints one object:

```json
{"v":1,"hosts":[{"host":"claude","enabled":true,"events":["PostToolUse"],"context":"verified","last_seen":"2026-12-29T12:00:09.000Z","gaps":{}}],"index":"ready","head":"…","snapshot":"…","shallow":false,"unsealed":0,"uncommitted":2,"rejected":{}}
```

`events` lists events actually received. `context` is `verified`, `unknown` or
`unavailable`, and only a hint seen arriving in the host makes it `verified`.
`index` is `ready`, `behind`, `missing` or `unusable`. Exit 3 when an enabled
host has never been heard from or the index is unusable. A new checkout gets
that until its first prompt.

**Author choice. Why:** Consent stays with the developer, out of tracked files.
A linked worktree needs its own `init`, which is a known cost for people who
create them often.
