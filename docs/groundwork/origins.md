# Origins

Where the Trails idea came from, and the older ideas that fed it. Background
for the spec author: these are Reif's earlier ideas, not decisions. Where one
was later decided or replaced, the entry says so.

## Intent as wayfinding (May 2026)

The seed idea, from Reif's notes in May 2026:

- **The analogy:** you get through an airport by reading cheap signs like
  "A4", not the contractor's floor plans. Coding agents read the floor plans:
  they load much of the repo for every edit, because the code is a map that
  matches the prompt poorly.
- **Intent as the map:** a prompt is the way in, so a record of the decisions
  behind the code fits it better than the code does. A tiny wayfinding agent
  could hand a flight plan to a bigger pilot agent.
- **The lost plan:** before acting, an agent works out why this change solves
  this prompt, then throws that plan away. Git keeps the what; nothing keeps
  the why.
- **Put it in git:** a structured commit footer such as `INTENT: <problem
  solved>` and `SCOPE: <files touched>`, enforceable by a commit wrapper.
  Every agent already reads git, so `git log --grep` becomes the lookup. In
  Reif's words: "an automation for git discipline that functions as a lookup
  table to expedite coding agent deployment."
- Open then: the shortest useful format, and how to keep the record from
  becoming noise.

What changed by December: the footer became the **cairn** (D-2), and the
behavioral record of reads and edits became the main signal, written by hooks,
not by agents (D-10).

## The four words (December 2026)

On 2026-12-18 the idea was reframed as a progression from emergent to
deliberate: **footprints** (raw traces of one run), **trails** (footprints that
keep overlapping), **cairns** (markers set on purpose) and **maps** (curated
wayfinding, CAC's layer). Definitions: [`vocabulary.md`](vocabulary.md).

## Earlier ideas pinned on the whiteboard

About 45 ideas from Reif's 2026 notes were pinned under the four words on
2026-12-18. The ones bearing on Trails:

**Traces left by working (footprints)**
- Agents leave traces of intent as they work; upkeep happens with the work,
  not through extra model calls. *(now D-10)*
- A daemon follows agents and lays the trail; agents just work. *(the "agents
  don't author it" part holds; a daemon is left out of v1, R-6)*
- Intent comes from prompts first; people can add or edit tags but shouldn't
  have to.
- Faithful logger: a vague prompt leaves a vague tag; it never invents
  meaning.
- The map changes only when the project changes: event-driven, no polling.

**What repeats becomes a route (trails)**
- Ants follow pheromones instead of remembering, so they can have small brains
  and work longer for less.
- A cairn gains a stone each time someone passes, and decays when nobody does.
  *(the cairn was later redefined as a hold against decay, D-2)*
- Today every agent is a trailblazer; once a survey made a map, explorers
  could follow trails.
- Disagreement branches, resolution merges; settled arguments harden into an
  emergent API between models.
- Tags are claims, not facts; confidence fades as the files under them
  change.
- Agent swarms grow into a network like roots finding water.

**Markers left on purpose (cairns)**
- INTENT and SCOPE footers on commits: the why next to git's what.
- Git already tracks it and every agent reads git: no new system to keep.
- Automated git discipline that doubles as a lookup table for agents.
- A tag syntax is a protocol; how a system compresses or routes with it is up
  to that system.
- Earmark plans with `{skill::weight}` tags: prose for the lead agent,
  greppable for handoffs.

**Curated wayfinding (maps)**
- A briefing step turns the map into a short brief per agent: fresh at session
  start, a delta mid-session.
- A sidecar mirror of the source tree, versioned with git, keeps source
  folders clean. *(replaced, S-2)*
- Reveal detail by math, not names: a surface first, then more along the path
  an agent picks.
- Meaning should emerge from how systems use the tags, not be written in up
  front.
- Light readers navigate; expensive tools are deployed on site only when
  there's work to do.

**Adjacent ideas, out of scope for Trails** (D-12 keeps Trails to one vector):
MemoryTree (a layered, toggleable tree for an agent's context, like CAD
layers), Claude College (agents distilling a text by repeated note-taking and
convergence), and "systems, not characters" (an LLM system as a manifold with
budget as part of its state). Two lines from them still bear on Trails: "data
is separate from retrieval; retrieval will make or break it", and "keep
context minimal, store the rest elsewhere, and treat the repo as the source of
truth."

## A reference Reif raised

Lev Manovich's Text Time-lapse
([manovich-interactive](https://github.com/levmanovich/manovich-interactive))
colors a final text by the version each word came from. Discussed on
2026-12-18 as a way to see edit history as strata; set aside as visualization
(D-3), but it supports treating insertions and deletions as trails (D-7).
