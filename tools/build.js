// 把 src/zh-CN.json 词典嵌入 src/runtime.js，再拼接 src/zero.js（ZERO 扩展），生成 files/capy-zh-cn.js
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

// 版本号来自仓库根目录的 VERSION 文件，写进「关于」页
const version = fs.readFileSync(path.join(root, 'VERSION'), 'utf8').trim();
if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error(`VERSION 格式不对：${version}`);
const zero = fs.readFileSync(path.join(root, 'src', 'zero.js'), 'utf8')
  .replace(/__CAPY_ZH_VERSION__/g, version);

const out = path.join(root, 'files', 'capy-zh-cn.js');
fs.writeFileSync(out, runtime.replace('__DICT__', () => body) + '\n' + zero);
console.log(`已生成 ${path.relative(root, out)}，v${version}，共 ${Object.keys(sorted).length} 条词条`);
