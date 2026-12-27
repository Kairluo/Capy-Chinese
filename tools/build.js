// 把 src/zh-CN.json 词典嵌入 src/runtime.js，生成 files/capy-zh-cn.js
// 用法：node tools/build.js
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dict = JSON.parse(fs.readFileSync(path.join(root, 'src', 'zh-CN.json'), 'utf8'));
const runtime = fs.readFileSync(path.join(root, 'src', 'runtime.js'), 'utf8');

const sorted = {};
for (const k of Object.keys(dict).sort()) sorted[k] = dict[k];
const body = JSON.stringify(sorted, null, 2)
  .replace(new RegExp("\\u2028", 'g'), "\\u2028")
  .replace(new RegExp("\\u2029", 'g'), "\\u2029");

const out = path.join(root, 'files', 'capy-zh-cn.js');
fs.writeFileSync(out, runtime.replace('__DICT__', () => body));
console.log(`已生成 ${path.relative(root, out)}，共 ${Object.keys(sorted).length} 条词条`);
