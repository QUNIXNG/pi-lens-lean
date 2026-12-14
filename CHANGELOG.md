# Changelog

## [4.6.3] - 2026-12-14

Restore the snapshot word index on first read. The first search may take longer. A refresh or reset supersedes the pending index. The optional postinstall patch targets only a private copy of pi-lens@4.6.1 with the expected checksum.

## [4.6.2] - 2026-12-13

Re-pinned the upstream runtime from `pi-lens@4.6.0` to **`pi-lens@4.6.1`**. The facade (`index.ts`) is unchanged; only the pin, the lockfile and the documentation moved.

Upstream 4.6.1 is a language-server and host integration release: the diagnostics widget collapses when you click its header (`ui.compactWidget` still gives the one-line summary), context-injection retention now defaults on for `claude-bridge` after a session re-import would otherwise rewrite the whole prompt cache, the `/lens-map` command and `PI_LENS_MAP_MAX_NODES` are gone (`project_report` and `lens_diagnostics` still cover the project view), and a long batch of LSP fixes: “confirmed clean” now requires an answer for the current content, servers an MCP client never ends a turn for are released on idle, pull-capable servers answer edits at once instead of on a timer, C# solutions, Vue files, nested Ruby/F#/Lean/Python projects and Windows 8.3 short-name roots resolve correctly, and commit-gate, turn-end and mark-store records no longer outlive their cause. None of this changes the registered tool surface.

- `npm run check` passes: TypeScript is clean and `tests/facade.test.mjs` passes 8/8, including routing against the real `pi-lens@4.6.1` schemas.
- The tool surface is byte-identical between 4.6.0 and 4.6.1: loading both versions and serialising each registered `registerTool` definition as `{name, description, parameters}` yields 13/13 identical tool names and 0 changed characters, so the README benchmark (Lean 394, upstream 2,733, 85.6%) stands unchanged.
- The package version is now 4.6.2, not 4.6.1, to keep it clear of the upstream version it pins.

## [4.6.1] - 2026-12-11

Re-pinned the upstream runtime from `pi-lens@4.5.3` to **`pi-lens@4.6.0`**. The facade (`index.ts`) is unchanged; only the pin, the lockfile and the documentation moved.

