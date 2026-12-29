# CLAUDE.md

@AGENTS.md

In a cloud session, watch a PR with `subscribe_pr_activity` until every check is green. Then unsubscribe, delete any check-in you scheduled for it, and end the session's work on it. A later conflict gets a fresh session.

Without subscriptions use `gh pr checks <number> --watch`. Skip draft spikes.
The shared [agent-kit](https://github.com/bardic-inspiration/agent-kit#install)
plugin supplies the skills. Cloud sessions require account installation.
