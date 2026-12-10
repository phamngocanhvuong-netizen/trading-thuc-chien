/* Kiểm tra dữ liệu khóa học: node tools/validate.js
   - Nạp chart.js + mọi file dữ liệu theo đúng thứ tự trong index.html
   - Vẽ thử mọi biểu đồ; báo lỗi mark/tham chiếu sai, NaN
   - Kiểm tra cấu trúc bài học, đáp án hợp lệ, id trùng
   - In thống kê số bài / ví dụ / bài tập / tỉ lệ có biểu đồ */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1].replace(/\?.*$/, '')).filter((s) => !/app\.js$/.test(s));

const warns = [];
const ctx = { window: {}, console: { warn: (...a) => warns.push(a.join(' ')), log: console.log } };
ctx.window.window = ctx.window;
vm.createContext(ctx);
for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(root, s), 'utf8'), ctx, { filename: s });
const W = ctx.window;

let errors = 0;
const err = (m) => { errors++; console.log('  ✗ ' + m); };

function renderCheck(spec, where) {
  const before = warns.length;
  let svg = '';
  try { svg = W.TTChart.render(spec); } catch (e) { err(`${where}: lỗi vẽ ${e.message}`); return; }
  if (warns.length > before) err(`${where}: ${warns.slice(before).join(' | ')}`);
  if (/NaN|undefined/.test(svg)) err(`${where}: SVG có NaN/undefined`);
}

console.log('Tệp:', scripts.join(', '));
for (const c of W.TT_COURSES) {
  const ls = W.TT_LESSONS[c.id] || [];
  const ids = new Set();
  let nEx = 0, nExCh = 0, nQ = 0, nQCh = 0;
  const ansDist = [0, 0, 0, 0, 0];
  for (const l of ls) {
    const where = `${c.id}/${l.id}`;
    if (ids.has(l.id)) err(`${where}: id trùng`);
    ids.add(l.id);
    ['title', 'summary', 'theory', 'practice', 'level', 'duration'].forEach((k) => { if (!l[k]) err(`${where}: thiếu ${k}`); });
    (l.examples || []).forEach((e, i) => {
      nEx++; if (e.chart) { nExCh++; renderCheck(e.chart, `${where} ví dụ ${i + 1}`); }
      if (!e.title || !Array.isArray(e.steps) || !e.steps.length) err(`${where} ví dụ ${i + 1}: thiếu title/steps`);
    });
    (l.exercises || []).forEach((q, i) => {
      nQ++; if (q.chart) { nQCh++; renderCheck(q.chart, `${where} câu ${i + 1}`); }
      if (!q.q || !Array.isArray(q.options) || q.options.length < 2) err(`${where} câu ${i + 1}: thiếu q/options`);
      if (!(q.answer >= 0 && q.answer < q.options.length)) err(`${where} câu ${i + 1}: answer ngoài phạm vi`);
      if (![1, 2, 3].includes(q.level)) err(`${where} câu ${i + 1}: level sai`);
      if (!q.explain) err(`${where} câu ${i + 1}: thiếu explain`);
      ansDist[q.answer]++;
    });
  }
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0) + '%';
  console.log(`\n${c.title}\n  ${ls.length} bài · ${nEx} ví dụ (${pct(nExCh, nEx)} có biểu đồ) · ${nQ} bài tập (${pct(nQCh, nQ)} có biểu đồ) · đáp án A/B/C/D: ${ansDist.slice(0, 4).join('/')}`);
  console.log('  ' + ls.map((l) => `${l.id}:${(l.examples || []).length}vd/${(l.exercises || []).length}bt`).join('  '));
}
const extraWarns = warns.filter((w) => /\[merge\]/.test(w));
extraWarns.forEach((w) => err(w));
console.log(errors ? `\n${errors} lỗi` : '\nOK: không có lỗi');
process.exit(errors ? 1 : 0);
