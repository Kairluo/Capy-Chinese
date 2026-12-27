/* Capy 简体中文汉化补丁 —— 运行时界面文本替换
 * 原理：监听页面 DOM 变化，把与词典完全匹配的英文界面文字替换为中文。
 * 不修改 Capy 自身的任何代码；删除本文件并移除 _shell.html 中的引用即可还原。
 * 想修改/补充翻译：直接编辑下方 DICT 中的条目，保存后重启 Capy。
 */
(function () {
  "use strict";
  if (window.__capyZhCN) return;
  window.__capyZhCN = true;

  var DICT = {
  "A JSON key for a service account with the Vertex AI User role": "具有 Vertex AI User 角色的服务账号的 JSON 密钥",
  "A body pointer or request header whose value must equal the expected text.": "请求体指针或请求头，其值必须等于预期文本。",
  "A name you'll recognize when you sign in or remove it": "一个你在登录或移除时能认出的名称",
  "A non-null finite JSON scalar; string, number, and boolean grouping values remain distinct.": "非空的有限 JSON 标量；字符串、数字和布尔类型的分组值彼此区分。",
  "A note after time away": "离开一段时间后的提示",
  "A size name from the machine's provider; see machine_list.": "机器提供商的规格名称；参见 machine_list。",
  "A100 80GB": "A100 80GB",
  "API": "API",
  "API format": "API 格式",
  "API keys": "API 密钥",
  "API version": "API 版本",
  "AWS": "AWS",
  "Accept": "接受",
  "Account deleted": "账号已删除",
  "Account suspended": "账号已停用",
  "Account wallpapers": "账号壁纸",
  "Accounts": "账号",
  "Active goals": "进行中的目标",
  "Activity": "活动",
  "Actual Size": "实际大小",
  "Add": "添加",
  "Add a connection": "添加连接",
  "Add a passkey": "添加通行密钥",
  "Add connection": "添加连接",
  "Add header": "添加请求头",
  "Add model": "添加模型",
  "Add passkey": "添加通行密钥",
  "Add people": "添加成员",
  "Add your own": "自行添加",
  "Added": "已添加",
  "Adjust dashboard background": "调整仪表盘背景",
  "Adjust organization image": "调整组织图片",
  "Adjust profile picture": "调整头像",
  "Admin": "管理员",
  "Advanced": "高级",
  "Advanced colors": "高级颜色",
  "Agent": "智能体",
  "Agent config": "智能体配置",
  "Agent settings": "智能体设置",
  "Agent types this hook applies to. Omit to apply it to every agent that runs the tool.": "此钩子适用的智能体类型。留空则应用于运行该工具的所有智能体。",
  "Alias": "别名",
  "All Threads": "所有会话",
  "All marketing email": "所有营销邮件",
  "All providers": "所有提供商",
  "All roles": "所有角色",
  "Allow access": "允许访问",
  "Allow custom keys under zero data retention models only": "仅允许在零数据保留模型下使用自定义密钥",
  "Allow every model": "允许所有模型",
  "Allow private work": "允许私有工作",
  "Allow request": "允许请求",
  "Allow subscriptions under zero data retention models only": "仅允许在零数据保留模型下使用订阅",
  "Always": "始终",
  "Amount": "金额",
  "Amount in USD": "金额（美元）",
  "An asynchronous Effect was executed with Effect.runSync": "An asynchronous Effect was executed with Effect.runSync",
  "Annotate preview": "标注预览",
  "Anthropic messages": "Anthropic messages",
  "Appearance": "外观",
  "Appearance sync": "外观同步",
  "Apply credits": "使用额度",
  "Apply referral credits": "使用推荐奖励额度",
  "Applying": "正在应用",
  "Approval expired": "审批已过期",
  "Approve": "批准",
  "Archive idle threads": "归档闲置会话",
  "Archive instead keeps the history and the crew": "改为归档可保留历史记录和队员",
  "Archive or unarchive": "归档或取消归档",
  "Archived": "已归档",
  "Aside prefix": "旁注前缀",
  "Ask anything": "有什么想问的？",
  "Ask before switching": "切换前询问",
  "Ask for a small change and Capy opens the pull request": "提出一个小改动，Capy 会创建拉取请求",
  "Assigned to you": "分配给你",
  "At login": "登录时",
  "Audit log": "审计日志",
  "Authenticator app": "身份验证器应用",
  "Authorization": "授权",
  "Auto-reload receipts": "自动充值收据",
  "Automate": "自动化",
  "Automate this skill": "自动化此技能",
  "Automation unavailable": "自动化不可用",
  "Automations": "自动化",
  "Available after a full-price payment in any organization you belong to": "在你所属的任一组织完成一次全价付款后可用",
  "Available to you": "可供你使用",
  "Azure": "Azure",
  "Back": "返回",
  "Back to Capy": "返回 Capy",
  "Back to opening tab": "返回打开时的标签页",
  "Background": "背景",
  "Background compaction": "后台压缩",
  "Background effect": "背景效果",
  "Balance": "余额",
  "Base URL": "Base URL",
  "Base URL and headers": "Base URL 和请求头",
  "Base branch checked out on a fresh machine, such as ": "在新机器上检出的基础分支，例如 ",
  "Base64": "Base64",
  "Behavior": "行为",
  "Big Guy": "Big Guy",
  "Big Guy machines": "Big Guy 机器",
  "Billing": "账单",
  "Billing activity": "账单活动",
  "Bing": "Bing",
  "Blue/orange": "蓝/橙",
  "Blue/orange is the accessible alternative for red-green color blindness": "蓝/橙配色是适用于红绿色盲的无障碍替代方案",
  "Blur": "模糊",
  "Blushing Pink": "羞涩粉",
  "Bot list": "机器人列表",
  "Bottom fade": "底部渐隐",
  "Branch prefix": "分支前缀",
  "Brightness": "亮度",
  "Bring sessions from other coding agents into Capy": "将其他编程智能体的会话导入 Capy",
  "Bring your team in so everyone can see and share threads": "邀请你的团队加入，让每个人都能查看和共享会话",
  "Budget": "预算",
  "Budget limit": "预算限额",
  "Budget limit in dollars": "预算限额（美元）",
  "CI results": "CI 结果",
  "Can't open models": "无法打开模型",
  "Can't open this organization's models": "无法打开此组织的模型",
  "Cancel": "取消",
  "Captain": "队长",
  "Captain goals": "队长目标",
  "Captain machine costs from replicas": "来自副本的队长机器费用",
  "Captain settings": "队长设置",
  "Captain sidebar from replicas": "来自副本的队长侧边栏",
  "Captain talk": "队长对话",
  "Captains": "队长",
  "Capy": "Capy",
  "Capy Brown": "Capy 棕",
  "Capy Drive": "Capy Drive",
  "Capy asks before switching connections": "Capy 会在切换连接前询问",
  "Capy browser": "Capy 浏览器",
  "Capy can't confirm your sign-in": "Capy 无法确认你的登录",
  "Capy credits": "Capy 额度",
  "Capy credits only": "仅 Capy 额度",
  "Capy links like pull requests stay in the app; outside a thread, the system browser opens": "拉取请求等 Capy 链接会在应用内打开；在会话之外则使用系统浏览器打开",
  "Capy model": "Capy 模型",
  "Capy remembers what you teach it across threads: your preferences and lessons about your projects.": "Capy 会跨会话记住你教给它的内容：你的偏好以及关于项目的经验。",
  "Capy repository Setup": "Capy 仓库设置",
  "Capy sees each name and description, and opens a skill when a task matches": "Capy 会查看每个名称和描述，并在任务匹配时启用相应技能",
  "Capy signed out your other sessions and shows these codes only once, and your API keys keep working while a passkey is required": "Capy 已退出你的其他登录会话，这些代码仅显示一次；在要求使用通行密钥期间，你的 API 密钥仍可继续使用",
  "Capy tries again the next time the machine wakes": "Capy 会在机器下次唤醒时重试",
  "Capy writes your setup scripts so new threads start ready to run": "Capy 会为你编写设置脚本，让新会话一开始即可运行",
  "Capy's review checks the endpoints and services a pull request touches against live telemetry and notes whether production degrades when it merges.": "Capy 的审查会根据实时遥测数据检查拉取请求涉及的端点和服务，并指出合并后生产环境是否会出现性能下降。",
  "CapySandbox machines": "CapySandbox 机器",
  "CapySandbox prod cluster": "CapySandbox 生产集群",
  "CapySandbox share": "CapySandbox 占比",
  "CapySandbox share size limit": "CapySandbox 占比大小限制",
  "CapySandbox snapshot copies": "CapySandbox 快照副本",
  "Change": "更改",
  "Change assignees": "更改负责人",
  "Change avatar": "更改头像",
  "Change email": "更改邮箱",
  "Change labels": "更改标签",
  "Change organization image": "更改组织图片",
  "Change priority": "更改优先级",
  "Change profile picture": "更改头像",
  "Change status": "更改状态",
  "Changed since you opened it": "自你打开后已被修改",
  "Changelog": "更新日志",
  "Changing": "正在更改",
  "Channel projects": "频道项目",
  "Chat": "聊天",
  "Chat completions": "Chat completions",
  "Chat text size": "聊天文字大小",
  "Check again": "再次检查",
  "Check for Updates": "检查更新",
  "Check for updates": "检查更新",
  "Check matching deliveries or closed batches against the automation prompt before running. Defaults to true. Set false to use webhook conditions alone.": "运行前根据自动化提示词检查匹配的投递或已关闭的批次。默认为 true。设为 false 则仅使用 Webhook 条件。",
  "Check your connection and try again": "请检查网络连接后重试",
  "Check your email": "请查收邮件",
  "Choose a Capy model": "选择 Capy 模型",
  "Choose the new owner": "选择新所有者",
  "Choose which pages show in the sidebar": "选择在侧边栏中显示的页面",
  "Claude": "Claude",
  "Claude seat fork summary": "Claude 席位分支摘要",
  "Claude seat keep-warm": "Claude 席位保活",
  "Clear": "清除",
  "Clear search": "清除搜索",
  "Clone new projects into": "将新项目克隆到",
  "Close": "关闭",
  "Close Captain settings and open them again": "关闭队长设置后重新打开",
  "Close after this many unique accepted events, from 2 to 100. Required; no default.": "在接收到此数量的唯一事件后关闭，范围 2 到 100。必填；无默认值。",
  "Close other tabs": "关闭其他标签页",
  "Close tab": "关闭标签页",
  "Close tabs to the left": "关闭左侧标签页",
  "Close tabs to the right": "关闭右侧标签页",
  "Cloud checkpoints": "云端检查点",
  "Cloud credentials": "云凭据",
  "Code": "代码",
  "Code font size": "代码字号",
  "Code preview": "代码预览",
  "Codex": "Codex",
  "Coding plans": "编程套餐",
  "Collecting accepts events; queued has one automation run; cancelled retains scrubbed history without a run.": "收集中：接收事件；已排队：包含一次自动化运行；已取消：保留已清理的历史记录，不运行。",
  "Color theme": "颜色主题",
  "Colors": "颜色",
  "Command": "命令",
  "Comment on selected text": "评论所选文本",
  "Commit author": "提交作者",
  "Commit email": "提交邮箱",
  "Compact at": "压缩阈值",
  "Completion sound": "完成提示音",
  "Computer Permissions": "电脑权限",
  "Computer use": "电脑操控",
  "Concurrent machines": "并发机器数",
  "Concurrent subagents": "并发子智能体数",
  "Config": "配置",
  "Configured": "已配置",
  "Confirm": "确认",
  "Confirm it's you": "确认是你本人",
  "Confirm it's you to make this change": "确认是你本人以进行此更改",
  "Conflict response": "冲突响应",
  "Connect": "连接",
  "Connect GitHub": "连接 GitHub",
  "Connect Slack or Linear": "连接 Slack 或 Linear",
  "Connect to Cloud SQL": "连接到 Cloud SQL",
  "Connected": "已连接",
  "Connected accounts": "已连接的账号",
  "Connected accounts and workspaces": "已连接的账号和工作区",
  "Connecting": "正在连接",
  "Connection": "连接",
  "Connection help": "连接帮助",
  "Contact us": "联系我们",
  "Context": "上下文",
  "Context window": "上下文窗口",
  "Continue": "继续",
  "Continue in browser": "在浏览器中继续",
  "Copied": "已复制",
  "Copy": "复制",
  "Copy Link": "复制链接",
  "Copy URL": "复制 URL",
  "Copy details": "复制详情",
  "Copy link": "复制链接",
  "Copy preview image": "复制预览图片",
  "Copy pull request link": "复制拉取请求链接",
  "Copy tab URL": "复制标签页 URL",
  "Copy the link and open it in your browser": "复制链接并在浏览器中打开",
  "Could not change appearance sync": "无法更改外观同步",
  "Could not check skill": "无法检查技能",
  "Could not copy details": "无法复制详情",
  "Could not copy link": "无法复制链接",
  "Could not disconnect the subscription": "无法断开订阅",
  "Could not load skills": "无法加载技能",
  "Could not load this skill": "无法加载此技能",
  "Could not load your history": "无法加载你的历史记录",
  "Could not load your referrals": "无法加载你的推荐奖励",
  "Could not open a new window": "无法打开新窗口",
  "Could not read the file": "无法读取文件",
  "Could not remove the sound": "无法移除该声音",
  "Could not save appearance": "无法保存外观设置",
  "Could not save background settings": "无法保存背景设置",
  "Could not save chat text size": "无法保存聊天文字大小",
  "Could not save code font size": "无法保存代码字体大小",
  "Could not save diff colors": "无法保存差异颜色",
  "Could not save diff view": "无法保存差异视图",
  "Could not save markdown view": "无法保存 Markdown 视图",
  "Could not save the image": "无法保存图片",
  "Could not save the preference": "无法保存偏好设置",
  "Could not send feedback": "无法发送反馈",
  "Could not sync appearance": "无法同步外观",
  "Could not update this Captain": "无法更新该队长",
  "Create or join organization": "创建或加入组织",
  "Create project": "创建项目",
  "Create theme": "创建主题",
  "Creating": "正在创建",
  "Credit offers": "额度优惠",
  "Credit sources": "额度来源",
  "Credits added": "已添加额度",
  "Credits can run out and threads stop without warning": "额度可能耗尽，会话会在无预警的情况下停止",
  "Current password": "当前密码",
  "Custom image or gif for home dashboard": "主页仪表盘的自定义图片或 GIF",
  "Custom instructions": "自定义指令",
  "Custom keys": "自定义密钥",
  "Custom limit": "自定义限额",
  "Custom sound": "自定义提示音",
  "Custom sound file": "自定义提示音文件",
  "Custom views": "自定义视图",
  "Cyber Opus": "Cyber Opus",
  "Danger zone": "危险区域",
  "Dark": "深色",
  "Dashboard background": "仪表盘背景",
  "Dashboard background file": "仪表盘背景文件",
  "Dashboard background preview": "仪表盘背景预览",
  "Date": "日期",
  "Daybreak access": "Daybreak 访问权限",
  "Decline": "拒绝",
  "Declined": "已拒绝",
  "Decode only schema": "Decode only schema",
  "Default model": "默认模型",
  "Default models": "默认模型",
  "Default project": "默认项目",
  "Default reasoning": "默认推理强度",
  "Delegate issues to Capy from Linear": "从 Linear 将议题委派给 Capy",
  "Delete": "删除",
  "Delete account": "删除账号",
  "Delete account permanently?": "永久删除账号？",
  "Delete goal": "删除目标",
  "Delete organization": "删除组织",
  "Delete permanently": "永久删除",
  "Delete skill": "删除技能",
  "Delete theme": "删除主题",
  "Deleted organizations": "已删除的组织",
  "Deleting": "正在删除",
  "Deploy Cloud Run services": "部署 Cloud Run 服务",
  "Deprecated: the model ids of ": "已弃用：以下项的模型 ID ",
  "Description": "描述",
  "Design files the agent can read and edit, shown live in the thread": "智能体可读取和编辑的设计文件，在会话中实时显示",
  "Desktop": "桌面",
  "Desktop app": "桌面应用",
  "Details copied": "详情已复制",
  "Device access": "设备访问",
  "Devices": "设备",
  "Diff colors": "差异颜色",
  "Diff view": "差异视图",
  "Directives like captain= and model= you can write in Slack": "可在 Slack 中使用的 captain= 和 model= 等指令",
  "Disabled": "已禁用",
  "Discard": "放弃",
  "Discard changes": "放弃更改",
  "Disconnect": "断开连接",
  "Disconnecting": "正在断开连接",
  "Dismiss": "忽略",
  "Dismiss notification": "忽略通知",
  "Dismiss offer reminder": "忽略优惠提醒",
  "Dismiss setup": "忽略设置",
  "Display name": "显示名称",
  "Docks": "停靠栏",
  "Documentation": "文档",
  "Domains": "域名",
  "Don't have the app?": "还没有安装应用？",
  "Don't see a repository?": "没有看到仓库？",
  "Done": "完成",
  "Download preview image": "下载预览图片",
  "Download the desktop app": "下载桌面应用",
  "Draft": "草稿",
  "Drive history": "Drive 历史记录",
  "Drive history storage": "Drive 历史记录存储",
  "Drive mode on cloud machines": "云端机器上的 Drive 模式",
  "Drive not syncing on this machine": "Drive 未在此机器上同步",
  "Drive publishing": "Drive 发布",
  "Drive storage": "Drive 存储",
  "Duplicate": "复制一份",
  "Duplicate tab": "复制标签页",
  "E2B marked hosts": "E2B 标记主机",
  "E2B marked hosts share": "E2B 标记主机占比",
  "EU": "欧盟",
  "Each address gets an invitation email, paste a list separated by commas or new lines": "每个地址都会收到一封邀请邮件，可粘贴以逗号或换行分隔的列表",
  "Each one is off until you turn it on": "每一项在你开启前均为关闭状态",
  "Each referee's first six calendar months after referral, payments collected from your kickback start date": "每位被推荐人在被推荐后的前六个自然月内，自你的返利开始日期起收取的付款",
  "Each time credits reload": "每次额度充值时",
  "Earlier defaults in the chain that could not run when the message was admitted, in chain order.": "消息被接收时链中无法运行的较早默认项，按链中顺序排列。",
  "Earned": "已获得",
  "Edit": "编辑",
  "Edit sidebar pages": "编辑侧边栏页面",
  "Email": "邮箱",
  "Email addresses": "邮箱地址",
  "Email changed": "邮箱已更改",
  "Email code": "邮箱验证码",
  "Email me a code instead": "改为通过邮件发送验证码",
  "Email preferences": "邮件偏好",
  "Email receipts": "邮件收据",
  "Emails": "邮件",
  "Emoji name to react with on a top-level triggering message when this trigger matches, e.g. ": "当此触发器匹配时，对顶层触发消息添加回应所用的表情名称，例如 ",
  "Enabled": "已启用",
  "Encode only schema": "Encode only schema",
  "End goal": "结束目标",
  "Endpoint": "端点",
  "Enter a valid email address": "请输入有效的邮箱地址",
  "Enter behavior": "Enter 键行为",
  "Enter the 6-digit code sent to": "请输入发送至以下地址的 6 位验证码",
  "Entries a person or an agent launches on demand by name, each in its own terminal session. Empty for none.": "由人或智能体按名称按需启动的条目，每个条目在各自的终端会话中运行。留空表示无。",
  "Entries that run on every boot after the phases, in order, each in its own terminal session. Empty for none.": "每次启动时在各阶段之后按顺序运行的条目，每个条目在各自的终端会话中运行。留空表示无。",
  "Entry": "条目",
  "Envious Emerald": "艳羡翠绿",
  "Environment": "环境",
  "Environment variables": "环境变量",
  "Event": "事件",
  "Every command returns to its default keybinding": "所有命令都将恢复为默认快捷键",
  "Every member's threads can run on it after their own subscriptions and keys, and it moves from your list to the end of the organization's": "每位成员的会话在用完其自己的订阅和密钥后都可使用它，并且它会从你的列表移至组织列表的末尾",
  "Expected a Stream payload": "Expected a Stream payload",
  "Expected a Uint8Array": "Expected a Uint8Array",
  "Expected a record": "Expected a record",
  "Expected a string": "Expected a string",
  "Experiments": "实验功能",
  "Explore": "探索",
  "Explore admin edits": "探索管理员编辑",
  "Explore the marketplace": "浏览市场",
  "Export logs": "导出日志",
  "Extend deadline": "延长截止期限",
  "Extend two-step deadline": "延长两步验证截止期限",
  "Failed": "失败",
  "Failed payments": "失败的付款",
  "Feedback": "反馈",
  "Feedback sent": "反馈已发送",
  "Fetched from a signed link, smaller requests that cache across turns": "通过签名链接获取，请求更小，且可跨轮次缓存",
  "File link": "文件链接",
  "Files": "文件",
  "Filter": "筛选",
  "Filters that narrow which GitHub events start a run. A condition matches when the event matches any of its listed values.": "用于限定哪些 GitHub 事件会启动运行的筛选条件。事件匹配其中任一列出值时，条件即匹配。",
  "Filters that narrow which Linear events start a run. A condition matches when the event matches any of its listed values.": "用于限定哪些 Linear 事件会启动运行的筛选条件。事件匹配其中任一列出值时，条件即匹配。",
  "Filters that narrow which Sentry events start a run. A condition matches when the event matches any of its listed values.": "用于限定哪些 Sentry 事件会启动运行的筛选条件。事件匹配其中任一列出值时，条件即匹配。",
  "Filters that narrow which Slack events start a run. A condition matches when the event matches any of its listed values.": "用于限定哪些 Slack 事件会启动运行的筛选条件。事件匹配其中任一列出值时，条件即匹配。",
  "Filters that narrow which incoming requests start a run. A condition matches when the request matches any of its listed values.": "用于限定哪些传入请求会启动运行的筛选条件。请求匹配其中任一列出值时，条件即匹配。",
  "Find in chat": "在聊天中查找",
  "Find in diff": "在差异中查找",
  "Find in terminal": "在终端中查找",
  "Finish in your browser": "请在浏览器中完成",
  "Finish setting up": "完成设置",
  "Five-field cron expression, e.g. ": "五字段 cron 表达式，例如 ",
  "Focus composer": "聚焦输入框",
  "Focus next pane": "聚焦下一个窗格",
  "Focus previous pane": "聚焦上一个窗格",
  "Focus terminal": "聚焦终端",
  "Focus the existing tab of a thread, issue, or pull request when you open it again": "再次打开会话、议题或拉取请求时，聚焦到其已有的标签页",
  "Font": "字体",
  "Font size": "字体大小",
  "For every member": "适用于所有成员",
  "For everyone without their own value": "适用于未自行设置值的所有人",
  "For support and API requests": "用于支持和 API 请求",
  "For threads started from": "适用于从以下位置启动的会话",
  "For threads you own": "适用于你拥有的会话",
  "Forward": "前进",
  "Found a '=' character, but it is not at the end": "Found a '=' character, but it is not at the end",
  "Free models": "免费模型",
  "Free models with ads": "含广告的免费模型",
  "Free models with ads thread limit": "含广告免费模型的会话限额",
  "Full name": "全名",
  "Full repository name, e.g. owner/repo.": "完整仓库名称，例如 owner/repo。",
  "GPU machines": "GPU 机器",
  "Galaxy Purple": "银河紫",
  "General": "通用",
  "Generic OIDC": "通用 OIDC",
  "Getting started in your first weeks": "最初几周的入门指南",
  "Git & pull requests": "Git 与拉取请求",
  "Git fetch edge": "Git 拉取边缘节点",
  "GitHub Copilot": "GitHub Copilot",
  "GitHub, Linear, Slack, and the MCP servers your org connected": "GitHub、Linear、Slack 以及你的组织已连接的 MCP 服务器",
  "Global": "全局",
  "Goals": "目标",
  "Goals did not load": "目标加载失败",
  "Godmode Red": "上帝模式红",
  "Google": "Google",
  "Google Cloud": "Google Cloud",
  "Grass Green": "草绿",
  "Gravity ad card experiment": "Gravity 广告卡片实验",
  "Gravity ad card, December 2026": "Gravity 广告卡片，2026 年 12 月",
  "Guide": "指南",
  "Guides": "指南",
  "Hand over": "移交",
  "Hard deadline from the first event, from 1 to 3600 seconds. Required; later arrivals never extend it.": "自首个事件起的硬性截止时间，1 到 3600 秒。必填；之后到达的事件不会延长该时间。",
  "Header names use letters, digits, and dashes": "请求头名称只能使用字母、数字和连字符",
  "Headers": "请求头",
  "Help": "帮助",
  "Hidden in pull requests": "在拉取请求中隐藏",
  "History": "历史记录",
  "Hold to talk": "按住说话",
  "Home": "主页",
  "Hooks that run after a tool executes, keyed by tool name.": "在工具执行后运行的钩子，按工具名称索引。",
  "Hooks that run before a tool executes, keyed by tool name such as ": "在工具执行前运行的钩子，按工具名称索引，例如 ",
  "How code changes render in threads": "代码变更在会话中的显示方式",
  "How markdown files open in pull requests and thread diffs": "Markdown 文件在拉取请求和会话差异中的打开方式",
  "How threads use these": "会话如何使用这些内容",
  "How you confirm it's you when you sign in": "登录时如何确认是你本人",
  "Human feedback": "人工反馈",
  "Hybrid shows Captains above threads, Split shows one at a time": "混合模式将队长显示在会话上方，分栏模式一次只显示一个",
  "Hyper": "Hyper",
  "IANA timezone for the schedule, e.g. ": "计划使用的 IANA 时区，例如 ",
  "Icon shown on the entry's row: a named icon such as ": "条目所在行显示的图标：具名图标，例如 ",
  "Identity & access": "身份与访问",
  "Idle compaction": "空闲时压缩",
  "Ignore paths": "忽略路径",
  "Image delivery": "图片传输",
  "Image input": "图片输入",
  "Image opacity": "图片不透明度",
  "Import": "导入",
  "Import history": "导入历史记录",
  "Importing threads": "正在导入会话",
  "In use": "使用中",
  "Inactive": "未激活",
  "Inbox": "收件箱",
  "Include messages from bots. Defaults to false.": "包含机器人发送的消息。默认为 false。",
  "Input": "输入",
  "Input / output": "输入 / 输出",
  "Input opacity": "输入框不透明度",
  "Insert tag": "插入标签",
  "Install": "安装",
  "Install the Capy GitHub App": "安装 Capy GitHub App",
  "Install the Capy app on the repos you want Capy to work in": "在希望 Capy 工作的仓库中安装 Capy 应用",
  "Installing update": "正在安装更新",
  "Instruction files": "指令文件",
  "Instructions": "指令",
  "Instructions Capy uses when a task matches": "任务匹配时 Capy 使用的指令",
  "Integrations": "集成",
  "Interface": "界面",
  "Interrupt": "中断",
  "Invalid input": "输入无效",
  "Invitations": "邀请",
  "Invite": "邀请",
  "Invite a teammate": "邀请团队成员",
  "Invite by email": "通过邮箱邀请",
  "Invite friends to Capy": "邀请好友使用 Capy",
  "Invite members": "邀请成员",
  "Invited": "已邀请",
  "Inviting": "正在邀请",
  "Issue list from replicas": "从副本读取议题列表",
  "Issue prefix": "议题前缀",
  "Issue states": "议题状态",
  "Issues": "议题",
  "Its avatar and alias are removed, and Slack stops resolving its name": "其头像和别名将被移除，Slack 也将不再解析其名称",
  "Joined": "已加入",
  "Keep awake while agents are running": "智能体运行时保持唤醒",
  "Keeps going on credits": "使用额度继续运行",
  "Key error": "密钥错误",
  "Key file": "密钥文件",
  "Keybinding": "按键绑定",
  "Keyboard shortcuts": "快捷键",
  "Kickback earned": "已获返利",
  "Kickback starts": "返利开始时间",
  "Kickback tier": "返利等级",
  "Kickback unlock": "返利解锁",
  "Language": "语言",
  "Large": "大",
  "Largest machine size": "最大机器规格",
  "Last used": "上次使用",
  "Launches and what's new in Capy": "Capy 的新发布与新功能",
  "Left": "左侧",
  "Let Capy move threads between this device and the cloud": "允许 Capy 在此设备与云端之间迁移会话",
  "Light": "浅色",
  "Limit": "限额",
  "Limited": "受限",
  "Limits": "限额",
  "Limits did not load": "限额加载失败",
  "Linear": "Linear",
  "Linear default model": "Linear 默认模型",
  "Linear issue sync": "Linear 议题同步",
  "Link account": "关联账户",
  "Link copied": "链接已复制",
  "Link to the Capy thread": "链接到 Capy 会话",
  "Link your GitHub account so the pull requests Capy opens for you are yours": "关联你的 GitHub 账户，使 Capy 为你创建的拉取请求归属于你",
  "Link your account so the threads you start there are yours": "关联你的账户，使你在那里发起的会话归属于你",
  "List VM instances": "列出虚拟机实例",
  "List buckets": "列出存储桶",
  "List pages like Issues and Pull requests above Captains and threads": "将议题和拉取请求等列表页显示在队长和会话上方",
  "List-price limit": "标价限额",
  "List-price limit in dollars": "标价限额（美元）",
  "Live updates paused": "实时更新已暂停",
  "Loaded before the first message": "在第一条消息之前加载",
  "Loading account": "正在加载账户",
  "Loading connections": "正在加载连接",
  "Loading goals": "正在加载目标",
  "Loading limits": "正在加载限额",
  "Loading machine limits": "正在加载机器限额",
  "Loading models": "正在加载模型",
  "Loading projects": "正在加载项目",
  "Loading skills": "正在加载技能",
  "Location": "位置",
  "Log out": "退出登录",
  "Logo": "标志",
  "Lookup returned no frame for the id": "Lookup returned no frame for the id",
  "MCP & plugins": "MCP 与插件",
  "MCP servers": "MCP 服务器",
  "Mac machines": "Mac 机器",
  "Machine": "机器",
  "Machine hosting hold": "机器托管保留",
  "Machine limits did not load": "机器限额加载失败",
  "Machine memory": "机器内存",
  "Machines": "机器",
  "Main": "主要",
  "Manage": "管理",
  "Manage projects, setup, snapshots, and environment variables, or create new projects from repositories": "管理项目、配置、快照和环境变量，或从仓库创建新项目",
  "Managed": "托管",
  "Mark as unread": "标记为未读",
  "Markdown view": "Markdown 视图",
  "Marketing, account, and billing email": "营销、账户和账单邮件",
  "Match human messages, bot messages, or both.": "匹配人工消息、机器人消息或两者。",
  "Match top-level messages, replies, or both.": "匹配顶层消息、回复或两者。",
  "Max output": "最大输出",
  "Medium": "中",
  "Member": "成员",
  "Members": "成员",
  "Members can choose what happens when a subscription or key runs out": "成员可以选择订阅或密钥用尽时的处理方式",
  "Members can connect their own subscriptions and keys": "成员可以连接自己的订阅和密钥",
  "Memory": "内存",
  "Mentions": "提及",
  "Menu bar item": "菜单栏项目",
  "Menu bar organization": "菜单栏组织",
  "Merge-conflict max thread age": "合并冲突处理的最长会话时长",
  "Message it from Slack": "从 Slack 给它发消息",
  "Microphone": "麦克风",
  "Mirrored to Slack": "已同步到 Slack",
  "Mobile devices": "移动设备",
  "Modal": "弹窗",
  "Mode": "模式",
  "Model": "模型",
  "Model ID": "模型 ID",
  "Model billing scope": "模型计费范围",
  "Model default": "模型默认值",
  "Model limits": "模型限额",
  "Model providers won't keep your prompts or outputs, Capy still stores your threads": "模型提供商不会保留你的提示词或输出，Capy 仍会存储你的会话",
  "Model settings saved": "模型设置已保存",
  "Models": "模型",
  "Models view": "模型视图",
  "Monthly referral kickback": "每月推荐返利",
  "More": "更多",
  "Morph Privileged Access": "Morph 特权访问",
  "Move": "移动",
  "Move E2B machines": "迁移 E2B 机器",
  "Move to new window": "移至新窗口",
  "Move to organization": "移至组织",
  "Mute new threads by default": "默认静音新会话",
  "My default for new threads and Captains": "我的新会话和队长默认设置",
  "Name": "名称",
  "Name saved": "名称已保存",
  "Name the header": "为请求头命名",
  "Name updated": "名称已更新",
  "Name, optional": "名称（可选）",
  "Needs attention": "需要关注",
  "Needs support": "需要支持",
  "Neither two-step nor SSO": "既无两步验证也无 SSO",
  "Nested subagent depth": "嵌套子智能体深度",
  "Never members' connections or Capy credits": "绝不使用成员的连接或 Capy 额度",
  "Never use Capy credits": "绝不使用 Capy 额度",
  "New Thread": "新建会话",
  "New Window": "新建窗口",
  "New automation": "新建自动化",
  "New email": "新邮箱",
  "New goal": "新建目标",
  "New members": "新成员",
  "New password": "新密码",
  "New project": "新建项目",
  "New recovery codes": "新恢复码",
  "New side thread": "新建侧边会话",
  "New sign-ins": "新登录",
  "New skill": "新建技能",
  "New tab": "新建标签页",
  "New terminal": "新建终端",
  "New thread": "新建会话",
  "New work starts as": "新工作的起始方式",
  "Newline": "换行",
  "Next": "下一步",
  "Next issue that needs you": "下一个需要你处理的议题",
  "Next item in list": "列表中的下一项",
  "Next match": "下一个匹配项",
  "Next sidebar thread": "侧边栏中的下一个会话",
  "Next tab": "下一个标签页",
  "Next thread tab": "下一个会话标签页",
  "Next unread Captain or thread": "下一个未读的队长或会话",
  "No": "否",
  "No ZDR route": "无 ZDR 路由",
  "No active goals": "没有进行中的目标",
  "No active organization": "没有活跃的组织",
  "No connections": "没有连接",
  "No description, so Capy never picks it": "没有描述，因此 Capy 永远不会选择它",
  "No model matches": "没有匹配的模型",
  "No models": "没有模型",
  "No open issues": "没有未关闭的议题",
  "No owner": "无所有者",
  "No passkey was created": "未创建通行密钥",
  "No passkey was used": "未使用通行密钥",
  "No passkeys": "没有通行密钥",
  "No projects yet": "还没有项目",
  "No repositories": "没有仓库",
  "No results": "无结果",
  "No rewards or applied credits yet": "还没有奖励或已使用的额度",
  "No shortcuts match": "没有匹配的快捷键",
  "No skills": "没有技能",
  "No store client is bound": "No store client is bound",
  "None": "无",
  "Not Found": "未找到",
  "Not available yet": "暂不可用",
  "Not connected": "未连接",
  "Not known": "未知",
  "Not loaded": "未加载",
  "Not measured yet": "尚未测量",
  "Not this model": "非此模型",
  "Not trusted": "不受信任",
  "Not used": "未使用",
  "Not used yet": "尚未使用",
  "Not verified": "未验证",
  "Notifications": "通知",
  "Notify me when a thread": "在会话出现以下情况时通知我",
  "OK": "确定",
  "Off": "关",
  "Offer to save a default project": "提示保存默认项目",
  "Olive Hay": "橄榄干草",
  "On": "开",
  "On a reaction watch, also wake when someone removes a reaction. Defaults to false.": "监听表情回应时，有人移除回应也会唤醒。默认为 false。",
  "On turns an experiment on for every member by default": "开启后，实验功能将默认对所有成员启用",
  "Onboarding tips": "新手提示",
  "One body pointer or request header whose value becomes part of the group key.": "一个请求体指针或请求头，其值将成为分组键的一部分。",
  "One connection per turn instead of a request per step; only for endpoints that accept the upgrade": "每轮使用一个连接，而不是每步一个请求；仅适用于支持升级的端点",
  "One crisp phrase on expected spend or scope, such as ": "用一句简短的话说明预期花费或范围，例如 ",
  "One goal to create on approval. Omit when passing ": "批准后要创建的一个目标。传入以下参数时省略 ",
  "One grouping rule: optional conditions plus the fields that define a group.": "一条分组规则：可选条件加上定义分组的字段。",
  "One of this thread's pull requests as a whole: its checks, reviews, feedback, conflicts, and merge or close, delivered the way pr_create's own watch is.": "将此会话的某个拉取请求作为整体监听：包括其检查、审查、反馈、冲突以及合并或关闭，传递方式与 pr_create 自身的监听相同。",
  "One per Captain for now": "目前每个队长限一个",
  "One to three amounts the person can pick, each a new total for ": "供对方选择的一到三个金额，每个都是以下项目的新总额 ",
  "One-time code": "一次性验证码",
  "Only models with zero data retention at the model provider. Model providers don't keep your prompts or outputs. Capy still stores your threads.": "仅限在模型提供商处零数据保留的模型。模型提供商不会保留你的提示词或输出。Capy 仍会存储你的会话。",
  "Only specific people": "仅限特定人员",
  "Opaque keyset cursor for older batches: the previous page's last first_event_at and id.": "用于获取更早批次的不透明键集游标：上一页最后一项的 first_event_at 和 id。",
  "Open Capy links in the desktop app": "在桌面应用中打开 Capy 链接",
  "Open Capy links in the installed desktop app": "在已安装的桌面应用中打开 Capy 链接",
  "Open Link in Browser": "在浏览器中打开链接",
  "Open PR links in": "PR 链接打开方式",
  "Open System Settings": "打开系统设置",
  "Open a thread to use the Capy browser": "打开一个会话以使用 Capy 浏览器",
  "Open browser": "打开浏览器",
  "Open command menu": "打开命令菜单",
  "Open desktop app": "打开桌面应用",
  "Open diffs": "打开差异",
  "Open external links in": "外部链接打开方式",
  "Open files in": "文件打开方式",
  "Open in Capy button": "“在 Capy 中打开”按钮",
  "Open in GitHub": "在 GitHub 中打开",
  "Open in desktop app": "在桌面应用中打开",
  "Open in editor": "在编辑器中打开",
  "Open in new tab": "在新标签页中打开",
  "Open its working folder on this Mac": "在此 Mac 上打开其工作文件夹",
  "Open links in desktop app": "在桌面应用中打开链接",
  "Open model picker": "打开模型选择器",
  "Open preview links in": "预览链接打开方式",
  "Open pull requests as": "拉取请求打开方式",
  "Open settings": "打开设置",
  "Open thread": "打开会话",
  "Opening preview": "正在打开预览",
  "Org": "组织",
  "Organization": "组织",
  "Organization ID": "组织 ID",
  "Organization connections": "组织连接",
  "Organization default": "组织默认值",
  "Organization default model and effort": "组织默认模型与推理强度",
  "Organization deleted": "组织已删除",
  "Organization docks": "组织停靠栏",
  "Organization image removed": "组织头像已移除",
  "Organization image updated": "组织头像已更新",
  "Organization is unavailable": "组织不可用",
  "Organization name": "组织名称",
  "Organization name saved": "组织名称已保存",
  "Organization settings": "组织设置",
  "Origin": "来源",
  "Outside dialogs and menus": "对话框和菜单之外",
  "Overlay opacity": "遮罩不透明度",
  "Owner": "所有者",
  "PR filters": "PR 筛选器",
  "PR merged": "PR 已合并",
  "Page not found": "页面不存在",
  "Pages at top": "页面置顶",
  "Paid monthly to your referral wallet": "每月支付到你的推荐钱包",
  "Pair a computer first": "请先配对一台电脑",
  "Paired devices": "已配对设备",
  "Palette": "调色板",
  "Panes": "窗格",
  "Paper": "Paper",
  "Partner credits": "合作伙伴额度",
  "Passkey": "通行密钥",
  "Passkey added and trusted": "通行密钥已添加并受信任",
  "Passkey for Capy desktop": "Capy 桌面版通行密钥",
  "Passkey removed": "通行密钥已移除",
  "Passkey renamed": "通行密钥已重命名",
  "Passkey trusted": "通行密钥已受信任",
  "Passkeys": "通行密钥",
  "Passkeys work in your browser": "通行密钥在浏览器中使用",
  "Password": "密码",
  "Past goals": "过往目标",
  "Payload must be a FormData": "Payload must be a FormData",
  "Payment method": "付款方式",
  "Pelican Orange": "鹈鹕橙",
  "Pending reports from the crew are dropped with it": "队员待提交的报告也将一并丢弃",
  "Per-script timeout overrides in seconds. Omit to use the defaults.": "按脚本覆盖超时时间（秒）。省略则使用默认值。",
  "Per-script timeout overrides in seconds. Set initialize higher for slow one-time work like a heavy dependency install. Omit to use the defaults.": "按脚本覆盖超时时间（秒）。对于大量依赖安装等耗时的一次性工作，请将 initialize 设置得更高。省略则使用默认值。",
  "Permanently delete this organization and revoke all member access": "永久删除此组织并撤销所有成员的访问权限",
  "Permanently revoke your access to Capy": "永久撤销你对 Capy 的访问权限",
  "Pin": "置顶",
  "Pin tab": "固定标签页",
  "Plan": "套餐",
  "Plugins and MCP servers on for everyone": "对所有人启用的插件和 MCP 服务器",
  "Plugins and MCP servers you added": "你添加的插件和 MCP 服务器",
  "Plugins and MCP servers you connect yourself": "你自行连接的插件和 MCP 服务器",
  "Post confirmations": "发布确认消息",
  "Preselected when you start a thread or Captain": "发起会话或队长时预先选中",
  "Press Enter or paste a list to add addresses": "按 Enter 或粘贴列表以添加地址",
  "Preview": "预览",
  "Preview completion sound": "试听完成提示音",
  "Previous": "上一步",
  "Previous item in list": "列表中的上一项",
  "Previous sidebar thread": "侧边栏中的上一个会话",
  "Previous tab": "上一个标签页",
  "Previous thread tab": "上一个会话标签页",
  "Pricing menu experiment": "定价菜单实验",
  "Pricing menu, November 2026": "定价菜单，2026 年 11 月",
  "Priority support": "优先支持",
  "Priority support and Slack Connect": "优先支持和 Slack Connect",
  "Private": "私有",
  "Private work": "私有工作",
  "Pro": "Pro",
  "Product news": "产品动态",
  "Profile": "个人资料",
  "Profile picture": "头像",
  "Profile picture updated": "头像已更新",
  "Project": "项目",
  "Project created": "项目已创建",
  "Project name": "项目名称",
  "Projects & setup": "项目与配置",
  "Prompt variants": "提示词变体",
  "Provider": "提供商",
  "Public API lists from replicas": "从副本读取公共 API 列表",
  "Publish to Pub/Sub": "发布到 Pub/Sub",
  "Pull list from replicas": "从副本读取拉取请求列表",
  "Pull request links": "拉取请求链接",
  "Pull request open": "拉取请求已打开",
  "Pull request states to match.": "要匹配的拉取请求状态。",
  "Pull requests": "拉取请求",
  "Pull requests and issues": "拉取请求与议题",
  "Queue": "队列",
  "Quiet automation posts": "静默自动化消息",
  "Quit": "退出",
  "Quit Capy": "退出 Capy",
  "Reach private services from machines on your tailnet": "从你的 tailnet 上的机器访问私有服务",
  "Read BigQuery tables": "读取 BigQuery 表",
  "Read Cloud Run services": "读取 Cloud Run 服务",
  "Read GKE clusters": "读取 GKE 集群",
  "Read logs": "读取日志",
  "Read metrics": "读取指标",
  "Read objects": "读取对象",
  "Read secrets": "读取密钥",
  "Ready for review: Test notification": "可供审查：测试通知",
  "Ready to merge": "可以合并",
  "Reasoning": "推理",
  "Recently closed": "最近关闭",
  "Recently merged": "最近合并",
  "Reconnect": "重新连接",
  "Reconnect needed": "需要重新连接",
  "Reconnecting": "正在重新连接",
  "Recovery code": "恢复码",
  "Recovery codes": "恢复码",
  "Red/green": "红/绿",
  "Refer a friend": "推荐好友",
  "Referral kickback qualification": "推荐返利资格",
  "Referral link": "推荐链接",
  "Referral reward": "推荐奖励",
  "Referrals": "推荐奖励",
  "Referred": "已推荐",
  "Refills": "充值",
  "Refresh": "刷新",
  "Refresh usage": "刷新用量",
  "Regenerate": "重新生成",
  "Regenerate the title when": "在以下情况重新生成标题",
  "Regenerating": "正在重新生成",
  "Reload": "重新加载",
  "Reload Capy": "重新加载 Capy",
  "Reload to see the latest, your edits are not saved": "重新加载以查看最新内容，你的编辑不会被保存",
  "Remove": "移除",
  "Remove all": "全部移除",
  "Remove all limits": "移除所有限额",
  "Remove custom sound": "移除自定义提示音",
  "Remove dashboard background": "移除仪表板背景",
  "Remove extension": "移除扩展",
  "Remove from organization": "从组织中移除",
  "Remove header": "移除请求头",
  "Remove limit": "移除限额",
  "Remove passkey?": "移除通行密钥？",
  "Removing": "正在移除",
  "Rename": "重命名",
  "Rename passkey": "重命名通行密钥",
  "Rename project": "重命名项目",
  "Reopen closed tab": "重新打开已关闭的标签页",
  "Repositories": "仓库",
  "Repositories, pull requests, and your account": "仓库、拉取请求和你的账户",
  "Repository settings": "仓库设置",
  "Repository this configuration applies to, in owner/repo form.": "此配置适用的仓库，格式为 owner/repo。",
  "Require a passkey to sign in": "登录时要求使用通行密钥",
  "Require two-step verification": "要求两步验证",
  "Require zero data retention": "要求零数据保留",
  "Reset all": "全部重置",
  "Reset all shortcuts?": "重置所有快捷键？",
  "Reset custom views": "重置自定义视图",
  "Reset to default": "恢复默认",
  "Reset to defaults": "恢复默认设置",
  "Resets": "重置于",
  "Resize sidebar": "调整侧边栏大小",
  "Resource name": "资源名称",
  "Responses": "响应",
  "Restart": "重启",
  "Restart to update": "重启以更新",
  "Restore": "恢复",
  "Restore as": "恢复为",
  "Restoring": "正在恢复",
  "Restrict model billing routes for this Captain and its crew: ": "限制此队长及其队员的模型计费路由： ",
  "Retry": "重试",
  "Review": "审查",
  "Review API keys": "审查 API 密钥",
  "Review agent config": "审查代理配置",
  "Review bot feedback": "审查机器人反馈",
  "Review finished": "审查完成",
  "Review machine 24h retention": "审查机器 24 小时保留",
  "Review machine memory": "审查机器内存",
  "Review repositories": "审查仓库",
  "Review repository conditions": "审查仓库条件",
  "Review settings": "审查设置",
  "Review telemetry": "审查遥测",
  "Review tiers": "审查档位",
  "Reviewed": "已审查",
  "Revoke invitation": "撤销邀请",
  "Revyl": "Revyl",
  "Ring this device the way a finished thread would": "像会话完成时一样让此设备响铃",
  "Role": "角色",
  "Run BigQuery jobs": "运行 BigQuery 作业",
  "Run GPU and Windows VMs on your Modal workspace": "在你的 Modal 工作区运行 GPU 和 Windows 虚拟机",
  "Run limit": "运行限额",
  "Running machine memory": "运行中的机器内存",
  "SSO": "SSO",
  "Sad Capy": "难过的 Capy",
  "Same model as": "与以下相同的模型",
  "Sapphire Blue": "宝石蓝",
  "Save": "保存",
  "Save current": "保存当前",
  "Save file": "保存文件",
  "Save your recovery codes": "保存你的恢复码",
  "Saved for you only, secrets stay encrypted and hidden from the plugin": "仅为你保存，密钥保持加密且对插件隐藏",
  "Saving": "正在保存",
  "Saving recreates it from your draft": "保存后将根据你的草稿重新创建",
  "Scan the code with your authenticator app": "使用身份验证器应用扫描此二维码",
  "Search": "搜索",
  "Search by name or email": "按名称或邮箱搜索",
  "Search engine": "搜索引擎",
  "Search files": "搜索文件",
  "Search members": "搜索成员",
  "Search models": "搜索模型",
  "Search projects": "搜索项目",
  "Search providers": "搜索提供商",
  "Search shortcuts": "搜索快捷键",
  "Search skills": "搜索技能",
  "Search tags": "搜索标签",
  "Seconds to allow the initialize script, from 60 to 3600. Defaults to 900.": "初始化脚本允许运行的秒数，范围 60 到 3600，默认 900。",
  "Seconds to allow the refresh script, from 60 to 3600. Defaults to 300.": "刷新脚本允许运行的秒数，范围 60 到 3600，默认 300。",
  "Seconds to group a burst of messages into one run. Defaults to 0 - no grouping, one run per matched message immediately.": "将突发的多条消息合并为一次运行的秒数。默认 0，即不合并，每条匹配的消息立即运行一次。",
  "Security": "安全",
  "Security check did not pass, try again": "安全检查未通过，请重试",
  "Select all models": "选择所有模型",
  "Select item in list": "选择列表中的项目",
  "Select only models served by Capy credits": "仅选择由 Capy 额度提供的模型",
  "Send a new code": "发送新验证码",
  "Send code": "发送验证码",
  "Send feedback": "发送反馈",
  "Send media comments": "发送媒体评论",
  "Send test notification": "发送测试通知",
  "Sending": "正在发送",
  "Sends a reasoning effort with each request": "每次请求时发送推理强度",
  "Sends images to the model instead of a text description": "向模型发送图片而非文本描述",
  "Sent inside each request, larger but works through any gateway": "随每次请求发送，体积较大但可通过任何网关",
  "Served as": "提供为",
  "Served as soon as Capy adds them": "Capy 添加后立即提供",
  "Served by": "提供方",
  "Service": "服务",
  "Service account": "服务账号",
  "Service user memory": "服务用户记忆",
  "Service users": "服务用户",
  "Session ended": "会话已结束",
  "Set a goal: ": "设定目标： ",
  "Set owner": "设置所有者",
  "Set role": "设置角色",
  "Set up environment": "设置环境",
  "Set up with Capy": "使用 Capy 设置",
  "Setting up": "正在设置",
  "Settings": "设置",
  "Settings scope": "设置范围",
  "Settle idle threads": "了结空闲会话",
  "Settle or un-settle": "了结或取消了结",
  "Settle when pull requests are done": "拉取请求完成后了结",
  "Setup": "设置",
  "Setup & snapshot": "设置与快照",
  "Shape load failed": "形状加载失败",
  "Share": "分享",
  "Share your feedback": "分享你的反馈",
  "Shared by teammates": "队友共享",
  "Shared file": "共享文件",
  "Sharing": "共享",
  "Sharing saved": "共享设置已保存",
  "Shell commands to run for this hook, in order.": "此钩子按顺序运行的 Shell 命令。",
  "Shell script the entry runs, from the repository directory with the project's environment variables, in its own terminal session.": "该条目运行的 Shell 脚本，在仓库目录中使用项目的环境变量，并在独立的终端会话中运行。",
  "Ship your first PR": "提交你的第一个 PR",
  "Short imperative description of the task.": "任务的简短祈使式描述。",
  "Short name": "简称",
  "Short name the entry is launched by, such as ": "用于启动该条目的简称，例如 ",
  "Shortcuts": "快捷键",
  "Shortcuts saved": "快捷键已保存",
  "Show Capy": "显示 Capy",
  "Show in menu bar": "在菜单栏中显示",
  "Show pull request diff": "显示拉取请求差异",
  "Show pull request guide": "显示拉取请求指南",
  "Show pull request overview": "显示拉取请求概览",
  "Shown across your account": "在你的整个账号中显示",
  "Shown in the model picker": "显示在模型选择器中",
  "Shown on this connection in your list and model picker": "在你的列表和模型选择器中显示于此连接上",
  "Shown on threads, invitations, and integrations": "显示在会话、邀请和集成中",
  "Shown to teammates": "对队友可见",
  "Shown to teammates and used to sign in": "对队友可见并用于登录",
  "Sidebar": "侧边栏",
  "Sidebar and lists": "侧边栏与列表",
  "Sidebar layout": "侧边栏布局",
  "Sidebar pages": "侧边栏页面",
  "Sign in": "登录",
  "Sign in again to confirm this browser": "请重新登录以确认此浏览器",
  "Sign in again to continue": "请重新登录以继续",
  "Sign in before changing appearance": "请先登录再更改外观",
  "Sign in first": "请先登录",
  "Sign in with GitHub": "使用 GitHub 登录",
  "Sign in with a passkey first": "请先使用通行密钥登录",
  "Sign out": "退出登录",
  "Sign up": "注册",
  "Sign-in methods": "登录方式",
  "Signature": "签名",
  "Signed commits": "签名提交",
  "Skill": "技能",
  "Skill deleted": "技能已删除",
  "Skills": "技能",
  "Skills in Drive": "Drive 中的技能",
  "Skip this step": "跳过此步骤",
  "Slack": "Slack",
  "Slack default model": "Slack 默认模型",
  "Slack direct messages": "Slack 私信",
  "Slack shortcuts": "Slack 快捷方式",
  "Small": "小",
  "Snapshot": "快照",
  "Snapshot encryption": "快照加密",
  "Some views did not come back": "部分视图未能恢复",
  "Something went wrong": "出了点问题",
  "Something went wrong!": "出了点问题！",
  "Sort": "排序",
  "Sound": "声音",
  "Sound volume": "音量",
  "Sounds": "声音",
  "Source": "来源",
  "Spent": "已花费",
  "Split": "拆分",
  "Sponsored allowance": "赞助额度",
  "Spread usage across my subscriptions": "在我的订阅之间分摊用量",
  "Staff models": "员工模型",
  "Start Capy at login": "登录时启动 Capy",
  "Start Capy when you sign in": "登录系统时启动 Capy",
  "Start at login": "登录时启动",
  "Start threads from Slack messages and reply in thread": "从 Slack 消息发起会话并在消息串中回复",
  "Start threads from Slack messages or Linear issues": "从 Slack 消息或 Linear 议题发起会话",
  "Status": "状态",
  "Steer": "引导",
  "Stop agent input": "停止代理输入",
  "Stop requiring": "不再要求",
  "Stop requiring a passkey?": "不再要求通行密钥？",
  "Stop run": "停止运行",
  "Streaming request bodies are not supported in this runtime": "Streaming request bodies are not supported in this runtime",
  "Submit request": "提交请求",
  "Submit your themes to Explore and follow their review": "将你的主题提交到探索页并跟进审查进度",
  "Subscribe when you write": "发言时订阅",
  "Subscribed threads and Captains stay in your sidebar and notify you": "已订阅的会话和队长会保留在侧边栏中并向你发送通知",
  "Subscriptions": "订阅",
  "Suggested from recent activity": "根据近期活动推荐",
  "Support": "支持",
  "Switch Captains and Threads": "切换队长和会话",
  "Switch account": "切换账号",
  "Switch organization": "切换组织",
  "Switch to existing tab": "切换到已有标签页",
  "Synced": "已同步",
  "System": "系统",
  "System browser": "系统浏览器",
  "System notifications": "系统通知",
  "TCP port the command listens on, when it starts a server. A startup entry with a port is ready once the port listens, and the port is published as a preview.": "命令启动服务器时监听的 TCP 端口。带端口的启动条目在端口开始监听后即就绪，该端口会作为预览发布。",
  "Tabs": "标签页",
  "Tailscale": "Tailscale",
  "Test connection": "测试连接",
  "Test notification": "测试通知",
  "Text": "文本",
  "Text on accent": "强调色上的文字",
  "Text size in conversations, their code blocks, and the message box": "对话、其代码块及消息框中的文字大小",
  "Text size in diffs, files, the terminal, and chat code at the default chat text size": "在默认聊天文字大小下，差异、文件、终端及聊天代码中的文字大小",
  "The GitHub event that starts a run.": "触发运行的 GitHub 事件。",
  "The Linear event that starts a run.": "触发运行的 Linear 事件。",
  "The Sentry event that starts a run.": "触发运行的 Sentry 事件。",
  "The Slack event that starts a run.": "触发运行的 Slack 事件。",
  "The app stopped rendering. Reload to continue.": "应用已停止渲染。请重新加载以继续。",
  "The boundary that closed or cancelled a webhook batch.": "关闭或取消 Webhook 批次的边界。",
  "The custom views did not reset": "自定义视图未能重置",
  "The device read failed": "设备读取失败",
  "The engine the browser omnibox searches with": "浏览器地址栏使用的搜索引擎",
  "The file format version. Always 1.": "文件格式版本，始终为 1。",
  "The initialize and refresh scripts for this repository.": "此仓库的初始化和刷新脚本。",
  "The new owner can open, share, and delete it": "新所有者可以打开、共享和删除它",
  "The new owner can share, transfer, or delete it": "新所有者可以共享、转让或删除它",
  "The permission the request lacks: ": "请求缺少的权限： ",
  "The provider rejected this key": "提供商拒绝了此密钥",
  "The pull request number.": "拉取请求编号。",
  "The todo's current state: ": "待办事项的当前状态： ",
  "The viewer's favorite models in order, each a saved model, effort, and modes, with one entry per model. Absent until the viewer first saves favorites.": "查看者按顺序排列的收藏模型，每项包含已保存的模型、推理强度和模式，每个模型一项。查看者首次保存收藏前不存在。",
  "Theme": "主题",
  "This Linux desktop has no keyring, so Capy stores your session with weaker protection. Install GNOME Keyring or KWallet for full protection.": "此 Linux 桌面没有密钥环，因此 Capy 以较弱的保护方式存储你的会话。安装 GNOME Keyring 或 KWallet 以获得完整保护。",
  "This change was not saved": "此更改未保存",
  "This device": "此设备",
  "This device is not paired here": "此设备未在此处配对",
  "This device only": "仅此设备",
  "This file is not text, open it in Drive": "此文件不是文本，请在 Drive 中打开",
  "This is already your email": "这已经是你的邮箱",
  "This page stopped rendering. Reload to continue, other tabs are unaffected.": "此页面已停止渲染。请重新加载以继续，其他标签页不受影响。",
  "This skill was deleted": "此技能已被删除",
  "Thread": "会话",
  "Thread actions": "会话操作",
  "Thread list from replicas": "从副本获取会话列表",
  "Thread lookup limit": "会话查找限额",
  "Thread page from replicas": "从副本获取会话页面",
  "Thread pane": "会话窗格",
  "Threads": "会话",
  "Threads keep their history; the project disappears from pickers and boards": "会话保留其历史记录；该项目将从选择器和看板中消失",
  "Threads move between subscriptions that serve the same model, keeping each thread on one while its cache is warm": "会话在提供相同模型的订阅之间切换，缓存有效期间每个会话保持在同一订阅上",
  "Throttled": "已限流",
  "Timed out": "已超时",
  "Title instructions": "标题指令",
  "To do": "待办",
  "Today": "今天",
  "Toggle pane": "切换窗格",
  "Toggle pane full screen": "切换窗格全屏",
  "Toggle right pane": "切换右侧窗格",
  "Toggle sidebar": "切换侧边栏",
  "Tokens": "Token",
  "Transfer": "转让",
  "Transfer private work": "转让私有工作",
  "Transferring": "正在转移",
  "True when the same request with ": "为 true 时表示带有以下内容的相同请求 ",
  "Trust": "信任",
  "Try features before they ship": "抢先体验尚未发布的功能",
  "Turborepo Remote Cache": "Turborepo 远程缓存",
  "Turn back into a thread": "转回会话",
  "Turn into thread": "转为会话",
  "Turn off": "关闭",
  "Turn off failed payment alerts?": "关闭付款失败提醒？",
  "Turn off for everyone": "为所有人关闭",
  "Turn off new sign-in alerts?": "关闭新登录提醒？",
  "Turn off two-step verification?": "关闭两步验证？",
  "Turn on": "开启",
  "Turn on for everyone": "为所有人开启",
  "Turn on system notifications to see one": "开启系统通知后即可看到",
  "Turn on two-step verification": "开启两步验证",
  "Turn on zero data retention models only?": "仅启用零数据保留模型？",
  "Turning into thread": "正在转为会话",
  "Turning off": "正在关闭",
  "Turning on": "正在开启",
  "Two to five words naming what this tier buys, such as ": "用两到五个词说明此档位包含的内容，例如 ",
  "Two-step verification": "两步验证",
  "UI plugins": "UI 插件",
  "URL": "URL",
  "URL of the JSON Schema this file follows; editors use it for completion.": "此文件遵循的 JSON Schema 的 URL；编辑器使用它进行自动补全。",
  "US": "美国",
  "Ultra": "Ultra",
  "Unable to clear storage": "无法清除存储",
  "Unable to get keys": "无法获取密钥",
  "Unable to get size": "无法获取大小",
  "Unarchive": "取消归档",
  "Unassign": "取消分配",
  "Unassigned": "未分配",
  "Unavailable organization": "不可用的组织",
  "Undo": "撤销",
  "Unhandled error in atom finalizer": "Unhandled error in atom finalizer",
  "Unified": "合并视图",
  "Uninstall": "卸载",
  "Unlimited credits": "无限额度",
  "Unpin": "取消置顶",
  "Unsubscribed": "已取消订阅",
  "Unsupported": "不支持",
  "Unsupported connection, update Capy to manage it": "不支持的连接，请更新 Capy 以进行管理",
  "Up to 10 distinct goals to create atomically on approval, each with a unique key. Omit ": "批准时以原子方式创建最多 10 个不同目标，每个目标有唯一键。省略 ",
  "Up to 10 invitations a day": "每天最多 10 个邀请",
  "Update": "更新",
  "Update available": "有可用更新",
  "Update needed": "需要更新",
  "Updated": "已更新",
  "Upgrade": "升级",
  "Upload": "上传",
  "Upload aborted": "上传已中止",
  "Upload attachment": "上传附件",
  "Upload progress": "上传进度",
  "Usage": "用量",
  "Usage cap": "用量上限",
  "Use ": "使用 ",
  "Use Option as Meta key": "将 Option 用作 Meta 键",
  "Use a Capy model": "使用 Capy 模型",
  "Use a custom endpoint": "使用自定义端点",
  "Use derived name": "使用派生名称",
  "Use it with your email to sign in": "与你的邮箱一起用于登录",
  "Use passkey": "使用通行密钥",
  "Used up": "已用完",
  "User": "用户",
  "User ID": "用户 ID",
  "Value": "值",
  "Vault": "Vault",
  "Verification did not go through, sign out and back in": "验证未通过，请退出后重新登录",
  "Version": "版本",
  "Voice input": "语音输入",
  "Voice input shortcut": "语音输入快捷键",
  "Waiting for approval": "等待批准",
  "Waiting for your passkey": "正在等待通行密钥",
  "Waiting on checks": "等待检查",
  "WebSocket transport": "WebSocket 传输",
  "Weekly recap": "每周回顾",
  "What Capy does when it uses this skill, in markdown": "Capy 使用此技能时执行的操作，使用 Markdown 编写",
  "What Capy reads and sends to find sessions": "Capy 为查找会话而读取和发送的内容",
  "What can we do to improve Capy?": "我们可以如何改进 Capy？",
  "What it covers": "涵盖范围",
  "What the menu bar item shows; counts are off by default": "菜单栏项目显示的内容；计数默认关闭",
  "When": "时间",
  "When Capy finishes reviewing a pull request you authored": "当 Capy 完成审查你创建的拉取请求时",
  "When a computer is added to your account": "当有电脑添加到你的账号时",
  "When a connection hits its limit, it switches to credits without asking": "当连接达到限额时，无需询问即切换为使用额度",
  "When a subscription or key runs out": "当订阅或密钥用尽时",
  "When an auto-reload card is declined": "当自动充值的卡被拒绝时",
  "When included usage runs out": "当包含的用量用尽时",
  "When partner credits are waiting to be claimed": "当有合作伙伴额度待领取时",
  "When partner or promo credits land": "当合作伙伴或促销额度到账时",
  "When someone invites you to an organization": "当有人邀请你加入组织时",
  "When someone joins your organization": "当有人加入你的组织时",
  "When you write in a thread or Captain you are not subscribed to": "当你在未订阅的会话或队长中发言时",
  "Where a preview link opens on a plain click; modifier clicks always use the system browser": "直接点击预览链接时的打开位置；带修饰键点击始终使用系统浏览器",
  "Where it runs": "运行位置",
  "Where new crew threads run. Changing this does not move the Captain.": "新队员会话的运行位置。更改此项不会移动队长。",
  "Where pull request references in chats and issues open": "聊天和议题中拉取请求引用的打开位置",
  "Which default supplied the model: ": "提供该模型的默认设置： ",
  "Who can message it on a device, and the access Capy asked for": "谁可以在设备上向它发消息，以及 Capy 请求的访问权限",
  "Why this default could not run.": "此默认设置无法运行的原因。",
  "Windows Large": "Windows Large",
  "Windows Medium": "Windows Medium",
  "Windows Ultra": "Windows Ultra",
  "Windows machines": "Windows 机器",
  "Withdraw": "撤回",
  "Withdraw access": "撤回访问权限",
  "Withdraw access to your data?": "撤回对你数据的访问权限？",
  "Withdrawing": "正在撤回",
  "Work laptop": "工作笔记本",
  "Workspace type": "工作区类型",
  "Worktree folder": "Worktree 文件夹",
  "Write it yourself": "自己编写",
  "Write objects": "写入对象",
  "Yes": "是",
  "Yesterday": "昨天",
  "You won't hear about a computer you didn't add": "你不会收到非你添加的电脑的通知",
  "Your account and credentials will be deleted, and you'll lose access to every organization. Shared work and authored history remain": "你的账号和凭据将被删除，你将失去对所有组织的访问权限。共享的工作和创作历史将保留",
  "Your connections": "你的连接",
  "Your default for threads you own": "你拥有的会话的默认设置",
  "Your default saved": "默认设置已保存",
  "Your next connection takes over when any limit is down to it": "当任一限额降至此值时，由你的下一个连接接管",
  "Your offer is waiting": "你的优惠正在等你",
  "Your old codes stop working, save these now": "旧的恢复码将失效，请立即保存这些新码",
  "Your organizations didn't load": "你的组织未能加载",
  "Your pull requests": "你的拉取请求",
  "Your themes": "你的主题",
  "Your week in Capy": "你在 Capy 的一周",
  "Yuzu Yellow": "柚子黄",
  "Zero data retention models only": "仅零数据保留模型",
  "Zoom In": "放大",
  "Zoom Out": "缩小"
};

  // 统一键：去首尾空白、合并内部空白
  var MAP = Object.create(null);
  for (var k in DICT) {
    if (!Object.prototype.hasOwnProperty.call(DICT, k)) continue;
    var v = DICT[k];
    if (typeof v !== "string" || !v || v === k) continue;
    MAP[norm(k)] = v.trim();
  }

  function norm(s) {
    return s.replace(/\s+/g, " ").trim();
  }

  // 这些区域是用户/AI 内容、代码或输入框，不翻译
  var SKIP_SELECTOR = [
    "script", "style", "textarea", "code", "pre", "kbd", "samp", "noscript",
    "[contenteditable]", "[contenteditable=true]",
    "[data-component=markdown]",
    ".xterm", ".cm-editor", ".monaco-editor",
    "[data-capy-zh-skip]"
  ].join(",");

  var ATTRS = ["placeholder", "title", "aria-label"];

  function skipped(el) {
    return !el || (el.closest && el.closest(SKIP_SELECTOR) !== null);
  }

  function translateText(node) {
    var raw = node.nodeValue;
    if (!raw || raw.length > 400) return;
    var key = norm(raw);
    if (!key) return;
    var zh = MAP[key];
    if (zh === undefined) return;
    if (skipped(node.parentElement)) return;
    var lead = raw.match(/^\s*/)[0];
    var tail = raw.match(/\s*$/)[0];
    var next = lead + zh + tail;
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function translateAttrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      var val = el.getAttribute(a);
      if (!val) continue;
      var zh = MAP[norm(val)];
      if (zh !== undefined && zh !== val) {
        if (a !== "aria-label" && skipped(el)) continue;
        el.setAttribute(a, zh);
      }
    }
  }

  function walk(root) {
    if (root.nodeType === 3) {
      translateText(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 11) return;
    if (root.nodeType === 1) {
      if (skipped(root)) return;
      translateAttrs(root);
    }
    var tw = document.createTreeWalker(root, 1 | 4, null);
    var n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) translateText(n);
      else translateAttrs(n);
    }
  }

  function translateTitle() {
    var zh = MAP[norm(document.title || "")];
    if (zh !== undefined) document.title = zh;
  }

  var observer = new MutationObserver(function (list) {
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (m.type === "characterData") {
        translateText(m.target);
      } else if (m.type === "attributes") {
        translateAttrs(m.target);
      } else {
        var added = m.addedNodes;
        for (var j = 0; j < added.length; j++) walk(added[j]);
      }
    }
  });

  function start() {
    walk(document.documentElement);
    translateTitle();
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
    var titleEl = document.querySelector("title");
    if (titleEl) {
      new MutationObserver(translateTitle).observe(titleEl, { childList: true, characterData: true, subtree: true });
    }
  }

  if (document.documentElement) start();
  else document.addEventListener("DOMContentLoaded", start);
})();

