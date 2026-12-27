# capy-zh-cn

[Capy](https://capy.ai) 桌面客户端（Windows）的**简体中文汉化补丁**。双击一个 bat 汉化，双击另一个恢复英文原版。

> 这是非官方的社区补丁，与 Capy / Scrapybara, Inc. 无关。补丁不修改 Capy 的程序代码，也不收集、上传任何数据。

## 使用方法

1. 下载本仓库（右上角 **Code → Download ZIP**），解压到任意目录。
2. 双击 **`一键汉化.bat`**。
   - Capy 正在运行时会询问是否关闭，输入 `Y` 回车即可（云端会话不受影响）。
   - 完成后 Capy 会自动重新启动，界面显示为中文。
3. 想恢复英文，双击 **`取消汉化.bat`**。

> Capy 自动更新后会覆盖界面文件，汉化可能失效，重新双击 `一键汉化.bat` 即可。
>
> 如果提示没有写入权限，右键 bat 选择「以管理员身份运行」。

## 汉化范围

- 设置的各个页面：通用、外观、个人资料、安全、通知、快捷键、模型、Git、集成、设备、API、实验功能、技能、指令、组织等
- 侧边栏、常用按钮、提示文字、输入框占位符、窗口标题
- 共 **1255** 条词条

**不会**翻译的内容：

- 聊天消息（你和 AI 写的内容）、代码块、终端、编辑器、输入框里的文字（避免改到内容本身）
- 窗口顶部的系统原生菜单、托盘菜单（它们由 Electron 主进程生成，不在网页界面里）
- 没收进词典的文字（主要是开发者报错信息）

## 实现原理

### 1. Capy 的界面从哪来

Capy 是 Electron 应用，默认安装在 `%LOCALAPPDATA%\Programs\Capy`：

```
Capy\
├─ Capy.exe
└─ resources\
   ├─ app.asar            主进程代码
   └─ renderer\           网页界面（React 打包产物）
      ├─ _shell.html      界面入口页面
      └─ assets\*.js      界面代码（各个页面拆成很多 chunk）
```

解包 `app.asar` 阅读主进程代码，可以确认：

- 主进程通过自定义协议读取本地的 `resources/renderer/_shell.html` 作为界面入口，**不是从远程网站加载**，所以修改本地文件就能生效。
- 界面的内容安全策略（CSP）里，`script-src` 允许 `'self'`，也就是允许加载 renderer 目录下的同源脚本。
- `_shell.html` 中的**内联**脚本会在启动时计算哈希并加入 CSP 白名单；带 `src` 属性的外链脚本不参与哈希计算，所以注入一个外链脚本不会被 CSP 拦截。

### 2. 为什么不直接改 JS 里的英文

界面字符串散落在上千个打包后的 chunk 文件里，文件名带哈希、每个版本都会变。直接改这些文件：

- 改动面大，容易改坏代码；
- Capy 每次更新都要重新适配；
- 很难干净地还原。

所以本补丁采用**运行时替换**：Capy 自己的代码一个字节都不动，只在入口页面多加载一个翻译脚本。

### 3. 翻译脚本做了什么（`files/capy-zh-cn.js`）

脚本内嵌一个「英文 → 中文」词典，在页面最早阶段（`<head>` 里）运行：

1. 启动时用 `TreeWalker` 遍历整个页面，把文本节点和 `placeholder` / `title` / `aria-label` 属性中**与词典完全匹配**的英文替换为中文。匹配前会去掉首尾空白、合并连续空白，替换时保留原有的首尾空白。
2. 用 `MutationObserver` 监听 DOM 变化（新增节点、文字变化、属性变化），React 每次渲染或更新界面时都会实时翻译。
3. 只修改文本节点的 `nodeValue`，不替换、不包裹 DOM 节点，所以不会破坏 React 的节点引用（像浏览器自带的网页翻译那样插入 `<font>` 标签，会让 React 应用崩溃）。React 把文字改回英文时，监听器会再次触发并重新翻译；中文不在词典里，所以不会无限循环。
4. 跳过以下区域，避免误翻译内容：`[data-component=markdown]`（聊天消息）、`pre`、`code`、`textarea`、`[contenteditable]`、`.xterm`（终端）、`.cm-editor` / `.monaco-editor`（编辑器）。
5. 采用**整句精确匹配**而不是子串替换，只有完整等于某个界面字符串的文字才会被翻译，几乎不会误伤普通内容。

### 4. 安装/卸载脚本做了什么（`files/capy-zh.ps1`）

两个 bat 只负责调用这个 PowerShell 脚本（bat 内容全部是 ASCII，避免中文 Windows 上 GBK / UTF-8 编码乱码；中文提示放在带 BOM 的 ps1 里）。

**一键汉化（`-Mode install`）**

1. 查找 Capy 安装目录：先看正在运行的 `Capy.exe` 的路径，再找 `%LOCALAPPDATA%\Programs\Capy`、`Program Files\Capy`。
2. 如果 Capy 正在运行，询问后关闭（只关闭该安装目录下的进程）。
3. 复制 `capy-zh-cn.js` 到 `resources\renderer\`。
4. 把 `_shell.html` 备份为 `_shell.html.zh-bak`，在 `<meta charSet="utf-8"/>` 后插入一行：
   ```html
   <script src="/capy-zh-cn.js" data-capy-zh="1"></script>
   ```
   已经注入过的话只更新翻译脚本，不会重复插入。
5. 重新启动 Capy。

**取消汉化（`-Mode uninstall`）**

1. 用正则从 `_shell.html` 中移除上面那行 `<script>`。这里不是用备份覆盖回去，是为了防止 Capy 更新后用旧备份覆盖新版本的文件。
2. 删除 `capy-zh-cn.js` 和备份文件。
3. 重新启动 Capy。

### 5. 词典是怎么来的

1. 在 Capy 的路由表（`index-*.js`）里找到 `/settings/*` 各个页面对应的 chunk 文件。
2. 用 `tools/extract.js`、`tools/extract2.js` 从这些 chunk 以及主入口、侧边栏中，按 `children:` / `label:` / `title:` / `description:` / `placeholder:` / `aria-label:` 等 JSX 属性提取英文字符串。
3. 按统一术语表翻译（例如 Thread → 会话、Captain → 队长、Passkey → 通行密钥），过滤掉产品名、技术名词和开发者报错信息，保留原文。
4. 用 `tools/build.js` 把词典 `src/zh-CN.json` 嵌入运行时模板 `src/runtime.js`，生成 `files/capy-zh-cn.js`。

## 目录结构

```
├─ 一键汉化.bat          安装汉化
├─ 取消汉化.bat          卸载汉化
├─ files\
│  ├─ capy-zh.ps1        安装/卸载逻辑
│  └─ capy-zh-cn.js      翻译脚本（构建产物，可直接使用）
├─ src\
│  ├─ runtime.js         翻译运行时模板
│  └─ zh-CN.json         英文 → 中文词典
└─ tools\
   ├─ extract.js         从 Capy 界面代码提取英文字符串
   ├─ extract2.js        第二轮提取（补漏）
   └─ build.js           生成 files/capy-zh-cn.js
```

## 修改或补充翻译

1. 编辑 `src/zh-CN.json`，键是界面上显示的英文原文（完整一句），值是中文。
2. 运行 `node tools/build.js` 重新生成 `files/capy-zh-cn.js`。
3. 双击 `一键汉化.bat`，新的翻译脚本会被复制到 Capy 目录，Capy 重启后生效。

找漏翻的字符串：

```bat
node tools/extract2.js "%LOCALAPPDATA%\Programs\Capy\resources\renderer\assets" index-xxxx.js settings-xxxx.js
```

输出的是词典里还没有的英文字符串。

欢迎提交 PR 改进翻译。

## 适配版本

- 基于 Capy 桌面版 0.14.0（Windows）开发

## 许可证

[MIT](LICENSE)
