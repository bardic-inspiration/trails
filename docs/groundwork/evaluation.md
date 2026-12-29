# Evaluation: what Trails must prove, and how

The win condition is decided (D-13): "demonstrably cut exploration without
scoring significantly lower on a variety of benchmarks." This file holds the
reasoning behind it and the test designs discussed. The designs are
proposals; the margin (D-35) and first repo (D-39) are decided, the rest is open
([open questions](open-questions.md#evaluation)).

## Precise and efficient reads

Reif's takeaway from the prior-art research, 2026-12-19:

> "Precise & efficient reads = direct value. Precision alone is expensive,
> because it usually comes from exhaustiveness. Efficiency alone is also
> expensive, because it's often lossy, which leads to mistakes and rework.
> Solving both together is where the real improvements could occur."

What drives each, from the research (sources at the end):

| Side | Variable | What the research shows |
|---|---|---|
| Precision | File hit vs line hit | Claude Code, Codex and OpenHands find the right files ~65% of the time but only 15 to 19% of the right lines (SWE-Explore) |
| Precision | Recall of the key region | Missing a needed region hurts more than extra code; a high-recall explorer nearly matched the oracle (SWE-Explore) |
| Precision | Exact text | Edits must quote code exactly; compressed context made 70% of patches fail to apply (Skip the Compressor) |
| Precision | Wording gap | When the task's words differ from the code's, retrieval and accuracy drop (Context Rot) |
| Efficiency | Read size | Whole file, line range or one function |
| Efficiency | Repeat reads | The costliest runs reopen the same files (Bai et al.) |
| Efficiency | Carrying cost | A read stays in context and is paid again every later turn; cached context is most of the bill (Bai et al.) |
| Efficiency | Noise | Irrelevant text costs tokens and lowers accuracy (Context Rot) |

Where the two overlap:

1. **Context efficiency** (relevant lines over lines read): precision per
   token. Strongest predictor of solve rate in SWE-Explore (r = 0.95).
2. **First useful hit:** finding the right code early cuts reads and noise at
   once (0.93 in SWE-Explore).
3. **Find narrow, read whole:** locate by symbol, but give the editor whole
   verbatim files.
4. **Knowing when to stop:** a skipped unneeded read helps both sides.

**What Trails should move:** first useful hit and repeat reads. It does not
fix line-level recall, and 60 to 69% of strong models' failures happen after
they reached the right code (Coherence Collapse), so reads are not the whole
story.

## The test: cheaper, no worse

A non-inferiority test: the same agent, model and tasks with and without
Trails. Trails must cut tokens and turns spent before the first edit while the
solve rate stays within a set margin (10 points for the MVP, D-35).

**Baselines that matter:** no map, a git co-change map, and a structural repo
map. Beating no map proves the saving; beating co-change proves agent behavior
adds something git lacks. The compiler can emit the co-change baseline itself
(R-10), so both run through one tool.

**Variance:** token use on the same task can differ 2x between runs (up to
30x in Bai et al.), and a rerun flips 9 to 19% of outcomes. Every condition
needs repeated runs before a result counts as "demonstrably."

### Benchmarks with history

SWE-bench starts each task in a fresh repo, so Trails has nothing to read. Run
agents on a repo's earlier issues to lay down trails, then test on later ones.
SWE-ContextBench's paired base and related tasks are close to this. Agent
Retrieval Bench's "edit ripple" and "know when not to retrieve" tasks are a
ready-made shape. Reif's note, 2026-12-19: "I think Repowise ran into the same
problem with the benchmarks, which is why … they were testing their product
with as many open source projects as possible."

### Paired forks

Reif's proposal, 2026-12-19:

> "a side-by-side, spec-driven implementation process for the same feature on
> two forks of the same repo. Same main, same spec, same exit criteria;
> control vs. test."

To keep it fair (proposed):

- Run each spec several times per fork, across several specs and repos.
- Build the test fork's trails only from history before the fork point
  (`--before <commit>` in the first slice).
- Check "done" with hidden tests; blind any human or model judge.
- Start both forks identically: model, harness, prompt, fresh session. The
  control fork runs with `TRAILS=off`.
- Measure tokens and turns before the first edit, total cost, pass rate, and
  how far the diff strays outside the spec (drift, which gives a number for
  Reif's drift-control goal).

## Weight and repo profiles

Proposed 2026-12-23, following D-29, D-32 and D-33:

- **Missed files** as a second headline metric beside read tokens saved:
  files the final change needed (edited, or required to pass tests) that the
  agent found late or never read. Sweep the tunable weight (R-24) and report
  where read tokens drop most before missed files climb.
- **Novel-feature and refactor tasks** in the benchmark on purpose, since
  that's where Trails is most likely to hurt (D-29).
- **Delivery variants:** no prompt-time layer, the small overview, and a full
  map (D-31), to see which cuts exploration.
- **Strata by repo profile:** large and tangled, mid-size and focused, small;
  results per profile, not one average (D-33, R-25).
- **Corpus:** open source repos from a solo developer up to a small-medium
  team (D-34), and an early measure of how few walks Trails needs before it
  helps (R-27).

## Trails for projects built without it

Reif, 2026-12-19: "can you generate trails retroactively … Sure would be of
value, but I'm not sure that's possible. … If someone built a project without
git, you can't exactly go fake in a commit history, it just is what it is."

Past behavior can be partly recovered, never faked. Three sources, cheapest
first (proposed):

1. **Existing agent session logs** (Claude Code's local logs, Entire, Agent
   Note): real footsteps, reads included, no token cost. This is
   `trails import` in the first slice.
2. **Git history:** edits only, never reads. Also the baseline to beat.
3. **Warm-up runs:** agents redo past issues from the code as it was before
   each fix. Real but staged walks, with an up-front token cost.

Label every trail by source and let warm-up trails fade faster (R-15). Open
measure: how many real walks before Trails beats the git-only map. If small,
warm-up runs may not be worth their cost.

## Yardsticks named on 2026-12-18

Picked before building so the plumbing records what the tests need:
exploration cost before the first useful edit, wasted reads (opened, never
used), drift (edits outside the task's scope), and outcome with and without
the report.

## Sources

Opened 2026-12-19; dates are the pages' own.

- SWE-Explore (Jun 2026, read through a summary page): https://mllog.dev/en/posts/swe-explore-benchmarking-coding-agents-repository-exploration/
- Skip the Compressor (2026): https://arxiv.org/pdf/2610.21073
- Context Rot (Chroma, Jul 2025): https://trychroma.com/research/context-rot
- How do AI agents spend your money? (Bai et al., rev. Oct 2026): https://arxiv.org/html/2604.22750v3
- Coherence Collapse (AWS, read in part): https://arxiv.org/html/2603.24631v2
- SWE-ContextBench (May 2026): https://arxiv.org/html/2602.08316v3
- Agent Retrieval Bench and CodeNib (via a news summary): https://groundtruth.day/news/coding-agents-get-a-repository-they-stop-rediscovering.html
