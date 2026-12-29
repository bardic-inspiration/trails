# Enabling a checkout

Trails v1 · T21. The owner installs a reviewed binary on a trusted PATH
outside the checkout. Enable each worktree explicitly. No install modifies
global agent settings, Git hooks, tracked attributes or trust decisions.

```sh
trails init --agent both
trails init --agent both --apply
trails doctor --json
trails compile
```

1. Preview exact destinations, event names, command, file disclosure and
   selected hosts. Validate existing configuration before writing. Use
   `.claude/settings.local.json` for Claude Code and `.codex/hooks.json` for
   Codex. Both can use `hooks.<event>` arrays of matcher groups with nested
   command hooks. Example entry for one Codex event follows.
   ```json
   {"hooks":{"PostToolUse":[{"hooks":[{"type":"command","command":"trails hook codex","timeout":1}]}]}}
   ```
   For Claude use `"command":"trails","args":["hook","claude"]`.
   Register the lifecycle and tool events in each adapter table synchronously,
   filtering in the binary. Do not also register via a plugin or TOML.
   Confirm timeout units and unsupported events against each tested version.
2. `--apply` adds missing owned entries, preserving foreign keys, hook order,
   permissions and file modes. Reject malformed, duplicate-key, symlink,
   conflicting or already tracked destinations. For tracked or centrally
   managed files, print manual merge guidance and allow local enablement
   only after verifying existing matching entries. Keep newly created host
   files out of Git via exact local excludes in Git's info/exclude. Warn
   if that exclude is common to linked worktrees. Never hide walk files.
3. Persist a versioned local receipt under `<git-dir>/trails/install.json`
   with enabled host names, config-relative owned entry fingerprints,
   created-file and added-exclude flags. Preflight all destinations, check
   for concurrent edits, write atomic per-file changes and activate last.
   Roll back only unchanged owned writes on failure. Warn on interruption
   and reconcile on repeat. Existing matching entries are never claimed.
   Reapply is a no-op. `disable` previews by default. On apply revoke consent
   first, remove only matching owned entries and clean owned empty files
   and their excludes. Keep walks, caches, imports and user edits intact.
4. Restart the clients as required, review project and command trust in each
   host and run a harmless known read and a test prompt. Never self-approve.
   A hook running in a clone without its local receipt is inert. An
   ephemeral cloud task needs a trusted binary and fresh consent, hook
   registration if supported, and a rebuilt index. Export reviewed walks
   before disposal. A preinstalled CLI does not prove hosted hook support.

`doctor --json` emits `{v:1,hosts:[{host,enabled,events,context,last_seen,
gaps}],index,head,pending,rejected}`. Events are observed event names,
context is `verified|unknown|unavailable`, last_seen UTC or null, gaps and
rejected are count maps, index is `ready|missing|stale|invalid`, head an OID
or null, pending an integer. Verified requires a host-side context smoke
check in the tested capability profile. Configuration alone is unknown.
Return 3 for an enabled but unusable capture path or index. Report partial
delivery and recommend explicit query, never silently claim full support.

**Author choice. Why:** Per-checkout receipts separate repository contents
from user consent. Local registration reduces accidental commits and keeps
an unsupported agent from disabling the other one.
