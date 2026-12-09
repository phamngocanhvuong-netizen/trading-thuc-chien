/* ==========================================================
   Mê Đầu Tư — Ứng dụng chính (SPA, điều hướng bằng hash)
   Routes:
     #/                         Trang chủ
     #/courses                  Danh sách khóa học
     #/course/:id               Trang khóa học
     #/lesson/:cid/:lid/:tab    Bài học (tab: theory|practice|examples|exercises)
     #/progress                 Tiến độ học tập
   ========================================================== */
(function () {
  const app = document.getElementById('app');
  const LV = { 1: 'Cơ bản', 2: 'Trung cấp', 3: 'Nâng cao', 4: 'Chuyên sâu' };
  const TABS = [
    { id: 'theory', label: 'Lý thuyết', long: 'Kiến thức lý thuyết' },
    { id: 'practice', label: 'Vận dụng', long: 'Vận dụng vào trading' },
    { id: 'examples', label: 'Ví dụ', long: 'Ví dụ minh họa' },
    { id: 'exercises', label: 'Bài tập', long: 'Bài tập' }
  ];
  const KEYS = 'ABCDEFGH';

  /* ---------- Lưu trữ tiến độ (localStorage) ---------- */
  const STORE_KEY = 'ttc_progress_v1';
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || { done: {}, ans: {} }; }
    catch (e) { return { done: {}, ans: {} }; }
  }
  function save(s) { try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) { /* ignore */ } }
  let state = load();

  /* ---------- Truy xuất dữ liệu ---------- */
  const courses = () => window.TT_COURSES;
  const course = (id) => courses().find((c) => c.id === id);
  const lessonsOf = (cid) => window.TT_LESSONS[cid] || [];
  const isDone = (cid, lid) => !!state.done[cid + '/' + lid];

  function courseStats(cid) {
    const ls = lessonsOf(cid);
    const done = ls.filter((l) => isDone(cid, l.id)).length;
    let exTotal = 0, exRight = 0, exAnswered = 0;
    ls.forEach((l) => (l.exercises || []).forEach((ex, i) => {
      exTotal++;
      const a = state.ans[cid + '/' + l.id + '/' + i];
      if (a !== undefined) { exAnswered++; if (a === ex.answer) exRight++; }
    }));
    return { total: ls.length, done, pct: ls.length ? Math.round((done / ls.length) * 100) : 0, exTotal, exRight, exAnswered };
  }
  function lessonEx(cid, l) {
    const ex = l.exercises || [];
    let right = 0, answered = 0;
    ex.forEach((e, i) => {
      const a = state.ans[cid + '/' + l.id + '/' + i];
      if (a !== undefined) { answered++; if (a === e.answer) right++; }
    });
    return { total: ex.length, right, answered };
  }

  /* ---------- Thành phần dùng chung ---------- */
  const levelBadge = (lv) => `<span class="badge lv${lv}">${LV[lv]}</span>`;
  function progressBar(pct, label, right) {
    return `<div><div class="progress-label"><span>${label || 'Tiến độ'}</span><span>${right != null ? right : pct + '%'}</span></div>` +
      `<div class="progress"><i style="width:${pct}%"></i></div></div>`;
  }
  // Trên điện thoại biểu đồ cuộn ngang: mở sẵn ở phía nến mới nhất (bên phải, có trục giá)
  const narrow = window.matchMedia('(max-width: 720px)');
  function alignCharts(root) {
    if (!narrow.matches) return;
    root.querySelectorAll('.chart-wrap').forEach((w) => {
      const f = parseFloat(w.dataset.focus);
      w.scrollLeft = isNaN(f) ? w.scrollWidth : f * w.scrollWidth - w.clientWidth / 2;
    });
  }

  // Vị trí "điểm chính" của biểu đồ (0..1 theo chiều ngang): điểm vào lệnh nếu có,
  // nếu không thì trung bình các nến được khoanh/đánh dấu.
  function chartFocus(spec) {
    try {
      const b = TTChart.build(spec), N = b.candles.length;
      const xi = (ref) => {
        if (typeof ref === 'number') return ref;
        if (ref === 'end') return N - 1;
        if (ref === 'start') return 0;
        const m = String(ref).match(/^([A-Za-z_]\w*|\d+)([+-]\d+(?:\.\d+)?)?$/);
        if (!m) return null;
        const base = /^\d+$/.test(m[1]) ? +m[1] : b.marks[m[1]];
        return base === undefined ? null : base + (m[2] ? parseFloat(m[2]) : 0);
      };
      const ann = spec.ann || [];
      const trade = ann.find((a) => a.type === 'trade');
      let xs;
      if (trade) xs = [xi(trade.x1)];
      else xs = ann.filter((a) => a.type === 'box' || a.type === 'point' || a.type === 'vnote')
        .map((a) => xi(a.type === 'point' ? String(a.at).slice(0, String(a.at).lastIndexOf('.')) : (a.x1 !== undefined ? a.x1 : a.x)));
      xs = xs.filter((v) => v !== null && !isNaN(v));
      if (!xs.length) return null;
      const avg = xs.reduce((s, v) => s + v, 0) / xs.length;
      return Math.min(1, Math.max(0, (avg + 0.5) / N));
    } catch (e) { return null; }
  }

  function chartBlock(spec, legend) {
    const focus = chartFocus(spec);
    return `<div class="chart-wrap"${focus === null ? '' : ` data-focus="${focus.toFixed(3)}"`}>${TTChart.render(spec)}</div>` +
      `<p class="chart-hint"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Vuốt ngang để xem toàn bộ biểu đồ</p>` +
      TTChart.legend(legend);
  }

  function courseCard(c) {
    const ls = lessonsOf(c.id);
    const ready = ls.length > 0;
    const st = courseStats(c.id);
    const count = ready ? ls.length : c.outline.length;
    return `
      <div class="course-card ${ready ? '' : 'is-soon'}">
        <div class="cc-top">
          <div class="cc-icon">${c.icon}</div>
          <div>
            <h3>${c.title}</h3>
            <p class="cc-sub">${c.short}</p>
          </div>
        </div>
        <div class="cc-body">
          <div class="cc-meta">
            <span class="badge">${count} bài học</span>
            <span class="badge">Cơ bản → Chuyên sâu</span>
            ${ready ? `<span class="badge">${st.exTotal} bài tập</span>` : '<span class="badge soon">Sắp ra mắt</span>'}
          </div>
          ${ready ? progressBar(st.pct, 'Tiến độ', `${st.done}/${st.total} bài`) : '<p class="muted" style="margin:0;font-size:14.5px">Nội dung đang được biên soạn.</p>'}
          <div class="cc-foot">
            <a class="btn ${ready ? 'btn-primary' : 'btn-outline'}" href="#/course/${c.id}">${ready ? (st.done ? 'Học tiếp' : 'Bắt đầu học') : 'Xem dàn ý'}</a>
          </div>
        </div>
      </div>`;
  }

  /* ---------- Biểu đồ minh họa trang chủ ---------- */
  const HERO_CHART = {
    seed: 11, start: 100, height: 300,
    seq: [
      { to: 106, n: 6 }, { to: 102, n: 4, mark: 'L1' }, { to: 108, n: 5, mark: 'H1' },
      { to: 103.5, n: 4, mark: 'L2' }, { to: 107, n: 3 }, { to: 101.5, n: 4, mark: 'SW' },
      { big: 4.2, mark: 'D' }, { to: 109.5, n: 3, mark: 'BR' }, { to: 107.2, n: 3, mark: 'RT' }, { to: 115, n: 6 }
    ],
    ann: [
      { type: 'line', x1: 'L1', x2: 'SW', y: 'L1.l', color: 'orange', label: 'SSL', labelPos: 'left', below: true },
      { type: 'point', at: 'SW.l', text: 'Sweep', color: 'orange' },
      { type: 'zone', x1: 'D', x2: 'end', y1: 'D-1.h', y2: 'D+1.l', color: 'blue', label: 'FVG', labelPos: 'right', labelBelow: true },
      { type: 'line', x1: 'H1', x2: 'BR', y: 'H1.h', color: 'navy', dash: false, label: 'BOS', labelPos: 'mid' }
    ]
  };

  /* ---------- Trang chủ ---------- */
  function viewHome() {
    const all = courses().map((c) => ({ c, st: courseStats(c.id) }));
    const sumDone = all.reduce((s, x) => s + x.st.done, 0), sumTotal = all.reduce((s, x) => s + x.st.total, 0);
    const pctAll = sumTotal ? Math.round((sumDone / sumTotal) * 100) : 0;
    const cur = all.find((x) => x.st.done > 0 && x.st.done < x.st.total) || all[0];
    const totalLessons = courses().reduce((s, c) => s + (lessonsOf(c.id).length || c.outline.length), 0);
    const totalEx = courses().reduce((s, c) => s + courseStats(c.id).exTotal, 0);
    return `
      <section class="hero">
        <div class="container hero-inner">
          <div>
            <h1>Học trading bài bản.<br><span>Thực chiến</span> trên biểu đồ.</h1>
            <p class="lead">Lộ trình từ cơ bản đến nâng cao với 4 phương pháp kinh điển: Price Action – Elliott, VSA, Wyckoff và ICT – SMC. Mỗi bài học gồm lý thuyết, vận dụng, ví dụ trực quan và bài tập.</p>
            <div class="hero-actions">
              <a class="btn btn-light" href="#/course/${cur.c.id}">${cur.st.done ? 'Học tiếp: ' + cur.c.title : 'Bắt đầu học ngay'}</a>
              <a class="btn btn-outline" href="#/courses">Xem tất cả khóa học</a>
            </div>
          </div>
          <div class="hero-visual">${chartBlock(HERO_CHART)}</div>
        </div>
      </section>
      <div class="container">
        <div class="stats">
          <div class="stat"><b>4</b><span>Khóa học chuyên sâu</span></div>
          <div class="stat"><b>${totalLessons}</b><span>Bài học theo lộ trình</span></div>
          <div class="stat"><b>${totalEx}</b><span>Bài tập thực hành</span></div>
          <div class="stat"><b>${pctAll}%</b><span>Tiến độ học của bạn</span></div>
        </div>

        <section class="section" id="courses">
          <div class="section-head">
            <div><h2>Khóa học</h2><p>Chọn phương pháp bạn muốn làm chủ</p></div>
          </div>
          <div class="course-grid">${courses().map(courseCard).join('')}</div>
        </section>

        <section class="section">
          <div class="section-head">
            <div><h2>Mỗi bài học gồm 4 phần</h2><p>Cấu trúc thống nhất giúp bạn học – hiểu – làm được</p></div>
          </div>
          <div class="structure">
            <div class="s-item"><div class="s-num">1</div><h4>Kiến thức lý thuyết</h4><p>Định nghĩa, bản chất và quy tắc nhận diện, trình bày ngắn gọn, dễ nhớ.</p></div>
            <div class="s-item"><div class="s-num">2</div><h4>Vận dụng vào trading</h4><p>Cách dùng kiến thức để ra quyết định: khi nào vào, đặt SL/TP ở đâu.</p></div>
            <div class="s-item"><div class="s-num">3</div><h4>Ví dụ minh họa</h4><p>Biểu đồ trực quan được đánh dấu rõ ràng, phân tích từng bước.</p></div>
            <div class="s-item"><div class="s-num">4</div><h4>Bài tập</h4><p>Nhiều câu hỏi từ dễ đến khó, có đáp án và giải thích chi tiết.</p></div>
          </div>
        </section>
      </div>`;
  }

  function viewCourses() {
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Trang chủ</a> / Khóa học</div>
          <h1>Tất cả khóa học</h1>
          <p>4 phương pháp phân tích được sắp xếp thành lộ trình rõ ràng, từ dễ đến khó, từ cơ bản đến nâng cao.</p>
        </div>
      </section>
      <div class="container section"><div class="course-grid">${courses().map(courseCard).join('')}</div></div>`;
  }

  /* ---------- Trang khóa học ---------- */
  function viewCourse(cid) {
    const c = course(cid);
    if (!c) return viewNotFound();
    const ls = lessonsOf(cid);
    const st = courseStats(cid);

    let body;
    if (!ls.length) {
      body = `<div class="empty">
          <h3>Khóa học đang được biên soạn</h3>
          <p>Dưới đây là dàn ý dự kiến. Nội dung chi tiết sẽ sớm được cập nhật.</p>
          <ol class="outline-list">${c.outline.map((t) => `<li>${t}</li>`).join('')}</ol>
        </div>`;
    } else {
      body = [1, 2, 3, 4].map((lv) => {
        const items = ls.map((l, i) => ({ l, i })).filter((x) => x.l.level === lv);
        if (!items.length) return '';
        return `<div class="level-group">
            <h3>${levelBadge(lv)} Cấp độ ${LV[lv]}</h3>
            <div class="lesson-list">
              ${items.map(({ l, i }) => {
                const ex = lessonEx(cid, l);
                const done = isDone(cid, l.id);
                return `<a class="lesson-row ${done ? 'done' : ''}" href="#/lesson/${cid}/${l.id}/theory">
                  <div class="lr-num">${done ? '✓' : i + 1}</div>
                  <div class="lr-main"><h4>Bài ${i + 1}: ${l.title}</h4><p>${l.summary}</p></div>
                  <div class="lr-side">
                    <span class="badge">${l.duration}</span>
                    <span class="badge ${ex.answered === ex.total && ex.total ? 'done' : ''}">${ex.right}/${ex.total} bài tập</span>
                    <span class="lr-arrow">›</span>
                  </div>
                </a>`;
              }).join('')}
            </div>
          </div>`;
      }).join('');
    }

    const next = ls.find((l) => !isDone(cid, l.id)) || ls[0];
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Trang chủ</a> / <a href="#/courses">Khóa học</a> / ${c.title}</div>
          <h1>${c.title}</h1>
          <p>${c.desc}</p>
          <div class="banner-meta">
            <span class="badge">${ls.length || c.outline.length} bài học</span>
            ${ls.length ? `<span class="badge">${st.exTotal} bài tập</span>` : '<span class="badge">Sắp ra mắt</span>'}
            <span class="badge">Cơ bản → Chuyên sâu</span>
          </div>
          ${ls.length ? `<div class="banner-progress">${progressBar(st.pct, 'Tiến độ khóa học', `${st.done}/${st.total} bài`)}</div>
          <div style="margin-top:18px"><a class="btn btn-light" href="#/lesson/${cid}/${next.id}/theory">${st.done ? 'Học tiếp' : 'Bắt đầu bài 1'}</a></div>` : ''}
        </div>
      </section>
      <div class="container">${body}</div>`;
  }

  /* ---------- Trang bài học ---------- */
  function viewLesson(cid, lid, tab) {
    const c = course(cid);
    const ls = lessonsOf(cid);
    const idx = ls.findIndex((l) => l.id === lid);
    if (!c || idx < 0) return viewNotFound();
    const l = ls[idx];
    if (!TABS.some((t) => t.id === tab)) tab = 'theory';
    const tIdx = TABS.findIndex((t) => t.id === tab);
    const st = courseStats(cid);

    // Sidebar
    let lastLv = 0;
    const side = ls.map((x, i) => {
      let head = '';
      if (x.level !== lastLv) { lastLv = x.level; head = `<li class="side-level">${LV[x.level]}</li>`; }
      return head + `<li><a href="#/lesson/${cid}/${x.id}/theory" class="${x.id === lid ? 'active' : ''} ${isDone(cid, x.id) ? 'done' : ''}">
        <span class="sl-num">${isDone(cid, x.id) ? '✓' : i + 1}</span><span>${x.title}</span></a></li>`;
    }).join('');

    // Nội dung tab
    let content = '';
    if (tab === 'theory') content = `<div class="panel">${l.theory}</div>`;
    if (tab === 'practice') content = `<div class="panel">${l.practice}</div>`;
    if (tab === 'examples') {
      content = `<div class="panel panel-flat-sm">
        <p class="muted" style="margin-bottom:20px">Quan sát biểu đồ, đối chiếu với chú thích và đọc phân tích từng bước bên dưới.</p>
        ${(l.examples || []).map((e, i) => `
          <div class="example">
            <div class="example-head"><h3>Ví dụ ${i + 1}: ${e.title}</h3><p>${e.desc}</p></div>
            <div class="example-body">
              ${e.chart ? chartBlock(e.chart, e.legend) : ''}
              ${e.html || ''}
              <ol class="steps example-steps">${e.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
              ${e.note ? `<div class="callout tip"><b class="c-title">Bài học rút ra</b>${e.note}</div>` : ''}
            </div>
          </div>`).join('')}
      </div>`;
    }
    if (tab === 'exercises') content = `<div class="panel panel-flat-sm" id="ex-panel">${exercisesHTML(cid, l)}</div>`;

    const prevTab = tIdx > 0 ? TABS[tIdx - 1] : null;
    const nextTab = tIdx < TABS.length - 1 ? TABS[tIdx + 1] : null;
    const prevLesson = ls[idx - 1], nextLesson = ls[idx + 1];
    const done = isDone(cid, lid);

    return `
      <div class="container lesson-layout">
        <aside class="sidebar" id="sidebar">
          <div class="sidebar-head">
            <a href="#/course/${cid}">← ${c.title}</a>
            <h4>Nội dung khóa học</h4>
            ${progressBar(st.pct, 'Hoàn thành', `${st.done}/${st.total}`)}
            <button class="btn btn-outline sidebar-toggle" data-action="toggle-side" style="width:100%;margin-top:12px">Danh sách bài học</button>
          </div>
          <ul class="side-list">${side}</ul>
        </aside>

        <div class="lesson-main">
          <div class="lesson-head">
            <div class="crumb">${c.title} · Bài ${idx + 1}/${ls.length}</div>
            <h1>${l.title}</h1>
            <div class="lh-meta">${levelBadge(l.level)}<span class="badge">${l.duration}</span>${done ? '<span class="badge done">✓ Đã hoàn thành</span>' : ''}</div>
            ${l.goals ? `<p class="lh-goal"><b>Mục tiêu:</b> ${l.goals}</p>` : ''}
          </div>

          <nav class="tabs">
            ${TABS.map((t, i) => `<a class="tab ${t.id === tab ? 'active' : ''}" href="#/lesson/${cid}/${lid}/${t.id}">
              <span class="t-num">${i + 1}</span><span>${t.label}</span></a>`).join('')}
          </nav>

          ${content}

          <div class="lesson-nav">
            ${prevTab ? `<a class="btn btn-outline" href="#/lesson/${cid}/${lid}/${prevTab.id}">← ${prevTab.long}</a>`
              : prevLesson ? `<a class="btn btn-outline" href="#/lesson/${cid}/${prevLesson.id}/theory">← Bài trước</a>` : '<span></span>'}
            ${nextTab ? `<a class="btn btn-primary" href="#/lesson/${cid}/${lid}/${nextTab.id}">${nextTab.long} →</a>`
              : nextLesson ? `<a class="btn btn-primary" href="#/lesson/${cid}/${nextLesson.id}/theory" data-action="complete-next" data-key="${cid}/${lid}">Hoàn thành & sang bài ${idx + 2} →</a>` : ''}
          </div>

          <div class="complete-bar">
            <span>${done ? '🎉 Bạn đã hoàn thành bài học này.' : 'Đã nắm vững nội dung? Đánh dấu hoàn thành để theo dõi tiến độ.'}</span>
            <button class="btn ${done ? 'btn-ghost' : 'btn-success'}" data-action="toggle-done" data-key="${cid}/${lid}">${done ? 'Bỏ đánh dấu' : '✓ Hoàn thành bài học'}</button>
          </div>
        </div>
      </div>`;
  }

  /* ---------- Bài tập ---------- */
  function exerciseCard(cid, l, ex, i) {
    const key = cid + '/' + l.id + '/' + i;
    const a = state.ans[key];
    const answered = a !== undefined;
    const ok = answered && a === ex.answer;
    return `<div class="ex-card ${answered ? (ok ? 'correct' : 'wrong') : ''}" id="ex-${i}">
      <div class="ex-q"><span class="q-num">${i + 1}</span><div class="q-text">${ex.q}</div></div>
      ${ex.chart ? chartBlock(ex.chart, ex.legend) : ''}
      <div class="options">
        ${ex.options.map((o, j) => {
          let cls = '';
          if (answered) { if (j === ex.answer) cls = 'is-correct'; else if (j === a) cls = 'is-wrong'; }
          return `<button class="opt ${cls}" data-action="answer" data-ex="${i}" data-opt="${j}" ${answered ? 'disabled' : ''}>
            <span class="o-key">${KEYS[j]}</span><span>${o}</span></button>`;
        }).join('')}
      </div>
      ${answered ? `<div class="explain"><b>${ok ? '✅ Chính xác!' : '❌ Chưa đúng.'}</b> Đáp án: <b>${KEYS[ex.answer]}</b>. ${ex.explain}</div>` : ''}
    </div>`;
  }

  function exSummaryHTML(cid, l) {
    const s = lessonEx(cid, l);
    const pct = s.answered ? Math.round((s.right / s.answered) * 100) : 0;
    return `<div class="ex-score">
        <div><b>${s.answered}/${s.total}</b><span>Đã làm</span></div>
        <div><b style="color:var(--green)">${s.right}</b><span>Câu đúng</span></div>
        <div><b>${pct}%</b><span>Tỉ lệ chính xác</span></div>
      </div>
      <button class="btn btn-outline" data-action="reset-ex" data-lesson="${l.id}" data-course="${cid}">Làm lại từ đầu</button>`;
  }

  function exercisesHTML(cid, l) {
    const ex = l.exercises || [];
    let html = `<div class="ex-summary" id="ex-summary">${exSummaryHTML(cid, l)}</div>`;
    let lastLv = 0;
    ex.forEach((e, i) => {
      if (e.level !== lastLv) {
        lastLv = e.level;
        html += `<div class="ex-level-title">${levelBadge(e.level)} Bài tập mức ${LV[e.level]}</div>`;
      }
      html += exerciseCard(cid, l, e, i);
    });
    return html;
  }

  /* ---------- Tiến độ ---------- */
  function viewProgress() {
    const rows = courses().map((c) => {
      const st = courseStats(c.id);
      const ready = lessonsOf(c.id).length > 0;
      return `<div class="progress-card">
        <div class="pc-head"><h3>${c.title}</h3>${ready ? `<a class="btn btn-outline" href="#/course/${c.id}">Mở khóa học</a>` : '<span class="badge soon">Sắp ra mắt</span>'}</div>
        ${ready ? `${progressBar(st.pct, 'Bài học đã hoàn thành', `${st.done}/${st.total}`)}
          <div style="height:12px"></div>
          ${progressBar(st.exTotal ? Math.round((st.exAnswered / st.exTotal) * 100) : 0, 'Bài tập đã làm', `${st.exAnswered}/${st.exTotal} · đúng ${st.exRight}`)}` : '<p class="muted" style="margin:0">Chưa có nội dung.</p>'}
      </div>`;
    }).join('');
    return `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb"><a href="#/">Trang chủ</a> / Tiến độ</div>
          <h1>Tiến độ học tập</h1>
          <p>Tiến độ được lưu tự động trên trình duyệt của bạn.</p>
        </div>
      </section>
      <div class="container section">${rows}
        <div style="text-align:right"><button class="btn btn-ghost" data-action="reset-all">Xóa toàn bộ tiến độ</button></div>
      </div>`;
  }

  function viewNotFound() {
    return `<div class="container section"><div class="empty"><h3>Không tìm thấy trang</h3><p><a href="#/">Về trang chủ</a></p></div></div>`;
  }

  /* ---------- Router ---------- */
  function route() {
    const parts = (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean);
    let html, nav = 'home';
    if (!parts.length) html = viewHome();
    else if (parts[0] === 'courses') { html = viewCourses(); nav = 'courses'; }
    else if (parts[0] === 'course') { html = viewCourse(parts[1]); nav = 'courses'; }
    else if (parts[0] === 'lesson') { html = viewLesson(parts[1], parts[2], parts[3]); nav = 'courses'; }
    else if (parts[0] === 'progress') { html = viewProgress(); nav = 'progress'; }
    else html = viewNotFound();
    app.innerHTML = html;
    alignCharts(app);
    document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === nav));
    window.scrollTo(0, 0);
  }

  /* ---------- Sự kiện ---------- */
  app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const act = el.dataset.action;

    if (act === 'answer') {
      const parts = location.hash.replace(/^#\/?/, '').split('/');
      const cid = parts[1], lid = parts[2];
      const l = lessonsOf(cid).find((x) => x.id === lid);
      const i = +el.dataset.ex;
      state.ans[cid + '/' + lid + '/' + i] = +el.dataset.opt;
      save(state);
      const card = document.getElementById('ex-' + i);
      const oldWrap = card.querySelector('.chart-wrap');
      const keepScroll = oldWrap ? oldWrap.scrollLeft : null;
      card.outerHTML = exerciseCard(cid, l, l.exercises[i], i);
      const newWrap = document.querySelector('#ex-' + i + ' .chart-wrap');
      if (newWrap && keepScroll !== null) newWrap.scrollLeft = keepScroll;
      document.getElementById('ex-summary').innerHTML = exSummaryHTML(cid, l);
    }
    if (act === 'reset-ex') {
      const cid = el.dataset.course, lid = el.dataset.lesson;
      Object.keys(state.ans).forEach((k) => { if (k.indexOf(cid + '/' + lid + '/') === 0) delete state.ans[k]; });
      save(state);
      const l = lessonsOf(cid).find((x) => x.id === lid);
      document.getElementById('ex-panel').innerHTML = exercisesHTML(cid, l);
      alignCharts(document.getElementById('ex-panel'));
    }
    if (act === 'toggle-done') {
      const k = el.dataset.key;
      if (state.done[k]) delete state.done[k]; else state.done[k] = true;
      save(state);
      const y = window.scrollY; route(); window.scrollTo(0, y);
    }
    if (act === 'complete-next') {
      state.done[el.dataset.key] = true; save(state);
    }
    if (act === 'toggle-side') document.getElementById('sidebar').classList.toggle('open');
    if (act === 'reset-all') {
      if (confirm('Xóa toàn bộ tiến độ học và kết quả bài tập?')) { state = { done: {}, ans: {} }; save(state); route(); }
    }
  });

  window.addEventListener('hashchange', route);
  route();
})();
