# Walk lifecycle

Trails v1 · T7. Both adapters turn host events into the same small set, and
one reducer turns those into walks. Import uses the same reducer.

## Which walk an action belongs to

- **A human prompt opens a walk.** Its ID is the first 16 bytes, in hex, of
  SHA-256 over the compact JSON array `["trails-v1",host,session,prompt]`,
  using the host's opaque IDs and never prompt text.
- **Everything that follows from it stays in that walk:** subagents, including
  background ones, a turn the host starts when background work finishes, a
  stop hook that sends the agent back to work, a scheduled wake-up, a PR event.
  Trails calls these machine turns. One joins the session's latest walk. If a
  background task from an earlier prompt caused it, that is a known
  approximation, because hosts do not say which prompt it came from.
- **A machine turn in a session with no walk opens one.** Someone asked for
  that session, as with a scheduled task or a session another agent started.
- **A subagent belongs to the walk that started it,** even when it is still
  working after the next human prompt. Bind it when it starts. A subagent's own
  subagent belongs to the same walk. If the host gives no provable parent, drop
  its events and count a gap.
- **No stable prompt ID, no walk.** Count it. Never match by text.

## Recording

Each hook call appends one line to a per-session log under
`<git-dir>/trails/sessions/` with a single `O_APPEND` write. There is no lock
and no database, so parallel tool calls do not compete. A line holds the
sanitized event, digests of the host's call and agent IDs, and the time. A
repeated host event is recognized by its IDs when the log is reduced.

An action's interval is its begin and finish events, or the finish time less
the host's reported duration when only a finish is available. A structured tool
call that failed records nothing. [Shell commands](shell.md) have their own rule.
Also log HEAD at each human prompt and each tree picture.

## Sealing

**Every pause and every commit seals.** On a root stop, subagent stop, interrupt,
failure, session end or new human prompt, and just before a shell command that
contains `git add` or `git commit`, write every settled action of the session's
walks as the next part of each walk. An action still running goes into a later
part. An action that never finishes counts as a gap when the session ends.

1. Take the session's seal lock.
2. Apply the Git-dependent [path rules](paths.md#which-paths-count).
3. Save the finished bytes, part number and log position in private state.
4. Write them to a temporary file beside the destination, flush it, and move it
   into place without replacing anything.
5. Record the part as sealed.

After a crash, continue from step 3's saved bytes. If the destination already
exists, mark the part sealed. If its bytes differ, leave it and count a conflict.
Remove leftover temporary files at the next seal.

A log idle for 24 hours is sealed as `recovered` at the next human prompt in
that worktree. Delete a session's log 30 days after its last event.

Sealing never fails a session. A branch switch, commit, merge or rebase during
a walk changes nothing about it.

## Every walk counts

Interrupted walks and walks with gaps are used like any other. Steering an agent
by interrupting it is ordinary work, and what it had already done is still
true. A missing event mostly hides a link rather than inventing one.
[Replay](replay.md) checks this by rerunning without them.

## Getting walks into history

Because a part is sealed just before `git add` or `git commit`, the work so far
can go into the same commit. This is what lets a one-prompt cloud session keep
its walk. Later steps, and commits made some other way, go into the next commit.
Either way a person, or an agent told to, has to add the files (D-6, D-20,
D-42). Trails never stages, commits or pushes. Untracked files survive a branch
switch, so a part can land with later work. [Counting](history.md#when-a-walk-counts) allows for that.

Developers can delete a part before or after committing it. Deleted parts stop
counting at the next compile.

In a cloud session the checkout is temporary, and a part that is not pushed is
lost. Some hosts also tell the agent to commit untracked files before it
finishes. **Enabling Trails in such an environment therefore means walks may be
pushed before a person looks at them.** Review then happens in the pull
request. Setup says this before enabling.

**Author choice. Why:** Sealing at each pause loses the least and needs no
guess about whether an agent is finished. Append-only logs were tested with
16 concurrent writers and lost none of 4,800 lines.
