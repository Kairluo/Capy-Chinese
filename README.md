# Capy-Chinese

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
- [ZERO 扩展](#zero-扩展)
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
2. 把下载的 `Capy-Chinese-main.zip` 解压到任意位置，例如桌面。路径里有中文也没关系。

**方式二：用 git 克隆**

```bat
git clone https://github.com/Kairluo/Capy-Chinese.git
```

解压后的文件夹里应该有这些文件：

```
Capy-Chinese-main\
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
   [完成] 已注入汉化脚本（原入口文件备份为 _shell.html.zh-bak）
   [完成] 已开启自动守护：Capy 更新后会自动重新汉化，无需再手动运行

   [完成] 汉化完成！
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
   [完成] 已停止自动守护并移除汉化
   [完成] 已取消汉化，Capy 恢复为英文原版。
   ```

没装过汉化时运行它，会提示「当前没有安装汉化，无需取消」，不会做任何修改。

### Capy 更新之后

**不需要做任何事。** 一键汉化时会同时开启「自动守护」：一个开机自启、在后台隐藏运行的小程序。Capy 更新后，它会自动把汉化和 ZERO 按钮装回去：

- 正常情况下，守护会在新版 Capy 启动前补好，打开就是中文；
- 如果 Capy 更新后抢先启动了，守护会自动帮它重启一次。你可能会看到 Capy 窗口闪一下，之后就是中文了。

守护只在 Capy 的文件被更新时才动手，平时只是每 0.5 秒看一眼文件的修改时间，几乎不占资源。工作记录写在 `%LOCALAPPDATA%\capy-zh-cn\guard.log`。

> 用旧版补丁汉化过的话（没有自动守护），需要重新双击一次 `一键汉化.bat` 来开启守护。

更新后如果出现新的英文，是这一版 Capy 新增的文字，欢迎[提 Issue](https://github.com/Kairluo/Capy-Chinese/issues) 或 PR。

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

### 怎么确认自动守护在运行？怎么关掉它？

- **确认在运行**：打开任务管理器 →「详细信息」，能看到一个命令行包含 `capy-zh.ps1 -Mode guard` 的 `powershell.exe`。也可以看 `%LOCALAPPDATA%\capy-zh-cn\guard.log`，里面有「守护已启动」的记录。
- **彻底关掉**：双击 `取消汉化.bat`，会同时停止守护、删除开机启动项。
- **只关守护、保留汉化**：删除 `shell:startup` 文件夹（按 Win+R 输入 `shell:startup` 打开）里的 `capy-zh-guard.lnk`，再在任务管理器里结束上面那个 `powershell.exe`。这样以后 Capy 更新后就需要手动重新汉化。

安全软件提示「新增开机启动项」时，那就是这个守护，可以放行。

### 汉化会影响 Capy 的功能或账号吗？

不会。补丁只替换界面上**显示**的文字，不改 Capy 的程序代码、配置和账号数据，也不联网。取消汉化后 Capy 和原版完全一样。

### 汉化完 Capy 打不开 / 界面空白

先双击 `取消汉化.bat` 恢复原版。

如果 `取消汉化.bat` 也运行不了，手动恢复：先按上一条的方法关掉自动守护（否则它会把汉化又装回去），再退出 Capy，进入 Capy 安装目录下的 `resources\renderer\`，删除 `_shell.html`，再把 `_shell.html.zh-bak` 重命名为 `_shell.html`。实在不行就重新安装 Capy。

遇到这种情况请提个 Issue，写上你的 Capy 版本号。

## 汉化范围

- 设置的各个页面：通用、外观、个人资料、安全、通知、快捷键、模型、Git、集成、设备、API、实验功能、技能、指令、组织等
- 侧边栏、常用按钮、提示文字、输入框占位符、窗口标题
- 共 **1255** 条词条

**不会**翻译的内容：

- 聊天消息（你和 AI 写的内容）、代码块、终端、编辑器、输入框里的文字（避免改到内容本身）
- 窗口顶部的系统原生菜单、托盘菜单（它们由 Electron 主进程生成，不在网页界面里）
- 没收进词典的文字（主要是开发者报错信息）

## ZERO 扩展

汉化补丁还会在输入框旁边加两个按钮，始终跟着输入框走：

- **新建会话页**：输入框上方，项目和机器选择器的后面
- **会话中**：输入框外面的上方，水平居中，上下留有空白

| 按钮 | 作用 |
| --- | --- |
| ⚙ 设置按钮 | 打开设置弹窗。左侧三个标签：Tab 1、Tab 2（内容暂时留空）和「关于」（版本、开发者、GitHub 仓库、问题反馈、开源协议） |
| ⚡ ZERO 开关 | 点击切换开 / 关。开启时显示 **ZERO-0**，用主题的 Accent 色高亮，并播放激活动画；关闭时显示 **已关闭** |

- **颜色跟随主题**：两个按钮和设置弹窗的颜色全部来自 Capy 自己的主题变量。在 **设置 → 外观 → 主题 → 颜色** 里改了 Accent，或者切换深色 / 浅色，按钮会自动跟着变。
- **激活动画**：开启时流光从按钮上扫过，光晕向外扩散，闪电图标弹跳一下并迸出火花，文字带模糊效果向上滚动切换，按钮宽度平滑过渡。开启后文字上会有一道缓慢流动的微光。系统开启「减少动态效果」时，这些动画会自动关闭。
- **状态会记住**：开关状态保存在本地，重启 Capy 后保持不变。
- **设置弹窗**：按 `Esc`、点击右上角 ×、或者点击弹窗外面都能关闭；用 ↑ / ↓ 键可以切换 Tab。

取消汉化后，这两个按钮也会一起移除。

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
3. 把 `capy-zh-cn.js` 和 `capy-zh.ps1` 复制到常驻目录 `%LOCALAPPDATA%\capy-zh-cn\`。这个目录不在 Capy 安装目录里，更新不会删掉它。
4. 复制 `capy-zh-cn.js` 到 `resources\renderer\`，把 `_shell.html` 备份为 `_shell.html.zh-bak`，在 `<meta charSet="utf-8"/>` 后插入一行：
   ```html
   <script src="/capy-zh-cn.js" data-capy-zh="1"></script>
   ```
   已经注入过的话只更新翻译脚本，不会重复插入。
5. 安装自动守护：在「启动」文件夹里创建 `capy-zh-guard.lnk`（开机后隐藏运行 `capy-zh.ps1 -Mode guard`），并立即启动守护。用的是当前用户的启动文件夹，不需要管理员权限。
6. 重新启动 Capy。

**取消汉化（`-Mode uninstall`）**

1. 先停止守护进程，避免它又把汉化补回去。
2. 用正则从 `_shell.html` 中移除上面那行 `<script>`。这里不是用备份覆盖回去，是为了防止 Capy 更新后用旧备份覆盖新版本的文件。
3. 删除 `capy-zh-cn.js`、备份文件、启动项和常驻目录。
4. 重新启动 Capy。

**自动守护（`-Mode guard`）**

为什么需要守护：Capy 的安装程序每次更新都会用新版覆盖 `_shell.html`，我们插入的那一行就没了。而 Capy **只在启动时**（`app.whenReady()` 里）把 `_shell.html` 读进内存一次，所以必须在 Capy 启动之前把那一行补回去，才能生效。

守护的工作方式：

1. 用命名互斥量（Mutex）保证同时只有一个守护在运行。
2. 每 0.5 秒读取一次 `_shell.html` 的修改时间和大小（只读文件信息，不读内容）。
3. 发现变化后等 300 毫秒，让安装程序写完，然后检查那一行还在不在、翻译脚本是不是最新的，缺了就补上。
4. Capy 的安装程序会先把所有文件写完、再启动新版 Capy，所以守护通常能抢在启动前补好。
5. 如果补丁时发现 Capy 已经在运行，而且是 2 分钟内刚启动的（说明是更新后自动重启的，读到的是没打补丁的入口），就自动重启它一次。运行了很久的 Capy 不会被打扰。
6. 更新过程中 `_shell.html` 会短暂消失，守护不会因此丢掉目标；连续消失超过 60 秒（Capy 被卸载或换了位置）才重新查找。

翻译和 ZERO 按钮本身不需要跟着 Capy 版本改：翻译按界面原文整句匹配，按钮靠 Capy 源码里的组件名（`data-track-owner`）定位，都不依赖每次构建都会变的文件名和变量名。

### 5. 词典是怎么来的

1. 在 Capy 的路由表（`index-*.js`）里找到 `/settings/*` 各个页面对应的 chunk 文件。
2. 用 `tools/extract.js`、`tools/extract2.js` 从这些 chunk 以及主入口、侧边栏中，按 `children:` / `label:` / `title:` / `description:` / `placeholder:` / `aria-label:` 等 JSX 属性提取英文字符串。
3. 按统一术语表翻译（例如 Thread → 会话、Captain → 队长、Passkey → 通行密钥），过滤掉产品名、技术名词和开发者报错信息，保留原文。
4. 用 `tools/build.js` 把词典 `src/zh-CN.json` 嵌入运行时模板 `src/runtime.js`，再拼接 `src/zero.js`，生成 `files/capy-zh-cn.js`。

### 6. ZERO 扩展是怎么实现的（`src/zero.js`）

和翻译一样，ZERO 扩展也是在运行时往页面里加元素，不修改 Capy 的代码。

**挂在哪里**

Capy 的按钮带有它自己的 `data-track-owner` 属性，脚本用它们来定位：

| 页面 | 定位用的按钮 |
| --- | --- |
| 新建会话页（输入框上方那一行） | `…ProjectSelect:Button[Project]`、`…RunOnSelect:Button[Machine]` |
| 会话中（输入框下方的 `composer-rail` 工具行） | `…composer-footer.tsx#MachineTrigger:FooterTrigger` |

新建会话页：按钮组插在机器按钮后面。

会话页：输入框下方的工具行只有 30px 高，放不下。所以从机器按钮往上找到同一个输入框（`[data-slot=composer]`，外面有 `[data-chat-composer]` 包裹时以包裹层为准），在它前面插一个居中容器 `.cz-above`，按钮组放在容器里：

- 容器是 flex 居中，上方留 8px、下方留 10px 空白；两个按钮之间间隔 8px。
- 这一块在消息区上方，聊天内容可能从下面滚过，所以按钮用不透明的 `--panel` 面板底色，开启态是 Accent 和面板色的混合，仍然跟随主题。
- 找不到输入框时，退回到工具行右侧分组的最前面（`cz-rail` 样式：无边框、右侧细分隔线）。
- 切回新建会话页后，留在会话页的空容器会被清理掉。
- 脚本给自己创建的按钮组打了内部标记。万一页面上出现没有事件监听的副本，会删掉重建，不会留下点不动的按钮。

`MutationObserver` 会在每次 DOM 变化后检查一遍（用 `requestAnimationFrame` 合并成每帧最多一次）。发送消息后，新建会话页会切换成会话视图，React 重新渲染输入框区域，按钮组会被自动插到新位置；已经在正确位置就什么都不做。

会话视图的工具行是一个名为 `rail` 的 CSS 容器，Capy 在它变窄时会收起机器名等文字。扩展用 `@container rail (max-width: 30rem)` 做同样的处理：宽度不够时开关只显示闪电图标。

**颜色怎么跟随主题**

Capy 的主题颜色都是挂在 `<html>` 上的 CSS 变量。读取 Capy 外观设置的代码可以确认，主题里的 **Accent** 就是 `--primary`，**Text on accent** 是 `--primary-text`。扩展的样式只引用这些变量，没有写死颜色：

| 用途 | 变量 |
| --- | --- |
| 开启态的文字、图标、光晕、火花 | `--primary`、`--primary-ink` |
| 开启态背景 | `--primary-soft`、`--primary-soft-hover` |
| 流光高光 | `--primary-text` |
| 关闭态 / 普通按钮文字 | `--muted-foreground-1/2/3`、`--fg` |
| 悬停背景、边框 | `--secondary`、`--secondary-hover`、`--border-1/2` |
| 弹窗背景、遮罩、阴影 | `--popover`、`--overlay`、`--sh-overlay` |
| 尺寸、圆角、动画曲线 | `--h-control-xs`、`--radius-button`、`--radius-panel`、`--ease-out-quint` 等 |

切换主题时 Capy 会更新这些变量，按钮跟着就变了，不需要监听主题事件。

**动画怎么做**

- **文字切换**：新文字从下方带模糊滑入，旧文字改成绝对定位、向上滑出后隐藏。关闭时方向反过来。
- **防止叠字**：连续快速点击时，上一段文字可能还在播放滑入动画。切换前会先删掉更早残留的旧文字，并去掉当前文字的滑入 class 再让它滑出。CSS 里滑出规则的优先级也比滑入高，保证同一时间只有一段文字清晰可见。
- **宽度过渡**：「已关闭」和「ZERO-0」宽度不同。切换前锁定旧宽度，换完文字测出新宽度，再用 CSS transition 过渡过去。
- **激活特效**：流光是一条斜向渐变，从左扫到右；光晕是 `box-shadow` 的扩散动画；火花是 8 个小圆点，用 CSS 变量指定各自的飞行方向，播完自动删除。

**状态**

开关状态存在 `localStorage` 的 `capy-zero:enabled`。切换时会派发 `capy-zero:change` 事件，也可以通过 `window.__capyZero.enabled` 读写，方便以后接入具体功能。

## 目录结构

```
├─ 一键汉化.bat          安装汉化
├─ 取消汉化.bat          卸载汉化
├─ VERSION               补丁版本号（构建时写进「关于」页）
├─ files\
│  ├─ capy-zh.ps1        安装/卸载逻辑
│  └─ capy-zh-cn.js      翻译脚本 + ZERO 扩展（构建产物，可直接使用）
├─ src\
│  ├─ runtime.js         翻译运行时模板
│  ├─ zh-CN.json         英文 → 中文词典
│  └─ zero.js            ZERO 扩展（设置按钮、开关、设置弹窗）
└─ tools\
   ├─ extract.js         从 Capy 界面代码提取英文字符串
   ├─ extract2.js        第二轮提取（补漏）
   └─ build.js           生成 files/capy-zh-cn.js
```

## 修改或补充翻译

1. 编辑 `src/zh-CN.json`，键是界面上显示的英文原文（完整一句），值是中文。
2. 运行 `node tools/build.js` 重新生成 `files/capy-zh-cn.js`。发布新版本时，先改根目录的 `VERSION`（格式如 `1.1.0`），构建后「关于」页会显示新版本号。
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
