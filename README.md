# Trails

Trails is a proposed Rust CLI for Claude Code and Codex. It records the
files agents read and change during a prompt and uses shared Git history
to show the next agent where similar work led. The goal is less exploration
without missing important files.

**Design stage.** Start with the [v1 spec](SPEC.md) or browse the
[research and decision record](docs/README.md). There is no binary to install yet.

## Contributing

Read [AGENTS.md](AGENTS.md). With Git and Node.js 22 or newer, run
`node scripts/check.mjs` from this checkout. No package install is needed.
See [agent-kit](https://github.com/bardic-inspiration/agent-kit#install)
for Claude Code and Codex skills.

## License

[MIT](LICENSE).
