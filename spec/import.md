# Hook dispatch and explicit backfill

Trails v1 · T14. Use the same adapters, eligibility checks, reducer and
encoder for live traffic and replay. Untrusted input is data.

- A synchronous hook reads one UTF-8 JSON object, ≤4 MiB, depth ≤64.
  Validate event, host identity and local consent before side effects. Pre-installation tests use a private test receipt.
  Invalid or unsupported input is silent. Never read a path supplied as
  the hook's transcript pointer. Ignore unknown host fields. Reject duplicate
  keys. Only an accepted read or root submit can produce context.
- `trails import --agent codex --input FILE --root DIR` previews one explicit
  log. Repeat `--input` for related children. Require an owned regular file,
  no links, ≤256 MiB per set and ≤4 MiB per line. Stream bounded records.
  Require an unambiguous versioned profile, session ancestry, timestamps and
  repo mapping. Default original root is the checkout root. `--root` maps
  one verified historical prefix to this checkout, never opens that prefix.
  Refuse ambiguous repos and unmapped paths. No scanning home directories,
  fetching cloud sessions or credentials. An unavailable export is a gap.
- Optional `--manifest FILE` supplies private export metadata where a log
  omits its original revision or terminal boundary. It is an owned JSON
  array of `{id,base,end,status}` using the walk ID, OID and header types.
  Accept only operator-verified source records with matching IDs and
  no contradiction to the log. Require a unique match and a local Git
  object. No inferred success, invented timestamp or remapping across
  revisions. Missing evidence leaves the gap. Never commit this manifest.
- Use host event times, stable IDs and verified base when known. Never
  substitute today's HEAD for an unknown base. Missing reliable end or a
  truncated tail makes the affected walk partial. Skip unsupported events,
  report counts separately for unrecognized, failed, missing, excluded and
  ambiguous. Reject malformed streams before writing. Source logs stay private.
- Preview prints counts and eligible relative paths grouped by walk ID.
  `--apply` is explicit consent for this import only. It repeats validation
  and creates only reviewed nonconflicting
  files. Identical ID and normalized steps already present are a no-op even
  if provenance or seal times differ. A different payload for the same ID
  is a conflict, never a second walk. Preserve a live copy. Re-running after
  an I/O failure safely finishes missing IDs. Preflight conflicts exit 4.
  Never inject hints or modify live sessions during import.

**Author choice. Why:** This explicit backfill route works with exported
cloud history without giving the tool permission to retrieve it. Test two
equivalent prompts through both live and import paths, an orphan child, a
missing result and a duplicate export. No test contains a real transcript.
