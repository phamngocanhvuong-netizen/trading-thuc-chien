/* Biểu đồ nến minh họa cho bài tập — KHÓA PRICE ACTION – ELLIOTT */
(function () {
  const B = XC.bars, W = XC.waves, A = (lid, list) => XC.attach('price-action-elliott', lid, list);
  const F4 = { dec: 4 };
  const fx = (o) => Object.assign({ dec: 4 }, o);
  const chan = (lo1, lo2, hi1, hi2, to) => [
    { type: 'seg', x1: lo1, y1: lo1 + '.l', x2: lo2, y2: lo2 + '.l', extendTo: to || 'end', color: 'navy', dash: true },
    { type: 'seg', x1: hi1, y1: hi1 + '.h', x2: hi2, y2: hi2 + '.h', extendTo: to || 'end', color: 'navy', dash: true }];

  A('l1', [
    [5, 'chuỗi nến tăng có thân ngắn dần', B({ ctx: 'up', volume: false, bars: [{ d: 1, s: 'w', cl: 0.92 }, { d: 1, s: 'm', of: 0.1, cl: 0.8 }, { d: 1, s: 1.4, of: 0.1, cl: 0.6 }, { d: 1, s: 1.3, of: 0.15, cl: 0.45 }, { d: 1, s: 1.2, of: 0.2, cl: 0.38 }],
      ann: [{ type: 'box', x1: 'B1', x2: 'B5', label: '?', color: 'blue' }] })],
    [6, 'Pin bar tăng xuất hiện "giữa không trung"', B({ ctx: 'downLong', volume: false, bars: [{ d: 1, s: 'w', of: 0.7, cl: 0.88, lab: 'Pin bar', below: true }] })],
    [7, 'Pin bar tăng tại hỗ trợ mạnh trên khung H4', B({ ctx: 'rangeLow', volume: false, lines: [{ y: 'sup', label: 'Hỗ trợ mạnh H4', below: true }], bars: [{ d: 1, s: 'w', of: 0.72, cl: 0.88, lab: 'Pin bar', labC: 'green' }] })],
    [11, 'Chấm điểm 5 nến tăng gần nhất', B({ ctx: 'up', volume: false, bars: [{ d: 1, s: 'm', of: 0.3, cl: 0.6 }, { d: 1, s: 'm', of: 0.3, cl: 0.55, shift: -0.5 }, { d: 1, s: 'm', of: 0.3, cl: 0.55, shift: -0.5 }, { d: 1, s: 'm', of: 0.35, cl: 0.5, shift: -0.5 }, { d: 1, s: 'm', of: 0.35, cl: 0.5, shift: -0.5 }],
      ann: [{ type: 'box', x1: 'B1', x2: 'B5', label: '5 nến gần nhất', color: 'blue' }] })],
    [12, 'Giá chạm vùng 106 ba lần', B({ ctx: 'none', start: 100, volume: false, lines: [{ y: 106, label: 'Vùng 106' }], bars: [{ go: 4.3, n: 4 }, { d: -1, s: 2.4, of: 0.25, cl: 0.1, lab: '1' }, { go: -2.5, n: 3 }, { to: 104.2, n: 3 }, { d: -1, s: 2.2, of: 0.25, cl: 0.1, lab: '2' }, { go: -2.4, n: 3 }, { to: 104.1, n: 3 }, { d: -1, s: 2.0, of: 0.25, cl: 0.1, lab: '3' }] })],
    [13, 'Năm nến giảm gần nhất: thân lớn dần', B({ ctx: 'down', volume: false, bars: [{ d: -1, s: 'm', cl: 0.1 }, { d: -1, s: 'w', cl: 0.08 }, { d: -1, s: 'xw', cl: 0.05 }, { d: 1, s: 'n', of: 0.7, cl: 0.85, lab: 'Pin bar nhỏ', labC: 'green' }] })]
  ]);

  A('l2', [
    [6, 'SL cách 30 pip, kháng cự gần nhất cách 45 pip', W([[1.1060], [1.1010, 4], [1.1057, 4, 'Kháng cự', null, 'red'], [1.1012, 4, 'Mua', null, 'green'], [1.1018, 1]], fx({
      ann: [{ type: 'line', x1: 'P2', x2: 'end', y: 1.1057, color: 'red', label: 'Kháng cự (+45 pip)', labelPos: 'right' }, { type: 'line', x1: 'P3', x2: 'end', y: 1.0982, color: 'red', label: 'SL (−30 pip)', labelPos: 'right', below: true }] }))],
    [8, 'Kháng cự lớn D1 vừa bị phá bằng một nến tăng mạnh', B({ ctx: 'rangeHigh', volume: false, lines: [{ y: 'res', label: 'Kháng cự D1' }], bars: [{ d: 1, s: 'xw', of: 0.05, cl: 0.95, lab: 'Nến phá' }] })],
    [9, 'Xu hướng D1 giảm mạnh, giá đang về một vùng hỗ trợ H1 nhỏ', W([[110], [104, 6], [105.5, 2], [101.5, 5], [102.6, 2], [100.9, 3]], {
      ann: [{ type: 'zone', x1: 'P3', x2: 'end', y1: 100.2, y2: 100.7, color: 'green', opacity: 0.15, label: 'Hỗ trợ H1 nhỏ', labelPos: 'left', labelBelow: true }, { type: 'label', x: 2, y: 111, text: 'D1: giảm mạnh', color: 'red', anchor: 'start' }] })],
    [13, 'Chấm điểm vùng cầu', B({ ctx: 'down', volume: false, bars: [{ d: -1, s: 'w', cl: 0.1 }, { d: 1, s: 'n', cl: 0.6, mark: 'Z1' }, { d: -1, s: 'n', cl: 0.4, mark: 'Z2' }, { d: 1, s: 'xw', of: 0.05, cl: 0.95 }, { d: 1, s: 'w' }, { go: 6, n: 4 }, { go: -5, n: 4 }],
      ann: [{ type: 'zone', x1: 'Z1', x2: 'end', y1: 'Z2.l', y2: 'Z1.h', color: 'green', opacity: 0.12, label: 'Vùng cầu', labelPos: 'right', labelBelow: true }] })],
    [14, 'Hỗ trợ đã bị test 3 lần', W([[113], [104.3, 5, 'Test 1'], [109.5, 3], [104.4, 3, 'Test 2'], [107.2, 2], [104.3, 3, 'Test 3'], [105.6, 2], [104.9, 2]], {
      ann: [{ type: 'zone', x1: 0, x2: 'end', y1: 103.7, y2: 104.3, color: 'navy', opacity: 0.1, label: 'Hỗ trợ', labelPos: 'left', labelBelow: true }, { type: 'label', x: 1, y: 114, text: 'Khung lớn: giảm', color: 'red', anchor: 'start' }] })]
  ]);

  A('l3', [
    [3, 'Đáy thứ 3 chạm trendline tăng', W([[100], [104, 3], [101.8, 2, '1'], [106, 3], [103.6, 2, '2'], [108, 3], [105.4, 2, '3'], [107, 2]], {
      ann: [{ type: 'seg', x1: 'P2', y1: 'P2.l', x2: 'P4', y2: 'P4.l', extendTo: 'end', color: 'blue', dash: true }] })],
    [5, 'Giá phá trendline tăng nhưng vẫn nằm trên đáy HL', W([[100], [104, 3], [102, 2], [106, 3], [104, 2, 'HL', null, 'green'], [107, 3], [104.8, 3, '?']], {
      ann: [{ type: 'seg', x1: 'P2', y1: 'P2.l', x2: 'P4', y2: 'P4.l', extendTo: 'end', color: 'blue', dash: true }, { type: 'line', x1: 'P4', x2: 'end', y: 'P4.l', color: 'green', label: 'Đáy HL', labelPos: 'right', below: true }] })],
    [8, 'Các sóng đẩy của xu hướng tăng ngày càng ngắn', W([[100], [106, 4], [103, 2], [109, 3], [106.5, 2], [110.5, 2], [108.5, 2], [111, 2]], { ann: chan('P2', 'P4', 'P1', 'P3') })],
    [11, 'nhịp đẩy mới không tới được biên trên kênh', W([[100], [105, 4], [102.5, 2], [107.5, 3], [105, 2], [108.2, 2, '?'], [107, 1]], { ann: chan('P2', 'P4', 'P1', 'P3') })],
    [12, 'Ba nhịp đẩy tăng dài lần lượt 120, 80, 50 pip', W([[1.1000], [1.1120, 5, '+120'], [1.1084, 2, '30%'], [1.1164, 4, '+80'], [1.1128, 2, '45%'], [1.1178, 3, '+50'], [1.1143, 2, '70%']], F4)],
    [13, 'Mua tại biên dưới kênh 105.9', XC.add(W([[104], [107.5, 3], [105.6, 2], [108.4, 3], [105.9, 3]], { ann: chan('P2', 'P4', 'P1', 'P3') }), [{ to: 106.1, n: 3 }],
      [{ type: 'trade', x1: 'P4', entry: 105.9, sl: 104.4, tp: 108.4 }])]
  ]);

  A('l4', [
    [7, 'Bearish Engulfing tại kháng cự. Entry 1.2500', XC.add(W([[1.2380], [1.2470, 5], [1.2440, 2], [1.2490, 3]], F4),
      [{ c: [1.2490, 1.2512, 1.2488, 1.2508] }, { c: [1.2512, 1.2530, 1.2484, 1.2486], mark: 'E' }, { to: 1.2495, n: 3 }],
      [{ type: 'zone', x1: 0, x2: 'end', y1: 1.2510, y2: 1.2530, color: 'red', opacity: 0.08, label: 'Kháng cự', labelPos: 'left' }, { type: 'box', x1: 'E-1', x2: 'E', label: 'Engulfing', color: 'red', below: true },
        { type: 'trade', x1: 'E+1', entry: 1.2500, sl: 1.2535, tp: 1.2420 }])],
    [9, 'Nến mẹ của Inside bar dài 120 pip', XC.add(W([[1.1000], [1.1150, 6]], F4), [{ c: [1.1150, 1.1240, 1.1120, 1.1225], mark: 'M' }, { c: [1.1222, 1.1232, 1.1190, 1.1205], mark: 'I' }],
      [{ type: 'box', x1: 'M', label: 'Nến mẹ 120 pip', color: 'blue', below: true }, { type: 'box', x1: 'I', label: 'Inside bar', color: 'orange' }])],
    [12, 'Three White Soldiers xuất hiện sau xu hướng giảm dài', B({ ctx: 'downLong', volume: false, lines: [{ y: 85.6, label: 'Hỗ trợ lớn', below: true }], bars: [{ d: 1, s: 'w', of: 0.05, cl: 0.92 }, { d: 1, s: 'w', of: 0.05, cl: 0.92, shift: -0.6 }, { d: 1, s: 'w', of: 0.05, cl: 0.92, shift: -0.6 }],
      ann: [{ type: 'box', x1: 'B1', x2: 'B3', label: '3 nến tăng', color: 'green' }] })],
    [13, 'Fakey tăng: nến mẹ đỉnh 103.6', XC.add(W([[100], [104.2, 4], [102.6, 2]]), [{ c: [102.6, 103.6, 102.0, 103.2], mark: 'M' }, { c: [103.1, 103.4, 102.5, 102.9] }, { c: [102.9, 103.0, 101.0, 102.8], mark: 'F' }, { to: 103.3, n: 2 }],
      [{ type: 'box', x1: 'M', label: 'Nến mẹ', color: 'blue' }, { type: 'box', x1: 'F', label: 'Fakey', color: 'green', below: true }, { type: 'line', x1: 0, x2: 'end', y: 106.3, color: 'red', label: 'Kháng cự 106.3', labelPos: 'left' },
        { type: 'trade', x1: 'F+1', entry: 103.7, sl: 100.9, tp: 106.3 }])],
    [14, 'Fakey giảm xuất hiện giữa vùng đi ngang', XC.add(B({ ctx: 'range', volume: false, lines: [{ y: 'res', label: 'Kháng cự' }, { y: 'sup', label: 'Hỗ trợ', below: true }] }),
      [{ c: [100, 100.8, 99.2, 100.5], mark: 'M' }, { c: [100.4, 100.7, 99.8, 100.1] }, { c: [100.1, 101.4, 99.9, 100.0], mark: 'F' }],
      [{ type: 'box', x1: 'M', x2: 'F', label: 'Fakey giảm', color: 'orange' }])]
  ]);

  A('l5', [
    [3, 'Sóng 1 dài 50 pip, sóng 3 dài 40 pip', W([[1.1000], [1.1050, 3, '1 (50)'], [1.1025, 2, '2'], [1.1065, 3, '3 (40)'], [1.1045, 2, '4'], [1.1105, 4, '5 (60)']], F4)],
    [4, 'đỉnh sóng 1 tại 1.1050', W([[1.0950], [1.1050, 4, '1'], [1.0990, 3, '2'], [1.1200, 5, '3'], [1.1040, 4, '4?', null, 'orange']], fx({
      ann: [{ type: 'line', x1: 'P1', x2: 'end', y: 1.1050, color: 'navy', label: 'Đỉnh sóng 1 · 1.1050', labelPos: 'mid' }] }))],
    [8, 'Bạn mua ở cuối sóng 2 (đáy 1.0920)', W([[1.0880], [1.0960, 4, '1'], [1.0920, 3, '2 · Mua'], [1.0935, 1]], fx({
      ann: [{ type: 'point', at: '0.l', text: 'Đầu sóng 1 · 1.0880', color: 'navy', dx: 40 }] }))],
    [13, 'Sóng 1: 1.1000 → 1.1100. Sóng 3 đỉnh 1.1350', W([[1.1000], [1.1100, 4, '1'], [1.1040, 3, '2'], [1.1350, 6, '3'], [1.1095, 5, '4?', null, 'orange']], fx({
      ann: [{ type: 'line', x1: 'P1', x2: 'end', y: 1.1100, color: 'navy', label: 'Đỉnh sóng 1', labelPos: 'mid' }] }))],
    [14, 'Sóng 2 là Zigzag nhanh, sâu 65%', W([[100], [110, 4, '1'], [103.5, 3, '2'], [126, 6, '3'], [122, 2], [124, 2], [120.8, 2, '4?', null, 'orange'], [122, 2]], {
      ann: [{ type: 'fib', from: 'P2.l', to: 'P3.h', x1: 'P3', levels: [0, 0.236, 0.382, 0.5] }] })]
  ]);

  A('l6', [
    [4, 'Sóng A dài 80 pip, kết thúc tại 1.1000', W([[1.1080], [1.1000, 4, 'A'], [1.1050, 3, 'B'], [1.1042, 1]], F4)],
    [8, 'giá vọt lên đỉnh mới một cách yếu ớt', W([[100], [110, 5], [106.5, 2], [108, 1], [104, 2, 'A'], [111, 4, 'B?'], [106, 2], [107, 1], [102.6, 2, '?']], {
      ann: [{ type: 'line', x1: 'P1', x2: 'end', y: 'P1.h', color: 'gray', label: 'Đỉnh cũ', labelPos: 'left' }] })],
    [11, 'Sóng A: 1.2200 → 1.2100', W([[1.2200], [1.2100, 4, 'A'], [1.2160, 3, 'B'], [1.2152, 1]], F4)],
    [13, 'Tam giác: đáy A 104.0', W([[96], [108, 5], [104, 3, 'A'], [107.2, 3, 'B'], [104.6, 2, 'C'], [106.6, 2, 'D'], [105.3, 2, 'E'], [105.6, 1]], { ann: chan('P2', 'P4', 'P3', 'P5', 'P6') })],
    [14, 'Giá chạm C = A tại 1.2060', W([[1.2250], [1.2150, 4, 'A'], [1.2210, 3, 'B'], [1.2060, 4, 'C?', null, 'orange'], [1.2068, 1]], fx({
      ann: [{ type: 'line', x1: 'P2', x2: 'end', y: 1.2060, color: 'navy', label: 'C = A · 1.2060', labelPos: 'left', below: true }, { type: 'zone', x1: 'P2', x2: 'end', y1: 1.1990, y2: 1.2004, color: 'green', opacity: 0.18, label: 'C = 1.618A · Hỗ trợ D1', labelPos: 'left', labelBelow: true }] }))]
  ]);

  A('l7', [
    [3, 'Sóng 1 từ 1.2000 lên 1.2100', W([[1.2000], [1.2100, 5, '1 · 1.2100'], [1.2072, 3, '2?', null, 'orange']], fx({ ann: [{ type: 'point', at: '0.l', text: 'Đầu sóng 1 · 1.2000', color: 'navy', dx: 50 }] }))],
    [4, 'Sóng 1 dài 100 pip, sóng 2 kết thúc tại 1.3000', W([[1.2960], [1.3060, 4, '1 (100 pip)'], [1.3000, 3, '2'], [1.3030, 2]], F4)],
    [5, 'Sóng 1 dài 60 pip. Sóng 4 kết thúc tại 1.1500', W([[1.1400], [1.1460, 4, '1 (60 pip)'], [1.1425, 3, '2'], [1.1560, 5, '3'], [1.1500, 3, '4'], [1.1518, 1]], F4)],
    [7, 'sóng A từ 1.1200 xuống 1.1100', W([[1.1200], [1.1100, 4, 'A'], [1.1160, 3, 'B'], [1.1150, 1]], F4)],
    [9, 'Mua cuối sóng 2 tại 1.0845', XC.add(W([[1.0800], [1.0895, 4, '1'], [1.0845, 3, '2']], F4), [{ to: 1.0852, n: 3 }],
      [{ type: 'trade', x1: 'P2', entry: 1.0845, sl: 1.0795, tp: 1.1000 }, { type: 'line', x1: 'P2', x2: 'end', y: 1.0940, color: 'teal', label: 'Chốt 50% · 1.0940', labelPos: 'left' }])],
    [12, 'Sóng 3 đỉnh 1.1380. Sóng 4 đáy 1.1270', W([[1.1000], [1.1100, 4, '1'], [1.1040, 3, '2'], [1.1380, 6, '3'], [1.1270, 4, '4'], [1.1290, 1]], F4)],
    [13, 'Bốn phép đo cho sóng 4', W([[1.1000], [1.1150, 4, '1'], [1.1080, 3, '2'], [1.1400, 6, '3'], [1.1300, 3, '4?', null, 'orange'], [1.1318, 1]], fx({
      ann: [{ type: 'zone', x1: 'P3', x2: 'end', y1: 1.1245, y2: 1.1255, color: 'blue', opacity: 0.2, label: 'Cụm 4 phép đo', labelPos: 'left', labelBelow: true },
        { type: 'line', x1: 'P3', x2: 'end', y: 1.1180, color: 'gray', label: 'Phép đo thứ 5', labelPos: 'left', below: true }] }))]
  ]);

  A('l8', [
    [6, 'Sóng 2 kết thúc 1.0840 với Bullish Engulfing', XC.add(W([[1.0800], [1.0900, 4, '1'], [1.0846, 3, '2']], F4), [{ c: [1.0852, 1.0854, 1.0840, 1.0842] }, { c: [1.0841, 1.0858, 1.0840, 1.0856], mark: 'E' }, { to: 1.0858, n: 2 }],
      [{ type: 'box', x1: 'E-1', x2: 'E', label: 'Engulfing', color: 'green', below: true }, { type: 'trade', x1: 'E+1', entry: 1.0850, sl: 1.0795, tp: 1.1002, tpLabel: 'TP 1.618 × sóng 1' }])],
    [7, 'Giá vừa vượt đỉnh sóng 1', W([[1.0800], [1.0900, 4, '1'], [1.0840, 3, '2 · Mua', null, 'green'], [1.0912, 3, '?', null, 'orange']], fx({
      ann: [{ type: 'line', x1: 'P1', x2: 'end', y: 1.0900, color: 'navy', label: 'Đỉnh sóng 1', labelPos: 'mid', below: true }] }))],
    [13, 'Mua 1.2550, SL 1.2490', W([[1.2600], [1.2550, 3, 'Mua 1.2550', null, 'green'], [1.2702, 6, 'Chốt 50% · 1.2702'], [1.2685, 2, 'Thoát 50% · 1.2685']], fx({
      ann: [{ type: 'line', x1: 'P1', x2: 'end', y: 1.2490, color: 'red', label: 'SL 1.2490', labelPos: 'right' }] }))],
    [14, 'Nhịp hồi lên 3 sóng chạm 61.8%', XC.add(W([[110], [100, 6], [104, 2, 'A'], [102, 2, 'B'], [106.2, 3, 'C?', null, 'orange']]), [{ c: [106.2, 106.4, 105.0, 105.1], mark: 'E' }],
      [{ type: 'fib', from: 110, to: 100, x1: 'P1', levels: [0.382, 0.5, 0.618, 0.786] }, { type: 'box', x1: 'E', label: 'Bearish Engulfing', color: 'red', below: true }])]
  ]);

  A('l9', [
    [4, 'Sóng 3 đã mở rộng (dài 2.6 lần sóng 1)', W([[1.1000], [1.1100, 3, '1'], [1.1050, 2, '2'], [1.1310, 6, '3 (2.6 × sóng 1)'], [1.1220, 3, '4'], [1.1236, 1]], F4)],
    [5, 'Sóng 1 = 300 pip, sóng 3 = 310 pip', W([[1.1000], [1.1300, 4, '1 (300)'], [1.1150, 3, '2'], [1.1460, 4, '3 (310)'], [1.1350, 3, '4'], [1.1372, 1]], F4)],
    [8, 'Ending Diagonal tăng từ 1.2000 lên 1.2240', W([[1.2000], [1.2120, 4, '1'], [1.2060, 3, '2'], [1.2190, 3, '3'], [1.2130, 2, '4'], [1.2252, 3, '5'], [1.2190, 3, '?', null, 'orange']], fx({ ann: chan('P2', 'P4', 'P1', 'P3', 'P6') }))],
    [9, 'sóng 1 = 100 pip, sóng 3 = 260 pip', W([[1.1000], [1.1100, 3, '1'], [1.1050, 2, '2'], [1.1310, 6, '3'], [1.1080, 5, '4?', null, 'orange']], fx({
      ann: [{ type: 'line', x1: 'P1', x2: 'end', y: 1.1100, color: 'navy', label: 'Đỉnh sóng 1', labelPos: 'mid' }] }))],
    [10, 'Sóng 5 có vẻ đang hình thành dưới đỉnh sóng 3', XC.add(W([[100], [105, 3, '1'], [102.5, 2, '2'], [112, 5, '3'], [108, 3, '4'], [110.5, 1], [109.4, 1], [111.3, 1, '5?', null, 'orange']]), [{ c: [111.3, 111.5, 109.9, 110.0], mark: 'E' }],
      [{ type: 'box', x1: 'E', label: 'Engulfing', color: 'red', below: true }])]
  ]);

  A('l10', [
    [5, 'Sau sóng (3), giá giảm 3 sóng (W)', W([[100], [112, 6, '(3)'], [109, 2, 'a'], [110.5, 1, 'b'], [106.5, 2, 'W'], [108, 1], [107.2, 1], [109.4, 2, '?', null, 'orange']], {
      ann: [{ type: 'line', x1: 'P1', x2: 'end', y: 112, color: 'navy', label: 'Đỉnh (3)', labelPos: 'right' }] })],
    [8, 'sóng (2) xong tại 1.0820, mua 1.0835', W([[1.0900], [1.0820, 4, '(2)?'], [1.0850, 2], [1.0812, 3, '?', null, 'red']], fx({
      ann: [{ type: 'line', x1: 'P1', x2: 'end', y: 1.0835, color: 'navy', label: 'Mua 1.0835', labelPos: 'right' }, { type: 'line', x1: 'P1', x2: 'end', y: 1.0815, color: 'red', label: 'SL 1.0815', labelPos: 'mid', below: true },
        { type: 'zone', x1: 'P1', x2: 'end', y1: 1.0787, y2: 1.0793, color: 'orange', opacity: 0.25, label: 'Thay thế: Y ≈ 1.0790', labelPos: 'left', labelBelow: true }] }))],
    [10, 'hình thành W-X-Y-X', W([[96], [110, 5, '(3)'], [104, 3, 'W'], [107, 2, 'X'], [102.5, 3, 'Y'], [105.5, 2, 'X'], [103.2, 2, '?', null, 'orange']])]
  ]);
})();
