# Optional prompt overview

Trails v1 · T26. This final delivery layer can surface unvisited documents.
It remains off by default and is retained only with paired evidence (D-36).

On an eligible root `UserPromptSubmit` with the switch enabled, split the
first 4 KiB of prompt text in memory on non-ASCII-alphanumerics. Lowercase
and keep the first 16 distinct terms of length 3–32. Never persist or echo
them. Match whole tokens in eligible path components and the subjects of the
last 100 first-parent commits in the frozen snapshot. Tokenize subjects by
the same rules. Map a matching subject to its eligible changed files only.
Bound subject processing to 256 bytes each. Read subjects at prompt
time from the frozen local Git objects, never on file reads. No branches, stored prompts,
embeddings or model calls. Do not cache raw text.

Rank candidates with at least one match by distinct matched terms descending,
then first-three-read walk count descending, then path bytes ascending.
Require at least five eligible observations overall. In Git mode use changed
commit counts instead of starts throughout. Emit up to three matched paths.
Reserve one additional slot for the most recent path aged ≤7 days with ≤1
observation in a matched directory, tie by path. It may have zero walks.
Exclude duplicates. No matches means silence. In Git mode label counts as commits. Use only eligible paths,
raw touch count, unit and age, e.g. `"docs/auth.md" · 0 walks · changed 1 day ago`.

Use the blaze response envelope with `hookEventName:"UserPromptSubmit"`.
At most one reply per root, ≤600 UTF-8 bytes of context including separators.
Reserve space for the recent fact before dropping low-ranked matches.
Suppress on unavailable input, unsupported injection or a 50 ms deadline.
Never label candidates as mandatory, obsolete or safe to ignore.

**Author choice. Why:** A lexical match and an explicit slot for recently
changed files test the value of the overview without burying new material
under accumulated usage. The prompt remains transient even on failure.
