/* ==========================================================
   TTChart — Bộ vẽ biểu đồ nến minh họa (SVG, không phụ thuộc thư viện)

   spec = {
     seed: 7,            // hạt giống ngẫu nhiên (cố định => biểu đồ luôn giống nhau)
     start: 100,         // giá mở đầu
     height: 360,
     seq: [              // chuỗi chuyển động giá
       { to: 120, n: 8, mark: 'A' },   // đi tới giá 120 trong 8 nến, nến cuối đặt tên 'A'
       { big: 6, mark: 'D' },          // 1 nến lực (displacement) +6
       { c: [o,h,l,c] },               // 1 nến tự định nghĩa
       { to: 110, n: 6, v: 1.2 }       // v = độ nhiễu
     ],
     ann: [ ...chú thích... ]
   }

   Tham chiếu vị trí:  x: số thứ tự nến | 'A' | 'A+2' | 'end'
                       y: số giá | 'A.h' (đỉnh nến A) | 'A.l' | 'A.o' | 'A.c' | 'A+1.l'
   ========================================================== */
(function () {
  const COLORS = {
    blue: '#2F6FE4', navy: '#0B3B8C', green: '#12A150', red: '#DC2E3E',
    orange: '#E8890C', purple: '#7C3AED', gray: '#7A869E', teal: '#0E9AA7', pink: '#DB2777'
  };
  const UP = '#12A150', DOWN = '#DC2E3E';
  const col = (c) => COLORS[c] || c || COLORS.blue;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function build(spec) {
    const r = rng(spec.seed || 7);
    const rv = rng((spec.seed || 7) * 7 + 13);
    const rd = rng((spec.seed || 7) * 13 + 5);   // nhiễu delta, tách riêng để không đổi khối lượng
    const candles = [];
    const marks = {};
    let p = spec.start != null ? spec.start : 100;
    const wf = spec.wick != null ? spec.wick : 0.45;
    for (const it of spec.seq) {
      if (it.c) {
        const [o, h, l, c] = it.c;
        candles.push({ o, h, l, c }); p = c;
      } else if (it.big !== undefined) {
        const o = p, c = p + it.big, s = Math.abs(it.big);
        const h = Math.max(o, c) + s * (0.03 + 0.05 * r());
        const l = Math.min(o, c) - s * (0.03 + 0.05 * r());
        candles.push({ o, h, l, c }); p = c;
      } else {
        const n = it.n || 1, from = p, to = it.to;
        const step = (to - from) / n;
        const vol = it.v != null ? it.v : Math.max(Math.abs(step) * 0.85, spec.minVol != null ? spec.minVol : 0.5);
        for (let k = 1; k <= n; k++) {
          const target = from + step * k;
          const c = k === n ? to : target + (r() - 0.5) * vol * 2;
          const o = p;
          const body = Math.abs(c - o);
          const wk = (body * 0.4 + vol * 0.6) * wf;
          const h = Math.max(o, c) + r() * wk;
          const l = Math.min(o, c) - r() * wk;
          candles.push({ o, h, l, c }); p = c;
        }
      }
      // Khối lượng (dùng bộ ngẫu nhiên riêng để không làm thay đổi hình dạng nến)
      const added = it.c || it.big !== undefined ? 1 : (it.n || 1);
      const lvDefault = it.big !== undefined ? 1.8 : 1;
      const pick = (arr, j) => (arr[j] != null ? arr[j] : arr[arr.length - 1]);
      for (let k = candles.length - added; k < candles.length; k++) {
        const j = k - (candles.length - added);
        const lv = Array.isArray(it.vol) ? pick(it.vol, j) : (it.vol != null ? it.vol : lvDefault);
        candles[k].v = lv * (0.85 + 0.3 * rv());
        // Delta (tỉ lệ -1..1 của khối lượng): mặc định cùng chiều thân nến
        const cd = candles[k], rg = Math.max(cd.h - cd.l, 1e-9);
        const df = Array.isArray(it.d) ? pick(it.d, j) : (it.d != null ? it.d : ((cd.c - cd.o) / rg) * 0.45 + (rd() - 0.5) * 0.1);
        cd.d = df * cd.v;
      }
      if (it.mark) marks[it.mark] = candles.length - 1;
    }
    return { candles, marks };
  }

  /* ---------------- FOOTPRINT ----------------
     spec = { kind: 'footprint', seed, tick: 0.25, decimals: 2, ratio: 3, rowH: 18,
       bars: [ { o, h, l, c, v?, d?, poc?, set?: { '100.25': [bid, ask] }, rows?: [[bid, ask], ...từ đỉnh xuống], mark } ],
       ann: [ zone | line | cell | col | label | arrow ] }
     Tham chiếu: x = số | 'A' | 'A+1' | 'end';  y = số | 'A.h' | 'A.l' | 'A.o' | 'A.c' | 'A.poc' */
  function buildFP(spec) {
    const tick = spec.tick || 0.25, dec = spec.decimals != null ? spec.decimals : 2;
    const r = rng(spec.seed || 7);
    const q = (p) => Math.round(p / tick) * tick;
    const key = (p) => q(p).toFixed(dec);
    const ratio = spec.ratio || 3, minImb = spec.minImb != null ? spec.minImb : 8;
    const marks = {};
    const bars = spec.bars.map((b, bi) => {
      const n = Math.round((b.h - b.l) / tick) + 1;
      const body = q((b.o + b.c) / 2);
      const pocP = b.poc != null ? b.poc : body;
      const vol = b.v || 55 * n;
      const dfrac = b.d != null ? b.d : ((b.c - b.o) / Math.max(b.h - b.l, tick)) * 0.35;
      const sig = Math.max(tick * 1.5, (b.h - b.l) / 3);
      const lv = {};
      const prices = [];
      for (let k = 0; k < n; k++) prices.push(q(b.l + k * tick));
      const ws = prices.map((p) => Math.exp(-Math.pow((p - pocP) / sig, 2) / 2) + 0.15);
      const wsum = ws.reduce((a, w) => a + w, 0);
      prices.forEach((p, k) => {
        const tot = (vol * ws[k]) / wsum;
        const sh = Math.min(0.95, Math.max(0.05, 0.5 + dfrac / 2 + (r() - 0.5) * 0.24));
        const ask = Math.round(tot * sh);
        lv[key(p)] = [Math.max(0, Math.round(tot) - ask), ask];
      });
      if (b.rows && b.rows.length !== n) console.warn('Footprint rows', b.rows.length, '!= levels', n, 'at bar', bi);
      if (b.rows) b.rows.forEach((row, k) => { lv[key(b.h - k * tick)] = row.slice(); });
      Object.keys(b.set || {}).forEach((k) => { lv[key(parseFloat(k))] = b.set[k].slice(); });
      let bid = 0, ask = 0, pocK = null;
      prices.forEach((p) => {
        const [bv, av] = lv[key(p)]; bid += bv; ask += av;
        if (pocK === null || bv + av > lv[pocK][0] + lv[pocK][1]) pocK = key(p);
      });
      // Mất cân bằng chéo (diagonal imbalance)
      const imb = {};
      prices.forEach((p) => {
        const k = key(p), dn = lv[key(p - tick)], up = lv[key(p + tick)];
        if (dn && p - tick >= b.l - 1e-9 && lv[k][1] >= minImb && lv[k][1] >= ratio * Math.max(dn[0], 1)) imb[k] = 'ask';
        if (up && p + tick <= b.h + 1e-9 && lv[k][0] >= minImb && lv[k][0] >= ratio * Math.max(up[1], 1)) imb[k] = imb[k] ? 'both' : 'bid';
      });
      if (b.mark) marks[b.mark] = bi;
      return { o: b.o, h: b.h, l: b.l, c: b.c, lv, prices, bid, ask, delta: ask - bid, vol: bid + ask, poc: parseFloat(pocK), pocK, imb };
    });
    return { bars, marks, tick, dec, key };
  }

  function renderFootprint(spec) {
    const { bars, marks, tick, dec, key } = buildFP(spec);
    const N = bars.length;
    const W = spec.width || 800;
    const pl = 14, pr = 58, pt = 26, pb = 8;
    let hiP = -Infinity, loP = Infinity;
    bars.forEach((b) => { hiP = Math.max(hiP, b.h); loP = Math.min(loP, b.l); });
    const pad = spec.pad != null ? spec.pad : 1;
    hiP += pad * tick; loP -= pad * tick;
    const R = Math.round((hiP - loP) / tick) + 1;
    const foot = 2 * 18 + 10;
    let rh = spec.rowH || 21;
    let H = pt + R * rh + foot + pb;
    if (spec.height) { H = spec.height; rh = (H - pt - foot - pb) / R; }
    const cw = Math.min((W - pl - pr) / N, spec.maxCol || 150);   // cột tối đa 150px, phần trống để ghi chú
    const showF = spec.footer !== false;

    function xIdx(ref) {
      if (typeof ref === 'number') return ref;
      if (ref === 'end') return N - 1;
      const m = String(ref).match(/^([A-Za-z_][\w]*|\d+)([+-]\d+)?$/);
      if (!m) { console.warn('Bad x ref', ref); return 0; }
      const base = /^\d+$/.test(m[1]) ? parseInt(m[1], 10) : marks[m[1]];
      if (base === undefined) { console.warn('Unknown mark', m[1]); return 0; }
      return base + (m[2] ? parseInt(m[2], 10) : 0);
    }
    function price(ref) {
      if (typeof ref === 'number') return ref;
      const s = String(ref), dot = s.lastIndexOf('.');
      const b = bars[Math.max(0, Math.min(N - 1, xIdx(s.slice(0, dot))))];
      const v = b[s.slice(dot + 1)];
      if (typeof v !== 'number') console.warn('Bad price ref', ref);
      return v;
    }
    const XL = (i) => pl + cw * xIdx(i);              // mép trái cột
    const Y = (p) => pt + ((hiP - price(p)) / tick) * rh + rh / 2;   // tâm hàng
    const under = [], over = [], labels = [], grid = [], cells = [];
    function text(x, y, t, color, o) {
      o = o || {};
      labels.push(`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${color}" font-size="${o.size || 11.5}" font-weight="${o.weight || 700}" text-anchor="${o.anchor || 'middle'}" paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round">${esc(t)}</text>`);
    }

    // Lưới & trục giá
    const every = rh >= 14 ? 1 : 2;
    for (let k = 0; k < R; k++) {
      const p = hiP - k * tick, y = pt + k * rh + rh / 2;
      if (k % every === 0) grid.push(`<text x="${W - pr + 8}" y="${y + 3.5}" font-size="10" fill="#9AA6BC">${p.toFixed(dec)}</text>`);
      grid.push(`<line x1="${pl}" y1="${pt + k * rh}" x2="${W - pr}" y2="${pt + k * rh}" stroke="#F1F4F9" stroke-width="1"/>`);
    }
    const yF = pt + R * rh + 6;
    if (showF) {
      grid.push(`<line x1="${pl}" y1="${yF - 2}" x2="${W - pr}" y2="${yF - 2}" stroke="#E2E8F2" stroke-width="1"/>`);
      grid.push(`<text x="${W - pr + 8}" y="${yF + 13}" font-size="10.5" fill="#7A869E">Delta</text>`);
      grid.push(`<text x="${W - pr + 8}" y="${yF + 31}" font-size="10.5" fill="#7A869E">Vol</text>`);
    }

    const maxTot = Math.max(...bars.map((b) => Math.max(...b.prices.map((p) => b.lv[key(p)][0] + b.lv[key(p)][1]))), 1);
    const fs = spec.fontSize || (cw < 80 ? 10.5 : cw < 110 ? 11.5 : 12.5);
    bars.forEach((b, i) => {
      const x0 = pl + cw * i, cx = x0 + 9, c1 = x0 + 18, c2 = x0 + cw - 4, mid = (c1 + c2) / 2;
      const up = b.c >= b.o, colr = up ? UP : DOWN;
      b.prices.forEach((p) => {
        const k = key(p), [bv, av] = b.lv[k], y = Y(p), im = b.imb[k];
        const fill = im === 'ask' ? UP : im === 'bid' ? DOWN : COLORS.blue;
        const op = im && im !== 'both' ? 0.2 : 0.04 + 0.22 * ((bv + av) / maxTot);
        cells.push(`<rect x="${c1}" y="${y - rh / 2 + 0.5}" width="${c2 - c1}" height="${rh - 1}" fill="${fill}" fill-opacity="${op.toFixed(3)}"/>`);
        const bidImb = im === 'bid' || im === 'both', askImb = im === 'ask' || im === 'both';
        cells.push(`<text x="${mid - 5}" y="${y + fs * 0.36}" font-size="${fs}" text-anchor="end" fill="${bidImb ? DOWN : '#3A4660'}" font-weight="${bidImb ? 800 : 500}">${bv}</text>`);
        cells.push(`<text x="${mid}" y="${y + fs * 0.36}" font-size="${fs - 1}" text-anchor="middle" fill="#B0BACB">×</text>`);
        cells.push(`<text x="${mid + 5}" y="${y + fs * 0.36}" font-size="${fs}" text-anchor="start" fill="${askImb ? UP : '#3A4660'}" font-weight="${askImb ? 800 : 500}">${av}</text>`);
      });
      if (spec.poc !== false) {
        const y = Y(b.poc);
        cells.push(`<rect x="${c1}" y="${y - rh / 2 + 0.5}" width="${c2 - c1}" height="${rh - 1}" fill="none" stroke="${COLORS.navy}" stroke-width="1.4" rx="2"/>`);
      }
      // nến thu nhỏ bên trái cột
      const yh = Y(b.h) - rh * 0.45, yl = Y(b.l) + rh * 0.45, yo = Y(b.o), yc = Y(b.c);
      cells.push(`<line x1="${cx}" y1="${yh}" x2="${cx}" y2="${yl}" stroke="${colr}" stroke-width="1.3"/>`);
      cells.push(`<rect x="${cx - 3.5}" y="${Math.min(yo, yc)}" width="7" height="${Math.max(2, Math.abs(yo - yc))}" fill="${colr}" rx="1"/>`);
      if (showF) {
        cells.push(`<text x="${mid}" y="${yF + 13}" font-size="10.5" font-weight="700" text-anchor="middle" fill="${b.delta >= 0 ? UP : DOWN}">${b.delta > 0 ? '+' : ''}${b.delta}</text>`);
        cells.push(`<text x="${mid}" y="${yF + 31}" font-size="10.5" text-anchor="middle" fill="#3A4660">${b.vol}</text>`);
      }
    });

    (spec.ann || []).forEach((a) => {
      const c = col(a.color);
      switch (a.type) {
        case 'zone': {
          const x1 = XL(a.x1) + 14, x2 = XL(a.x2 === undefined ? 'end' : a.x2) + cw - 2;
          const ya = Y(a.y1), yb = Y(a.y2);
          const y = Math.min(ya, yb) - rh / 2, h = Math.abs(ya - yb) + rh;
          under.push(`<rect x="${x1}" y="${y}" width="${x2 - x1}" height="${h}" fill="${c}" fill-opacity="${a.opacity || 0.12}" stroke="${c}" stroke-opacity=".7" ${a.dash ? 'stroke-dasharray="4 3"' : ''} rx="2"/>`);
          if (a.label) {
            const lp = a.labelPos || 'left';
            const lx = lp === 'right' ? x2 - 4 : lp === 'mid' ? (x1 + x2) / 2 : x1 + 4;
            text(lx, a.labelBelow ? y + h + 13 : y - 4, a.label, c, { anchor: lp === 'right' ? 'end' : lp === 'mid' ? 'middle' : 'start' });
          }
          break;
        }
        case 'line': {
          const x1 = a.x1 === undefined ? pl : XL(a.x1) + 14, x2 = a.x2 === undefined ? W - pr : XL(a.x2) + cw - 2;
          const y = Y(a.y) + (a.edge === 'top' ? -rh / 2 : a.edge === 'bottom' ? rh / 2 : 0);
          over.push(`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c}" stroke-width="${a.width || 1.8}" ${a.dash === false ? '' : 'stroke-dasharray="6 4"'}/>`);
          if (a.label) {
            const lp = a.labelPos || 'right';
            const lx = lp === 'left' ? x1 + 2 : lp === 'mid' ? (x1 + x2) / 2 : x2 - 2;
            text(lx, a.below ? y + 14 : y - 5, a.label, c, { anchor: lp === 'left' ? 'start' : lp === 'mid' ? 'middle' : 'end' });
          }
          break;
        }
        case 'cell': {   // khoanh ô: { x, y, y2?, label, labelPos: right|left|above|below }
          const x1 = XL(a.x) + 16, x2 = XL(a.x) + cw - 3;
          const ya = Y(a.y), yb = Y(a.y2 === undefined ? a.y : a.y2);
          const y1 = Math.min(ya, yb) - rh / 2, y2 = Math.max(ya, yb) + rh / 2;
          over.push(`<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" fill="none" stroke="${c}" stroke-width="2" rx="3"/>`);
          if (a.label) {
            const lp = a.labelPos || 'above';
            if (lp === 'above') text((x1 + x2) / 2, y1 - 5, a.label, c);
            else if (lp === 'below') text((x1 + x2) / 2, y2 + 13, a.label, c);
            else if (lp === 'left') text(x1 - 4, (y1 + y2) / 2 + 4, a.label, c, { anchor: 'end' });
            else text(x2 + 4, (y1 + y2) / 2 + 4, a.label, c, { anchor: 'start' });
          }
          break;
        }
        case 'col': {    // khoanh cả cột nến: { x, x2?, label, below? }
          const i1 = xIdx(a.x), i2 = xIdx(a.x2 === undefined ? a.x : a.x2);
          let bh = -Infinity, bl = Infinity;
          for (let i = i1; i <= i2; i++) { bh = Math.max(bh, bars[i].h); bl = Math.min(bl, bars[i].l); }
          const x1 = pl + cw * i1 + 2, x2 = pl + cw * (i2 + 1) - 2, y1 = Y(bh) - rh / 2 - 3, y2 = Y(bl) + rh / 2 + 3;
          over.push(`<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" fill="none" stroke="${c}" stroke-width="1.8" rx="5"/>`);
          if (a.label) text((x1 + x2) / 2, a.below ? y2 + 14 : y1 - 6, a.label, c);
          break;
        }
        case 'label': {
          text(XL(a.x) + cw / 2 + (a.dx || 0), Y(a.y) + (a.dy || 0), a.text, c, { anchor: a.anchor, size: a.size });
          break;
        }
        case 'arrow': {
          const x1 = XL(a.x1) + cw / 2, y1 = Y(a.y1), x2 = XL(a.x2) + cw / 2, y2 = Y(a.y2);
          const ang = Math.atan2(y2 - y1, x2 - x1), s = 8;
          over.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2" ${a.dash ? 'stroke-dasharray="5 4"' : ''}/>` +
            `<polygon points="${x2},${y2} ${x2 - s * Math.cos(ang - 0.45)},${y2 - s * Math.sin(ang - 0.45)} ${x2 - s * Math.cos(ang + 0.45)},${y2 - s * Math.sin(ang + 0.45)}" fill="${c}"/>`);
          if (a.label) text(x1 + (a.dx || 0), y1 + (a.dy || -8), a.label, c);
          break;
        }
      }
    });

    return `<svg viewBox="0 0 ${W} ${H.toFixed(0)}" xmlns="http://www.w3.org/2000/svg" font-family="Be Vietnam Pro, Segoe UI, sans-serif" role="img">` +
      `<rect width="${W}" height="${H.toFixed(0)}" fill="#fff"/>` + grid.join('') + under.join('') + cells.join('') + over.join('') + labels.join('') + `</svg>`;
  }

  function render(spec) {
    if (spec.kind === 'footprint') return renderFootprint(spec);
    const { candles, marks } = build(spec);
    const N = candles.length;
    const W = spec.width || 800;
    const H = spec.height || 360;
    const pl = 14, pr = 58, pt = 22, pb = 22;
    const profW = spec.profile ? (W - pl - pr) * (spec.profile.width || 0.2) : 0;   // chừa chỗ cho Volume Profile
    const slot = (W - pl - pr - profW) / N;
    const bw = Math.max(2, Math.min(slot * 0.62, 16));

    function xIdx(ref) {
      if (typeof ref === 'number') return ref;
      if (ref === 'end') return N - 1;
      if (ref === 'start') return 0;
      const m = String(ref).match(/^([A-Za-z_][\w]*|\d+)([+-]\d+(?:\.\d+)?)?$/);
      if (!m) { console.warn('Bad x ref', ref); return 0; }
      const base = /^\d+$/.test(m[1]) ? parseInt(m[1], 10) : marks[m[1]];
      if (base === undefined) { console.warn('Unknown mark', m[1]); return 0; }
      return base + (m[2] ? parseFloat(m[2]) : 0);
    }
    function price(ref) {
      if (typeof ref === 'number') return ref;
      const s = String(ref);
      const dot = s.lastIndexOf('.');
      const field = s.slice(dot + 1);
      const i = Math.round(xIdx(s.slice(0, dot)));
      const c = candles[Math.max(0, Math.min(N - 1, i))];
      return c[field];
    }

    // Biên giá
    let lo = Infinity, hi = -Infinity;
    candles.forEach((c) => { lo = Math.min(lo, c.l); hi = Math.max(hi, c.h); });
    (spec.ann || []).forEach((a) => {
      ['y', 'y1', 'y2', 'entry', 'sl', 'tp'].forEach((k) => {
        if (typeof a[k] === 'number') { lo = Math.min(lo, a[k]); hi = Math.max(hi, a[k]); }
      });
    });
    const padv = (hi - lo) * 0.1 || 1;
    lo -= padv; hi += padv;

    const panel = spec.volume ? 'volume' : spec.panel;          // 'volume' | 'delta' | 'cvd'
    const volH = panel ? Math.round(H * 0.22) : 0;
    const pBot = panel ? H - pb - volH - 22 : H - pb;          // đáy vùng giá
    const vTop = H - pb - volH, vBot = H - pb;                 // vùng khối lượng / delta
    const vMax = Math.max.apply(null, candles.map((c) => c.v || 0)) || 1;
    const X = (i) => pl + slot * (xIdx(i) + 0.5);
    const Y = (v) => pt + ((hi - price(v)) / (hi - lo)) * (pBot - pt);
    const VY = (v) => vBot - (v / vMax) * (volH - 4);
    // Delta / CVD
    const dScale = spec.volScale || 1000;
    const dv = candles.map((c) => Math.round(c.d * dScale));
    const cvd = []; dv.reduce((s, v, i) => (cvd[i] = s + v), 0);
    const dser = panel === 'cvd' ? cvd : dv;
    const dHi = Math.max(0, ...dser), dLo = Math.min(0, ...dser);
    const dSpan = (dHi - dLo) || 1;
    const DY = (v) => vTop + 4 + ((dHi - v) / dSpan) * (volH - 8);

    const under = [], over = [], labels = [];

    function text(x, y, t, color, opts) {
      opts = opts || {};
      const anchor = opts.anchor || 'middle';
      const size = opts.size || 12;
      const weight = opts.weight || 700;
      labels.push(
        `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" ` +
        `paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round">${esc(t)}</text>`
      );
    }
    function arrowHead(x1, y1, x2, y2, color) {
      const ang = Math.atan2(y2 - y1, x2 - x1), s = 8;
      const p1 = [x2 - s * Math.cos(ang - 0.45), y2 - s * Math.sin(ang - 0.45)];
      const p2 = [x2 - s * Math.cos(ang + 0.45), y2 - s * Math.sin(ang + 0.45)];
      return `<polygon points="${x2},${y2} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}" fill="${color}"/>`;
    }

    (spec.ann || []).forEach((a) => {
      const c = col(a.color);
      switch (a.type) {
        case 'vband': {
          const x1 = X(a.x1) - slot / 2, x2 = X(a.x2) + slot / 2;
          under.push(`<rect x="${x1}" y="${pt - 14}" width="${x2 - x1}" height="${H - pt - pb + 14}" fill="${c}" opacity="${a.opacity || 0.07}"/>`);
          if (a.label) text((x1 + x2) / 2, pt - 2, a.label, c, { size: 11.5 });
          break;
        }
        case 'zone': {
          const x1 = X(a.x1) - slot / 2;
          const x2 = (a.x2 === undefined ? X('end') : X(a.x2)) + slot / 2;
          const ya = Y(a.y1), yb = Y(a.y2);
          const y = Math.min(ya, yb), h = Math.max(2, Math.abs(ya - yb));
          under.push(`<rect x="${x1}" y="${y}" width="${x2 - x1}" height="${h}" fill="${c}" fill-opacity="${a.opacity || 0.16}" stroke="${c}" stroke-opacity=".7" stroke-width="1" ${a.dash ? 'stroke-dasharray="4 3"' : ''} rx="2"/>`);
          if (a.label) {
            const lp = a.labelPos || 'left';
            const lx = lp === 'right' ? x2 - 4 : lp === 'mid' ? (x1 + x2) / 2 : x1 + 4;
            const anchor = lp === 'right' ? 'end' : lp === 'mid' ? 'middle' : 'start';
            const ly = a.labelBelow ? y + h + 13 : (a.labelInside ? y + 13 : y - 4);
            text(lx, ly, a.label, c, { anchor, size: 11.5 });
          }
          break;
        }
        case 'line': {
          const x1 = a.x1 === undefined ? pl : X(a.x1);
          const x2 = a.x2 === undefined ? W - pr : X(a.x2);
          const y = Y(a.y);
          over.push(`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c}" stroke-width="${a.width || 1.6}" ${a.dash === false ? '' : 'stroke-dasharray="6 4"'}/>`);
          if (a.label) {
            const lp = a.labelPos || 'right';
            const lx = lp === 'left' ? x1 + 2 : lp === 'mid' ? (x1 + x2) / 2 : x2 - 2;
            const anchor = lp === 'left' ? 'start' : lp === 'mid' ? 'middle' : 'end';
            text(lx, a.below ? y + 14 : y - 5, a.label, c, { anchor, size: 11.5 });
          }
          break;
        }
        case 'seg': {
          const x1 = X(a.x1), y1 = Y(a.y1);
          let x2 = X(a.x2), y2 = Y(a.y2);
          if (a.extendTo !== undefined) {           // kéo dài đường thẳng (trendline) tới vị trí extendTo
            const xe = X(a.extendTo);
            y2 = y1 + ((y2 - y1) * (xe - x1)) / (x2 - x1); x2 = xe;
          }
          over.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${a.width || 1.6}" ${a.dash ? 'stroke-dasharray="5 4"' : ''}/>`);
          if (a.label) {
            const lx = a.labelAtEnd ? x2 - 4 : (x1 + x2) / 2;
            const ly = a.labelAtEnd ? y2 : (y1 + y2) / 2;
            text(lx + (a.dx || 0), ly + (a.dy || -6), a.label, c, { size: 11.5, anchor: a.labelAtEnd ? 'end' : 'middle' });
          }
          break;
        }
        case 'path': {
          const pts = a.points.map((q) => `${X(q[0]).toFixed(1)},${Y(q[1]).toFixed(1)}`).join(' ');
          over.push(`<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="${a.width || 2}" stroke-linejoin="round" ${a.dash ? 'stroke-dasharray="6 4"' : ''} opacity=".85"/>`);
          break;
        }
        case 'arrow': {
          const x1 = X(a.x1), y1 = Y(a.y1), x2 = X(a.x2), y2 = Y(a.y2);
          over.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2" ${a.dash ? 'stroke-dasharray="5 4"' : ''}/>` + arrowHead(x1, y1, x2, y2, c));
          if (a.label) text(x1 + (a.dx || 0), y1 + (a.dy || (y2 > y1 ? -8 : 16)), a.label, c, { size: 11.5 });
          break;
        }
        case 'point': {
          const s = String(a.at);
          const x = X(s.slice(0, s.lastIndexOf('.'))), y = Y(a.at);
          const isHigh = a.pos ? a.pos === 'above' : /\.h$/.test(s);
          over.push(`<circle cx="${x}" cy="${y}" r="${a.r || 4}" fill="#fff" stroke="${c}" stroke-width="2.2"/>`);
          if (a.text) text(x + (a.dx || 0), isHigh ? y - 10 : y + 20, a.text, c, { size: a.size || 12 });
          break;
        }
        case 'label': {
          text(X(a.x) + (a.dx || 0), Y(a.y) + (a.dy || 0), a.text, c, { anchor: a.anchor, size: a.size || 12, weight: a.weight });
          break;
        }
        case 'box': {   // khoanh 1 hoặc nhiều nến: { x1, x2?, label, color, below? }
          const i1 = Math.round(xIdx(a.x1)), i2 = Math.round(xIdx(a.x2 === undefined ? a.x1 : a.x2));
          let bh = -Infinity, bl = Infinity;
          for (let i = i1; i <= i2; i++) { bh = Math.max(bh, candles[i].h); bl = Math.min(bl, candles[i].l); }
          const x1 = X(i1) - slot / 2 + 1, x2 = X(i2) + slot / 2 - 1;
          const y1 = Y(bh) - 5, y2 = Y(bl) + 5;
          over.push(`<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" fill="none" stroke="${c}" stroke-width="1.8" rx="5"/>`);
          if (a.label) text((x1 + x2) / 2 + (a.dx || 0), a.below ? y2 + 14 : y1 - 6, a.label, c, { size: a.size || 11.5 });
          break;
        }
        case 'vnote': { // ghi chú cột khối lượng: { x, text, color }
          if (!spec.volume) break;
          const i = Math.round(xIdx(a.x));
          const x = X(i), y = VY(candles[i].v);
          over.push(`<rect x="${x - slot / 2 + 1}" y="${y - 3}" width="${slot - 2}" height="${vBot - y + 3}" fill="none" stroke="${c}" stroke-width="1.6" rx="3"/>`);
          if (a.text) {
            // cột quá cao → đặt nhãn bên phải cột để không đè nhãn vùng giá
            if (y - 7 < vTop + 10 && !a.dx) text(x + slot / 2 + 3, y + 10, a.text, c, { size: 11, anchor: 'start' });
            else text(x + (a.dx || 0), y - 7, a.text, c, { size: 11 });
          }
          break;
        }
        case 'dnote': { // đánh dấu cột delta / điểm CVD: { x, text, color }
          if (panel !== 'delta' && panel !== 'cvd') break;
          const i = Math.round(xIdx(a.x)), x = X(i), y = DY(dser[i]);
          if (panel === 'delta') {
            const y0 = DY(0), yt = Math.min(y, y0) - 3, yb = Math.max(y, y0) + 3;
            over.push(`<rect x="${x - slot / 2 + 1}" y="${yt}" width="${slot - 2}" height="${yb - yt}" fill="none" stroke="${c}" stroke-width="1.6" rx="3"/>`);
            if (a.text) text(x + (a.dx || 0), dser[i] >= 0 ? yt - 5 : yb + 12, a.text, c, { size: 11 });
          } else {
            over.push(`<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="${c}" stroke-width="2"/>`);
            if (a.text) text(x + (a.dx || 0), y + (a.below ? 16 : -8), a.text, c, { size: 11 });
          }
          break;
        }
        case 'cseg': { // đoạn thẳng nối 2 điểm trên khung delta/CVD (phân kỳ): { x1, x2, label, color }
          if (panel !== 'delta' && panel !== 'cvd') break;
          const i1 = Math.round(xIdx(a.x1)), i2 = Math.round(xIdx(a.x2));
          const x1 = X(i1), x2 = X(i2), y1 = DY(dser[i1]), y2 = DY(dser[i2]);
          over.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.8" stroke-dasharray="5 3"/>`);
          if (a.label) text((x1 + x2) / 2 + (a.dx || 0), Math.min(y1, y2) - 6 + (a.dy || 0), a.label, c, { size: 11 });
          break;
        }
        case 'fib': {
          const pf = price(a.from), p0 = price(a.to);
          const lvp = (v) => p0 + (pf - p0) * v;
          const x1 = X(a.x1) - slot / 2, x2 = X(a.x2 === undefined ? 'end' : a.x2) + slot / 2;
          const top = Math.max(pf, p0), bot = Math.min(pf, p0), eq = lvp(0.5);
          if (a.pd) {
            under.push(`<rect x="${x1}" y="${Y(top)}" width="${x2 - x1}" height="${Y(eq) - Y(top)}" fill="${DOWN}" fill-opacity=".06"/>`);
            under.push(`<rect x="${x1}" y="${Y(eq)}" width="${x2 - x1}" height="${Y(bot) - Y(eq)}" fill="${UP}" fill-opacity=".06"/>`);
            text(x1 + 6, Y(top) + 14, 'PREMIUM (vùng bán)', DOWN, { anchor: 'start', size: 11 });
            text(x1 + 6, Y(bot) - 6, 'DISCOUNT (vùng mua)', UP, { anchor: 'start', size: 11 });
          }
          if (a.ote) {
            const ya = Y(lvp(0.62)), yb = Y(lvp(0.79));
            under.push(`<rect x="${x1}" y="${Math.min(ya, yb)}" width="${x2 - x1}" height="${Math.abs(ya - yb)}" fill="${COLORS.blue}" fill-opacity=".14"/>`);
            text((x1 + x2) / 2, (ya + yb) / 2 + 4, 'OTE 62% – 79%', COLORS.blue, { size: 11.5 });
          }
          (a.levels || [0, 0.5, 0.62, 0.705, 0.79, 1]).forEach((v) => {
            const y = Y(lvp(v));
            const strong = v === 0.5;
            over.push(`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${strong ? COLORS.navy : '#9AA6BC'}" stroke-width="${strong ? 1.4 : 1}" stroke-dasharray="${strong ? '0' : '3 3'}"/>`);
            text(x2 - 3, y - 3, v === 0.5 ? '0.5 (EQ)' : String(v), strong ? COLORS.navy : '#6B7890', { anchor: 'end', size: 10.5, weight: 600 });
          });
          break;
        }
        case 'trade': {
          const x1 = X(a.x1) - slot / 2, x2 = X(a.x2 === undefined ? 'end' : a.x2) + slot / 2;
          const ye = Y(a.entry), ys = Y(a.sl), yt = Y(a.tp);
          under.push(`<rect x="${x1}" y="${Math.min(ye, yt)}" width="${x2 - x1}" height="${Math.abs(ye - yt)}" fill="${UP}" fill-opacity=".12"/>`);
          under.push(`<rect x="${x1}" y="${Math.min(ye, ys)}" width="${x2 - x1}" height="${Math.abs(ye - ys)}" fill="${DOWN}" fill-opacity=".12"/>`);
          over.push(`<line x1="${x1}" y1="${ye}" x2="${x2}" y2="${ye}" stroke="#0B3B8C" stroke-width="1.6"/>`);
          over.push(`<line x1="${x1}" y1="${yt}" x2="${x2}" y2="${yt}" stroke="${UP}" stroke-width="1.4" stroke-dasharray="5 3"/>`);
          over.push(`<line x1="${x1}" y1="${ys}" x2="${x2}" y2="${ys}" stroke="${DOWN}" stroke-width="1.4" stroke-dasharray="5 3"/>`);
          text(x2 - 3, ye - 5, a.entryLabel || 'Entry', '#0B3B8C', { anchor: 'end', size: 11.5 });
          text(x2 - 3, yt + (yt < ye ? -5 : 14), a.tpLabel || 'TP', UP, { anchor: 'end', size: 11.5 });
          text(x2 - 3, ys + (ys > ye ? 14 : -5), a.slLabel || 'SL', DOWN, { anchor: 'end', size: 11.5 });
          break;
        }
      }
    });

    // Lưới giá
    const grid = [];
    for (let g = 0; g <= 4; g++) {
      const v = lo + ((hi - lo) * g) / 4;
      const y = pt + ((hi - v) / (hi - lo)) * (pBot - pt);
      grid.push(`<line x1="${pl}" y1="${y}" x2="${W - pr}" y2="${y}" stroke="#EEF2F8" stroke-width="1"/>`);
      grid.push(`<text x="${W - pr + 8}" y="${y + 4}" font-size="11" fill="#9AA6BC">${v.toFixed(spec.decimals != null ? spec.decimals : 1)}</text>`);
    }

    // Khung khối lượng
    if (spec.volume) {
      grid.push(`<line x1="${pl}" y1="${vTop - 6}" x2="${W - pr}" y2="${vTop - 6}" stroke="#E2E8F2" stroke-width="1"/>`);
      grid.push(`<text x="${W - pr + 8}" y="${vTop + 8}" font-size="11" fill="#9AA6BC">Volume</text>`);
      candles.forEach((c, i) => {
        const x = pl + slot * (i + 0.5), y = VY(c.v);
        grid.push(`<rect x="${x - bw / 2}" y="${y}" width="${bw}" height="${vBot - y}" fill="${c.c >= c.o ? UP : DOWN}" opacity=".45" rx="1"/>`);
      });
      if (spec.volAvg) {
        const avg = candles.reduce((s, c) => s + c.v, 0) / N;
        const ya = VY(avg);
        grid.push(`<line x1="${pl}" y1="${ya}" x2="${W - pr}" y2="${ya}" stroke="#7A869E" stroke-width="1" stroke-dasharray="4 3"/>`);
        grid.push(`<text x="${W - pr + 8}" y="${ya + 4}" font-size="10.5" fill="#7A869E">TB</text>`);
      }
    }

    // Khung Delta / CVD
    if (panel === 'delta' || panel === 'cvd') {
      const y0 = DY(0);
      grid.push(`<line x1="${pl}" y1="${vTop - 6}" x2="${W - pr}" y2="${vTop - 6}" stroke="#E2E8F2" stroke-width="1"/>`);
      grid.push(`<line x1="${pl}" y1="${y0}" x2="${W - pr}" y2="${y0}" stroke="#C9D3E3" stroke-width="1"/>`);
      grid.push(`<text x="${W - pr + 8}" y="${vTop + 8}" font-size="11" fill="#9AA6BC">${panel === 'cvd' ? 'CVD' : 'Delta'}</text>`);
      grid.push(`<text x="${W - pr + 8}" y="${y0 + 4}" font-size="10.5" fill="#9AA6BC">0</text>`);
      if (panel === 'delta') {
        dv.forEach((v, i) => {
          const x = pl + slot * (i + 0.5), y = DY(v);
          grid.push(`<rect x="${x - bw / 2}" y="${Math.min(y, y0)}" width="${bw}" height="${Math.max(1, Math.abs(y - y0))}" fill="${v >= 0 ? UP : DOWN}" opacity=".6" rx="1"/>`);
        });
      } else {
        const pts = cvd.map((v, i) => `${(pl + slot * (i + 0.5)).toFixed(1)},${DY(v).toFixed(1)}`).join(' ');
        grid.push(`<polyline points="${pts}" fill="none" stroke="${COLORS.purple}" stroke-width="2" stroke-linejoin="round"/>`);
      }
    }

    // Volume Profile (tính từ khối lượng của các nến, phân bố đều trên biên độ mỗi nến)
    if (spec.profile) {
      const pf = profileOf(candles, spec.profile, xIdx);
      const wMax = profW - 8;
      const x0 = W - pr - profW + 6;
      const bh = (pBot - pt) * (pf.step / (hi - lo));
      pf.bins.forEach((b, k) => {
        const w = (b / pf.max) * wMax;
        const yc = Y(pf.lo + pf.step * (k + 0.5));
        const inVA = k >= pf.vaL && k <= pf.vaH;
        under.push(`<rect x="${x0}" y="${yc - bh / 2 + 0.5}" width="${w}" height="${Math.max(1, bh - 1)}" fill="${k === pf.pocK ? COLORS.orange : inVA ? COLORS.blue : '#9AA6BC'}" opacity="${k === pf.pocK ? 0.6 : 0.32}"/>`);
      });
      if (pf.lines !== false) {
        const lx1 = X(pf.i1) - slot / 2, lx2 = W - pr;
        [['POC', pf.poc, COLORS.orange, false], ['VAH', pf.vah, COLORS.blue, true], ['VAL', pf.val, COLORS.blue, true]].forEach(([t, v, cc, dash]) => {
          const y = Y(v);
          over.push(`<line x1="${lx1}" y1="${y}" x2="${lx2}" y2="${y}" stroke="${cc}" stroke-width="1.4" ${dash ? 'stroke-dasharray="5 3"' : ''}/>`);
          if (pf.labels !== false) text(lx2 - 4, y - 4, pf.labels === 'name' ? t : t + ' ' + v.toFixed(spec.decimals != null ? spec.decimals : 1), cc, { anchor: 'end', size: 11 });
        });
      }
    }

    // Nến
    const cs = candles.map((c, i) => {
      const x = pl + slot * (i + 0.5);
      const color = c.c >= c.o ? UP : DOWN;
      const yo = Y(c.o), yc = Y(c.c), yh = Y(c.h), yl = Y(c.l);
      const top = Math.min(yo, yc), h = Math.max(1.2, Math.abs(yo - yc));
      return `<line x1="${x}" y1="${yh}" x2="${x}" y2="${yl}" stroke="${color}" stroke-width="1.3"/>` +
        `<rect x="${x - bw / 2}" y="${top}" width="${bw}" height="${h}" fill="${color}" rx="1"/>`;
    });

    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Be Vietnam Pro, Segoe UI, sans-serif" role="img">` +
      `<rect width="${W}" height="${H}" fill="#fff"/>` +
      grid.join('') + under.join('') + cs.join('') + over.join('') + labels.join('') +
      `</svg>`;
  }

  // Tính Volume Profile: { x1?, x2?, bins?: 24, va?: 0.7 }
  function profileOf(candles, opt, xIdx) {
    const N = candles.length;
    const i1 = opt.x1 === undefined ? 0 : Math.round(xIdx(opt.x1));
    const i2 = opt.x2 === undefined ? N - 1 : Math.round(xIdx(opt.x2));
    let lo = Infinity, hi = -Infinity;
    for (let i = i1; i <= i2; i++) { lo = Math.min(lo, candles[i].l); hi = Math.max(hi, candles[i].h); }
    const nb = opt.bins || 24, step = (hi - lo) / nb || 1;
    const bins = new Array(nb).fill(0);
    for (let i = i1; i <= i2; i++) {
      const c = candles[i], rg = Math.max(c.h - c.l, step * 0.5);
      for (let k = 0; k < nb; k++) {
        const b1 = lo + step * k, b2 = b1 + step;
        const ov = Math.min(b2, Math.max(c.h, c.l + rg)) - Math.max(b1, c.l);
        if (ov > 0) bins[k] += (c.v || 1) * (ov / rg);
      }
    }
    let pocK = 0; bins.forEach((b, k) => { if (b > bins[pocK]) pocK = k; });
    const total = bins.reduce((s, b) => s + b, 0);
    let vaL = pocK, vaH = pocK, acc = bins[pocK];
    while (acc < total * (opt.va || 0.7) && (vaL > 0 || vaH < nb - 1)) {
      const up = vaH < nb - 1 ? bins[vaH + 1] : -1, dn = vaL > 0 ? bins[vaL - 1] : -1;
      if (up >= dn) acc += bins[++vaH]; else acc += bins[--vaL];
    }
    const mid = (k) => lo + step * (k + 0.5);
    return Object.assign({}, opt, { i1, i2, lo, step, bins, max: Math.max(...bins) || 1, pocK, vaL, vaH,
      poc: mid(pocK), vah: lo + step * (vaH + 1), val: lo + step * vaL });
  }

  function legend(items) {
    if (!items || !items.length) return '';
    return '<div class="legend">' + items.map((it) =>
      `<span><i style="background:${col(it[0])}"></i>${esc(it[1])}</span>`).join('') + '</div>';
  }

  window.TTChart = { render, legend, build, buildFP, profileOf, COLORS };
})();
