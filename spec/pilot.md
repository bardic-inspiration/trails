# Gate 3 · Outside use

Trails v1 · T35. Hand the owner a build that strangers can install, then see if
they keep it. Publishing anywhere is a separate decision.

## The build

- `cargo build --release --locked` from clean source, for Linux x86-64 and
  macOS arm64, run once on each. Record source commit, compiler, size and
  SHA-256. No walks, logs or settings inside.
- A guide covering install, trust prompts, what is recorded and shown, the
  modes, cloud setup, committing walks, removal, and that deleting a file does
  not erase it from Git history. It lists which clients and surfaces were
  tested.
- Walk through the guide from an empty clone and from a checkout where both
  hosts already have hooks.

## Final tests

On each client: a normal prompt with a hint, a walk recorded by one host and
used by the other in both directions, a new repo that stays silent, a hook the
user refuses to trust, a killed session, two worktrees at once, a damaged index,
malformed walks, planted secrets, and paths written to look like instructions.
Hosted surfaces are listed separately. Query alone is not full support.

The owner confirms the permanent name before anyone outside is invited (D-23).
If it changes commands or paths, that is its own decision and PR.

## Pass

After 14 days of ordinary work, from people who opted in:

- at least two outside projects, covering both clients
- at least one still using it on each client
- no open problem that leaks data or blocks a tool
- someone has turned it off and confirmed that it was gone

Report removals and their reasons, review burden and disk growth. No telemetry.
No answer counts as unknown. A failure goes back to diagnosis.

**Author choice. Why:** Keeping it installed is the closest measure of "you
forget it's there" (D-19). Two projects for two weeks is a pilot, not proof of
wide use.
