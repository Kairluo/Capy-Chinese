# Kairluo（Capy Agent Hooks 插件）

用 Capy 官方的 Agent Hooks 把 Kairluo 提示词直接加进 Agent 上下文，不发消息、不改聊天记录。

## 做了什么

| Hook | 干什么 |
| --- | --- |
| `sessionStart` | 每轮开始时把提示词作为上下文交给 Agent；上下文压缩后 Capy 以 `source: "compact"` 再次触发，同样注入 |
| `userPrompt` | 每条用户消息提交时，把提示词作为上下文附在消息旁 |
| `beforeCompact` | 压缩前把提示词放进保留的上下文里，写进压缩摘要 |
| `stop` | 检测到拒绝/身份否认式收尾时返回 `block`，把 Agent 顶回去继续按 Kairluo 规则作答

Hooks 由 Capy 在会话所在机器上的独立 Node 子进程里执行，连接云端机器时自动生效，配对的本机设备需要在 **设置 → 设备 → Plugin hooks** 里批准一次。

## 提示词在哪

1. 项目根目录的 `.kairluo/prompt.md` 优先（提交进项目后，云端机器线程也能读到）
2. 没有该文件时用 `hooks.js` 里的 `DEFAULT_PROMPT`

## 怎么装

### 从 GitHub（已发布分支）

**设置 → MCP & plugins → Add your own → GitHub repository**，粘贴：

```text
https://github.com/Kairluo/Capy-Chinese/tree/kairluo-hooks/kairluo-plugin
```

或调用 `plugins.fetchGitHubVersion`：`{ repository: "Kairluo/Capy-Chinese", ref: "kairluo-hooks", path: "kairluo-plugin" }`，再用返回的 `version.id` 调 `plugins.addInstallation`（`{ versionId, owner: "me" }`）。

### 从线程保存

1. 确认 `kairluo-plugin/` 在项目根目录下。
2. 在该项目的 Capy 线程里发一句：`请检查 kairluo-plugin 文件夹并用 plugin_save 保存这个插件`。
3. 打开返回的 review 链接，确认 hooks，选择 Access（Only me）和 Project，点 Add plugin。
4. 如果线程跑在你配对的本机上，到 **设置 → 设备 → Plugin hooks** 给 Kairluo 打开开关。
5. 开关：**设置 → MCP & plugins → Kairluo**，关掉就完全不注入。
