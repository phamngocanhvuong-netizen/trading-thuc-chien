/* ==========================================================
   XC — Bộ dựng nhanh biểu đồ nến minh họa cho BÀI TẬP
   Nguyên tắc: biểu đồ chỉ minh họa ĐỀ BÀI (bối cảnh + dữ kiện),
   nhãn trung tính ("?", "Nến 1"...) để không lộ đáp án.

   XC.bars(opts)   : bối cảnh + chuỗi nến mô tả bằng hướng/biên độ/vị trí đóng cửa/volume (VSA, Wyckoff, PA)
   XC.waves(pts,o) : đường đi qua các đỉnh/đáy có nhãn (Elliott, cấu trúc, ICT)
   XC.wy(kind, o)  : cấu trúc Wyckoff mẫu (tích lũy/phân phối) với nhãn tùy chọn
   XC.attach(cid, lid, list) : gắn biểu đồ vào bài tập theo chỉ số + đoạn câu hỏi để kiểm tra
   ========================================================== */
(function () {
  const XC = (window.XC = {});
  let SEED = 7100;
  const nextSeed = () => (SEED += 37);

  /* ---------- Bối cảnh ---------- */
  function ctxSeq(ctx, p, u) {
    switch (ctx) {
      case 'up': return { seq: [{ to: p + 10 * u, n: 9, vol: 1 }], end: p + 10 * u };
      case 'upLong': return { seq: [{ to: p + 7 * u, n: 6, vol: 1.1 }, { to: p + 5 * u, n: 2, vol: 0.6 }, { to: p + 14 * u, n: 6, vol: 1.2 }], end: p + 14 * u };
      case 'down': return { seq: [{ to: p - 10 * u, n: 9, vol: 1.1 }], end: p - 10 * u };
      case 'downLong': return { seq: [{ to: p - 7 * u, n: 6, vol: 1.1 }, { to: p - 5 * u, n: 2, vol: 0.6 }, { to: p - 14 * u, n: 6, vol: 1.3 }], end: p - 14 * u };
      case 'range': return {
        seq: [{ to: p + 3 * u, n: 3, vol: 1 }, { to: p - 3 * u, n: 3, vol: 1 }, { to: p + 3 * u, n: 3, vol: 0.9 }, { to: p - 2.6 * u, n: 3, vol: 0.9 }, { to: p, n: 2, vol: 0.8 }],
        end: p, res: p + 3 * u, sup: p - 3 * u
      };
      case 'rangeHigh': return {   // đi ngang, kết thúc gần biên trên
        seq: [{ to: p + 3 * u, n: 3, vol: 1 }, { to: p - 3 * u, n: 3, vol: 1 }, { to: p + 3 * u, n: 3, vol: 0.9 }, { to: p - 2.6 * u, n: 3, vol: 0.9 }, { to: p + 2.4 * u, n: 3, vol: 0.9 }],
        end: p + 2.4 * u, res: p + 3 * u, sup: p - 3 * u
      };
      case 'rangeLow': return {
        seq: [{ to: p - 3 * u, n: 3, vol: 1 }, { to: p + 3 * u, n: 3, vol: 1 }, { to: p - 3 * u, n: 3, vol: 0.9 }, { to: p + 2.6 * u, n: 3, vol: 0.9 }, { to: p - 2.4 * u, n: 3, vol: 0.9 }],
        end: p - 2.4 * u, res: p + 3 * u, sup: p - 3 * u
      };
      default: return { seq: [], end: p };
    }
  }
  const SPREAD = { xn: 0.45, n: 0.8, m: 1.6, w: 2.8, xw: 4 };

  /* opts: { ctx, start, u, dec, height, volume, bars:[...], ann:[], res, sup, lines:[], trade, seed }
     bar: { d: 1|-1, s: 'n'|'m'|'w'|'xw'|số, cl: 0..1, vol, lab, labC, vt, below, shift }
          | { go: Δ (đơn vị u), n, vol }   | { to: 'res'|'sup'|giá, n, vol } */
  XC.bars = function (o) {
    const u = o.u || 1, p0 = o.start != null ? o.start : 100;
    const cx = ctxSeq(o.ctx || 'none', p0, u);
    const seq = cx.seq.map((s) => Object.assign({}, s));
    if (seq.length) seq[seq.length - 1].mark = 'C';
    const lv = { res: o.res != null ? o.res : cx.res, sup: o.sup != null ? o.sup : cx.sup };
    let p = cx.end;
    const ann = [];
    let bi = 0;
    (o.bars || []).forEach((b) => {
      if (b.go !== undefined || b.to !== undefined) {
        const to = b.to !== undefined ? (typeof b.to === 'number' ? b.to : lv[b.to] + (b.off || 0) * u) : p + b.go * u;
        seq.push({ to, n: b.n || 2, vol: b.vol != null ? b.vol : 0.9, v: b.v, mark: b.mark });
        p = to; return;
      }
      bi++;
      const size = (typeof b.s === 'number' ? b.s : SPREAD[b.s || 'm']) * u;
      const cl = b.cl != null ? b.cl : (b.d > 0 ? 0.85 : 0.15);
      let of;               // vị trí giá mở cửa trong nến (0 = đáy, 1 = đỉnh)
      if (b.of != null) of = b.of;
      else if (b.d > 0) of = Math.max(0.02, Math.min(cl - 0.15, 0.3));
      else of = Math.min(0.98, Math.max(cl + 0.15, 0.7));
      const base = p + (b.shift || 0) * u;
      const l = base - size * of, h = l + size, c = l + size * cl;
      const mk = b.mark || 'B' + bi;
      seq.push({ c: [base, h, l, c], vol: b.vol != null ? b.vol : 1, mark: mk });
      p = c;
      if (b.lab) ann.push({ type: 'box', x1: mk, label: b.lab, color: b.labC || 'blue', below: !!b.below });
      if (b.vt && o.volume !== false) ann.push({ type: 'vnote', x: mk, text: b.vt, color: b.labC || 'blue' });
    });
    (o.lines || []).forEach((L) => {
      const y = typeof L.y === 'number' ? L.y : lv[L.y];
      ann.unshift({ type: 'zone', x1: 0, x2: 'end', y1: y - 0.25 * u, y2: y + 0.25 * u, color: L.color || 'navy', opacity: 0.1, label: L.label, labelPos: L.pos || 'left', labelBelow: L.below });
    });
    if (o.trade) ann.push(Object.assign({ type: 'trade' }, o.trade));
    return {
      seed: o.seed || nextSeed(), start: p0, height: o.height || (o.volume === false ? 280 : 330),
      volume: o.volume !== false, volAvg: o.volume !== false, decimals: o.dec, wick: o.wick, minVol: 0.5 * u,
      seq, ann: ann.concat(o.ann || [])
    };
  };

  /* pts: [[giá đầu], [giá, số nến, nhãn, vol, màu], ...] */
  XC.waves = function (pts, o) {
    o = o || {};
    const seq = [], ann = [];
    let prev = pts[0][0];
    for (let i = 1; i < pts.length; i++) {
      const [to, n, lab, vol, colr] = pts[i];
      const mk = 'P' + i;
      seq.push({ to, n: n || 4, vol: vol != null ? vol : 1, v: o.noise, mark: mk });
      if (lab) {
        const high = to > prev;
        ann.push({ type: 'point', at: mk + (high ? '.h' : '.l'), text: lab, color: colr || o.color || 'navy' });
      }
      prev = to;
    }
    return {
      seed: o.seed || nextSeed(), start: pts[0][0], height: o.height || (o.volume ? 330 : 290),
      volume: !!o.volume, volAvg: !!o.volume, decimals: o.dec, wick: o.wick,
      minVol: o.minVol != null ? o.minVol : (Math.max.apply(null, pts.map((q) => q[0])) - Math.min.apply(null, pts.map((q) => q[0]))) * 0.03,
      seq, ann: (o.path ? [{ type: 'path', points: pts.map((q, i) => [i === 0 ? 0 : 'P' + i, q[0]]), color: 'purple', dash: true }] : []).concat(ann, o.ann || [])
    };
  };

  /* Cấu trúc Wyckoff mẫu, nhãn: { MARK: 'text' } ; cut: cắt bớt phần sau mark (để không lộ kết quả) */
  XC.wy = function (kind, o) {
    o = o || {};
    const base = kind === 'dist' ? window.WY_DIST : window.WY_ACC;
    let seq = base.seq.map((s) => Object.assign({}, s));
    if (o.cut) { const k = seq.findIndex((s) => s.mark === o.cut); if (k >= 0) seq = seq.slice(0, k + 1 + (o.keep || 0)); }
    if (o.replace) seq = seq.map((s) => (o.replace[s.mark] ? Object.assign({}, s, o.replace[s.mark]) : s));
    if (o.append) seq = seq.concat(o.append);
    const ann = [];
    Object.entries(o.labels || {}).forEach(([m, t]) => {
      ann.push({ type: 'point', at: m + (o.highs && o.highs.indexOf(m) >= 0 ? '.h' : o.lows && o.lows.indexOf(m) >= 0 ? '.l' : (kind === 'dist' ? '.h' : '.l')), text: t, color: o.color || 'navy' });
    });
    return Object.assign({}, base, { seq, height: o.height || 340, ann: ann.concat(o.ann || []) });
  };

  /* Nối thêm nến / chú thích vào một spec có sẵn */
  XC.add = function (spec, items, ann) { spec.seq = spec.seq.concat(items || []); spec.ann = (spec.ann || []).concat(ann || []); return spec; };

  /* Gắn biểu đồ: list = [[chỉ số, 'đoạn câu hỏi', spec, legend?], ...] */
  XC.attach = function (cid, lid, list) {
    const l = (window.TT_LESSONS[cid] || []).find((x) => x.id === lid);
    if (!l) { console.warn('XC: không thấy bài', cid, lid); return; }
    list.forEach(([i, frag, spec, legend]) => {
      const e = l.exercises[i];
      if (!e) { console.warn('XC: không có bài tập', cid, lid, i); return; }
      if (frag && e.q.indexOf(frag) < 0) { console.warn('XC: lệch câu hỏi', cid, lid, i, frag); return; }
      if (e.chart) { console.warn('XC: đã có biểu đồ', cid, lid, i); return; }
      e.chart = spec; e._xc = true; if (legend) e.legend = legend;
    });
  };
})();
