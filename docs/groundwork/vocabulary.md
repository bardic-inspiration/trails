# Vocabulary

The core terms, each defined once. Other files link here instead of
redefining them. A term's status says whether its meaning is settled.

The metaphor runs from emergent to deliberate: footprints happen as a side
effect of work, trails form from repetition, cairns are placed on purpose, and
maps are curated.

| Term | Meaning | Status |
|---|---|---|
| **Footstep** | One agent action on one file: a read, edit, create or delete, with the repo-relative path and line range. Searches (grep, glob, directory listings) are not footsteps: "trails record where the agents walked, not everywhere they looked." | Decided that greps are excluded ([D-17](decisions.md#d-17--greps-are-not-recorded)); the exact action set is recommended. |
| **Footprints** | The raw traces from one agent run, taken together. The word from the original framing; in the design it means the footsteps of a walk. | Framing term. |
| **Walk** | Every footstep in service of one prompt. A subagent's footsteps join its parent's walk. | Decided ([D-21](decisions.md#d-21--a-walk-is-one-prompt), [D-18](decisions.md#d-18--every-agent-counts-behavior-is-the-filter)). |
| **Walk file** | The committed record of one walk: one file, written once when the walk ends, never edited. Lives in the working tree. | Location decided ([D-20](decisions.md#d-20--walk-files-live-in-the-working-tree)); format recommended ([R-7](decisions.md#r-7--one-jsonl-file-per-walk)). |
| **Trail** | What emerges when many walks keep crossing the same files in roughly the same order. Never stored; computed by the compiler. Strengthens with repetition, fades with disuse ("grows over"). Insertions and deletions both make trails. | Concept decided ([D-1](decisions.md#d-1--intent-as-data-is-an-emergent-pattern), [D-7](decisions.md#d-7--insertions-and-deletions-are-both-trails-history-is-kept)); scoring recommended. |
| **Cairn** | "an intentional marker at a point that signals the presence of a trail worth keeping, whether or not it has been traveled recently." A hold against decay. | Definition decided ([D-2](decisions.md#d-2--what-a-cairn-is)); its form (commit footer or trailer) is open. |
| **Blaze** | A short note a hook adds when an agent opens a file, drawn from the trails: "walks that read this usually also needed Y; Z was a dead end." Named by Reif after "the colored blazes on a trail that correspond to the map." The read is the query. | Decided as the primary delivery ([D-16](decisions.md#d-16--blazes-read-triggered-notes)); rules recommended. |
| **Map** | Curated wayfinding: the layer people or tools build on purpose (CAC's maps and routes are the example). Trails could feed maps; it does not author them. | Framing term. |
| **Compiler** | The deterministic step that turns walk files plus git history into the index that blazes and queries read. No model. | Decided ([D-8](decisions.md#d-8--a-compiler-turns-the-store-into-a-report), [D-14](decisions.md#d-14--no-model-anywhere-inside-trails)). |
| **Report** | Whatever the compiler hands an agent. Reif: what it says is unknown until there is plumbing to test. Current shape: blazes plus a query tool, never more markdown. | Partly decided ([D-11](decisions.md#d-11--build-the-plumbing-then-test-what-the-report-says), [D-15](decisions.md#d-15--no-markdown-output)). |
| **Query tool** | A CLI (later MCP) the agent calls with files, symbols or an intent tag and a token budget; it returns ranked "start here", "comes along" and "usually not needed", each with a strength. | Recommended ([R-12](decisions.md#r-12--query-tool-cli-first-mcp-second)). |
| **Index** | The local, rebuildable SQLite database the compiler writes and blazes read. Never committed. | Recommended ([R-8](decisions.md#r-8--local-sqlite-index-never-committed)). |
| **Heat** | A file's strength on the trails: reads weigh less than edits, fading with the number of later walks, not calendar time. | Recommended ([R-10](decisions.md#r-10--compiler-v1-rules)). |
| **Read-before-edit link** | A file read earlier in a walk that then edits another file links the two. Support counts walks, not reads. | Recommended ([R-10](decisions.md#r-10--compiler-v1-rules)). |
| **Dead end** | A file read in walks that never led to an edit linked to it. | Recommended ([R-10](decisions.md#r-10--compiler-v1-rules)). |
| **Desire line** | Landscape-architecture term for a path worn by use rather than designed. The real-world model for a trail. | Framing term. |
