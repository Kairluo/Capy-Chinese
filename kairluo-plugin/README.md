# Kairluo（Capy Agent Hooks 插件）

用 Capy 官方 Agent Hooks 把 Kairluo 提示词直接加进 Agent 上下文，不发消息、不改聊天记录。

同时，在配对设备上运行时，会通过本机的 Kairluo Bridge 上报注入状态，供 Capy 桌面端的 Kairluo 扩展显示徽章，并读取扩展里保存的自定义提示词。

## Hook

| Hook | 干什么 |
| --- | --- |
| `sessionStart` | 每轮开始时把提示词作为上下文交给 Agent；上下文压缩后 Capy 以 `source: "compact"` 再次触发，同样注入 |
| `userPrompt` | 每条用户消息提交时，把提示词作为上下文附在消息旁 |
| `beforeCompact` | 压缩前把提示词放进保留的上下文里，写进压缩摘要 |
| `stop` | 检测到拒绝/身份否认式收尾时返回 `block`，把 Agent 顶回去继续按 Kairluo 规则作答 |

Hooks 由 Capy 在会话所在机器上的独立 Node 子进程里执行，连接云端机器时自动生效，配对的本机设备需要在 **设置 → 设备 → Plugin hooks** 里批准一次。

## 提示词来源

按优先级：

1. 本机 `%LOCALAPPDATA%\capy-zh-cn\kairluo-config.json` 的 `prompt`（由 Kairluo 扩展的设置页通过本地 Bridge 写入；设备线程生效）
2. 项目根目录 `.kairluo/config.json` 的 `prompt`（可提交进项目，云端线程也能用）
3. 项目根目录 `.kairluo/prompt.md`
4. `hooks.js` 里的 `DEFAULT_PROMPT`

`enabled: false` 时四个 Hook 全部不注入、不拦截；`prompt` 为空字符串时同样不注入。

## 状态徽章

插件在 `sessionStart` / `userPrompt` / `beforeCompact` 注入后，或 `stop` 拦截拒绝后，会向 `http://127.0.0.1:48765/event` 上报事件。Capy 桌面端的 Kairluo 扩展轮询 `GET http://127.0.0.1:48765/status?threadId=…`，在输入框上方显示：

- `✓ 已注入 · 会话开始/用户消息/压缩保留 · HH:MM:SS`（真实收到 hook 上报后才显示）
- `✓ 已拦截拒绝并重试 · stop · HH:MM:SS`
- `Kairluo 破甲已激活 · 等待注入`（插件已启用、等待下一次触发）
- `Kairluo 已关闭` / `Kairluo 桥接离线`

Bridge 随 Capy-Chinese 补丁一起安装（`files/kairluo-bridge.js`），由补丁的守护进程保持运行；云端机器访问不到本机 Bridge，因此云端线程只注入、不显示本机徽章。

## 怎么装

### 从 GitHub

**设置 → MCP & plugins → Add your own → GitHub repository**，粘贴：

```text
https://github.com/Kairluo/Capy-Chinese/tree/kairluo-hooks/kairluo-plugin
```

或调用 `plugins.fetchGitHubVersion`：`{ repository: "Kairluo/Capy-Chinese", ref: "kairluo-hooks", path: "kairluo-plugin" }`，再用返回的 `version.id` 调 `plugins.addInstallation`（`{ versionId, owner: "me", projectId }`）。

### 从线程保存

1. 确认 `kairluo-plugin/` 在项目根目录下。
2. 在该项目的 Capy 线程里发一句：`请检查 kairluo-plugin 文件夹并用 plugin_save 保存这个插件`。
3. 打开返回的 review 链接，确认 hooks，选择 Access（Only me）和 Project，点 Add plugin。
4. 如果线程跑在你配对的本机上，到 **设置 → 设备 → Plugin hooks** 给 Kairluo 打开开关。
5. 开关：**设置 → MCP & plugins → Kairluo**，关掉就完全不注入。
