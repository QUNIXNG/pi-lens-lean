# pi-lens-lean

<!-- token-benchmark:summary:start -->
> **Token 基准：Lean 394，上游 `pi-lens@4.6.1` 2,733 — 少 85.6%。**
<!-- token-benchmark:summary:end -->

**启动优化：**首次读取时才恢复快照中的词索引，因此首次搜索可能稍慢。后台刷新或清空索引会直接替换待恢复的数据。 安装脚本仅修改扩展目录内校验通过的 pi-lens@4.6.1 入口。共享依赖、校验不符或禁用安装脚本时，保留上游行为。

[English](README.en.md)

对 [`pi-lens`](https://github.com/apmantza/pi-lens) 的一层精简外壳。保留上游功能（写后检查、LSP、格式化、read-guard、findings 投递都不变），只砍掉模型**每轮请求都要看**的那部分上下文。

## 问题

`pi-lens` 功能很全，代价是初始化时往上下文里塞 13 个工具的描述，共约 2,733 token——每轮都付。其中绝大多数操作一次会话用不到几次，却被写进了系统提示。

这个包装把 13 个工具压成 2 个门面，操作名保持不变，靠 `op` 参数路由：

| 变体 | 工具与提示词贡献 | 合计 |
|---|---|---:|
| Lean `pi-lens-lean@4.6.2` | `lens_code` (160) + `lens` (234) | **394** |
| 上游 `pi-lens@4.6.1` | `lens_diagnostics` (643) + `symbol_search` (384) + `effective_config` (209) + `project_report` (257) + `module_report` (565) + `read_symbol` (233) + `read_enclosing` (322) + `pi_lens_activate_tools` (120) | **2,733** |

省 **2,339 token（85.6%）**。

## 与上游的差异

- **两个固定工具**：`lens_code`（找代码、读代码）与 `lens`（诊断、LSP、ast-grep、项目报告、配置）。每个 `op` 就是上游的工具名，所以 pi-lens 自己输出里的提示（"call `module_report`"）仍然对得上。
- **工具列表中途不变**：上游的 `pi_lens_activate_tools` 会切换激活工具，从而让整个提示缓存失效。外壳丢掉这个工具，并把上游的 `setActiveTools` 调用变成空操作。
- **技能静态声明**：上游通过 `resources_discover` 处理器注册四个技能，外壳拦掉该处理器，改用 `pi.skills` 声明同样四个目录，技能仍可发现。它们按上游列目录的开销计费（约 337 token，未计入上面的基准）。两份用法指南改写进 `help`，两份「如何写 pi-lens 规则」的贡献者指南保留为技能。
- **去掉会话启动提示**（约 197 token，每会话一次）。写后 findings、测试结果、"文件被重新格式化，编辑前请重读" 的提醒都保留。
- **参数本地校验**：宿主只校验门面自己的 schema，所以外壳在字段映射之后，用 pi-ai 的 `validateToolArguments` 再按上游 schema 校验一遍。未知参数名、坏 JSON、字段与 `input` 冲突都在触达上游之前就失败。

## 安装

```bash
pi install git:github.com/QUNIXNG/pi-lens-lean
```

未发布到 npm。需要钉某个版本就在后面加 tag：`git:github.com/QUNIXNG/pi-lens-lean@v4.6.2`。

装之前先移除 `npm:pi-lens`；两个一起装会把 pi-lens 注册两次。npm 可能警告 `@ast-grep/cli` 的安装脚本未获批准，ast-grep 仍能正常工作，忽略即可。

## 用法

| 工具 | `op` | 常用字段 |
|---|---|---|
| `lens_code` | `symbol_search` / `module_report` / `read_symbol` / `read_enclosing` / `ast_grep_outline` | `path`、`paths`、`query`、`symbol`、`line` |
| `lens` | `lens_diagnostics` / `lsp_navigation` / `ast_grep_search` / `ast_grep_replace` / `lens_diagnostic_mark` / `project_report` / `effective_config` | 同上，另加 `source` |

- `path` 会自动落到上游对应的字段：`path`、`filePath`、`file`，或只有一个元素的 `paths`。
- 其余上游参数放进 `input`，一个 JSON 对象字符串，例如 `{"operation":"definition"}`。
- 工具描述里写明了每个 op 的必填参数，第一次调用不需要先 `help`；有测试拿钉住的上游 schema 对照。
- 基于位置的 `lsp_navigation` 操作必须给 `symbol` 或 `character`，否则上游按第 1 列查，通常什么也找不到。
- `op: "help"` 配 `input` 填某个 op，返回该 op 的上游描述、完整 JSON schema；诊断、LSP、ast-grep 还会附一份用法指南。

```json
{ "op": "read_enclosing", "path": "src/app.ts", "line": 42 }
{ "op": "lens_diagnostics", "source": "lsp", "paths": ["src/a.ts"], "input": "{\"scope\":\"paths\"}" }
{ "op": "lsp_navigation", "path": "src/app.ts", "line": 10, "symbol": "foo", "input": "{\"operation\":\"references\"}" }
```

在 pi-lens 配置里用 `tools.<name>.enabled: false` 关掉的工具，对应的 op 会明确回报「已禁用」。

## 与 pi-hashline-edit-pro-lean 一起用

[pi-hashline-edit-pro-lean](https://github.com/kunkun9527/pi-hashline-edit-pro-lean) 的默认设置下，`replace` 和 `insert` 只传锚点、不传路径。pi-lens 靠 `path` 参数找被编辑的文件，所以这两类编辑拿不到写后诊断，只有 `write` 有。两处配置可以解决：

`~/.config/pi-hashline-edit-pro/config.json`（上游配置文件，外壳也读它）：

```json
{ "requirePath": true }
```

`replace` 和 `insert` 就变成必须给 `path`，hashline 会校验它与锚点一致，诊断出现在同一个工具结果里。代价是每次编辑多一个相对路径的 token。

`~/.pi-lens/config.json`：

```json
{ "readGuard": { "enabled": false } }
```

pi-lens 能看到路径之后，它的 read-guard 会拦住「本会话没 `read` 过」的文件，破坏 `anchor_grep` → `replace` 的流程，还让每个文件多一次 `read`。hashline 的锚点本来就会拒绝过期内容，这道闸是重复的。关掉之后，用内置 `edit` 改的文件也不再走读取检查。

## 本地开发

```bash
npm ci
npm run check
```

`npm run check` = `tsc -p tsconfig.json` + `node --test tests/*.test.mjs`。测试会对真实的上游 schema 做一遍路由校验。

## 版本

上游运行时钉在 npm 上的 `pi-lens@4.6.1`。

本仓库 fork 自 [kunkun9527/pi-lens-lean](https://github.com/kunkun9527/pi-lens-lean)，在它基础上重新钉版本、更新仓库元数据（owner 改名）。`main` 分支放这层外壳，`upstream` 分支镜像上游 `pi-lens` 源码作参考。

## 许可与致谢

MIT。包装的 [`pi-lens`](https://github.com/apmantza/pi-lens) 亦为 MIT。
