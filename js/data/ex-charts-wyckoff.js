/* Biểu đồ nến minh họa cho bài tập — KHÓA WYCKOFF */
(function () {
  const B = XC.bars, W = XC.waves, Y = XC.wy, A = (lid, list) => XC.attach('wyckoff', lid, list);

  // Cổ phiếu (nến) so với chỉ số (đường tím)
  const rsLow = () => W([[104], [100, 4, 'Đáy 1', 1.3], [103, 3, null, 1], [100.9, 4, 'Đáy cao hơn', 0.6, 'green'], [102, 2, null, 0.6]], { volume: true,
    ann: [{ type: 'path', points: [[0, 106.5], ['P1', 101], ['P2', 104], ['P3', 98.6], ['P4', 100]], color: 'purple', dash: true },
      { type: 'label', x: 'P3', y: 98.6, dy: 16, text: 'Chỉ số: đáy mới', color: 'purple' }] });

  A('l1', [
    [4, 'Volume rất cao nhưng giá gần như không di chuyển', B({ ctx: 'down', bars: [{ d: -1, s: 'n', cl: 0.5, vol: 2.6, lab: '?', vt: 'Rất cao' }, { d: 1, s: 'n', cl: 0.5, vol: 2.4 }] })],
    [6, 'Giá vượt vùng đi ngang với volume lớn', B({ ctx: 'rangeHigh', lines: [{ y: 'res', label: 'Đỉnh vùng' }], bars: [{ d: 1, s: 'xw', of: 0.05, cl: 0.92, vol: 2.6, lab: '?', vt: 'Lớn' }] })],
    [8, 'giá đi ngang 4 tháng, volume giảm dần', W([[122], [104, 8, null, 1.5], [109, 3, null, 1.3], [103.5, 3, null, 1.0], [108.5, 3, null, 1.1], [104, 3, null, 0.7], [108.6, 3, null, 0.9], [104.4, 3, null, 0.5], [106, 2, null, 0.7]], { volume: true,
      ann: [{ type: 'vband', x1: 'P1', x2: 'end', color: 'blue', label: 'Đi ngang ~4 tháng' }] })],
    [11, 'Volume gấp 2.5 lần trung bình nhưng giá giảm rất ít', B({ ctx: 'downLong', bars: [{ d: -1, s: 'n', cl: 0.5, vol: 2.5, lab: '?', vt: '2.5x' }] })],
    [14, 'ba nhịp tăng có volume tăng dần', B({ ctx: 'none', start: 100, lines: [{ y: 102.9, label: 'Đỉnh vùng' }], bars: [{ go: -3, n: 3, vol: 0.9 }, { go: 5.4, n: 3, vol: 1.1, mark: 'U1' }, { go: -3, n: 3, vol: 0.9 }, { go: 3, n: 3, vol: 1.6, mark: 'U2' }, { go: -3, n: 3, vol: 0.9 }, { go: 3, n: 3, vol: 2.2, mark: 'U3' }],
      ann: [{ type: 'vnote', x: 'U1', text: '1' }, { type: 'vnote', x: 'U2', text: '2' }, { type: 'vnote', x: 'U3', text: '3', color: 'orange' }] })]
  ]);

  A('l2', [
    [7, 'Chỉ số giảm tạo đáy mới, nhưng cổ phiếu B', rsLow()],
    [9, 'Tin tức xấu tràn ngập', B({ ctx: 'downLong', bars: [{ d: -1, s: 'xw', cl: 0.6, vol: 3.2, lab: 'Tin xấu', labC: 'red', vt: 'Cực lớn', below: true }] })],
    [11, 'Tin xấu ra, giá giảm mạnh đầu phiên', B({ ctx: 'down', bars: [{ d: 1, s: 'xw', of: 0.82, cl: 0.95, vol: 2.4, lab: 'Tin xấu', labC: 'red', vt: 'Cao', below: true }] })],
    [13, 'giá mở gap tăng 4% nhưng đóng cửa giảm 1%', B({ ctx: 'upLong', start: 60, bars: [{ d: -1, s: 4.2, of: 0.95, cl: 0.02, shift: 3, vol: 3, lab: 'Tin tốt', labC: 'red', vt: '3x' }] })],
    [14, 'Nhịp hồi gần nhất có 4 nến tăng rộng', B({ ctx: 'downLong', bars: [{ go: 3, n: 3, vol: 0.6, mark: 'H1' }, { go: -2.5, n: 2, vol: 1 }, { d: 1, s: 'w', vol: 1.9 }, { d: 1, s: 'w', vol: 2 }, { d: 1, s: 'w', vol: 1.8 }, { d: 1, s: 'w', vol: 2.1 }],
      ann: [{ type: 'line', x1: 'H1', x2: 'end', y: 'H1.h', color: 'navy', label: 'Đỉnh nhịp hồi trước', labelPos: 'left' }, { type: 'box', x1: 'B1', x2: 'B4', label: '?', color: 'green', below: true }] })]
  ]);

  A('l3', [
    [9, 'Một vùng tích lũy không có Spring', Y('acc', { cut: 'TS', replace: { SP: { c: [102.6, 103.0, 101.0, 102.7], vol: 0.7 } }, labels: { SC: 'SC', SP: 'Test' },
      ann: [{ type: 'line', x1: 'SC', x2: 'end', y: 'SC.l', color: 'red', label: 'Đáy SC', labelPos: 'mid', below: true }] })],
    [11, 'Giá vượt nhẹ đỉnh AR trong giai đoạn B', Y('acc', { cut: 'ST', append: [{ to: 107.6, n: 3, vol: 0.9 }, { c: [107.6, 110.0, 107.4, 108.0], vol: 1.3, mark: 'UT' }, { to: 104, n: 3, vol: 0.8 }],
      labels: { SC: 'SC', AR: 'AR', ST: 'ST' }, highs: ['AR'],
      ann: [{ type: 'line', x1: 'AR', x2: 'end', y: 'AR.h', color: 'navy', label: 'Đỉnh AR', labelPos: 'right' }, { type: 'box', x1: 'UT', label: '?', color: 'orange' }] })],
    [14, 'ST trong giai đoạn B có volume bằng 90%', Y('acc', { cut: 'ST', keep: 1, replace: { ST: { to: 97.6, n: 4, vol: 2.9 } }, labels: { SC: 'SC', ST: 'ST' },
      ann: [{ type: 'vnote', x: 'SC', text: 'SC', color: 'red' }, { type: 'vnote', x: 'ST', text: '90% SC', color: 'orange' }, { type: 'line', x1: 'SC', x2: 'end', y: 'SC.l', color: 'red', label: 'Đáy SC', labelPos: 'right' }] })]
  ]);

  A('l4', [
    [6, 'xuất hiện SOW phá biên dưới', Y('dist', { cut: 'SOW', labels: { BC: 'BC', UTAD: 'UTAD', SOW: 'SOW' }, highs: ['BC', 'UTAD'], lows: ['SOW'],
      ann: [{ type: 'vnote', x: 'SOW', text: 'Lớn', color: 'red' }] })],
    [9, 'Vùng đi ngang sau xu hướng tăng, chưa có SOW', W([[90], [103, 7, null, 1.3], [99.5, 3], [104, 3], [100.5, 3], [104.2, 3], [101.5, 3], [103.5, 2]], { volume: true,
      ann: [{ type: 'seg', x1: 'P2', y1: 'P2.l', x2: 'P6', y2: 'P6.l', color: 'green', dash: true, label: 'Đáy cao dần', dy: 18 }] })],
    [13, 'Bán 50% tại LPSY 1', Y('dist', { cut: 'LPSY', append: [{ to: 98, n: 3, vol: 1.8 }, { to: 100.8, n: 3, vol: 0.5, mark: 'L2' }, { to: 100.2, n: 1, vol: 0.6 }],
      labels: { BC: 'BC', LPSY: 'LPSY 1' }, highs: ['BC', 'LPSY'],
      ann: [{ type: 'line', x1: 'AR', x2: 'end', y: 'AR.l', color: 'navy', label: 'Đáy vùng', labelPos: 'left', below: true }, { type: 'point', at: 'L2.h', text: 'LPSY 2', color: 'orange' }] })],
    [14, 'nhịp giảm gần nhất có volume thấp và giá giữ trên đáy AR', Y('dist', { cut: 'ST', append: [{ to: 102.8, n: 3, vol: 0.5, mark: 'D' }, { to: 109.4, n: 4, vol: 1.9, mark: 'U' }],
      labels: { BC: 'BC', AR: 'AR', ST: 'ST' }, highs: ['BC', 'ST'], lows: ['AR'],
      ann: [{ type: 'line', x1: 'AR', x2: 'end', y: 'AR.l', color: 'navy', label: 'Đáy AR', labelPos: 'right', below: true },
        { type: 'box', x1: 'D-2', x2: 'D', label: 'Vol thấp', color: 'green', below: true }, { type: 'box', x1: 'U-3', x2: 'U', label: 'Vol cao', color: 'blue' }] })]
  ]);

  A('l5', [
    [7, 'Giá phá hỗ trợ, đóng cửa sát đáy', B({ ctx: 'range', lines: [{ y: 'sup', label: 'Hỗ trợ', below: true }], bars: [{ to: 'sup', off: 0.3, n: 2, vol: 1 }, { d: -1, s: 'w', cl: 0.05, vol: 1.8, lab: 'Phá', labC: 'red', below: true }, { to: 'sup', off: -0.4, n: 3, vol: 0.5, mark: 'H' }],
      ann: [{ type: 'box', x1: 'H-2', x2: 'H', label: 'Hồi vol thấp', color: 'orange' }] })],
    [8, 'Spring #3: đỉnh nến 101.2, đáy 99.9', XC.add(W([[106], [101, 3, null, 1.3], [108.2, 4, 'AR', 1.2, 'blue'], [102, 4, null, 0.9], [101.0, 2, null, 0.8]], { volume: true }),
      [{ c: [101.0, 101.2, 99.9, 101.1], vol: 0.6, mark: 'SP' }, { to: 101.4, n: 2, vol: 0.7 }],
      [{ type: 'line', x1: 0, x2: 'end', y: 101, color: 'navy', label: 'Đáy vùng', labelPos: 'left', below: true }, { type: 'box', x1: 'SP', label: 'Spring #3', color: 'green', below: true },
        { type: 'trade', x1: 'SP+1', entry: 101.3, sl: 99.7, tp: 108.2 }])],
    [11, 'Nến test sau Spring có volume cao hơn Spring', B({ ctx: 'rangeLow', lines: [{ y: 'sup', label: 'Đáy vùng', below: true }], bars: [{ d: -1, s: 'w', of: 0.7, cl: 0.6, vol: 1.2, lab: 'Spring', below: true }, { go: 1, n: 1, vol: 0.8 }, { d: -1, s: 'w', cl: 0.1, vol: 1.7, lab: 'Test?', labC: 'orange', vt: 'Cao hơn' }] })],
    [13, 'Spring 48.5, test đóng 50.2', W([[54], [49.2, 4, null, 1.2], [56, 4, 'AR', 1.2, 'blue'], [49.6, 4, null, 0.9], [48.5, 1, 'Spring', 1.3, 'orange'], [50.2, 2, null, 0.8], [49.6, 1, 'Test', 0.5, 'green'], [50.2, 1, null, 0.6]], { volume: true, dec: 1,
      ann: [{ type: 'trade', x1: 'P7', entry: 50.5, sl: 48.3, tp: 56 }] })],
    [14, 'Spring #1 với volume 3x xuyên sâu 5%', Y('acc', { cut: 'SP', replace: { SP: { c: [102.6, 102.8, 95.4, 101.0], vol: 3.0, mark: 'SP' } },
      append: [{ to: 103, n: 2, vol: 0.9 }, { c: [103, 103.2, 100.4, 101.8], vol: 1.4, mark: 'T1' }, { to: 103.2, n: 2, vol: 0.8 }, { c: [102.4, 103.4, 101.2, 103.2], vol: 0.6, mark: 'T2' }],
      labels: { SC: 'SC' },
      ann: [{ type: 'box', x1: 'SP', label: 'Spring #1', color: 'orange', below: true }, { type: 'box', x1: 'T1', label: 'Test 1', color: 'blue', below: true }, { type: 'box', x1: 'T2', label: 'Test 2', color: 'blue' },
        { type: 'vnote', x: 'SP', text: '3x', color: 'orange' }, { type: 'vnote', x: 'T1', text: '1.4x' }, { type: 'vnote', x: 'T2', text: '0.6x' }] })]
  ]);

  A('l6', [
    [6, 'xuất hiện Buying Climax với volume cực lớn', B({ ctx: 'upLong', bars: [{ d: 1, s: 'xw', of: 0.1, cl: 0.6, vol: 3.2, lab: 'BC', labC: 'red', vt: 'Cực lớn' }] })],
    [8, 'LPSY: entry 101.6, SL 103.6, TP 95', W([[96], [108, 6, 'BC', 2.2, 'red'], [101, 4, 'AR', 1.3, 'blue'], [106.5, 4, null, 0.9], [99.5, 4, 'SOW', 1.8, 'red'], [101.6, 3, 'LPSY', 0.5, 'orange'], [101.3, 2, null, 0.6]], { volume: true,
      ann: [{ type: 'trade', x1: 'P5', entry: 101.6, sl: 103.6, tp: 95 }] })],
    [9, 'Giá vượt đỉnh BC với volume lớn và giữ được', Y('dist', { cut: 'BE', append: [{ c: [107.4, 110.8, 107.2, 110.4], vol: 2.4, mark: 'X' }, { to: 111.2, n: 2, vol: 0.7 }, { to: 110.4, n: 2, vol: 0.6 }, { to: 111.6, n: 2, vol: 0.8 }],
      labels: {},
      ann: [{ type: 'line', x1: 'BC', x2: 'end', y: 'BC.h', color: 'navy', label: 'Đỉnh BC', labelPos: 'left' }, { type: 'box', x1: 'X', x2: 'end', label: '?', color: 'blue' }] })],
    [13, 'Bán LPSY 101.6, SL 107.2', Y('dist', { labels: { BC: 'BC', UTAD: 'UTAD', LPSY: 'LPSY' }, highs: ['BC', 'UTAD', 'LPSY'],
      ann: [{ type: 'trade', x1: 'LPSY', entry: 101.6, sl: 107.2, tp: 94.5 }] })],
    [14, 'Giá vượt đỉnh BC lần thứ hai với volume CAO hơn', Y('dist', { cut: 'AR', append: [{ to: 107.6, n: 3, vol: 0.9 }, { c: [107.6, 110.0, 107.3, 108.0], vol: 1.3, mark: 'U1' }, { to: 103, n: 4, vol: 0.8 }, { to: 108.6, n: 4, vol: 0.9 },
      { c: [108.6, 111.4, 108.4, 111.1], vol: 2.2, mark: 'U2' }, { c: [111.1, 112.6, 110.8, 112.3], vol: 1.6, mark: 'U3' }],
      labels: {},
      ann: [{ type: 'line', x1: 'BC', x2: 'end', y: 'BC.h', color: 'navy', label: 'Đỉnh BC', labelPos: 'left' }, { type: 'box', x1: 'U1', label: 'Lần 1', color: 'orange' }, { type: 'box', x1: 'U2', label: 'Lần 2', color: 'blue', below: true }, { type: 'box', x1: 'U3', label: '?', color: 'blue' },
        { type: 'vnote', x: 'U1', text: 'Lần 1', color: 'orange' }, { type: 'vnote', x: 'U2', text: 'Cao hơn' }] })]
  ]);

  A('l7', [
    [3, 'Trong vùng đi ngang sau xu hướng tăng, nhịp giảm có volume thấp', W([[90], [104, 7, null, 1.3], [100.5, 3, null, 0.6], [104, 3, null, 1.4], [100.8, 3, null, 0.5], [104.2, 3, null, 1.5], [101, 3, null, 0.5], [103, 2, null, 0.9]], { volume: true,
      ann: [{ type: 'vband', x1: 'P1', x2: 'end', color: 'blue', label: 'Vùng đi ngang' }] })],
    [14, 'Giá đạt mục tiêu P&F thận trọng 71', B({ ctx: 'upLong', start: 57, lines: [{ y: 71.4, label: 'Mục tiêu P&F 71 · Kháng cự tuần' }], bars: [{ d: 1, s: 'xw', of: 0.1, cl: 0.5, vol: 3.2, lab: '?', vt: 'Cực cao' }] })]
  ]);

  A('l8', [
    [6, 'LPS 46,500, SL 44,800', W([[52000], [44800, 5, 'Spring', 1.5, 'orange'], [50500, 4, 'SOS', 1.8, 'green'], [46500, 3, 'LPS', 0.5, 'green'], [47000, 2, null, 0.6]], { volume: true, dec: 0,
      ann: [{ type: 'trade', x1: 'P3', entry: 46500, sl: 44800, tp: 57000, tpLabel: 'TP2' }] })],
    [7, 'giá tăng mạnh rồi xuất hiện Buying Climax', B({ ctx: 'upLong', bars: [{ d: 1, s: 'w', cl: 0.9, vol: 1.6 }, { d: 1, s: 'xw', of: 0.1, cl: 0.55, vol: 3.3, lab: 'BC', labC: 'red', vt: 'Cực lớn' }] })]
  ]);

  A('l9', [
    [4, 'Đáy giai đoạn B: ST 102.4', W([[114], [101, 5, 'SC', 2.6, 'red'], [108.5, 4, 'AR', 1.3, 'blue'], [102.4, 4, 'ST 1.0x', 1.0], [107.8, 3, null, 0.9], [103.6, 3, 'Đáy 2 · 0.7x', 0.7], [107.6, 3, null, 0.8], [104.8, 3, 'Đáy 3 · 0.45x', 0.45], [105.6, 2, null, 0.6]], { volume: true })],
    [5, 'Vào lệnh ở LPS 104.8 (không Spring)', W([[108.4], [104.8, 3, 'LPS', 0.5, 'green'], [106, 2, null, 0.8], [101.5, 4, 'Spring', 1.2, 'orange'], [103.4, 2, null, 0.8], [102.3, 2, 'Test', 0.4, 'green'], [103, 1, null, 0.6]], { volume: true,
      ann: [{ type: 'line', x1: 'P1', x2: 'end', y: 104.2, color: 'red', label: 'SL 104.2', labelPos: 'right' }] })],
    [8, 'Nhịp tăng volume thấp chỉ tới 40% vùng', W([[104], [101, 3, 'Spring', 1.4, 'orange'], [104.6, 4, null, 0.6], [101.3, 4, '?', 1.4, 'red'], [101.6, 1, null, 1]], { volume: true,
      ann: [{ type: 'zone', x1: 0, x2: 'end', y1: 101.4, y2: 110, color: 'blue', opacity: 0.06, label: 'Vùng tích lũy', labelPos: 'left', labelInside: true }] })],
    [9, 'Đáy Spring bị phá bởi nến rộng', B({ ctx: 'rangeLow', lines: [{ y: 'sup', label: 'Đáy vùng' }], bars: [{ d: -1, s: 'w', of: 0.7, cl: 0.7, vol: 1.2, lab: 'Spring', mark: 'SP', below: true }, { go: 2, n: 3, vol: 0.8 }, { go: -2.6, n: 2, vol: 1.2 }, { d: -1, s: 'xw', cl: 0.05, vol: 2.5, lab: '?', labC: 'red', vt: '2.5x', below: true }],
      ann: [{ type: 'line', x1: 'SP', x2: 'end', y: 'SP.l', color: 'orange', label: 'Đáy Spring', labelPos: 'mid', below: true }] })],
    [11, 'Tích lũy dốc xuống', XC.add(W([[115], [104, 5, 'SC', 2.4, 'red'], [110, 4, 'AR', 1.2, 'blue'], [102.5, 4, null, 0.9], [108.4, 3, null, 0.8], [101.2, 3, null, 0.8], [106.8, 3, null, 0.7], [100.8, 2, null, 0.8]], { volume: true }),
      [{ c: [100.8, 101.0, 94.4, 100.6], vol: 2.2, mark: 'SP' }, { to: 102, n: 2, vol: 0.8 }, { c: [102, 102.2, 99.0, 101.7], vol: 0.45, mark: 'T' }, { to: 102.3, n: 1, vol: 0.6 }],
      [{ type: 'seg', x1: 'P1', y1: 'P1.l', x2: 'P5', y2: 'P5.l', extendTo: 'end', color: 'navy', dash: true }, { type: 'seg', x1: 'P2', y1: 'P2.h', x2: 'P4', y2: 'P4.h', extendTo: 'end', color: 'navy', dash: true },
        { type: 'box', x1: 'SP', label: 'Spring', color: 'orange', below: true }, { type: 'box', x1: 'T', label: 'Test', color: 'green' },
        { type: 'vnote', x: 'SP', text: '2x', color: 'orange' }, { type: 'vnote', x: 'T', text: '0.5x', color: 'green' }])]
  ]);

  A('l10', [
    [2, 'Chỉ số tạo đáy thấp hơn, cổ phiếu tạo đáy cao hơn', rsLow()],
    [5, 'Chỉ số tạo đỉnh mới, cổ phiếu đang nắm giữ tạo đỉnh thấp hơn', W([[100], [106, 4, 'Đỉnh 1', 1], [102.5, 3, null, 0.9], [105, 4, 'Đỉnh thấp hơn', 0.8, 'red'], [104, 1, null, 0.8]], { volume: true,
      ann: [{ type: 'path', points: [[0, 99], ['P1', 105], ['P2', 102], ['P3', 107.2], ['P4', 106.2]], color: 'purple', dash: true },
        { type: 'label', x: 'P3', y: 107.2, dy: -8, text: 'Chỉ số: đỉnh mới', color: 'purple' }] })],
    [6, 'Vùng LPS khung tuần rộng 102 – 107', W([[106.2], [102.2, 4, 'Spring', 1.4, 'orange'], [104.5, 2, null, 0.9], [103.3, 2, 'Test', 0.4, 'green'], [104.8, 2, null, 0.8]], { volume: true,
      ann: [{ type: 'zone', x1: 0, x2: 'end', y1: 102, y2: 107, color: 'blue', opacity: 0.07, label: 'LPS khung tuần 102 – 107', labelPos: 'left', labelInside: true },
        { type: 'line', x1: 'P3', x2: 'end', y: 104.8, color: 'navy', label: 'Entry 104.8', labelPos: 'right' }] })],
    [8, 'Vào lệnh 104.8, SL 101.9', W([[106.2], [102.2, 4, 'Spring', 1.4, 'orange'], [104.5, 2, null, 0.9], [103.3, 2, 'Test', 0.4, 'green'], [104.8, 2, null, 0.8]], { volume: true,
      ann: [{ type: 'trade', x1: 'P4', entry: 104.8, sl: 101.9, tp: 125, tpLabel: 'TP (P&F tuần) 125' }] })]
  ]);
})();
