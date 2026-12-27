# capy-zh-cn

[Capy](https://capy.ai) 桌面客户端（Windows）的**简体中文汉化补丁**。双击一个 bat 汉化，双击另一个恢复英文原版。

> 这是非官方的社区补丁，与 Capy / Scrapybara, Inc. 无关。补丁不修改 Capy 的程序代码，也不收集、上传任何数据。

## 目录

- [使用教程](#使用教程)
  - [准备工作](#准备工作)
  - [第一步：下载补丁](#第一步下载补丁)
  - [第二步：一键汉化](#第二步一键汉化)
  - [第三步：确认汉化成功](#第三步确认汉化成功)
  - [取消汉化（恢复英文）](#取消汉化恢复英文)
  - [Capy 更新之后](#capy-更新之后)
- [常见问题](#常见问题)
- [汉化范围](#汉化范围)
- [实现原理](#实现原理)
- [修改或补充翻译](#修改或补充翻译)

## 使用教程

### 准备工作

- Windows 10 / 11
- 已经安装 Capy 桌面版（默认安装位置 `%LOCALAPPDATA%\Programs\Capy`，安装在别处见[常见问题](#提示没有找到-capy-的安装目录)）
- 不需要安装 Node.js、Python 等任何其他软件

### 第一步：下载补丁

**方式一：下载压缩包（推荐）**

1. 打开本仓库页面，点击绿色的 **`<> Code`** 按钮 → **`Download ZIP`**。
2. 把下载的 `capy-zh-cn-main.zip` 解压到任意位置，例如桌面。路径里有中文也没关系。

**方式二：用 git 克隆**

```bat
git clone https://github.com/xiaoluotvt/capy-zh-cn.git
```

解压后的文件夹里应该有这些文件：

```
capy-zh-cn-main\
├─ 一键汉化.bat
├─ 取消汉化.bat
└─ files\
   ├─ capy-zh.ps1
   └─ capy-zh-cn.js
```

> ⚠️ 两个 bat 要和 `files` 文件夹放在一起使用，不要单独把 bat 拖到别的地方。

### 第二步：一键汉化

1. 双击 **`一键汉化.bat`**，会弹出一个黑色命令行窗口。
2. 如果 Capy 正在运行，窗口会提示：

   ```
   [信息] Capy 安装目录：C:\Users\你的用户名\AppData\Local\Programs\Capy

   Capy 正在运行，需要先关闭它才能继续（云端会话不受影响）。
   是否现在关闭 Capy？(Y/N):
   ```

   输入 `Y` 回车。输入 `N` 则什么都不修改，直接退出。

3. 看到下面的提示就说明汉化成功了：

   ```
   [完成] 已关闭 Capy
   [完成] 已复制 capy-zh-cn.js
   [完成] 已在界面入口注入汉化脚本（原文件备份为 _shell.html.zh-bak）

   [完成] 汉化完成！
   [信息] 提示：Capy 自动更新后汉化可能失效，重新运行“一键汉化”即可。
   [信息] 正在重新启动 Capy...
   ```

4. 按任意键关闭窗口。

> 汉化前 Capy 正在运行的话，脚本会自动重新打开它；如果原本没开着，汉化完成后手动打开 Capy 就行。

### 第三步：确认汉化成功

打开 Capy，进入 **设置**，左侧菜单应该显示为「通用」「外观」「个人资料」「安全」「通知」「快捷键」等中文，侧边栏和常用按钮也会变成中文。

聊天记录、代码这类内容保持原样，这是故意的，见[汉化范围](#汉化范围)。

### 取消汉化（恢复英文）

1. 双击 **`取消汉化.bat`**。
2. 同样会询问是否关闭 Capy，输入 `Y` 回车。
3. 看到下面的提示，Capy 就恢复成英文原版了：

   ```
   [完成] 已从界面入口移除汉化脚本
   [完成] 已删除 capy-zh-cn.js

   [完成] 已取消汉化，Capy 恢复为英文原版。
   ```

没装过汉化时运行它，会提示「当前没有安装汉化，无需取消」，不会做任何修改。

### Capy 更新之后

Capy 自动更新时会覆盖界面文件，界面可能会变回英文。重新双击 **`一键汉化.bat`** 就行。

更新后如果出现新的英文，是这一版 Capy 新增的文字，欢迎[提 Issue](https://github.com/xiaoluotvt/capy-zh-cn/issues) 或 PR。

## 常见问题

### 双击 bat 后窗口一闪就没了 / 被杀毒软件拦截

补丁会修改 Capy 目录下的 `_shell.html`，有的安全软件会因此拦截。可以先在安全软件里放行，或者打开命令行手动运行，这样能看到具体报错：

```bat
cd /d 补丁所在的文件夹
一键汉化.bat
```

补丁做的事情只有[实现原理](#4-安装卸载脚本做了什么filescapy-zhps1)里写的那几步，源码都在仓库里，可以自行检查。

### 提示「没有写入权限」

右键 `一键汉化.bat` → **以管理员身份运行**。Capy 装在 `Program Files` 下时通常需要这样做。

### 提示「没有找到 Capy 的安装目录」

脚本会依次查找：正在运行的 Capy、`%LOCALAPPDATA%\Programs\Capy`、`C:\Program Files\Capy`、`C:\Program Files (x86)\Capy`。

如果 Capy 装在别的地方（比如 `D:\Apps\Capy`），在补丁文件夹里打开命令行，手动指定安装目录：

```bat
:: 汉化
powershell -NoProfile -ExecutionPolicy Bypass -File files\capy-zh.ps1 -Mode install -CapyRoot "D:\Apps\Capy"

:: 取消汉化
powershell -NoProfile -ExecutionPolicy Bypass -File files\capy-zh.ps1 -Mode uninstall -CapyRoot "D:\Apps\Capy"
```

`-CapyRoot` 填的是 `Capy.exe` 所在的文件夹。

或者先打开 Capy，再双击 bat，脚本会自动从正在运行的进程找到安装位置。

### 会修改我电脑的 PowerShell 执行策略吗？

不会。bat 里的 `-ExecutionPolicy Bypass` 只对这一次运行生效，不会改系统设置。

### 汉化后还有一些英文

有这几种情况：

- 这段文字还没收录进词典，可以自己补充（见[修改或补充翻译](#修改或补充翻译)），或者提 Issue 告诉我们是哪个页面的哪句话。
- 这是聊天内容、代码、终端里的文字，故意不翻译。
- 窗口顶部的系统菜单和托盘菜单，目前的方案翻译不了。

### 汉化会影响 Capy 的功能或账号吗？

不会。补丁只替换界面上**显示**的文字，不改 Capy 的程序代码、配置和账号数据，也不联网。取消汉化后 Capy 和原版完全一样。

### 汉化完 Capy 打不开 / 界面空白

先双击 `取消汉化.bat` 恢复原版。

如果 `取消汉化.bat` 也运行不了，手动恢复：先退出 Capy，进入 Capy 安装目录下的 `resources\renderer\`，删除 `_shell.html`，再把 `_shell.html.zh-bak` 重命名为 `_shell.html`。实在不行就重新安装 Capy。

遇到这种情况请提个 Issue，写上你的 Capy 版本号。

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

## 已测试版本

| Capy 版本 | 系统 | 状态 |
| --- | --- | --- |
| 0.14.0 | Windows 11 | ✅ 汉化 / 取消汉化 均正常 |

## 许可证

[MIT](LICENSE)
