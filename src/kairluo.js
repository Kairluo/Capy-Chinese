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
    version: "__CAPY_ZH_VERSION__",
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
