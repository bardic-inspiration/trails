# Prompt overview

Trails v1 · T29. Built last, off by default, kept only if the paired trials
favor it (D-36). It is the one layer that can point to a new file nobody has
opened (D-29).

```text
Trails: possibly related. src/auth.rs (12 prompts, changed 5 days ago); docs/auth.md (0 prompts, changed yesterday).
```

On a human prompt, with `TRAILS_OVERVIEW=1`:

1. **Words.** From the first 4 KiB of the prompt, in memory, take the first 16
   distinct lowercase ASCII words of 3–32 letters or digits. Never store or
   repeat them.
2. **Matches.** Look them up in the index's `terms`: words from file paths, and
   from the subjects of the last 100 commits, which point to the files those
   commits changed. Ignore a word that matches more than a fifth of all files.
3. **Up to three files,** by number of distinct words matched, then by how many
   of the last 200 walks had the file among their first three reads, then by
   path bytes.
4. **One more:** the most recently changed file in the same folder as any match,
   if it changed in the last 7 days and at most one walk has touched it.

Show the count of prompts that touched each file, zeros included, and its age.
In `git` mode use commits throughout. Say nothing when no word matches or fewer
than five walks exist. At most 600 bytes, once per walk, within 50 ms. Reserve
room for the recent file first. The reply is the blaze object with
`hookEventName` set to `UserPromptSubmit`.

A new file whose folder matches no word in the prompt is not shown. That limit
comes from matching without a model (D-14).

**Author choice. Why:** Words come from the index, so the prompt hook reads no
Git history while the developer waits. Skipping very common words keeps `src`
or `test` from matching everything.
