# Prior art and positioning

What exists near Trails, what research it can borrow, and where it has to be
different to matter. From research on 2026-12-19; pages' dates are their own.

**Short answer:** the gap is real but narrow, and closing from two sides.
Content maps (Repowise, Aider, code graphs) and git-native session capture
(Entire, Agent Trace, git-ai) are both active and funded. Nobody ships a
distilled, committed, decaying map of how agents actually move through a repo;
it exists only as a feature inside other tools and in one developer's blog.

- **Closest idea:** a solo developer's code map that turns every agent read
  and edit into a co-touch matrix, fused with git co-change. No decay, no
  intent, no published code.
- **Closest plumbing:** Entire ($60M seed, Feb 2026) commits whole agent
  sessions into git refs via hooks. Trails could read those records instead of
  competing with them.
- **Strongest evidence it would pay:** reading and searching take about half
  of a coding agent's tokens (FastContext), and 1992 to 2007 research on edit
  wear, Mylyn and co-change mining showed shared navigation helps people.
- **Biggest risk:** badly chosen past experience makes agents worse than none
  (SWE-ContextBench), and git co-change alone may capture most of the value.
  That is the first thing to measure.

## Positioning

Agreed in discussion on 2026-12-18, from Reif's framing (D-5):

| Tool | Maps |
|---|---|
| Repowise | What's in the codebase (content) |
| Cartographic Agentic Contexting (CAC) | Where context lives (curated structure) |
| Trails | How the codebase actually gets worked (behavior) |

Trails and CAC fit together: Trails finds the well-worn paths, and CAC's
curated routes are where someone decides to set a cairn. Whether Trails is a
contribution to either project or its own thing is open.

## How a session reads a repo today

From discussion on 2026-12-23, summarizing how current agents work (not
freshly sourced; recheck before the spec cites it):

1. **At startup** the harness loads instruction files (`CLAUDE.md` or
   `AGENTS.md`, plus nested ones as the agent moves into folders), and
   sometimes git status or a directory listing.
2. **After that, agentic search** driven by the model: listing folders,
   globbing filenames, grepping for words from the prompt, opening files whose
   names look relevant, following imports. The choices come from training, not
   code.
3. **Some tools add retrieval:** Cursor keeps an embeddings index; Aider ranks
   files in a tree-sitter "repo map" by how often they're referenced; Claude
   Code uses no index and relies on search plus explore subagents.
4. **Nothing carries over.** Apart from instruction files and memory, every
   session rebuilds its map from scratch.

So relevance today is guessed from names and grep hits, or computed from
content (embeddings, symbol graphs). Nobody computes it from where earlier
agents actually went. That is the gap Trails sits in.

## Closest projects

