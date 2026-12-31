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

See [how to use these notes](README.md#how-this-feeds-the-repos-own-process).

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
"significantly lower" is set for the MVP by D-35.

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

### D-24 — Evidence, not process

`2026-12-23` · Reif

Reif compared a frontier model to a world-renowned explorer sent to build a
log cabin in an unfamiliar valley:

> "he hardly needs instructions on what to look for. Whatever old maps and
> plans he can find lying around might be helpful data points to
> cross-reference with his lay of the land... but anything governing his
> process would just be frustrating."

> "the idea is that this information helps the pioneer prioritize his survey
> of the land. It doesn't dictate anything for him. It adds a behavioral
> overlay so that he doesn't need to walk to every corner of the valley to see
> it for himself."

Trails hands the agent evidence (where others went, what came along, what was
marked), never rules about how to work. A better agent should get more out of
it, not less. "Evidence, not process" is the short form agreed in discussion.

### D-25 — A cairn is a tool call

`2026-12-23` · Reif

> "I think it's a tool call. The LLM doesn't write to the store, but it knows
> where it's reading and writing, and it can recognize when something is
> important (especially when given written criteria for when/where/why to
> place cairns, which I'd imagine the repo would provide if the user wanted to
> make the most of cairns)."

Keeps D-10 intact: the agent or the user chooses where a cairn goes, and
Trails writes the record deterministically. Proposed shape:
[R-18](#r-18--cairn-shape).

### D-26 — Cairn safeguards are config; the tool stays narrow

`2026-12-23` · Reif

> "those safeguards on cairns are config-level. As with any tool development,
> we need to be clear about what the tool itself solves, and what is up to the
> user to implement effectively. The tool could ship with a template for
> demonstration purposes. I wouldn't start off by using cairns at all, at
> least not widely."

On v1: "I'm on the fence as to whether to keep it for v1, but let's explore
the idea more." Settled by D-37: stubbed, not built.

### D-27 — Prompts can be committed, behind a config switch

`2026-12-23` · Reif

> "I think they could be committed. Earlier exploration raised a flag about
> some users not wanting to commit their prompts to the repo. I've never felt
> that way myself, but I suppose it's a valid consideration, in which case I
> think it could be a switch in config."

Replaces the prompt part of [R-5](#r-5--never-stored). Proposed modes and a
secret scan: [R-20](#r-20--prompt-modes-and-a-secret-scan).

### D-28 — Prompt keys and a private store: stub in v1, build later

`2026-12-23` · Reif

Reif asked whether walk files could carry keys to prompts kept in a private
database instead of the prompts themselves. After the design in
[R-21](#r-21--room-in-the-walk-format-for-a-prompt-key):

> "This sounds like a later version feature to stub out, not develop in v1."

### D-29 — Recency needs weight

`2026-12-23` · Reif

> "if an agent is building a new feature or doing a major refactor that is
> different from the established paths, or if critical docs were recently
> added but not yet visited/made into a worn "trail", if presented a certain
> way, the trails data could be counterproductive. … especially in the case
> where new, important things have been added but not well traveled, I think
> there's a problem to solve. Recency needs some weight."

The weak spot of any popularity signal: what's worn stays worn, and new ground
looks like nothing. Proposed answer: [R-22](#r-22--two-numbers-per-file-walk-count-and-change-age).

### D-30 — Two signals, kept apart; the metaphor is shorthand for math

`2026-12-23` · Reif

> "An expert tracker is going to notice fresh tracks alongside well worn
> trails. They say two different things. Their combination says something
> more."

> "We can informally name those four classifications/profiles for the sake of
> our design iteration, but let's make sure not to overapply the metaphor
> prose where we're really talking about math applied to data."

So how much a file is walked and how recently it changed stay separate
signals, and the report can draw meaning from the pair. Names like "worn" or
"fresh ground" are working labels; the spec states the numbers.

### D-31 — Layered delivery, not one big map

`2026-12-23` · Reif

Reif asked: "Do we start with a high level repo overview, then narrow in to the
file and code level, or just put it all in a map and rely on the agent to find
what's most useful as it goes." He answered "Agreed." to this proposal:

1. **At prompt time:** a short, bounded overview (a few hundred tokens) of
   likely starting files for this prompt, plus recently changed, little-walked
   files nearby. Matched by keyword from the prompt-submit hook, no model.
2. **On read:** a one-line blaze for the file just opened (D-16).
3. **On request:** the query tool for anything deeper (R-12).

A full map up front costs tokens every session on parts the task never
touches, and is the "more markdown" outcome D-15 rules out. The prompt-time
layer reverses part of [R-16](#r-16--left-out-of-v1); D-36 puts it in the MVP.

### D-32 — FYI, not a contract

`2026-12-23` · Reif

> "presenting this data as a FYI, not a contract, is an important gradient to
> understand. It needs to be heavy enough to be useful (as in, cut read
> tokens), but not so heavy that it causes an agent to miss critical files, or
> files that become critical later in the session"

How to keep it that way: [R-23](#r-23--present-it-as-information-not-instructions).

### D-33 — Optimize read tokens saved against missed files, per repo profile

`2026-12-23` · Reif

On the trade-off between read tokens saved and files the agent missed:

> "Right, that's what we're optimizing for. I expect it varies with codebase
> size, complexity, and cohesiveness, and more. A massive slop spaghetti repo
> (or the codebase of a 30 year old enterprise that recently unleashed the
> agentic firehouse) will have a different profile than a tightly focused dev
> team's startup project from 2027, or a solo dev's indie game."

Measuring it: [R-24](#r-24--tune-the-weight-against-a-missed-files-metric).
Fitting it to the repo: [R-25](#r-25--thresholds-come-from-the-repo-not-fixed-defaults).

### D-34 — MVP audience: open source, solo dev to small-medium team

`2026-12-23` · Reif

> "to get our MVP in working order, we're targeting open source projects from
> the solo dev up to a small-medium sized team. We can and should anticipate
> scale"

Large enterprise repos are not the MVP's target. What follows for the MVP:
[R-27](#r-27--what-the-mvp-audience-implies).

### D-35 — The MVP may score up to 10 points lower

`2026-12-29` · Reif

Sets the margin for "without scoring significantly lower" (D-13). Reif said
"yes" to 10 points for the MVP, stated openly and tightened later. Ten points
takes about 60 to 120 paired runs to confirm; 2 points takes about 1,400 to
2,900 ([the sums](../mvp-brief.md#how-well-know-it-works)).

### D-36 — The prompt-time overview is in the MVP

`2026-12-29` · Reif

Reif's "OK" to including it, built last, behind a switch, and kept only if the
paired runs favor it. It is the only layer that can point to a new file nobody
has opened (D-29). Settles what D-31 left open and replaces that part of R-16.

### D-37 — Cairns are stubbed, not built, in the first version

`2026-12-29` · Reif

> "leave out of first version, stub out"

The walk store reserves the record; no command places one and nothing reads
it. Settles what D-26 left open.

### D-38 — The MVP stores no prompts

`2026-12-29` · Reif

Reif's "OK" to leaving stored prompts, and the switch from D-27, out of the
MVP. On a public repo a stored prompt is public for good, and storing them
calls for a secret scan (R-20). The walk format keeps room for them (R-21).
Until then the overview matches the prompt's words against file paths and
commit messages.

### D-39 — ttrpg-library is the first test repo

`2026-12-29` · Reif, choice delegated

> "use core or ttrpg-library as the first repo. your call"

Picked ttrpg-library. Both are public TypeScript repos of about 100,000 lines
built with Claude Code, but its history gives a fairer test. Counted on `main`
on 2026-12-29:

| | ttrpg-library | core |
|---|---|---|
| Commits on `main` | 439 | 61 |
| Of those, touching 2 to 30 files | 316 | 43 |
| Code files that already existed on Dec 15 | 493 of 885 | 63 of 336 |

The git-only comparison needs many ordinary commits to learn from, and walks
only help if the files they crossed still exist. core was largely rebuilt in
December. Its strong test suite makes it a good second repo with a different
profile (D-33).

### D-40 — v1 is for Claude Code and Codex

`2026-12-29` · Reif

> "I'm developing this first version for both Claude and Codex, also using
> both."

Both hosts record and receive hints in the first version. Replaces R-6's order.

### D-41 — v1 captures shell work, conservatively

`2026-12-29` · Reif, as recorded in PR 4; no quote kept

Acts on R-28. "Conservatively" means that anything unclear is skipped and
counted. The [shell contract](../../spec/shell.md) says how: reads are parsed,
edits are observed by comparing the tree.

### D-42 — Developers choose which walks to commit

`2026-12-29` · Reif, as recorded in PR 4; no quote kept

Narrows D-6. The store is still committed, but each walk is a file a developer
can leave out. D-44 covers cloud sessions, where an agent may commit first.

### D-43 — Trails uses Trails

`2026-12-29` · Reif

> "Trails itself will use trails once we have a working version."

The [recording check](../../spec/recording-check.md) turns recording on here as
soon as capture works. Hints follow once they are built and reviewed.

### D-44 — Cloud agents may push walks in three repos

`2026-12-31` · Reif

> "yes, cloud agents can push walks in all three repos"

The repos are Trails, ttrpg-library and core. Walks reach the remote before a
person has looked at them, and review happens in the pull request. Otherwise
most cloud work would be lost with its container. Any other repo decides for
itself when it [sets up](../../spec/setup.md#cloud-sessions).

## Research recommendations

These are dated proposals. The [v1 contract](../../SPEC.md) governs. It replaces
R-6's order (D-40), stores a walk as parts where R-7 has one file, keeps the
index per worktree where R-8 shares it, and uses a window of recent walks in
place of R-2, R-3 and R-10's weights.

### R-1 — Grain: footstep, walk, commit

`2026-12-18` · proposed in discussion

Footstep = one read or edit; walk = all footsteps for one prompt; commit =
where a walk becomes history. The walk part is now decided (D-21).

### R-2 — Edits press harder than reads

`2026-12-18` · proposed; weights from Mylyn (read 1, edit 2)

### R-3 — Decay counts work, not calendar time

`2026-12-18` / `2026-12-19` · proposed; from Mylyn's event-count decay

Nothing is erased (D-7); fading is computed at compile or query time, by the
number of later walks, so an idle repo doesn't forget everything. A cairn makes
a trail more resistant to decay (D-2 and its 2026-12-23 follow-up, R-18).

### R-4 — Intent text comes only from text that already exists

`2026-12-18` · proposed

Since nothing may summarize a walk (D-10), intent labels come from the commit
message or cairn, the branch name, or the task title.

### R-5 — Never stored

`2026-12-19` / `2026-12-22` · proposed

Prompts, transcripts, tool output, file contents, absolute paths. Only paths,
line ranges, counts and commit ids. This also answers the privacy pushback
Entire got for committing whole sessions.

Prompts: replaced on 2026-12-23 by D-27 (committed behind a config switch).
The rest still stands.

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
cairns slow decay on their targets (R-18); a git co-change map as the baseline from the same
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

Prompt-time injection: reopened on 2026-12-23 by D-31 (a small prompt-time
overview); in the MVP by D-36.

### R-17 — Report signals: trailheads, worn paths, overgrowth

`2026-12-23` · proposed in discussion, following D-24

What would save an agent the most exploration:

- **Trailheads:** where walks with a similar ask usually started, which skips
  the first blind greps. How they are found: [R-19](#r-19--trailheads-are-computed-not-cairns).
- **Worn paths:** files usually read together, so one read suggests the next.
  R-10's read-before-edit links are one kind.
- **Overgrowth:** areas no walk has crossed lately, a hint that they may be
  stale or abandoned.

A trail says people came here, not why. The agent works out "why here" once it
arrives, so Trails doesn't need to store reasons (D-14).

### R-18 — Cairn shape

`2026-12-23` · proposed, building on D-25 and D-26

- **Call:** `trails cairn <target> --why "..."`, a CLI command first and an
  MCP tool later. People use the same command.
- **Record Trails writes:** target (repo-relative path, optional line range or
  symbol); placed by (human or agent) plus the walk id, which ties it to the
  prompt; commit and time; a short why with a hard length cap.
- **Effect:** puts a floor under decay for its target (D-2 follow-up: cairns
  modulate decay, they don't override it), and shows up as a blaze when an
  agent reads the target. A signal, never a rule.
- **Lifecycle:** follows git renames. If the target is deleted, the cairn is
  marked orphaned, not erased (D-7). Removing one is an explicit command.
- **Criteria:** the repo's own guidance on when a cairn is worth placing, in
  `AGENTS.md` or `.trails/cairns.md`.
- **Tool vs config (D-26):** the tool owns the record, its provenance fields
  and the decay floor. Caps, weighting and hardening are policy in config,
  shown in a demo template. Example policies: a cap per walk; agent cairns
  weighted below human ones; an agent cairn that hardens only when a second
  walk places one at the same spot. Provenance is the part the tool must get
  right, so that config has something to act on.

Why keep cairns at all: decay buries places that matter but are rarely visited
(a migration, a security config, an invariant nobody touches for months).
Cairns cover that blind spot of a purely behavioral signal. The risk is that
they become the one hand-curated part and drift toward another `AGENTS.md`,
hence the narrow primitive. Open: whether the why is allowed, or a cairn is a
bare marker ([open questions](open-questions.md#cairns-and-intent)).

### R-19 — Trailheads are computed, not cairns

`2026-12-23` · proposed; Reif asked, hasn't decided

A trailhead is behavior: where walks actually started. A cairn is a deliberate
mark. Making trailheads cairns would turn the emergent signal into curation.
The compiler finds them at query time from walks' first few footsteps, grouped
by a stand-in for the ask:

- **Destination** (what the walk ended up editing): clean and needs no model,
  but a new session doesn't know its destination yet.
- **Branch or issue title:** usually there, cheap, a rough match.
- **The prompt,** by plain keyword match: the best match, still no model;
  needs prompts stored (D-27, R-20).

The commit is where a walk lands, its outcome, not a trailhead. A person may
still place a cairn at a trailhead ("start here for auth work"). That is a
signpost, an exception, not what a trailhead is. Trailheads fade like any
trail.

### R-20 — Prompt modes and a secret scan

`2026-12-23` · proposed, following D-27

`prompts = full | keywords | off`. Keywords mode stores only terms extracted
deterministically, so trailhead matching (R-19) still works when full text is
off. Whatever the default, a deterministic secret scan on write
(gitleaks-style pattern matching) runs before a prompt enters a walk file.

Who would turn full text off: anyone who pastes secrets into prompts (the real
risk, since scrubbing git history is painful), public repos, teams bound by
client confidentiality, and people who'd rather their phrasing and dead ends
not become a reviewable record.

### R-21 — Room in the walk format for a prompt key

`2026-12-23` · proposed; the private store itself waits for a later version
(D-28)

v1's walk format gives the prompt a field that can hold either text or a key,
so the later feature needs no format change. The later design, modeled on Git
LFS's pointer files:

- The walk file stores a key, a hash of the prompt keyed with a team secret
  (an HMAC), so short prompts can't be guessed by hashing likely text.
- The text goes to a private store under that key. Options: local only (in
  `.git/trails/`, each developer sees only their own prompts), a private
  sibling repo (access is repo permissions; the simplest shared option), or a
  team server or bucket (most flexible, but infrastructure to run).
- The compiler resolves the keys it can reach. Anyone without access still
  gets the trail, without prompt matching.
- Deleting a prompt from the store forgets it cleanly; the pointer in history
  stops resolving.

Cost: the first part of Trails that isn't just files in the repo.

### R-22 — Two numbers per file: walk count and change age

`2026-12-23` · proposed, following D-29 and D-30

Each file or range gets two separate numbers: a **decayed walk count** (how
much agents have read or edited it, weighted toward recent walks, R-3) and a
**change age** from git (how long since it was added or last changed). Working
labels for regions of that space:

| Label | Walk count | Change age |
|---|---|---|
| Worn | high, recent | any |
| Overgrown (R-17's overgrowth) | high, but not lately | any |
| Fresh ground | low or zero | recent |
| Off-trail | the current walk has left all walked paths | any |

What the pair says that neither says alone:

- High walk count, recent change: an area agents rely on just moved; their old
  reading habits may be wrong there. Worth a closer look, not a faster one.
- Low walk count, recent change: new material nobody has used yet (the
  new-docs case in D-29).
- High walk count, old change: stable and well understood.
- Walks drifting off a path after a change: the change rerouted work; visible
  only by comparing the two over time.

Also: walks on the current branch count more, so a refactor branch wears its
own trail within a few prompts; and counts are shown with zeros ("0 walks,
added 2 days ago"), never as a ranked list where unwalked files drop off.

### R-23 — Present it as information, not instructions

`2026-12-23` · proposed, following D-32

- **Additive only:** Trails says where to look first, never what to skip. A
  file it doesn't mention is as reachable as it is today, so the worst case is
  the agent's normal search.
- **Plain numbers, no imperatives:** "41 walks, last changed 3 days ago", not
  "start here" or "ignore this". Agents weigh numbers; they tend to obey
  instructions. (Supersedes the "start here" wording in R-12.)
- **Sample size shown:** 2 walks and 200 walks must not read with the same
  confidence.
- **Follows the session:** a blaze on every read reflects where the agent is
  now, so a file that becomes critical mid-session shows up then, not only in
  the prompt-time guess.

### R-24 — Tune the weight against a missed-files metric

`2026-12-23` · proposed, following D-32 and D-33

Treat the weight as a few tunable numbers (how many files the overview lists,
how much a blaze says, the thresholds between R-22's regions) and sweep them in
the benchmark. Two metrics against each other:

- **Read tokens saved** against the control run.
- **Missed files:** files the final change needed (edited, or required to pass
  tests) that the agent found late or never read.

The target setting is where read tokens drop most before missed files start to
climb. Details: [`evaluation.md`](evaluation.md#weight-and-repo-profiles).

### R-25 — Thresholds come from the repo, not fixed defaults

`2026-12-23` · proposed, following D-33

Trails measures the repo it is in and sets thresholds from the data, still with
no model:

- **Size:** files and lines an agent could read.
- **Concentration:** how unevenly walks spread across files.
- **Clustering:** how reliably the same files are read together.
- **Churn:** how fast files change relative to how often they're walked; high
  churn means faster decay.

Thresholds become relative ("top few percent by walk count here"). Below some
walk count, Trails stays quiet; on a small repo the agent may read most of it
anyway, and that is an honest result.

### R-26 — Record the same everywhere; adapt only in the compiler

`2026-12-23` · proposed, from Reif's point that git "works like a charm for all
these cases"

Git fits every kind of repo because it records facts and leaves judgment to
its users. Trails borrows the split: the walk store records what happened, the
same way in every repo; all variation between repo profiles lives in the
compiler's interpretation, which is adaptive and configurable. Caveat (Reif:
"Fair point"): git has scale edges of its own (huge monorepos, binaries
needing LFS), worth remembering as walk files pile up.

### R-27 — What the MVP audience implies

`2026-12-23` · proposed, following D-34

- **Cold start matters most:** small teams produce walks slowly, so measure
  early how few walks Trails needs before it says anything useful.
- **Benchmark corpus:** open source repos in that size range, which can be
  forked freely for control and test runs.
- **Anticipate scale cheaply:** keep walk files append-only and compactable
  (R-7, `trails pack` in R-13), so a busy repo doesn't hit a wall.

### R-28 — Record reads and edits made through the shell

`2026-12-29` · proposed, from looking at real sessions

Changes R-6 and the capture rules in [`stack.md`](stack.md#capture-across-agents),
which log only Claude Code's Read, Edit and Write tools. In nine cloud sessions
on ttrpg-library and core (one page of each transcript),
two file reads used the Read tool, about 40 shell commands read files with
`sed -n`, `cat` and the like, and no edit used Edit or Write. As planned, the
hooks would have recorded almost nothing.

- **Reads:** parse file paths and line ranges out of the common read commands.
  Approximate; an unrecognized command is skipped, not guessed.
- **Edits:** compare the working tree before and after a shell command, since
  scripts can write files in ways no parser will catch.
- **Searches** through the shell stay out (D-17).

The hooks already run on shell commands and can answer them with a blaze. It
moves the shell parser planned for Codex in slice 3 into the first slice. Not
checked: sessions run on a local machine, which may use the Read tool more.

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
