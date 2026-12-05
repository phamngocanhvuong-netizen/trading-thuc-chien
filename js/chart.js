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
      for (let k = candles.length - added; k < candles.length; k++) {
        const j = k - (candles.length - added);
        const lv = Array.isArray(it.vol) ? (it.vol[j] != null ? it.vol[j] : it.vol[it.vol.length - 1])
          : (it.vol != null ? it.vol : lvDefault);
        candles[k].v = lv * (0.85 + 0.3 * rv());
      }
      if (it.mark) marks[it.mark] = candles.length - 1;
    }
    return { candles, marks };
  }

  function render(spec) {
    const { candles, marks } = build(spec);
    const N = candles.length;
    const W = spec.width || 800;
    const H = spec.height || 360;
    const pl = 14, pr = 58, pt = 22, pb = 22;
    const slot = (W - pl - pr) / N;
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

    const volH = spec.volume ? Math.round(H * 0.22) : 0;
    const pBot = spec.volume ? H - pb - volH - 22 : H - pb;   // đáy vùng giá
    const vTop = H - pb - volH, vBot = H - pb;                 // vùng khối lượng
    const vMax = Math.max.apply(null, candles.map((c) => c.v || 0)) || 1;
    const X = (i) => pl + slot * (xIdx(i) + 0.5);
    const Y = (v) => pt + ((hi - price(v)) / (hi - lo)) * (pBot - pt);
    const VY = (v) => vBot - (v / vMax) * (volH - 4);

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

  function legend(items) {
    if (!items || !items.length) return '';
    return '<div class="legend">' + items.map((it) =>
      `<span><i style="background:${col(it[0])}"></i>${esc(it[1])}</span>`).join('') + '</div>';
  }

  window.TTChart = { render, legend, build, COLORS };
})();
