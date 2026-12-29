# Trails groundwork

Everything worked out about Trails before the spec, compiled so a spec author
(person or agent) can start cold. These notes feed [`SPEC.md`](../../SPEC.md);
they are not the spec. The first version is summed up in the
[MVP brief](../mvp-brief.md).

`status: pre-spec` · compiled 2026-12-22, updated 2026-12-29 · "trails" is a working name
(see [D-23](decisions.md#d-23--trails-is-the-working-name-only)).

## What Trails is

Trails records where coding agents actually go in a repo (the files they read
and edit, prompt by prompt), commits that record alongside the code, and
compiles it into small, deterministic hints that let the next agent find its
way without re-exploring the codebase.

It maps **behavior**, not content. Repowise maps what the code is; Cartographic
Agentic Contexting (CAC) curates where context lives; Trails records how the
codebase actually gets worked ([prior art](prior-art.md#positioning)).

Reif's definition of the core idea, 2026-12-18:

> "an emergent pattern of user interaction that becomes more legible over time
> … One person walks across a field, hardly a trace. A hundred, a cowpath. A
> year goes by, it grows over."

**Goals,** in Reif's words: "alignment, drift control, and efficient codebase
navigation." It is for agents, not for visualization.

**Win condition,** in Reif's words: "demonstrably cut exploration without
scoring significantly lower on a variety of benchmarks … 'cheaper without
performance loss'."

**MVP audience,** in Reif's words: "open source projects from the solo dev up
to a small-medium sized team. We can and should anticipate scale" (D-34).

**Bar for v1,** in Reif's words: "minimally intrusive in someone's development
pipeline, fast, cheap, and easy to use. Like git, or a well worn trail; after a
while, you forget it ever wasn't there."

## How to read these notes

| File | Holds |
|---|---|
| [`vocabulary.md`](vocabulary.md) | The terms (footstep, walk, trail, cairn, blaze, map …), each defined once. |
| [`decisions.md`](decisions.md) | Dated log. **Decided** (Reif's call, his words quoted) kept apart from **Recommended** (proposed in research, not confirmed). |
| [`design-sketch.md`](design-sketch.md) | The system as it stands: capture, store, compile, deliver. Links to decisions; restates none. |
| [`stack.md`](stack.md) | Implementation research for v1: language, hooks per agent, file layout, budgets, thin first slice, name search. |
| [`evaluation.md`](evaluation.md) | Read precision and efficiency, the win condition as a test, baselines, retroactive trails. |
| [`prior-art.md`](prior-art.md) | Neighboring projects, research to borrow, signs of demand, where Trails must differ. |
| [`origins.md`](origins.md) | The May 2026 "intent as wayfinding" idea and the older ideas pinned on the whiteboard. |
| [`open-questions.md`](open-questions.md) | Everything still undecided, in one list. |

**Rule of thumb for the spec author:** anything marked *Decided* is settled
unless Reif reopens it. Anything marked *Recommended* is a starting point to
confirm or replace. Anything in [`open-questions.md`](open-questions.md) must
not be built against until answered.

## Where this came from

Compiled from the ai-development channel's discussion (2026-12-18 to
2026-12-23), two research docs ("Trails: prior art and the gap" and "Trails
v1: recommended tech stack", folded into [`prior-art.md`](prior-art.md),
[`evaluation.md`](evaluation.md) and [`stack.md`](stack.md)), and the
whiteboard "Footprints, trails, cairns, maps" ([`origins.md`](origins.md)).
Dates are in Pacific time unless marked UTC. Research sources were read on the
dates given in each file; anything that moves (versions, prices, registries)
should be rechecked before the spec relies on it.

## How this feeds the repo's own process

Per [`AGENTS.md`](../../AGENTS.md) "Recording decisions", `DECISIONS.md` logs
only decisions a PR acts on. Nothing here has been acted on yet, so
[`decisions.md`](decisions.md) holds them until the spec PR adopts them; that
PR moves the ones it uses into `DECISIONS.md` and the unresolved ones into
`SPEC.md` "Open questions".
