# pi-lens-lean

<!-- token-benchmark:summary:start -->
> **Token benchmark: Lean 394, upstream `pi-lens@4.6.1` 2,733 — 85.6% fewer.**
<!-- token-benchmark:summary:end -->

**Startup:** Restore the snapshot word index on first read. The first search may take longer. A refresh or reset supersedes the pending index. The postinstall script patches only the local, checksum-verified pi-lens@4.6.1 entry. Shared dependencies, mismatches or disabled install scripts leave upstream behavior in place.

A lean shell around [`pi-lens`](https://github.com/apmantza/pi-lens). The wrapper retains upstream features — post-write checks, LSP, formatting, read-guard, findings delivery — and only the context the model sees on **every request** is cut down.

## The problem

`pi-lens` is thorough, and it pays for that with roughly 2,733 tokens of tool descriptions injected at initialization, every turn. Most of those operations are used a handful of times per session at most.

This wrapper collapses 13 tools into 2 facades and keeps the operation names, routed through an `op` field.

| Variant | Tool and prompt contribution | Total |
| --- | --- | ---: |
| Lean `pi-lens-lean@4.6.2` | `lens_code` (160) + `lens` (234) | **394** |
| Upstream `pi-lens@4.6.1` | `lens_diagnostics` (643) + `symbol_search` (384) + `effective_config` (209) + `project_report` (257) + `module_report` (565) + `read_symbol` (233) + `read_enclosing` (322) + `pi_lens_activate_tools` (120) | **2,733** |

Saves **2,339 tokens (85.6%)**.

## Differences from upstream

- **Two fixed tools**: `lens_code` (find and read code) and `lens` (diagnostics, LSP, ast-grep, project and config). Each `op` is the upstream tool name, so hints in pi-lens output such as "call `module_report`" still match.
- **The tool list never changes mid-session**: upstream's `pi_lens_activate_tools` changes the active tools and invalidates the whole prompt cache. The wrapper drops that tool and turns upstream `setActiveTools` calls into no-ops.
- **Skills declared statically**: upstream registers four skills through a `resources_discover` handler; the facade blocks that handler and declares the same four directories through `pi.skills`. They cost what upstream's listing costs (about 337 tokens, not counted in the benchmark).
- **No session-start usage note** (about 197 tokens, once per session). Post-write findings, test results, and the "files were reformatted, re-read before editing" nudge are kept.
- **Arguments are validated locally**: after mapping fields, the wrapper checks them against the upstream schema with pi-ai's `validateToolArguments`. Unknown arguments, malformed JSON, and field/`input` conflicts fail before reaching upstream.

## Install

```bash
pi install git:github.com/QUNIXNG/pi-lens-lean
```

Not published to npm. To pin a release, append a tag: `git:github.com/QUNIXNG/pi-lens-lean@v4.6.2`. Remove `npm:pi-lens` first; loading both registers pi-lens twice. npm may warn that the `@ast-grep/cli` install script is not approved — ast-grep still works, ignore it.

## Usage

| Tool | `op` | Common fields |
| --- | --- | --- |
| `lens_code` | `symbol_search` / `module_report` / `read_symbol` / `read_enclosing` / `ast_grep_outline` | `path`, `paths`, `query`, `symbol`, `line` |
| `lens` | `lens_diagnostics` / `lsp_navigation` / `ast_grep_search` / `ast_grep_replace` / `lens_diagnostic_mark` / `project_report` / `effective_config` | the same, plus `source` |

- `path` lands on the matching upstream field: `path`, `filePath`, `file`, or a one-item `paths`.
- Other upstream arguments go in `input` as a JSON object string, e.g. `{"operation":"definition"}`.
- Tool descriptions name each op's required arguments, so a first call works without `help`; a test checks them against the pinned upstream schemas.
- Position-based `lsp_navigation` operations need `symbol` or `character`, otherwise upstream queries column 1 and usually returns nothing.
- `op: "help"` with `input` set to an op returns that op's upstream description and full JSON schema, plus a usage guide for diagnostics, LSP and ast-grep.

```json
{ "op": "read_enclosing", "path": "src/app.ts", "line": 42 }
{ "op": "lens_diagnostics", "source": "lsp", "paths": ["src/a.ts"], "input": "{\"scope\":\"paths\"}" }
```

Tools disabled with `tools.<name>.enabled: false` in the pi-lens config report that they are disabled.

## Using with pi-hashline-edit-pro-lean

With [pi-hashline-edit-pro-lean](https://github.com/kunkun9527/pi-hashline-edit-pro-lean)'s defaults, `replace` and `insert` pass only anchors, not a path, so those edits get no post-edit diagnostics (only `write` does). Two settings fix it: `{ "requirePath": true }` in `~/.config/pi-hashline-edit-pro/config.json`, and `{ "readGuard": { "enabled": false } }` in `~/.pi-lens/config.json` — the guard would otherwise block files not `read` this session and break the `anchor_grep` → `replace` flow.

## Development

```bash
npm ci
npm run check
```

## Version

The upstream runtime is pinned to `pi-lens@4.6.1` from npm. This is a fork of [kunkun9527/pi-lens-lean](https://github.com/kunkun9527/pi-lens-lean), re-pinned and with repository metadata updated after the owner rename; the `upstream` branch mirrors upstream `pi-lens` as a source reference.

## License

MIT. Wraps the MIT-licensed [`pi-lens`](https://github.com/apmantza/pi-lens).
