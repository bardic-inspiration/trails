# Blazes

Trails v1 · T25. When an agent reads a file, the tool's result may carry one
line about where earlier work went from there (D-16).

```text
Trails: 6 of the last 10 prompts that read src/session.rs went on to edit src/token.rs (changed 2 days ago).
```

With a second target: `…; 5 of 10 edited src/auth.rs (changed today).` In
`git` mode: `Trails: 6 of the last 10 commits that changed src/session.rs also
changed src/token.rs (changed 2 days ago).`

- **Seed:** the file just read. If one call read several, the first that has
  something to show.
- **Targets:** the first two in [rank order](index.md#rules-v1) that exist on
  disk and that this walk has not already read or changed.
- **Age:** whole days from the target's last commit to now, `today` for less
  than one, left out if unknown. In an index built with `--before`, "now" is
  the cutoff.
- **Length:** at most 320 bytes. Drop the second target first. If one does not
  fit, say nothing.
- **Limits:** once per seed and ten per walk, subagents included. Claim a slot
  by creating a file that must not exist yet, so parallel calls cannot repeat a
  hint.

Say nothing after a failure, a write or a search, without a usable index, or
when time runs out. The reply is the host's documented success object and
nothing else:

```json
{"hookSpecificOutput":{"hookEventName":"PostToolUse","additionalContext":"Trails: …"}}
```

The line states what happened and how many times. It never tells the agent what
to do, or what it can skip (D-24, D-32).

## Time

A read hook costs under 10 ms for 95% of reads, on each host, including process
start and every hook the read triggers. It starts no Git process, takes no lock
and builds nothing. A Bash call with a tree comparison has its own limit, 50 ms
for 95% of calls at 3,000 files. Measure capture at the
[recording check](recording-check.md), then again with hints and a 10,000-walk
index when this is reviewed.

**Author choice. Why:** "Prompts" and "commits" are words an agent already
knows, and "walk" is not. Files the agent has already opened are left out
because repeating them spends tokens on nothing.