| Project | What it records | Kind | Where it lives | How Trails differs |
|---|---|---|---|---|
| [Andre's code map](https://dev.to/olund/giving-my-agent-a-map-of-the-codebase-drawn-partly-from-its-own-footsteps-1lm) (blog, ~Jul 2026) | Every agent read/edit rolled into a co-touch matrix (edits weigh more), fused with tree-sitter structure and git co-change; communities named by an LLM | Behavior + structure + history | "With the project's data"; unclear if committed | Closest idea. No decay, no intent grouping, no published code, LLM in the loop |
| [Entire CLI](https://github.com/entireio/cli) | Per-commit checkpoints: prompts, transcript, tool activity, changed files; hooks install automatically | Raw session record | Own git refs (`refs/entire/checkpoints/`) | Same "extend git, hooks, deterministic" plumbing, but stores transcripts, not a distilled map |
| [Repowise](https://github.com/repowise-dev/repowise) | Call graph, wiki, co-change, ownership, hotspots; decisions mined from ADRs, commits and transcripts; "Lens" shows what Claude searched, opened, edited | Content + history, some behavior | Local index, not committed | Maps what the code is and how it changed; behavior is a side feature |
| [CAC](https://github.com/ArchitecturalGravity/CartographicAgenticContexting) | Hand-curated nested AGENTS.md tree with maps, routes, atlas, under "smallest sufficient context" | Curated structure | Committed | Authored on purpose; Trails is observed. Trails could supply the repeat-use evidence CAC's routes call for |
| [Aider repo map](https://aider.chat/2023/10/22/repomap.html) (2023) | Definitions and references ranked by a graph algorithm under a token budget | Structure | Computed per run | No history or behavior |
| [Agent Note](https://dev.to/wasabeef/introducing-agent-note-saving-the-why-behind-ai-assisted-code-in-git-30a8), [git-ai](https://github.com/git-ai-project/git-ai), [Agent Trace](https://github.com/cursor/agent-trace) | Per-commit prompt, files touched, line-level AI attribution | Attribution and "why" | Git notes or any store | Cairn-shaped: one marker per commit; none aggregates walks into trails |
| [relate-coding-memory](https://github.com/tomasonjo/relate-coding-memory), [Context Handoff Bundle](https://www.practicalsystems.io/blog/your-coding-agent-pays-to-relearn-your-repo-every-morning) | Decisions, gotchas, findings with file anchors | Knowledge memory | Home-folder graph DB; a file in the repo | LLM-extracted, the opposite of Trails' no-model writing |
| [Entire Trails](https://entire.com/features/trails) (found 2026-12-22) | A named feature gathering a project's goals, changes, agent sessions and review results | Project record | Entire | Different idea; matters for the name (D-23) |
| [cowpath](https://cowpath.sh) (npm, Oct 2026, found 2026-12-22) | Claude Code and Codex hooks plus MCP that turn repeated agent work into reusable playbooks | Playbooks | npm package | Reuses finished work; Trails records where agents read so the next one finds its way |

## Research to borrow from

Trails revives a 1992 to 2007 research line, now with agents as the walkers.
That line already worked out scoring and decay, and measured real gains.

**Older software-engineering research**

- [Edit wear and read wear](https://acawiki.org/Edit_wear_and_read_wear) (Hill, Hollan et al., CHI 1992): documents record where they were read and edited, shown as a heat strip. The origin of "computational wear"; already splits reads from edits.
- [Mylyn task context](https://www.st.cs.uni-saarland.de/edu/softmine2007/Papers/mylar.pdf) (Kersten and Murphy, FSE 2006): degree-of-interest per file and method, weights per event (select 1, edit 2), decay counted in events, not days; a new touch resets decay. 13 of 16 programmers got more productive (p = 0.003). The closest ready-made model for footsteps, walks and fading.
- [Mining version histories to guide changes](https://www.st.cs.uni-saarland.de/papers/icse2004/?lang=en) (Zimmermann et al., ICSE 2004, ROSE): co-change rules from commits; after a first edit the top three suggestions held a correct location 64% of the time. The baseline Trails must beat or include.
- [Wear-based filtering](https://www.microsoft.com/en-us/research/?p=154635) (DeLine et al., SoftVis 2005) and [Team Tracks](https://www.microsoft.com/en-us/research/?p=154634): sharing one team's navigation helped newcomers. The newcomer is now every fresh agent session.

**Agent-era research**

- [How do AI agents spend your money?](https://arxiv.org/html/2604.22750v3) (Bai et al.): exploring is ~30% of rounds on 500 SWE-bench tasks; costly runs repeat file views; runs on one task differ up to 30x in tokens with no accuracy gain.
- [FastContext](https://arxiv.org/pdf/2606.14066v1) (Microsoft, Jun 2026): reading and searching were 56% of tool turns and 46.5% of the main agent's tokens; handing exploration to a small explorer cut main-agent tokens up to 60% and raised solve rates up to 5.5 points.
- [SWE-ContextBench](https://arxiv.org/html/2602.08316v3) (May 2026): well-chosen prior experience raised solve rates 26% to 34%; self-picked experience dropped them to 22%. A wrong trail is worse than none.
- [REM](https://arxiv.org/pdf/2610.27377) (Amazon, late 2026): compact phase documents from past runs beat no memory (27.6% vs 24.9%) and cut tokens 17%; aging of stored experience listed as unsolved, which is the grow-over problem.
- [CodeNib](https://groundtruth.day/news/coding-agents-get-a-repository-they-stop-rediscovering.html) (Jul 2026, via news summary): per-commit indexes cut trajectory tokens 50 to 87%. Content-side, but it sets the bar.

## Signs of demand

Demand for "stop making agents rediscover the repo" is loud and funded; demand
for a behavioral map specifically is quieter, built as side features or
weekend projects.

- **Money in git-native agent records:** Entire's $60M seed at a $300M
  valuation (Feb 2026); Thoughtworks put Entire CLI and Agent Trace in
  "Assess", with Cline, OpenCode and git-ai adopting Agent Trace.
- **Rediscovery cost is a common complaint:** e.g. "Your coding agent pays to
  relearn your repo every morning" (Sep 2026, estimates 20k to 60k tokens per
  session to re-orient).
- **People build the behavioral piece by hand:** Andre's map, Repowise's Lens,
  a [tcode design issue](https://github.com/Tryanks/tcode/issues/502) proposing
  to follow the agent's reads and edits.
- **Pushback to plan for:** Thoughtworks notes developers objected to Entire
  keeping a permanent, repo-readable record of their sessions. A distilled map
  with no transcripts, and prompts only where a team opts in, sidesteps most
  of that (R-5, D-27).

No Hacker News or Reddit thread asking for exactly this turned up.

## Where Trails has to be different to matter

1. **Reads are the moat, not edits.** Git holds every edit; co-change mining
   is 20 years old. Only Trails sees what agents opened and didn't change and
   which files they always read before touching an area.
2. **Walks grouped by intent, not just file pairs.** The unit is the walk, so
   the report can say "for work like this, start here."
3. **Decay counted in work, not calendar time** (R-3). Open ground, per REM.
4. **Distilled and mergeable, not a transcript store** (R-5, R-7).
5. **A compiler over other people's records,** eventually: Entire
   checkpoints, Agent Trace and git notes as inputs alongside its own hooks
   (left out of v1, R-16).
6. **Confident or silent** (R-14).
7. **Measure against cheap baselines first** ([`evaluation.md`](evaluation.md)).

## Gaps in this research

- Andre's post gives no year or repository; July 2026 is assumed.
- CodeNib and Agent Retrieval Bench were read through a news summary, not the
  papers.
- Entire's storage format and whether it records reads weren't stated on the
  pages read.
- The CAC description comes from a review of its repo on 2026-12-18, not a
  fresh read.
