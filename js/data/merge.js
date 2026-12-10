/* ==========================================================
   Ghép nội dung bổ sung vào khóa học (chạy sau mọi file dữ liệu, trước app.js)

   window.TT_EXTRA[courseId] = {
     lessons: [ { ...bài học mới, after: 'l3' } ],   // chèn bài mới ngay sau bài có id = after
     add: { l1: { examples: [...], exercises: [...] } } // thêm ví dụ / bài tập vào bài đã có
   }

   Sau khi ghép:
   - Bài tập trong mỗi bài được sắp theo cấp độ (ổn định, giữ thứ tự gốc trong cùng cấp).
   - Thứ tự đáp án được xáo cố định theo nội dung câu hỏi, để đáp án đúng
     không luôn nằm ở cùng một vị trí. Cùng câu hỏi → luôn cùng thứ tự.
   ========================================================== */
(function () {
  const L = (window.TT_LESSONS = window.TT_LESSONS || {});
  const X = window.TT_EXTRA || {};

  Object.keys(X).forEach((cid) => {
    const list = L[cid] || (L[cid] = []);
    const ext = X[cid];

    Object.keys(ext.add || {}).forEach((lid) => {
      const l = list.find((x) => x.id === lid);
      if (!l) { console.warn('[merge] Không tìm thấy bài', cid, lid); return; }
      const a = ext.add[lid];
      if (a.examples) l.examples = (l.examples || []).concat(a.examples);
      if (a.exercises) l.exercises = (l.exercises || []).concat(a.exercises);
    });

    (ext.lessons || []).forEach((nl) => {
      const i = nl.after ? list.findIndex((x) => x.id === nl.after) : -1;
      if (nl.after && i < 0) console.warn('[merge] Không tìm thấy vị trí chèn', cid, nl.after);
      if (i < 0) list.push(nl); else list.splice(i + 1, 0, nl);
    });
  });

  // Hash chuỗi → số (FNV-1a) để xáo cố định
  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function shuffle(ex) {
    if (ex.fixed || !Array.isArray(ex.options) || ex.options.length < 2) return;
    let h = hash(ex.q);
    const idx = ex.options.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) {
      h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
      const j = h % (i + 1);
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    ex.options = idx.map((i) => ex.options[i]);
    ex.answer = idx.indexOf(ex.answer);
  }

  Object.keys(L).forEach((cid) => {
    L[cid].forEach((l) => {
      const ex = (l.exercises || []).map((e, i) => ({ e, i }));
      ex.sort((a, b) => (a.e.level - b.e.level) || (a.i - b.i));
      l.exercises = ex.map((x) => x.e);
      l.exercises.forEach(shuffle);
    });
  });
})();
