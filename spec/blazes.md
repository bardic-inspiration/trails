# Read-triggered blazes

Trails v1 · T24. A completed, eligible file read may add one line of
evidence to that tool's result. Both adapters use the same renderer.

Take the first eligible seed with evidence in a successful read batch,
then its first two eligible ranked targets. Emit the line format in the
worked example in the product overview, joining target clauses with
` · `. Each clause has its own S/N and change age, or `age unknown`.
For Git use `N commits` and `changed together in S/N`. Escape paths per
the path policy. Drop trailing targets to fit 320 UTF-8 bytes of context.
Suppress the entire line if no target fits. Never send a partial fact.

Reserve once per (walk,seed) and at most ten emitted lines per root walk
across children in the journal transaction. Duplicate calls are silent.
Do not emit on failures, writes, searches, unknown targets, silent modes,
cold or stale caches, untrusted configurations or unavailable context.
No index builds or history scans on this path. Drop the hint on timeout.
The only allowed nonempty hook output is a synchronous success JSON object
with the exact event echoed, for example

```json
{"hookSpecificOutput":{"hookEventName":"PostToolUse","additionalContext":"\"a.rs\" · 5 walks read · \"b.rs\" edited later in 3/5 · changed 2 days ago"}}
```

No extra stdout, error text or approval fields. If the host cannot inject
context, record where possible and let users request the same data via
`trails query`. Never edit host instructions as a fallback.

**Author choice. Why:** One short, positive line at the moment of interest
limits noise. The newest lookup follows the agent when its focus changes.
