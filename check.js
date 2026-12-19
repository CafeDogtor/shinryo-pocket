// 使い方: node check.js
const fs = require("fs"), path = require("path");
globalThis.self = globalThis;
(0, eval)(fs.readFileSync("items.js", "utf8"));
const bad = [], ids = new Set();
for (const i of ITEMS) {
  for (const k of ["id", "type", "cat", "title", "desc", "file"]) if (!i[k]) bad.push(`${i.id}: ${k} がない`);
  if (!["tool", "manual", "link"].includes(i.type)) bad.push(`${i.id}: type が不正`);
  if (ids.has(i.id)) bad.push(`${i.id}: id が重複`); ids.add(i.id);
  if (!/^https?:/.test(i.file) && !fs.existsSync(i.file)) bad.push(`${i.id}: ${i.file} がない`);
}
for (const f of ["index.html", "items.js", ...["tools", "manuals"].flatMap(d => fs.readdirSync(d).filter(n => /\.html$/.test(n)).map(n => path.join(d, n)))]) {
  const t = fs.readFileSync(f, "utf8");
  for (const w of ["院内", "当院", "内線", "要記入", "ICU相談", "light-dark("]) if (t.includes(w)) bad.push(`${f}: 「${w}」が残っている`);
  if (/^(tools|manuals)/.test(f) && !ITEMS.some(i => i.file === f)) bad.push(`${f}: items.js に載っていない`);
}
console.log(bad.length ? bad.join("\n") : `OK: ${ITEMS.length}件 VERSION ${VERSION}`);
process.exitCode = bad.length ? 1 : 0;
