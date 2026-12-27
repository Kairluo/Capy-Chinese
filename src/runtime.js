/* Capy 简体中文汉化补丁 —— 运行时界面文本替换
 * 原理：监听页面 DOM 变化，把与词典完全匹配的英文界面文字替换为中文。
 * 不修改 Capy 自身的任何代码；删除本文件并移除 _shell.html 中的引用即可还原。
 * 想修改/补充翻译：直接编辑下方 DICT 中的条目，保存后重启 Capy。
 */
(function () {
  "use strict";
  if (window.__capyZhCN) return;
  window.__capyZhCN = true;

  var DICT = __DICT__;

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
