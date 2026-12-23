# Decisions so far

Dated log of what has been settled about Trails, and what has only been
proposed. Oldest first, because the later entries build on the earlier ones.
Dates are Pacific time.

- **Decided (D-n):** Reif made the call. His words are quoted where they carry
  the decision. Treat as settled unless he reopens it.
- **Recommended (R-n):** proposed in discussion or research, not confirmed by
  Reif. A starting point for the spec, to confirm or replace.
- **Superseded (S-n):** ideas that were considered and replaced, kept so the
  reasoning isn't lost.

None of these has been acted on in code yet, so none is in the repo's
[`DECISIONS.md`](../../DECISIONS.md) ([README](README.md#how-this-feeds-the-repos-own-process)).

## Decided

### D-1 — Intent as data is an emergent pattern

`2026-12-18` · Reif

> "I'd start to define 'intent as data' as an emergent pattern of user
> interaction that becomes more legible over time. That's the trails idea. One
> person walks across a field, hardly a trace. A hundred, a cowpath. A year
> goes by, it grows over."

Intent is not a record anyone writes; it is the density that shows up when
walks overlap, and it fades without use.

### D-2 — What a cairn is

`2026-12-18` · Reif

> "A cairn is more like an intentional marker at a point that signals the
> presence of a trail worth keeping, whether or not it has been traveled
> recently."

So a cairn is the one thing allowed to override decay. Its physical form is
open ([open questions](open-questions.md#cairns-and-intent)).

Manual follow-up 2026-12-23: Cairns don't *override* decay, they modulate it. Trails emerge deterministically from agent behavior, but a cairn is a marker added deliberately (either by the user, or by an agent) that makes a trail more resistant to decay.

### D-3 — For agents, not visualization

`2026-12-18` · Reif

> "It's for agents. It would be cool to visualize it, but this is about
> alignment, drift control, and efficient codebase navigation."

### D-4 — It lives in the repo and yields a map smaller than the code

`2026-12-18` · Reif

> "I kinda want this to live in repo, too. So this isn't part of an agent's
> memory or something that lives on a user's desktop. … The map is smaller
> than the whole codebase. I guess the basic idea is that your worker or
> orchestrator reads the map, instead of fanning out explore subagents all
> over the repo, and scopes the task according to the map. Maybe it's
> layered … so you can narrow in."

Layering is a direction, not settled.

### D-5 — It maps behavior, not content

`2026-12-18` · Reif

> "unlike repowise … this isn't a map of the content, but more behavioral
> information"

### D-6 — The store is committed; its format is whatever consumes best

`2026-12-18` · Reif

> "Trails is committed. And it really doesn't need to be folders with a bunch
> of files. It could all be one sqlite or something. It could be any file
> format. Whatever is most efficient and optimal for consumption."

Reif accepted the point that a committed binary database won't merge across
branches ("Totally hear you on the sqlite bit"), which led to
[R-7](#r-7--one-jsonl-file-per-walk) and [R-8](#r-8--local-sqlite-index-never-committed).

### D-7 — Insertions and deletions are both trails; history is kept

`2026-12-18` · Reif

> "where we deviate from the landscape metaphor here is that both insertions
> and deletions are trails, and they both tell you something valuable. Git
> history keeps all the stuff. This does too. It's not even separate from
> git; the idea is that it extends it"

### D-8 — A compiler turns the store into a report

`2026-12-18` · Reif

> "I think the LLM isn't walking .trails; a compiler is turning it into a
> report. Maybe even with some parameters fed in. Could be an MCP."

### D-9 — Git notes are set aside

`2026-12-18` · Reif

> "I ran into git notes back in May too and while I like it, I think speed
> and efficiency will demand a more distilled format with better retrieval."

### D-10 — Writing is deterministic: no model, no tokens

`2026-12-18` · Reif

> "very important that trails isn't being written by LLMs or counting towards
> token usage as it gets updated. The writing is deterministic. The agent
> doesn't even see it."

### D-11 — Build the plumbing, then test what the report says

`2026-12-18` · Reif

> "I don't know what the report would say tbh. Seems to me that once we have
> the plumbing set up, we'll need to do some testing and measuring."

### D-12 — Narrow scope: one vector, integrate with the rest

`2026-12-19` · Reif

> "these agent context engineering tools can often become sprawling messes.
> There are so many potential vectors, and I think a good tool solves an
> important one very well while integrating with the other tools in the
> ecosystem."

### D-13 — Win condition: cheaper without performance loss

`2026-12-19` · Reif

> "A marker of success for this project would be to demonstrably cut
> exploration without scoring significantly lower on a variety of
> benchmarks. And if it scored higher, that would be excellent, but I think
> 'cheaper without performance loss' is a good win condition"

How to test it: [`evaluation.md`](evaluation.md). The margin for
"significantly lower" is open.

### D-14 — No model anywhere inside Trails

`2026-12-19` · Reif

> "My instinct says trails is a purely deterministic system, and does not
> include any models of its own."

Extends D-10 from writing to the whole system: the agent supplies meaning,
Trails supplies counts and links. Recorded as decided in the research doc's
Dec 19 decisions list.

### D-15 — No markdown output

`2026-12-19` · Reif

> "I think if all this produces is more markdown, it's not gonna be a useful
> tool."

### D-16 — Blazes: read-triggered notes

`2026-12-19` · Reif

> "I like read-triggered notes; they're like the colored blazes on a trail
> that correspond to the map."

Blazes are the first delivery channel; rules in [R-11](#r-11--blaze-rules).

### D-17 — Greps are not recorded

`2026-12-19` · Reif

> "I don't think it should record greps. A lot of agents grep like 70% of the
> repo these days. … trails record where the agents walked, not everywhere
> they looked."

A search that pays off is followed by a read, and the read is recorded.

### D-18 — Every agent counts; behavior is the filter

`2026-12-19` · Reif

> "Yes, explore subagents count. We're not distinguishing between agent types
> here, because they vary so much. I think behavior is what we filter."

Consequence: log every read, filter at compile time by what reads led to.

### D-19 — The v1 bar: you forget it's there

`2026-12-21` · Reif

> "I want this tool to be minimally intrusive in someone's development
> pipeline, fast, cheap, and easy to use. Like git, or a well worn trail;
> after a while, you forget it ever wasn't there."

### D-20 — Walk files live in the working tree

`2026-12-21` · Reif

> "walk files live in the tree. Better to see it in git status than lose the
> trail"

Chosen over a separate git ref (the approach Entire uses).

### D-21 — A walk is one prompt

`2026-12-21` · Reif

> "a prompt is a better unit"

Chosen over one walk per session or task.

### D-22 — Rust

`2026-12-21` · Reif

> "rust it is"

Chosen over Go after a side-by-side ([`stack.md`](stack.md#rust-or-go)).

### D-23 — Trails is the working name only

`2026-12-22` · Reif

> "Let's stick with trails for now, and keep it as a preliminary name. I will
> rename it in the future."

He considers the name ruled out long term by Entire's named feature "Trails"
("a named feature in entire, which is a major project operating in a similar
space"). Name research: [`stack.md`](stack.md#name).

## Recommended, not confirmed

Each came out of discussion or research. Reif has not said yes or no unless
noted.

### R-1 — Grain: footstep, walk, commit

`2026-12-18` · proposed in discussion

Footstep = one read or edit; walk = all footsteps for one prompt; commit =
where a walk becomes history. The walk part is now decided (D-21).

### R-2 — Edits press harder than reads

`2026-12-18` · proposed; weights from Mylyn (read 1, edit 2)

### R-3 — Decay counts work, not calendar time

`2026-12-18` / `2026-12-19` · proposed; from Mylyn's event-count decay

Nothing is erased (D-7); fading is computed at compile or query time, by the
number of later walks, so an idle repo doesn't forget everything. A cairn pins
a trail against decay (D-2).

### R-4 — Intent text comes only from text that already exists

`2026-12-18` · proposed

Since nothing may summarize a walk (D-10), intent labels come from the commit
message or cairn, the branch name, or the task title.

### R-5 — Never stored

`2026-12-19` / `2026-12-22` · proposed

Prompts, transcripts, tool output, file contents, absolute paths. Only paths,
line ranges, counts and commit ids. This also answers the privacy pushback
Entire got for committing whole sessions.

### R-6 — Capture through agent hooks only, Claude Code first

`2026-12-22` · stack research

No daemon, no git hooks. One adapter per agent inside the binary. Claude Code
first because its `PostToolUse` hook can both see a read and answer it with a
note; Codex next. Details: [`stack.md`](stack.md#capture-across-agents).

### R-7 — One JSONL file per walk

`2026-12-22` · stack research

`.trails/walks/<year-month>/<walk id>.jsonl`, time-ordered ULIDs, written once
when the walk ends and never edited, so two branches never touch the same file
and no merge driver is needed. During the walk, footsteps buffer in
`.git/trails/pending/`, one file per session and agent id. Why not one shared
log: GitHub's web merge ignores `merge=union`.

### R-8 — Local SQLite index, never committed

`2026-12-19` / `2026-12-22` · proposed

At `.git/trails/index.db` in the git common directory (shared by worktrees),
rebuilt when the set of walk files changes.

### R-9 — Edit detail comes from git at compile time

`2026-12-22` · stack research

Insertions and deletions come exact from the diff between a walk's start and
end commits; hooks record only file and line range.

### R-10 — Compiler v1 rules

`2026-12-19` / `2026-12-22` · proposed

Heat (reads 1, edits 2, fading by later walks); read-before-edit links
(support counts walks); dead ends; insertions and deletions from the diff;
cairns pin their walk; a git co-change map as the baseline from the same
tool. Rules carry a version (`--rules v1`) and thresholds are flags, so one
history can be recompiled under new rules while testing.

### R-11 — Blaze rules

`2026-12-19` · proposed

One or two lines naming at most two or three files; once per file per walk; a
cap per walk (10 to start); only when the trail is strong, silence by default;
drawn from the same index as the query tool so the two never disagree.
Delivered in Claude Code through `PostToolUse` `additionalContext`.

### R-12 — Query tool: CLI first, MCP second

`2026-12-19` / `2026-12-22` · proposed

`trails query --files a,b --budget 400 --json`. The agent supplies starting
points (the semantic part), Trails returns ranked "start here", "comes along",
"usually not needed" with strengths. MCP server (`trails mcp`) in slice 2,
taught by a short skill. This is the shape of Reif's "schema/form" idea from
Dec 19.

### R-13 — Stay out of the way in git

`2026-12-22` · stack research

`.gitattributes`: `.trails/** linguist-generated` (hidden in PR diffs) and
`.trails/** -diff`. Later, `trails pack` folds old months into one file.

### R-14 — Confident or silent

`2026-12-19` · from prior-art research

A wrong trail is worse than none (SWE-ContextBench), so the report shows few,
strong trails with their strength, and nothing when evidence is thin.

### R-15 — Label trails by provenance

`2026-12-19` · proposed, following Reif's point that "you can't exactly go
fake in a commit history"

Imported from existing agent logs, mined from git, or warm-up runs; warm-up
trails fade faster so real use takes over. See
[`evaluation.md`](evaluation.md#trails-for-projects-built-without-it).

### R-16 — Left out of v1

`2026-12-19` / `2026-12-22` · proposed

Prompt-time injection; a generated `TRAILS.md` (also ruled out by D-15);
symbols and parsing (tree-sitter, language servers); reading Entire or Agent
Trace records; any UI; network calls and telemetry; packing and pruning until
growth is measured. Full list: [`stack.md`](stack.md#left-out-of-v1).

## Superseded

### S-1 — Raw walks local, only a distilled map committed

Proposed 2026-12-18 to keep noise and prompts out of git. Replaced by D-6
("Trails is committed") and D-20; R-5 handles privacy instead.

### S-2 — `.trails/` as a mirror of the source tree

Reif's original conception, with one trail file per directory. Replaced by D-6
("doesn't need to be folders with a bunch of files").

### S-3 — Append-only log split by branch or day

In the Dec 19 report-format design. Replaced by R-7, because GitHub's web
merge ignores `merge=union`.

### S-4 — Walk files on a separate git ref

Open question on Dec 21. Replaced by D-20.

### S-5 — Go

Runner-up. Replaced by D-22.

### S-6 — Other names

"cowpath" (Reif's pick; taken on npm by an agent-playbook tool, Oct 2026) and
"herdpath" (Reif: "Nah"). See D-23.
