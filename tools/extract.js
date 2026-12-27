// 第一轮提取：children/label/title/description/placeholder 等属性里的英文界面字符串
// 用法：node tools/extract.js <assets目录> [文件...]   （不指定文件则扫描目录下所有 .js）
// 输出：每行 “字符串<TAB>来源文件”
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
let files = process.argv.slice(3);
if (!files.length) files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
const keys = 'children|label|title|description|placeholder|"aria-label"|tooltip|heading|text|hint|emptyLabel|confirmLabel|cancelLabel|subtitle|summary|message|caption|helper|actionLabel|submitLabel|buttonLabel|empty|header';
const re = new RegExp('(?:' + keys + '):[`"]([^`"\\\\$]{2,160})[`"]', 'g');
const out = new Map();
for (const f of files) {
  const s = fs.readFileSync(path.join(dir, f), 'utf8');
  let m;
  while ((m = re.exec(s))) {
    const t = m[1];
    if (!/[A-Za-z]{2}/.test(t) || !/^[A-Z]/.test(t)) continue;
    if (/^[A-Za-z0-9_-]+$/.test(t) && /[a-z][A-Z]|_|-/.test(t)) continue;
    if (!out.has(t)) out.set(t, new Set());
    out.get(t).add(f);
  }
}
for (const [k, v] of out) console.log(k + '\t' + [...v].slice(0, 3).join(','));