Upstream 4.6.0 adds a warnings-as-errors switch (`--lens-warnings-as-errors` / `warningsAsErrors.enabled`) that lets an edited-line warning block a turn like an error, a per-language `languages` setting choosing the language server, linters, formatter and autofix tools (`lsp` / `lint` / `format` / `autofix`), shebang-based language detection for extensionless scripts such as `bin/deploy`, retained injections on by default for locally served models (a `llama.cpp` provider, loopback, private-network or link-local base URL), and a batch of LSP fixes (newly created module clearing TS2307, F# workspace init, symlinked file sharing one warm-up and crash count, orphaned server recovery, waits that end when their answer stops mattering) plus layered `ignore` lines applying from their own folder. None of this changes the registered tool surface.

- `npm run check` passes: TypeScript is clean and `tests/facade.test.mjs` passes 8/8, including routing against the real `pi-lens@4.6.0` schemas.
- The tool surface is unchanged between 4.5.3 and 4.6.0: dumping the registered `registerTool` definitions from both versions yields the same 13 tools with the same names, required fields and property sets. Only `lsp_navigation`'s description shrank by 60 characters (2,512 → 2,452 characters; 628 → 613 tokens), so the whole surface moves from 18,872 to 18,812 characters (4,718 → 4,703 by the `ceil(characters / 4)` proxy). The eight tools in the README benchmark are byte-identical, so the 394 / 2,733 / 85.6% figures stand as written.
- The package version is now 4.6.1, not 4.6.0, to keep it clear of the upstream version it pins.

## [4.5.4] - 2026-11-29

Re-pinned the upstream runtime from `pi-lens@4.5.2` to **`pi-lens@4.5.3`**. The facade (`index.ts`) is unchanged; only the pin, the lockfile and the documentation moved.

Upstream 4.5.3 is a context-injection and process-hygiene release: findings pi-lens injects are now repeated unchanged by default on `anthropic-messages` models so the provider's prompt cache keeps hitting (`contextInjection.retain: false` opts out), the retention caps became config keys (`contextInjection.retainMaxEntries` / `retainMaxBytes` / `retainMaxSessions`, `0` removes a cap), a held commit names what clears it, markdown and Lua edits beside an auxiliary are confirmed clean instead of re-checked, a hung runner left by a killed host is reaped, a timed-out analyze ends everything it started, and the Opengrep rule pack streams to disk. None of this changes the registered tool surface.

- `npm run check` passes: TypeScript is clean and `tests/facade.test.mjs` passes 8/8, including routing against the real `pi-lens@4.5.3` schemas.
- The tool surface is unchanged between 4.5.2 and 4.5.3: dumping the registered `registerTool` definitions from both versions yields the same 13 tools with identical character counts (4,772 tokens by the `ceil(characters / 4)` proxy). The model-facing contribution documented in the README (Lean 394, upstream 2,733) therefore carries over unchanged.
- The package version is now 4.5.4, not 4.5.3, to keep it clear of the upstream version it pins.

## [4.5.3] - 2026-11-29

Documentation only. No change to the facade, the pin, or the tool surface.

- `README.md` is now the Chinese main document and `README.en.md` the English edition, matching the layout used across this account. The old English `README.md` and duplicate Chinese `README.zh-CN.md` are merged into that pair, and `README.zh-CN.md` is removed.
- The token benchmark blocks keep their markers verbatim, so the regenerating tooling still finds them.
- `npm run check` passes: TypeScript clean, `tests/facade.test.mjs` 8/8.

## [4.5.2] - 2026-11-22

Re-pinned the upstream runtime from `pi-lens@4.5.1` to **`pi-lens@4.5.2`**. The facade (`index.ts`) is unchanged; only the pin, the lockfile and the documentation moved.

Upstream 4.5.2 is a language-server and tooling release: the diagnostics widget can move above the editor or hide when clean (`widget.position`, `widget.hideWhenClean`), Esc now cancels a project-wide `lens_diagnostics` pull and the TypeScript project probe, language servers are released on idle and end with the pi/MCP process that started them, Deno projects use the Deno language server, and rubocop/rustfmt/rust-clippy are no longer installed without asking. `jscpd` pinned to 5.4.3. None of this changes the registered tool surface.

The lockfile also moves `@ast-grep/cli` from 0.51.1 to 0.51.2 and drops the two musl builds that upstream no longer publishes; `npm install` under npm 11 additionally rewrites `dev: true` to `devOptional: true` for 116 transitive entries, which is npm's own bookkeeping rather than a dependency change.

**Verification**

- `npm run check` passes: TypeScript is clean and `tests/facade.test.mjs` passes 8/8, including routing against the real `pi-lens@4.5.2` schemas.
- The tool surface is unchanged between 4.5.1 and 4.5.2: dumping the registered `registerTool` definitions from both versions yields the same 13 tools with identical character counts (4,723 tokens by the `ceil(characters / 4)` proxy). The model-facing contribution documented in the README (Lean 394, upstream 2,733) therefore carries over unchanged.

## [4.5.1] - 2026-11-16

Re-pinned the upstream runtime from `pi-lens@4.5.0` to **`pi-lens@4.5.1`**. The facade (`index.ts`) is unchanged; only the pin, the lockfile and the documentation moved.

### Relevant upstream changes

- The commit gate now judges only what is actually staged: blockers already present in a file no longer reject the commit, and the gate sees escapes the old character scan missed — `bash -c` / `eval` substitutions and Unicode whitespace (upstream #5553, #5649, #5650, #5652).
- Language-server calls finish cleanly when interrupted.

### Verification

- `npm run check` passes: TypeScript is clean and `tests/facade.test.mjs` passes 8/8, including routing against the real `pi-lens@4.5.1` schemas.
- The tool surface is unchanged between 4.5.0 and 4.5.1: dumping the registered `registerTool` definitions from both versions yields the same 13 tools with identical character counts (4,772 tokens by the `ceil(characters / 4)` proxy). The model-facing contribution documented in the README (Lean 394, upstream 2,733) therefore carries over unchanged.

## [4.5.0] - 2026-11-14

Re-pinned the upstream runtime from `pi-lens@4.4.12` to **`pi-lens@4.5.0`**. The facade (`index.ts`) is unchanged; only the pin, lockfile and documentation moved.

### Relevant upstream changes

- LSP navigation now accepts object-valued command arguments under non-strict schema conversion.
- Diagnostics and ast-grep fixes improve Rust, Deno and Elixir LSP handling, rule-relative scanning, and formatter selection.
- The Lean facade keeps its fixed two-tool surface and strips upstream activation and session-start guidance as before.

### Verification

- `npm run check` passes: TypeScript is clean and `tests/facade.test.mjs` passes 8/8, including routing against the real `pi-lens@4.5.0` schemas.
- Lean's two facade tools total **394 tokens** on the existing benchmark. The eight upstream tools total **2,733 tokens** on the same benchmark, a reduction of **85.6%**.
- Updated the three `@earendil-works` development/test packages from 1.0.3 to 1.5.2. This removes the vulnerable transitive `minimatch` and `undici` versions; `npm audit` reports **0 vulnerabilities**. Re-ran the same typecheck and 8/8 facade tests after the dependency update.

## [4.4.12] - 2026-11-10

Re-pinned the upstream runtime from `pi-lens@4.4.10` to **`pi-lens@4.4.12`**. The facade (`index.ts`) is unchanged; only the pin, the docs and the skill declaration moved.

| Variant | Tools | Tokens |
| --- | --- | ---: |
| Lean `pi-lens-lean@4.4.12` | `lens_code` + `lens` | **394** |
| Upstream `pi-lens@4.4.12` | 8 tools | **2,733** |

Saves **2,339 tokens (85.6%)** per request. The lean number is owned by the facade, which replaces upstream's tool descriptions and schemas wholesale, so it does not move with upstream releases unless `index.ts` changes.

### Skill declaration

Upstream registers its four skills through a `resources_discover` handler. The facade still blocks that handler, but `package.json` now declares the same four directories through `pi.skills` (`./node_modules/pi-lens/skills`). Without the declaration the skills only resolved because a second, full `pi-lens` install happened to sit in the global npm tree; once that copy was retired the four skills silently disappeared from the router.

### Upstream changes between 4.4.10 and 4.4.12

4.4.11 is a large release (the compare covers 428 commits) and 4.4.12 adds 54 more. The parts that touch this wrapper's contract:

- **MCP projection unified on `path`** (#5138): the six projected MCP tools now take `path` instead of `file`. The facade already routes every file argument onto `path`, so nothing changed here.
- **Tool binary resolver** (#5410): a broken or absent project shim falls through to the managed and PATH rungs instead of failing the check.
- **Write authorship** (#5417): `ast_grep_replace`, LSP edits and `lens_diagnostic_mark` share one source-file write seam.
- **Adopted project trust** (#5469) and **strict enum unions** in the projected MCP schemas (#5471, #5473).
- **Complexity delta metrics** (#5087) and runner timeout coalescing (#5413).

### Compatibility check

- `npm run check` passes: tsc clean, `tests/facade.test.mjs` 8/8 — including the case that resolves every facade `op` against the real pinned `pi-lens@4.4.12` schemas and the `renderSessionStartGuidance()` marker the wrapper strips.
- The four skill directories are present under `node_modules/pi-lens/skills` and are what `pi.skills` points at.

## [4.4.10] - 2026-11-09

Re-pinned the upstream runtime from `pi-lens@4.3.0` to **`pi-lens@4.4.10`** and re-measured on Pi 1.5.0. The facade itself is unchanged.

| Variant | Tools | Tokens |
| --- | --- | ---: |
| Lean `pi-lens-lean@4.4.10` | `lens_code` + `lens` | **394** |
| Upstream `pi-lens@4.4.10` | 8 tools | **2,733** |

Saves **2,339 tokens (85.6%)** per request, plus the 4 skill listings and the session-start guidance that the wrapper also drops.

### Compatibility check

- Every facade `op` still resolves to a real upstream tool and schema in 4.4.10 (covered by `tests/facade.test.mjs`, 8/8 passing).
- 4.4.10 renders the session-start guidance through `renderSessionStartGuidance()` instead of a literal array. The wrapper strips it by content prefix (`[pi-lens automated context — not a user request]\n\n📌 pi-lens active`), which is unchanged, so the behaviour holds; one static assertion in the test suite was updated to match the new source shape.

### Why this fork exists

`kunkun9527/pi-lens-lean` pins 4.3.0. Between 4.3.0 and 4.4.10 upstream shipped nine releases (new languages, new runners, config knobs), and this machine runs 4.4.10, so installing the original would have downgraded pi-lens.

## Earlier versions

See [kunkun9527/pi-lens-lean](https://github.com/kunkun9527/pi-lens-lean).