/* Kairluo 扩展 —— 在输入框旁边追加（新建会话页：项目/机器那一行后面；会话页：输入框上方居中）：
 *   1. 设置按钮（齿轮图标）：点击打开设置弹窗，左侧三个 Tab（Tab 1、Tab 2 暂时留空，第三个是「关于」）
 *   2. Kairluo 开关：开启显示「Kairluo」（Accent 主题色 + 激活动画），关闭显示「已关闭」
 * 所有颜色、圆角、阴影都引用 Capy 自己的 CSS 变量（--primary 就是 外观 → 主题 → 颜色 → Accent），
 * 切换主题或修改 Accent 后会自动跟随，不写死任何颜色。
 */
(function () {
  "use strict";
  if (window.__capyKairluo) return;

  var STORE_KEY = "capy-kairluo:enabled";
  var ROOT_ATTR = "data-capy-kairluo";
  var LABEL_ON = "Kairluo";
  var LABEL_OFF = "已关闭";
  var TABS = ["Tab 1", "Tab 2", "关于"];

  // 「关于」页信息。VERSION 由 tools/build.js 从仓库根目录的 VERSION 文件写入
  var ABOUT = {
    name: "Capy-Chinese",
    version: "1.1.0",
    developer: "Kairluo",
    developerUrl: "https://GitHub.com/Kairluo",
    repo: "GitHub.com/Kairluo/Capy-Chinese",
    repoUrl: "https://GitHub.com/Kairluo/Capy-Chinese",
    issuesUrl: "https://GitHub.com/Kairluo/Capy-Chinese/issues",
    license: "MIT",
    licenseUrl: "https://GitHub.com/Kairluo/Capy-Chinese/blob/main/LICENSE"
  };

  // ---------- 状态 ----------
  function readEnabled() {
    try { return localStorage.getItem(STORE_KEY) === "1"; } catch (e) { return false; }
  }
  var enabled = readEnabled();

  function setEnabled(next) {
    next = !!next;
    if (next === enabled) return;
    enabled = next;
    try { localStorage.setItem(STORE_KEY, next ? "1" : "0"); } catch (e) { /* ignore */ }
    var toggles = document.querySelectorAll(".kl-toggle");
    for (var i = 0; i < toggles.length; i++) renderToggle(toggles[i], true);
    window.dispatchEvent(new CustomEvent("capy-kairluo:change", { detail: { enabled: enabled } }));
  }

  // 对外暴露，方便以后其他功能读取开关状态
  window.__capyKairluo = {
    get enabled() { return enabled; },
    set enabled(v) { setEnabled(v); },
    openSettings: function () { openDialog(); }
  };

  // ---------- 样式（全部引用 Capy 主题变量） ----------
  var ACCENT = "var(--primary, var(--color-primary))";
  var CSS = [
    // 容器
    ".kl-group{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;font-family:var(--font-sans,inherit)}",

    // 通用按钮外观（对齐机器选择器：13px / 500 / muted-foreground-1）
    ".kl-btn{all:unset;box-sizing:border-box;position:relative;display:inline-flex;align-items:center;justify-content:center;",
    "height:var(--h-control-xs,24px);border-radius:var(--radius-button,6px);cursor:pointer;user-select:none;",
    "font-size:var(--text-xs,12px);font-weight:500;line-height:1;white-space:nowrap;",
    "color:var(--muted-foreground-1);border:0.5px solid transparent;",
    "transition:color var(--duration-fast,.15s) ease,background-color var(--duration-base,.2s) ease,border-color var(--duration-base,.2s) ease,box-shadow var(--duration-base,.2s) ease}",
    ".kl-btn:focus-visible{outline:1.5px solid var(--ring," + ACCENT + ");outline-offset:1px}",
    ".kl-btn svg{width:var(--icon-sm,14px);height:var(--icon-sm,14px);flex-shrink:0;pointer-events:none}",

    // 设置按钮
    ".kl-gear{width:var(--h-control-xs,24px)}",
    ".kl-gear:hover,.kl-gear[aria-expanded=true]{color:var(--fg);background:var(--secondary)}",
    ".kl-gear svg{transition:transform var(--duration-slow,.3s) var(--ease-out-quint,ease)}",
    ".kl-gear:hover svg{transform:rotate(45deg)}",

    // 开关按钮 —— 关闭态
    ".kl-toggle{gap:5px;padding:0 9px 0 7px;border-color:var(--border-2);background:transparent;color:var(--muted-foreground-2);",
    "transition:color var(--duration-base,.2s) ease,background-color var(--duration-slow,.3s) ease,border-color var(--duration-slow,.3s) ease,width .38s var(--ease-out-quint,ease)}",
    ".kl-toggle:hover{color:var(--fg);background:var(--secondary)}",
    ".kl-clip{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none}",
    ".kl-bolt{color:var(--muted-foreground-3);transition:color var(--duration-base,.2s) ease}",
    ".kl-label{position:relative;display:inline-grid;align-items:center;height:14px;overflow:hidden}",
    ".kl-text{display:block;letter-spacing:.01em}",

    // 开关按钮 —— 开启态（Accent）
    ".kl-toggle[aria-checked=true]{color:var(--primary-ink," + ACCENT + ");",
    "background:var(--primary-soft,color-mix(in oklch," + ACCENT + " 20%,transparent));",
    "border-color:color-mix(in oklch," + ACCENT + " 50%,transparent)}",
    ".kl-toggle[aria-checked=true]:hover{background:var(--primary-soft-hover,color-mix(in oklch," + ACCENT + " 26%,transparent))}",
    ".kl-toggle[aria-checked=true] .kl-bolt{color:" + ACCENT + ";filter:drop-shadow(0 0 3px color-mix(in oklch," + ACCENT + " 70%,transparent))}",
    // 开启后文字上一道缓慢流动的微光
    ".kl-toggle[aria-checked=true] .kl-text:not(.kl-out){background:linear-gradient(100deg,currentColor 0%,currentColor 40%,",
    "color-mix(in oklch,var(--primary-text,#fff) 75%," + ACCENT + ") 50%,currentColor 60%,currentColor 100%);",
    "background-size:250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;",
    "animation:kl-text-shimmer 3.2s ease-in-out infinite}",

    // 文字滚动切换
    ".kl-text.kl-in{animation:kl-in-up .4s var(--ease-out-quint,ease)}",
    ".kl-toggle[data-dir=down] .kl-text.kl-in{animation-name:kl-in-down}",
    // 滑出规则优先级更高：即使同时带着 kl-in 也一定按滑出处理并最终隐藏
    ".kl-toggle .kl-label .kl-text.kl-out{position:absolute;left:0;top:0;pointer-events:none;animation:kl-out-up .32s var(--ease-out-quint,ease) forwards}",
    ".kl-toggle[data-dir=down] .kl-label .kl-text.kl-out{animation-name:kl-out-down}",

    // 激活动画：流光扫过 + 光晕扩散 + 闪电弹跳 + 火花
    ".kl-shine{position:absolute;top:-20%;bottom:-20%;left:0;width:55%;opacity:0;",
    "background:linear-gradient(100deg,transparent 0%,color-mix(in oklch,var(--primary-text,#fff) 65%,transparent) 50%,transparent 100%);",
    "transform:translateX(-120%) skewX(-18deg)}",
    ".kl-burst .kl-shine{animation:kl-shine .75s var(--ease-out,ease-out) .05s}",
    ".kl-burst{animation:kl-glow .7s var(--ease-out,ease-out)}",
    ".kl-burst .kl-bolt{animation:kl-bolt .6s var(--ease-out-quint,ease)}",
    ".kl-spark{position:absolute;width:3px;height:3px;border-radius:50%;pointer-events:none;background:" + ACCENT + ";",
    "box-shadow:0 0 4px " + ACCENT + ";animation:kl-spark .65s var(--ease-out,ease-out) forwards}",

    "@keyframes kl-out-up{to{transform:translateY(-115%);opacity:0;filter:blur(2px)}}",
    "@keyframes kl-in-up{from{transform:translateY(115%);opacity:0;filter:blur(2px)}}",
    "@keyframes kl-out-down{to{transform:translateY(115%);opacity:0;filter:blur(2px)}}",
    "@keyframes kl-in-down{from{transform:translateY(-115%);opacity:0;filter:blur(2px)}}",
    "@keyframes kl-shine{0%{opacity:1;transform:translateX(-120%) skewX(-18deg)}100%{opacity:1;transform:translateX(260%) skewX(-18deg)}}",
    "@keyframes kl-glow{0%{box-shadow:0 0 0 0 color-mix(in oklch," + ACCENT + " 60%,transparent)}",
    "40%{box-shadow:0 0 14px 2px color-mix(in oklch," + ACCENT + " 45%,transparent)}100%{box-shadow:0 0 0 7px transparent}}",
    "@keyframes kl-bolt{0%{transform:scale(1)}30%{transform:scale(1.5) rotate(-14deg)}60%{transform:scale(.88) rotate(7deg)}100%{transform:scale(1) rotate(0)}}",
    "@keyframes kl-spark{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.3)}}",
    "@keyframes kl-text-shimmer{0%,35%{background-position:100% 0}75%,100%{background-position:0 0}}",

    // 设置弹窗
    ".kl-overlay{position:fixed;inset:0;z-index:var(--z-dialog,500);display:flex;align-items:center;justify-content:center;",
    "background:var(--overlay,rgba(0,0,0,.5));animation:kl-fade var(--duration-base,.2s) ease;font-family:var(--font-sans,inherit)}",
    ".kl-overlay.kl-closing{animation:kl-fade-out var(--duration-fast,.15s) ease forwards}",
    ".kl-dialog{display:flex;flex-direction:column;width:min(720px,92vw);height:min(480px,80vh);overflow:hidden;",
    "background:var(--popover);color:var(--fg);border:0.5px solid var(--border-2);border-radius:var(--radius-panel,12px);",
    "box-shadow:var(--sh-overlay);animation:kl-pop var(--duration-slow,.3s) var(--ease-out-quint,ease)}",
    ".kl-overlay.kl-closing .kl-dialog{animation:kl-pop-out var(--duration-fast,.15s) ease forwards}",
    ".kl-head{display:flex;align-items:center;justify-content:space-between;height:44px;padding:0 10px 0 16px;flex-shrink:0;",
    "border-bottom:0.5px solid var(--border-1)}",
    ".kl-title{display:flex;align-items:center;gap:8px;font-size:var(--text-base,14px);font-weight:500}",
    ".kl-title svg{width:var(--icon-sm,14px);height:var(--icon-sm,14px);color:var(--muted-foreground-2)}",
    ".kl-close{width:var(--h-control-sm,28px);height:var(--h-control-sm,28px)}",
    ".kl-close:hover{color:var(--fg);background:var(--secondary)}",
    ".kl-body{display:flex;flex:1;min-height:0}",
    ".kl-tabs{display:flex;flex-direction:column;gap:2px;width:180px;flex-shrink:0;padding:8px;border-right:0.5px solid var(--border-1)}",
    ".kl-tab{justify-content:flex-start;width:100%;height:var(--h-control-sm,28px);padding:0 10px;font-size:var(--text-sm,13px);color:var(--muted-foreground-1)}",
    ".kl-tab:hover{color:var(--fg);background:var(--secondary)}",
    ".kl-tab[aria-selected=true]{color:var(--fg);background:var(--secondary-hover,var(--secondary))}",
    ".kl-panel{flex:1;min-width:0;padding:16px;overflow:auto}",

    // 「关于」页
    ".kl-about{display:flex;flex-direction:column;gap:16px;max-width:460px;padding:4px 4px 0}",
    ".kl-about-head{display:flex;align-items:center;gap:12px}",
    ".kl-about-logo{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;border-radius:var(--radius-card,8px);",
    "color:" + ACCENT + ";background:var(--primary-soft,color-mix(in oklch," + ACCENT + " 20%,transparent));",
    "border:0.5px solid color-mix(in oklch," + ACCENT + " 40%,transparent)}",
    ".kl-about-logo svg{width:20px;height:20px}",
    ".kl-about-titles{display:flex;flex-direction:column;gap:3px;min-width:0}",
    ".kl-about-name{display:flex;align-items:center;gap:8px;font-size:var(--text-base,14px);font-weight:600;color:var(--fg)}",
    ".kl-about-ver{font-size:11px;font-weight:500;line-height:1;padding:3px 6px;border-radius:999px;",
    "color:var(--primary-ink," + ACCENT + ");background:var(--primary-soft,color-mix(in oklch," + ACCENT + " 20%,transparent))}",
    ".kl-about-desc{font-size:var(--text-sm,13px);color:var(--muted-foreground-2)}",
    ".kl-about-list{margin:0;border:0.5px solid var(--border-2);border-radius:var(--radius-card,8px);overflow:hidden}",
    ".kl-about-row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:38px;padding:0 12px;",
    "font-size:var(--text-sm,13px)}",
    ".kl-about-row+.kl-about-row{border-top:0.5px solid var(--border-1)}",
    ".kl-about-row dt{color:var(--muted-foreground-1);flex-shrink:0}",
    ".kl-about-row dd{margin:0;min-width:0;color:var(--fg);text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".kl-link{color:var(--primary-ink," + ACCENT + ");text-decoration:none;border-radius:var(--radius-xs,2px)}",
    ".kl-link:hover{text-decoration:underline;text-underline-offset:2px}",
    ".kl-link:focus-visible{outline:1.5px solid var(--ring," + ACCENT + ");outline-offset:2px}",
    ".kl-about-note{margin:0;font-size:var(--text-xs,12px);line-height:1.6;color:var(--muted-foreground-3)}",
    "@keyframes kl-fade{from{opacity:0}}",
    "@keyframes kl-fade-out{to{opacity:0}}",
    "@keyframes kl-pop{from{opacity:0;transform:scale(.96) translateY(6px)}}",
    "@keyframes kl-pop-out{to{opacity:0;transform:scale(.97)}}",

    // 会话页输入框下方那一行是名为 rail 的 CSS 容器；变窄时和 Capy 自己的按钮一样收起文字，只留图标
    // 会话页工具行里的紧凑样式：关闭态去掉边框（和 Capy 的幽灵按钮一致，悬停才有底色），右侧一根细分隔线
    ".kl-group.kl-rail{gap:2px;position:relative;margin-right:6px;padding-right:7px}",
    ".kl-group.kl-rail::after{content:'';position:absolute;right:0;top:50%;width:1px;height:14px;transform:translateY(-50%);background:var(--border-2)}",
    ".kl-rail .kl-toggle{border-color:transparent;padding:0 8px 0 6px}",
    ".kl-rail .kl-toggle[aria-checked=true]{border-color:transparent}",

    // 会话页：输入框外面的上方，水平居中，上下留白；下面可能有聊天内容滚过，所以按钮用不透明的面板底色
    ".kl-above{display:flex;justify-content:center;align-items:center;padding:8px 0 10px}",
    ".kl-group.kl-floating{gap:8px}",
    ".kl-floating .kl-gear{background:var(--panel,var(--bg));border-color:var(--border-2)}",
    ".kl-floating .kl-gear:hover,.kl-floating .kl-gear[aria-expanded=true]{background:color-mix(in oklab,var(--fg) 8%,var(--panel,var(--bg)))}",
    ".kl-floating .kl-toggle{background:var(--panel,var(--bg))}",
    ".kl-floating .kl-toggle:hover{background:color-mix(in oklab,var(--fg) 8%,var(--panel,var(--bg)))}",
    ".kl-floating .kl-toggle[aria-checked=true]{background:color-mix(in oklch," + ACCENT + " 18%,var(--panel,var(--bg)))}",
    ".kl-floating .kl-toggle[aria-checked=true]:hover{background:color-mix(in oklch," + ACCENT + " 26%,var(--panel,var(--bg)))}",

    "@container rail (max-width: 30rem){.kl-group .kl-toggle .kl-label{display:none}.kl-group .kl-toggle{padding:0 6px}.kl-group{gap:2px}}",

    // 系统开启「减少动态效果」时关闭动画
    "@media (prefers-reduced-motion: reduce){.kl-group *,.kl-overlay,.kl-dialog{animation:none!important;transition:none!important}}"
  ].join("\n");

  function ensureStyle() {
    if (document.getElementById("capy-kairluo-style")) return;
    var st = document.createElement("style");
    st.id = "capy-kairluo-style";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  // ---------- 图标 ----------
  var SVG_GEAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>';
  var SVG_BOLT = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 2.5 4.8 13.2c-.4.5 0 1.3.6 1.3H11l-1.2 7c-.1.7.8 1.1 1.2.5l8.2-10.6c.4-.5 0-1.3-.6-1.3H13l1.6-7c.2-.7-.7-1.1-1.1-.6z"/></svg>';
  var SVG_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';

  function el(tag, cls, attrs) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  // ---------- 开关按钮 ----------
  function buildToggle() {
    var b = el("button", "kl-btn kl-toggle", { type: "button", role: "switch", title: "Kairluo 开关" });
    var clip = el("span", "kl-clip");
    clip.appendChild(el("span", "kl-shine"));
    b.appendChild(clip);
    var bolt = el("span", "kl-bolt");
    bolt.style.display = "inline-flex";
    bolt.innerHTML = SVG_BOLT;
    b.appendChild(bolt);
    var label = el("span", "kl-label");
    b.appendChild(label);
    b.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      setEnabled(!enabled);
    });
    renderToggle(b, false);
    return b;
  }

  function renderToggle(b, animate) {
    var label = b.querySelector(".kl-label");
    var text = enabled ? LABEL_ON : LABEL_OFF;
    var current = label.querySelector(".kl-text:not(.kl-out)");
    if (current && current.textContent === text && b.getAttribute("aria-checked") === String(enabled)) return;

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var next = el("span", "kl-text");
    next.textContent = text;

    if (!animate || reduce || !b.isConnected) {
      b.setAttribute("aria-checked", String(enabled));
      label.replaceChildren(next);
      return;
    }

    // 宽度平滑过渡：先锁定旧宽度，换文字后过渡到新宽度
    var from = b.getBoundingClientRect().width;
    b.setAttribute("data-dir", enabled ? "up" : "down");
    // 连续快速点击时，先清掉上一轮还没播完的旧文字
    var stale = label.querySelectorAll(".kl-out");
    for (var s = 0; s < stale.length; s++) stale[s].remove();
    // 当前文字可能还在播放滑入动画，必须去掉 kl-in，否则滑出动画不生效、两段文字会叠在一起
    var olds = label.querySelectorAll(".kl-text");
    for (var i = 0; i < olds.length; i++) {
      olds[i].classList.remove("kl-in");
      olds[i].classList.add("kl-out");
    }
    next.classList.add("kl-in");
    label.appendChild(next);
    b.setAttribute("aria-checked", String(enabled));
    b.style.width = "";
    var to = b.getBoundingClientRect().width;
    b.style.width = from + "px";
    void b.offsetWidth;
    b.style.width = to + "px";

    if (enabled) burst(b);

    clearTimeout(b.__klTimer);
    b.__klTimer = setTimeout(function () {
      var outs = label.querySelectorAll(".kl-out");
      for (var j = 0; j < outs.length; j++) outs[j].remove();
      next.classList.remove("kl-in");
      b.style.width = "";
      b.classList.remove("kl-burst");
    }, 760);
  }

  // 激活动画：流光 + 光晕 + 闪电弹跳 + 火花
  function burst(b) {
    b.classList.remove("kl-burst");
    void b.offsetWidth;
    b.classList.add("kl-burst");
    var bolt = b.querySelector(".kl-bolt");
    var cx = bolt.offsetLeft + bolt.offsetWidth / 2 - 1.5;
    var cy = bolt.offsetTop + bolt.offsetHeight / 2 - 1.5;
    var N = 8;
    for (var i = 0; i < N; i++) {
      var a = (Math.PI * 2 * i) / N + (Math.random() - 0.5) * 0.5;
      var d = 10 + Math.random() * 8;
      var s = el("span", "kl-spark");
      s.style.left = cx + "px";
      s.style.top = cy + "px";
      s.style.setProperty("--dx", (Math.cos(a) * d).toFixed(1) + "px");
      s.style.setProperty("--dy", (Math.sin(a) * d).toFixed(1) + "px");
      s.style.animationDelay = (Math.random() * 60).toFixed(0) + "ms";
      b.appendChild(s);
      setTimeout(s.remove.bind(s), 800);
    }
  }

  // ---------- 设置按钮 + 弹窗 ----------
  function buildGear() {
    var b = el("button", "kl-btn kl-gear", { type: "button", title: "设置", "aria-label": "设置", "aria-haspopup": "dialog", "aria-expanded": "false" });
    b.innerHTML = SVG_GEAR;
    b.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      openDialog(b);
    });
    return b;
  }

  // ---------- 「关于」页 ----------
  function link(text, url) {
    var a = el("a", "kl-link", { href: url, target: "_blank", rel: "noopener noreferrer", title: url });
    a.textContent = text;
    return a;
  }

  function buildAbout() {
    var root = el("div", "kl-about");

    // 头部：图标 + 名称 + 版本
    var head = el("div", "kl-about-head");
    var logo = el("div", "kl-about-logo");
    logo.innerHTML = SVG_BOLT;
    var titles = el("div", "kl-about-titles");
    var name = el("div", "kl-about-name");
    name.textContent = ABOUT.name;
    var ver = el("span", "kl-about-ver");
    ver.textContent = "v" + ABOUT.version;
    name.appendChild(ver);
    var desc = el("div", "kl-about-desc");
    desc.textContent = "Capy 桌面端简体中文汉化 + Kairluo 扩展";
    titles.appendChild(name);
    titles.appendChild(desc);
    head.appendChild(logo);
    head.appendChild(titles);
    root.appendChild(head);

    // 信息列表
    var rows = [
      ["版本", (function () { var s = el("span"); s.textContent = "v" + ABOUT.version; return s; })()],
      ["开发者", link(ABOUT.developer, ABOUT.developerUrl)],
      ["GitHub", link(ABOUT.repo, ABOUT.repoUrl)],
      ["问题反馈", link("提交 Issue", ABOUT.issuesUrl)],
      ["开源协议", link(ABOUT.license, ABOUT.licenseUrl)]
    ];
    var list = el("dl", "kl-about-list");
    rows.forEach(function (r) {
      var row = el("div", "kl-about-row");
      var dt = el("dt");
      dt.textContent = r[0];
      var dd = el("dd");
      dd.appendChild(r[1]);
      row.appendChild(dt);
      row.appendChild(dd);
      list.appendChild(row);
    });
    root.appendChild(list);

    var note = el("p", "kl-about-note");
    note.textContent = "非官方社区补丁，与 Capy / Scrapybara, Inc. 无关。补丁不修改 Capy 的程序代码，也不收集、上传任何数据。";
    root.appendChild(note);
    return root;
  }

  var dialogState = null;

  function openDialog(trigger) {
    if (dialogState) return;
    ensureStyle();
    var overlay = el("div", "kl-overlay", { "data-capy-zh-skip": "" });
    var dialog = el("div", "kl-dialog", { role: "dialog", "aria-modal": "true", "aria-label": "设置" });

    var head = el("div", "kl-head");
    var title = el("div", "kl-title");
    title.innerHTML = SVG_GEAR;
    title.appendChild(document.createTextNode("设置"));
    var close = el("button", "kl-btn kl-close", { type: "button", title: "关闭", "aria-label": "关闭" });
    close.innerHTML = SVG_X;
    head.appendChild(title);
    head.appendChild(close);

    var body = el("div", "kl-body");
    var tabs = el("div", "kl-tabs", { role: "tablist", "aria-orientation": "vertical" });
    var panel = el("div", "kl-panel", { role: "tabpanel" });
    var tabEls = TABS.map(function (name, i) {
      var t = el("button", "kl-btn kl-tab", { type: "button", role: "tab", id: "kl-tab-" + i, "aria-selected": i === 0 ? "true" : "false", tabindex: i === 0 ? "0" : "-1" });
      t.textContent = name;
      t.addEventListener("click", function () { selectTab(i); });
      tabs.appendChild(t);
      return t;
    });
    function selectTab(i) {
      tabEls.forEach(function (t, j) {
        t.setAttribute("aria-selected", j === i ? "true" : "false");
        t.setAttribute("tabindex", j === i ? "0" : "-1");
      });
      panel.setAttribute("aria-labelledby", "kl-tab-" + i);
      // Tab 1、Tab 2 内容暂时留空；最后一个是「关于」
      if (i === TABS.length - 1) panel.replaceChildren(buildAbout());
      else panel.replaceChildren();
    }
    tabs.addEventListener("keydown", function (ev) {
      var cur = tabEls.indexOf(document.activeElement);
      if (cur < 0) return;
      var n = ev.key === "ArrowDown" ? cur + 1 : ev.key === "ArrowUp" ? cur - 1 : null;
      if (n === null) return;
      ev.preventDefault();
      n = (n + tabEls.length) % tabEls.length;
      selectTab(n);
      tabEls[n].focus();
    });
    selectTab(0);
    body.appendChild(tabs);
    body.appendChild(panel);
    dialog.appendChild(head);
    dialog.appendChild(body);
    overlay.appendChild(dialog);

    function onKey(ev) {
      if (ev.key === "Escape") {
        ev.preventDefault();
        ev.stopPropagation();
        closeDialog();
      }
    }
    function closeDialog() {
      if (!dialogState) return;
      document.removeEventListener("keydown", onKey, true);
      if (trigger) trigger.setAttribute("aria-expanded", "false");
      overlay.classList.add("kl-closing");
      setTimeout(function () { overlay.remove(); }, 160);
      dialogState = null;
      if (trigger && trigger.isConnected) trigger.focus();
    }
    overlay.addEventListener("mousedown", function (ev) { if (ev.target === overlay) closeDialog(); });
    close.addEventListener("click", closeDialog);
    document.addEventListener("keydown", onKey, true);

    document.body.appendChild(overlay);
    if (trigger) trigger.setAttribute("aria-expanded", "true");
    dialogState = { close: closeDialog };
    tabEls[0].focus();
  }

  // ---------- 挂载位置 ----------
  // 新建会话页：输入框上方「项目 / 机器」那一行，紧跟在机器按钮后面（那里空间宽裕）
  // 会话页：输入框外面的上方，水平居中，上下留白（输入框下方的工具行太窄）；
  //         找不到输入框时，退回到工具行右侧（token 计数左边）
  var ANCHOR = [
    '[data-track-owner*="RunOnSelect:Button"]',
    '[data-track-owner*="ProjectSelect:Button"]',
    '[data-track-owner*="MachineTrigger:FooterTrigger"]'
  ].join(", ");

  // 返回：
  //   { scope, after }   插在 after 后面（新建会话页）
  //   { scope, before }  放进居中容器 .kl-above，容器插在 before 前面（会话页，输入框上方）
  //   { scope, parent }  插到 parent 最前面（退路：工具行右侧）
  function placementFor(anchor) {
    var rail = anchor.closest("[data-slot=composer-rail]");
    if (rail) {
      var e = rail.parentElement;
      for (var i = 0; e && i < 8; i++, e = e.parentElement) {
        var composer = e.querySelector("[data-slot=composer]");
        if (composer) {
          var outer = composer.closest("[data-chat-composer]");
          var target = outer && e.contains(outer) && outer !== e ? outer : composer;
          return { scope: e, before: target, kind: "kl-above" };
        }
      }
      var left = anchor.parentElement;
      var right = left && left.nextElementSibling;
      if (right && right.tagName === "DIV" && right.parentElement === rail) {
        return { scope: rail, parent: right, kind: "kl-rail" };
      }
    }
    return { scope: anchor.parentElement, after: anchor, kind: "" };
  }

  function isPlaced(group, p) {
    if (!group) return false;
    if (p.after) return group.previousElementSibling === p.after;
    if (p.before) {
      var wrap = group.parentElement;
      return !!wrap && wrap.classList.contains("kl-above") && wrap.nextElementSibling === p.before;
    }
    return group.parentElement === p.parent && p.parent.firstElementChild === group;
  }

  function createGroup() {
    ensureStyle();
    var group = el("span", "kl-group", { "data-capy-kairluo": "1", "data-capy-zh-skip": "" });
    group.appendChild(buildGear());
    group.appendChild(buildToggle());
    // 输入框区域按下鼠标时 Capy 可能把焦点拉回编辑器，这里拦住，点按钮不影响输入框
    group.addEventListener("mousedown", function (ev) { ev.stopPropagation(); });
    group.__klLive = true;
    return group;
  }

  function mount() {
    var anchors = document.querySelectorAll(ANCHOR);
    if (anchors.length) {
      // 每一行取最后一个锚点（机器按钮在项目按钮后面）
      var rows = new Map();
      for (var i = 0; i < anchors.length; i++) rows.set(anchors[i].parentElement, anchors[i]);
      rows.forEach(function (anchor, row) {
        if (!row) return;
        var p = placementFor(anchor);
        var group = p.scope.querySelector("[" + ROOT_ATTR + "]");
        // 被复制出来的副本没有事件监听，删掉重建
        if (group && !group.__klLive) { group.remove(); group = null; }
        if (isPlaced(group, p)) return;
        if (!group) group = createGroup();
        group.classList.toggle("kl-rail", p.kind === "kl-rail");
        group.classList.toggle("kl-floating", p.kind === "kl-above");
        if (p.after) {
          p.after.after(group);
        } else if (p.before) {
          var wrap = group.parentElement && group.parentElement.classList.contains("kl-above") ? group.parentElement : null;
          if (!wrap) wrap = el("div", "kl-above", { "data-capy-zh-skip": "" });
          if (wrap.nextElementSibling !== p.before) p.before.before(wrap);
          if (group.parentElement !== wrap) wrap.appendChild(group);
        } else {
          p.parent.prepend(group);
        }
      });
    }
    // 清理已经空了的居中容器（比如切回新建会话页后）
    var wraps = document.querySelectorAll(".kl-above");
    for (var j = 0; j < wraps.length; j++) {
      if (!wraps[j].querySelector("[" + ROOT_ATTR + "]")) wraps[j].remove();
    }
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      try { mount(); } catch (e) { /* 不影响 Capy 本身 */ }
    });
  }

  function start() {
    schedule();
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener("storage", function (ev) {
      if (ev.key === STORE_KEY) setEnabled(readEnabled());
    });
  }

  if (document.documentElement) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
