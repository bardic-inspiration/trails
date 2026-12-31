# Recording check

Trails v1 · T20. Before anything is built on walks, show that they are being
recorded. Trails turns recording on for itself (D-43), for ttrpg-library (D-39)
and for core, in ordinary work with both Claude Code and Codex. core is included
because Gate 2 needs a second repo with walks of its own. No hints exist yet.

This comes first because every later gate depends on it. It gives Gate 1 its
walks from both hosts. It also tests the way this repo really works: branches,
squash merges, cloud sessions and background subagents.

## Pass

| Measure, on each host | Bar |
|---|---|
| Human prompts recorded with at least one step | ≥ 20, over at least 5 merged pull requests |
| Eligible files changed in those pull requests by agents that appear as an edit, create or delete in their walks | ≥ 80% |
| File reads in 10 walks, compared by hand with the host's own log | ≥ 70% recorded, none invented |
| Walks still on `main` after squash merge, of those committed | All |
| Prompts in cloud sessions that changed files and merged, with at least one part of their walk on `main` | ≥ 80% |
| Time per read | [Under 10 ms for 95%](blazes.md#time) |
| Tool calls blocked, failed or changed by Trails | 0 |
| Prompts, commands, contents or excluded paths found in walks, or in private state after sealing | 0 |

Report cloud and local sessions separately, along with walk files and bytes per
pull request, walks lost with a cloud checkout, prompts that only read, and each
reason anything was skipped, including files excluded by policy. Give the commonest missed commands, not their text.

The host log stays on the machine it came from. The report has counts only.

If a bar is missed, fix capture and check again on new work. The owner accepts
the result. The bars are proposals to confirm before recording starts.

## After it passes

Recording stays on in this repo. Hints are turned on here once they have been
built and reviewed. Trails' own repo is never evidence at Gates 1 or 2, because
the people tuning the tool work in it.

**Author choice. Why:** A pull request's diff is an independent record of what
changed, so edit coverage can be measured without trusting Trails.
