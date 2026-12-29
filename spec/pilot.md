# Gate 3 · Outside use and release

Trails v1 · T31. Ship a reproducible local candidate to the owner for an
authorized pilot. Distribution and registry publication are separate decisions.

- Build `cargo build --release --locked` from clean source for Linux x86-64
  and macOS arm64, record compiler, Git and native toolchain versions, source
  OID, platform, binary size and SHA-256 checksums. Verify on native machines.
  Keep public artifacts free of caches, user settings, logs and walks.
- Document the selected overview setting, host compatibility matrix, setup,
  restart and trust instructions, smoke test, controls, privacy risks, backup,
  disabling and manual removal of local state. Confirm which paths a user
  can inspect before staging. Removing a local file cannot erase Git history.
  Re-run the process from an empty clone and with both hosts already configured.
- Exercise a real eligible prompt and known read in each supported client,
  a mixed-host handoff in both directions, no-history silence, a denied hook,
  interrupted recovery, concurrent worktrees and a corrupted cache. Test
  malformed walks, secret sentinels, spoofed path instructions, an inaccessible
  export and capability loss after a client update. Mark hosted surfaces
  separately. A query-only fallback cannot pass either full CLI lane.
- Confirm the product name and collision checks before inviting outsiders.
  If renaming changes public interfaces, require a separate approved migration
  decision. Close the spec index into the docs and ensure current commands
  match the CLI. Do not publish releases, modify registries or contact
  maintainers from automation.

T32 records opt-in feedback from at least two independent outside projects
covering both clients after 14 days of ordinary work. Require at least one
project still using each host, no unresolved disclosure or tool-blocking
defect, and evidence that disable works. Report removals, reasons, review
burden and disk growth from volunteers only. A missing response is unknown.
Do not enable telemetry. Failure returns to diagnosis, with no final approval.
T33 independently checks the three gates, source and docs before a human
decides whether to merge and distribute.

**Author choice. Why:** Explicit retention and install/removal checks make
“stays out of the way” observable. Two projects and a fortnight are pilot
thresholds, not a claim of broad adoption.
