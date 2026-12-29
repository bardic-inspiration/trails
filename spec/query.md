# Bounded evidence queries

Trails v1 · T22. Agents and developers can request facts without live hooks.

```sh
trails query --file src/session.rs --budget 400 --json
```

```json
{"v":1,"mode":"on","results":[{"seed":"src/session.rs","path":"src/token.rs","unit":"walk","support":6,"total":10,"age_days":2}]}
```

`--file` repeats for 1–16 inputs. Deduplicate in first-supplied order.
Reject unsafe arguments with exit 2. Missing or deleted eligible paths
contribute no rows. Look up each seed's ranked targets in the active
snapshot, excluding all supplied seeds. Take one per seed per round in
order, retaining each target once globally under the first winning seed.
At most three targets per seed. Do not combine denominators.
`mode` is `on|git|off|disabled`. Git substitutes `unit:"commit"`.
Age is target age in integer days or null. Fields, order and compact JSON
encoding are fixed, with one trailing LF.

`--budget` bounds UTF-8 **bytes**, including envelope and LF, 64–8192,
default 400. Stop before the first non-fitting row, never truncate a path or
return invalid JSON. An empty result is successful, e.g.
`{"v":1,"mode":"off","results":[]}`. Off and disabled consult no evidence.
There is no raw-log query, instruction, unsupported score or negative advice.

**Author choice. Why:** Bytes are deterministic without a tokenizer. The
experiment measures actual token costs separately. Seed-level fractions
remain comparable to the corresponding blaze.
