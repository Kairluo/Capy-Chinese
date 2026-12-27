// 第二轮提取：children 数组、ariaLabel、xxxLabel 等写法，并排除 src/zh-CN.json 里已有的词条
// 用法：node tools/extract2.js <assets目录> <文件...>
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
const known = new Set(Object.keys(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'src', 'zh-CN.json'), 'utf8'))));
const files = process.argv.slice(3);
const res = [
  /(?:ariaLabel|[a-zA-Z]+Label|[a-zA-Z]+Title|[a-zA-Z]+Text|[a-zA-Z]+Description):`([^`$\\]{2,120})`/g,
  /children:\[[^\]]{0,80}?`([^`$\\]{2,120})`/g,
  /[,\[]`([A-Z][a-z]+(?: [A-Za-z'’]+)*[.…]?)`[,\]]/g,
  /[A-Za-z0-9]{1,3}\(`([A-Z][a-z]+(?: [A-Za-z'’]+)+)`\)/g,
];
const out = new Set();
for (const f of files) {
  const s = fs.readFileSync(path.join(dir, f), 'utf8');
  for (const re of res) {
    re.lastIndex = 0; let m;
    while ((m = re.exec(s))) {
      const t = m[1];
      if (!/^[A-Z]/.test(t) || !/[a-z]{2}/.test(t) || known.has(t)) continue;
      if (/^(Arrow|Page|Key|Digit|Numpad|Shift|Control|Alt|Meta|Escape|Enter|Tab|Backspace|Delete|Home|End|Insert|Space)/.test(t) && !/ /.test(t)) continue;
      if (/[a-z][A-Z]/.test(t) && !/ /.test(t)) continue; // camelCase identifiers
      out.add(t);
    }
  }
}
for (const t of [...out].sort()) console.log(t);
