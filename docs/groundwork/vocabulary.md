# Vocabulary

The core terms, each defined once. Other files link here instead of
redefining them. A term's status says whether its meaning is settled.

The metaphor is shorthand; where a term stands for math on data, its
definition says so (D-30). It runs from emergent to deliberate: footprints happen as a side
effect of work, trails form from repetition, cairns are placed on purpose, and
maps are curated.

| Term | Meaning | Status |
|---|---|---|
| **Footstep** | One agent action on one file: a read, edit, create or delete, with the repo-relative path and line range. Searches (grep, glob, directory listings) are not footsteps: "trails record where the agents walked, not everywhere they looked." | Decided that greps are excluded ([D-17](decisions.md#d-17--greps-are-not-recorded)); the exact action set is recommended. |
| **Footprints** | The raw traces from one agent run, taken together. The word from the original framing; in the design it means the footsteps of a walk. | Framing term. |
| **Walk** | Every footstep in service of one prompt. A subagent's footsteps join its parent's walk. | Decided ([D-21](decisions.md#d-21--a-walk-is-one-prompt), [D-18](decisions.md#d-18--every-agent-counts-behavior-is-the-filter)). |
| **Walk file** | A record of one walk in the working tree. v1 writes a walk as one or more parts, each a file written once and never edited ([format](../../spec/walk.md)). | Location decided ([D-20](decisions.md#d-20--walk-files-live-in-the-working-tree)); format recommended ([R-7](decisions.md#r-7--one-jsonl-file-per-walk)). |
| **Trail** | What emerges when many walks keep crossing the same files in roughly the same order. Never stored; computed by the compiler. Strengthens with repetition, fades with disuse ("grows over"). Insertions and deletions both make trails. | Concept decided ([D-1](decisions.md#d-1--intent-as-data-is-an-emergent-pattern), [D-7](decisions.md#d-7--insertions-and-deletions-are-both-trails-history-is-kept)); scoring recommended. |
| **Cairn** | "an intentional marker at a point that signals the presence of a trail worth keeping, whether or not it has been traveled recently." Placed on purpose by a user or an agent, through a tool call; makes a trail more resistant to decay (it modulates decay, it doesn't override it). | Definition decided ([D-2](decisions.md#d-2--what-a-cairn-is)); a tool call ([D-25](decisions.md#d-25--a-cairn-is-a-tool-call)); record shape recommended ([R-18](decisions.md#r-18--cairn-shape)); stubbed in the first version ([D-37](decisions.md#d-37--cairns-are-stubbed-not-built-in-the-first-version)). |
| **Blaze** | A short note a hook adds when an agent opens a file, drawn from the trails: "6 of the last 10 prompts that read this went on to edit Y." Named by Reif after "the colored blazes on a trail that correspond to the map." The read is the query. | Decided as the primary delivery ([D-16](decisions.md#d-16--blazes-read-triggered-notes)); rules recommended. |
| **Map** | Curated wayfinding: the layer people or tools build on purpose (CAC's maps and routes are the example). Trails could feed maps; it does not author them. | Framing term. |
| **Compiler** | The deterministic step that turns walk files plus git history into the index that blazes and queries read. No model. | Decided ([D-8](decisions.md#d-8--a-compiler-turns-the-store-into-a-report), [D-14](decisions.md#d-14--no-model-anywhere-inside-trails)). |
| **Report** | Whatever the compiler hands an agent. Reif: what it says is unknown until there is plumbing to test. Current shape: blazes plus a query tool, never more markdown. | Partly decided ([D-11](decisions.md#d-11--build-the-plumbing-then-test-what-the-report-says), [D-15](decisions.md#d-15--no-markdown-output)). |
| **Query tool** | A CLI (later MCP) the agent calls with file paths and a byte budget. It returns positive links and sample sizes. | Recommended ([R-12](decisions.md#r-12--query-tool-cli-first-mcp-second)). |
| **Index** | The local, rebuildable SQLite database the compiler writes and blazes read. Never committed. | Recommended ([R-8](decisions.md#r-8--local-sqlite-index-never-committed)). |
| **Heat** | A file's strength on the trails: reads weigh less than edits, fading with the number of later walks, not calendar time. v1 uses a [window](../../spec/index.md#rules-v1) instead. | Recommended ([R-10](decisions.md#r-10--compiler-v1-rules)). |
| **Read-before-edit link** | A file read earlier in a walk that then edits another file links the two. Support counts walks, not reads. | Recommended ([R-10](decisions.md#r-10--compiler-v1-rules)). |
| **Dead end** | A file read in walks that never led to an edit linked to it. | Recommended ([R-10](decisions.md#r-10--compiler-v1-rules)). |
| **Trailhead** | Where walks with a similar ask usually started. Computed by the compiler at query time from walks' first footsteps; not a cairn. | Recommended ([R-17](decisions.md#r-17--report-signals-trailheads-worn-paths-overgrowth), [R-19](decisions.md#r-19--trailheads-are-computed-not-cairns)). |
| **Worn path** | Files usually read together, so one read suggests the next. | Recommended ([R-17](decisions.md#r-17--report-signals-trailheads-worn-paths-overgrowth)). |
| **Overgrowth** | An area no walk has crossed lately; a hint it may be stale or abandoned. | Recommended ([R-17](decisions.md#r-17--report-signals-trailheads-worn-paths-overgrowth)). |
| **Change age** | How long since a file or range was added or last changed, from git. Kept separate from walk count (D-30). | Recommended ([R-22](decisions.md#r-22--two-numbers-per-file-walk-count-and-change-age)). |
| **Worn, overgrown, fresh ground, off-trail** | Working labels for regions of the walk count and change age space, for design iteration only; the spec states the numbers (D-30). | Labels informal ([D-30](decisions.md#d-30--two-signals-kept-apart-the-metaphor-is-shorthand-for-math)); regions recommended ([R-22](decisions.md#r-22--two-numbers-per-file-walk-count-and-change-age)). |
| **Desire line** | Landscape-architecture term for a path worn by use rather than designed. The real-world model for a trail. | Framing term. |

## Intent, in three layers

A framing proposed on 2026-12-23 for what "intent" means once many people work
with many agents (recommended, not decided):

- **Asked intent:** what one person wanted from one session. It lives in the
  prompt, issue or spec, and belongs to a task as much as to a person.
- **Enacted intent:** what the agent actually did for that ask: the walk. It
  can drift from the ask.
- **Collective intent:** the pattern across many walks by many people and
  agents. Nobody states it. This is "intent as data" (D-1).

"Intentional" belongs to deliberate marks: cairns, commit footers, specs,
decisions. Footsteps are incidental. Trails' bet is that behavior shows
collective intent without asking anyone, and that conflicting intents show up
as trails that diverge.
