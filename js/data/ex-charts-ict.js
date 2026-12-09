/* Biểu đồ nến minh họa cho bài tập — KHÓA ICT – SMC */
(function () {
  const B = XC.bars, W = XC.waves, A = (lid, list) => XC.attach('ict-smc', lid, list);
  const fx = (o) => Object.assign({ dec: 4 }, o || {});
  const ln = (y, label, color, extra) => Object.assign({ type: 'line', x1: 0, x2: 'end', y, color: color || 'navy', label, labelPos: 'left' }, extra || {});
  const zn = (y1, y2, label, color, extra) => Object.assign({ type: 'zone', x1: 0, x2: 'end', y1, y2, color: color || 'green', opacity: 0.14, label, labelPos: 'left', labelBelow: true }, extra || {});
  // Bullish FVG bị đóng cửa xuyên rồi giá hồi lên chạm lại từ dưới
  const ifvg = (label) => XC.add(W([[100], [104, 3]]), [{ c: [104, 104.4, 103.6, 104.2], mark: 'A1' }, { c: [104.2, 107, 104.1, 106.8] }, { c: [106.8, 107.4, 105.4, 107.1], mark: 'A3' }, { to: 106, n: 2 }, { c: [106, 106.2, 103.4, 103.6], mark: 'X' }, { to: 103, n: 1 }, { to: 104.9, n: 3, mark: 'R' }],
    [{ type: 'zone', x1: 'A1', x2: 'end', y1: 'A1.h', y2: 'A3.l', color: 'green', opacity: 0.14, label, labelPos: 'left', labelInside: true }, { type: 'box', x1: 'X', label: 'Đóng xuyên', color: 'red', below: true }, { type: 'box', x1: 'R-2', x2: 'R', label: '?', color: 'orange' }]);

  A('l1', [
    [4, 'Giá vừa phá lên trên kháng cự', B({ ctx: 'rangeHigh', volume: false, lines: [{ y: 'res', label: 'Kháng cự' }], bars: [{ d: 1, s: 'w', of: 0.1, cl: 0.85, lab: '?' }] })],
    [10, 'đỉnh 1.0860 bị phá lên 1.0868', XC.add(W([[1.0820], [1.0860, 3], [1.0832, 3], [1.0858, 3], [1.0838, 2]], fx()), [{ c: [1.0838, 1.0868, 1.0836, 1.0851], mark: 'X' }],
      [ln(1.0860, 'Đỉnh 1.0860', 'navy', { x1: 'P1' }), { type: 'box', x1: 'X', label: 'Nến H1', color: 'orange' }, { type: 'label', x: 0, y: 1.0874, text: 'Bias H4: giảm', color: 'red', anchor: 'start', dx: 4 }])],
    [11, 'đặt stop loss lệnh mua "an toàn" ngay dưới hai đáy bằng nhau', W([[104], [100, 3, 'Đáy 1'], [102.5, 2], [100, 2, 'Đáy 2'], [102, 2]], {
      ann: [ln(100, 'Equal Lows', 'navy', { x1: 'P1', labelPos: 'mid' }), ln(99.6, 'SL dự định', 'red', { x1: 'P3', labelPos: 'right', below: true })] })],
    [12, 'Giá vừa lấy BSL của đỉnh tuần trước', W([[100], [103.5, 3], [102.5, 1], [106, 3], [104.4, 2], [106.6, 2, '?', null, 'orange']], {
      ann: [{ type: 'fib', from: 100, to: 106.6, x1: 'P1', levels: [0, 0.5, 1], pd: true }, ln(106.05, 'Đỉnh tuần trước (BSL)', 'navy', { x1: 'P3', labelPos: 'right' }), zn(102.6, 103.3, 'FVG H4', 'green', { x1: 'P1' })] })]
  ]);

  A('l2', [
    [6, 'Thị trường đang trong xu hướng giảm (LH – LL)', W([[110], [104, 4, 'LL'], [107, 2, 'LH'], [101.5, 3, 'LL'], [104.5, 2, 'LH'], [99, 3, 'LL'], [100.8, 2]])],
    [12, 'Protected Low 1.0790', XC.add(W([[1.0820], [1.0790, 3, 'Protected Low'], [1.0850, 4], [1.0810, 3]], fx()), [{ c: [1.0810, 1.0812, 1.0785, 1.0798], mark: 'X' }, { to: 1.0830, n: 3 }],
      [ln(1.0790, '1.0790', 'green', { x1: 'P1', labelPos: 'right', below: true }), { type: 'box', x1: 'X', label: '?', color: 'orange', below: true }])],
    [13, 'Giá dao động 1.0800 – 1.0850 suốt 3 ngày', W([[1.0825], [1.0848, 2], [1.0803, 3], [1.0846, 3], [1.0804, 3], [1.0849, 3], [1.0806, 3], [1.0830, 2]], fx({
      ann: [ln(1.0850, '1.0850', 'red'), ln(1.0800, '1.0800', 'green', { below: true })] }))]
  ]);

  A('l3', [
    [7, 'Trên M15 xuất hiện CHoCH tăng kèm nến lực và FVG', XC.add(W([[110], [104.6, 5], [106, 2, 'LH'], [103.8, 2, 'Quét đáy nhỏ', null, 'orange']]),
      [{ c: [103.9, 106.8, 103.8, 106.6], mark: 'D' }, { c: [106.6, 107.2, 106.2, 107.0], mark: 'D2' }, { to: 106.4, n: 2 }],
      [{ type: 'line', x1: 'P2', x2: 'end', y: 'P2.h', color: 'blue', label: 'CHoCH', labelPos: 'right' }, { type: 'zone', x1: 'D', x2: 'end', y1: 'P3.h', y2: 'D2.l', color: 'green', opacity: 0.14, label: 'FVG', labelPos: 'right', labelBelow: true },
        { type: 'label', x: 0, y: 111, text: 'H4: tăng · giá ở Discount', color: 'green', anchor: 'start', dx: 4 }])],
    [12, 'giá đang ở 0.4 của nhịp', W([[100], [110, 5], [106.4, 4], [107.2, 1], [106.1, 1], [107.8, 2, 'CHoCH nội bộ', null, 'blue']], {
      ann: [{ type: 'fib', from: 100, to: 110, x1: 'P1', levels: [0, 0.5, 0.62, 0.79, 1], pd: true }] })],
    [14, 'Bạn mua sau BOS H1', XC.add(W([[100], [103, 3, 'Đỉnh'], [101.4, 2]]), [{ c: [101.4, 103.6, 101.3, 103.5], mark: 'Bk' }, { c: [103.5, 103.7, 102.5, 102.7], mark: 'F' }],
      [{ type: 'line', x1: 'P1', x2: 'end', y: 'P1.h', color: 'navy', label: 'Mức vừa phá', labelPos: 'mid' }, { type: 'box', x1: 'Bk', label: 'BOS · Mua', color: 'green' }, { type: 'box', x1: 'F', label: '?', color: 'orange', below: true }])]
  ]);

  A('l4', [
    [7, 'Giá vừa quét một đỉnh lớn của dealing range', W([[100], [108, 5, 'Đỉnh range'], [101, 4], [105, 3], [103, 2], [108.6, 3, 'Quét', null, 'orange'], [107.4, 1]], {
      ann: [{ type: 'line', x1: 'P1', x2: 'end', y: 'P1.h', color: 'navy', dash: true }, zn(103.6, 104.2, 'FVG', 'green', { x1: 'P3' })] })],
    [9, 'mua sau khi giá quét Equal Lows và có MSS tăng', XC.add(W([[104], [100, 3], [102.5, 2], [100, 2]]), [{ c: [100.2, 100.4, 99.3, 100.6], mark: 'S' }, { c: [100.6, 103.4, 100.5, 103.2], mark: 'D' }, { to: 102.6, n: 2 }],
      [{ type: 'line', x1: 'P1', x2: 'S', y: 100, color: 'navy', label: 'Equal Lows', labelPos: 'left', below: true }, { type: 'line', x1: 'P2', x2: 'end', y: 'P2.h', color: 'blue', label: 'MSS', labelPos: 'right' }, { type: 'box', x1: 'S', label: 'Quét', color: 'orange', below: true }])],
    [11, 'Giá vừa quét đáy tháng', W([[110], [100, 6, 'Đáy tháng'], [105, 4], [101, 3], [99.3, 1, 'Quét', null, 'orange'], [102.5, 2]], {
      ann: [{ type: 'line', x1: 'P1', x2: 'end', y: 'P1.l', color: 'navy', dash: true }, zn(103.6, 104.3, 'FVG', 'green', { x1: 'P2' })] })],
    [13, 'Mua tại 1.0820, SL 1.0805', XC.add(W([[1.0850], [1.0820, 4, 'Mua 1.0820', null, 'green']], fx()), [{ to: 1.0826, n: 3 }],
      [ln(1.0805, 'SL 1.0805', 'red', { x1: 'P1', labelPos: 'right', below: true }), ln(1.0845, 'TP1 1.0845 · 50%', 'green', { x1: 'P1', labelPos: 'right' }), ln(1.0870, 'TP2 1.0870 · 30%', 'green', { x1: 'P1', labelPos: 'right' }), ln(1.0905, 'TP3 1.0905 · 20%', 'green', { x1: 'P1', labelPos: 'right' })])],
    [14, 'Giá vừa chạm FVG H4 (IRL)', W([[1.0950], [1.0860, 5], [1.0880, 2], [1.0836, 3, 'Chạm FVG · MSS M15', null, 'green'], [1.0862, 3]], fx({
      ann: [zn(1.0830, 1.0845, 'FVG H4', 'green', { x1: 'P1' }), ln(1.0935, 'PDH', 'navy', { labelPos: 'right' }), ln(1.0985, 'Đỉnh tuần', 'navy', { labelPos: 'right' })] }))]
  ]);

  A('l5', [
    [7, 'Có Order Block ở mức hồi 30%', W([[100], [110, 5], [107, 2], [107.8, 1], [102.8, 4, '?', null, 'orange']], {
      ann: [{ type: 'fib', from: 100, to: 110, x1: 'P1', levels: [0, 0.3, 0.5, 0.72, 1] }, zn(106.7, 107.3, 'Order Block', 'blue', { x1: 'P1', labelPos: 'right' }), zn(102.5, 103.1, 'FVG', 'green', { x1: 'P1', labelPos: 'right' })] })],
    [8, 'Vàng tăng từ 2300 lên 2340', W([[2300], [2340, 5, '2340'], [2318, 4]], { dec: 0,
      ann: [{ type: 'point', at: '0.l', text: '2300', color: 'navy', dx: 16 }, { type: 'fib', from: 2300, to: 2340, x1: 'P1', levels: [0, 0.705, 1] }, ln(2298, 'SL 2298', 'red', { x1: 'P1', labelPos: 'left', below: true })] })],
    [11, 'Dải H4: 1.0700 → 1.0900', W([[1.0785], [1.0815, 5, '1.0815'], [1.0803, 3, '?', null, 'orange']], fx({
      ann: [{ type: 'point', at: '0.l', text: '1.0785', color: 'navy', dx: 20 }, { type: 'label', x: 0, y: 1.0822, text: 'Dải H4: 1.0700 → 1.0900', color: 'purple', anchor: 'start', dx: 4 }] }))],
    [12, 'Entry 1.0795, SL 1.0780, TP 1.0900', XC.add(W([[1.0780], [1.0830, 4], [1.0795, 3]], fx()), [{ to: 1.0800, n: 2 }],
      [{ type: 'trade', x1: 'P2', entry: 1.0795, sl: 1.0780, tp: 1.0900 }])],
    [13, 'Giá hồi lên 0.70 của dải Daily', W([[110], [96, 6], [105.8, 5, '0.70 Daily', null, 'red'], [104.4, 2, 'MSS M15', null, 'blue'], [105.2, 1]], {
      ann: [{ type: 'fib', from: 110, to: 96, x1: 'P1', levels: [0, 0.5, 0.705, 1], pd: true }] })]
  ]);

  A('l6', [
    [3, 'Nến 1 có high = 1.0850', XC.add(W([[1.0800], [1.0838, 3]], fx()), [{ c: [1.0838, 1.0850, 1.0832, 1.0846], mark: 'N1' }, { c: [1.0846, 1.0895, 1.0845, 1.0892], mark: 'N2' }, { c: [1.0892, 1.0905, 1.0880, 1.0899], mark: 'N3' }],
      [{ type: 'point', at: 'N1.l', text: 'Nến 1', color: 'navy', pos: 'below' }, { type: 'point', at: 'N2.l', text: 'Nến 2', color: 'navy', pos: 'below' }, { type: 'point', at: 'N3.h', text: 'Nến 3', color: 'navy' },
        { type: 'line', x1: 'N1', x2: 'end', y: 1.0850, color: 'gray', label: 'High nến 1', labelPos: 'right', below: true }, { type: 'line', x1: 'N1', x2: 'end', y: 1.0880, color: 'gray', label: 'Low nến 3', labelPos: 'right' }])],
    [7, 'Một Bullish FVG bị thân nến đóng cửa xuyên xuống', ifvg('Bullish FVG')],
    [9, 'FVG A nằm ở vùng Premium', XC.add(W([[100], [102, 2, 'Đỉnh'], [96.5, 3, 'Quét SSL', null, 'orange']]),
      [{ c: [96.6, 101.8, 96.5, 101.6], mark: 'D' }, { c: [101.6, 104, 101.4, 103.8], mark: 'D2' }, { to: 106, n: 3 }, { c: [106, 106.4, 105.6, 106.2], mark: 'W1' }, { c: [106.2, 106.9, 106.1, 106.8] }, { c: [106.8, 107.3, 106.6, 107.1], mark: 'W3' }, { to: 106.4, n: 2 }],
      [{ type: 'fib', from: 96.5, to: 107.3, x1: 'D', levels: [0, 0.5, 1], pd: true }, { type: 'zone', x1: 'D', x2: 'end', y1: 'P2.h', y2: 'D2.l', color: 'green', opacity: 0.16, label: 'FVG B', labelPos: 'right', labelInside: true },
        { type: 'zone', x1: 'W1', x2: 'end', y1: 'W1.h', y2: 'W3.l', color: 'orange', opacity: 0.25, label: 'FVG A', labelPos: 'right' }, { type: 'line', x1: 'P1', x2: 'D2', y: 'P1.h', color: 'navy', dash: true }])],
    [13, 'FVG H4 1.0830 – 1.0850', XC.add(W([[1.0900], [1.0880, 2], [1.0844, 4]], fx()), [{ to: 1.0850, n: 3 }],
      [zn(1.0830, 1.0850, 'FVG H4', 'green', { x1: 'P1' }), { type: 'trade', x1: 'P2', entry: 1.0844, sl: 1.0828, tp: 1.0890 }])],
    [14, 'Một nến H4 đóng cửa dưới mép dưới của Bullish FVG H4', ifvg('Bullish FVG H4')]
  ]);

  A('l7', [
    [8, 'Bearish OB từ 1.2650 đến 1.2670', XC.add(W([[1.2600], [1.2672, 4], [1.2560, 5], [1.2650, 4]], fx()), [{ to: 1.2645, n: 3 }],
      [zn(1.2650, 1.2670, 'Bearish OB', 'red', { x1: 'P1' }), { type: 'trade', x1: 'P3', entry: 1.2650, sl: 1.2680, tp: 1.2560 }])],
    [9, 'Một Order Block đã bị giá quay lại chạm 2 lần', XC.add(W([[106], [100.4, 3]]),
      [{ c: [100.4, 100.6, 99.6, 99.8], mark: 'OB' }, { c: [99.8, 104, 99.7, 103.8] }, { to: 106, n: 3 }, { to: 100.6, n: 3, mark: 'T1' }, { to: 105, n: 3 }, { to: 100.5, n: 3, mark: 'T2' }, { to: 104, n: 3 }, { to: 100.9, n: 2, mark: 'T3' }],
      [{ type: 'zone', x1: 'OB', x2: 'end', y1: 'OB.l', y2: 'OB.h', color: 'blue', opacity: 0.14, label: 'Bullish OB', labelPos: 'left', labelBelow: true },
        { type: 'point', at: 'T1.l', text: 'Lần 1', color: 'navy' }, { type: 'point', at: 'T2.l', text: 'Lần 2', color: 'navy' }, { type: 'point', at: 'T3.l', text: 'Lần 3?', color: 'orange' }])]
  ]);

  A('l8', [
    [7, 'Phiên London giá tăng quét Asian High', XC.add(W([[1.0850], [1.0862, 3], [1.0846, 3], [1.0861, 3], [1.0852, 2], [1.0872, 3, 'London quét', null, 'orange']], fx()),
      [{ c: [1.0870, 1.0871, 1.0852, 1.0853], mark: 'D' }, { c: [1.0853, 1.0856, 1.0846, 1.0848], mark: 'D2' }, { to: 1.0851, n: 2 }],
      [{ type: 'vband', x1: 0, x2: 'P4', color: 'gray', label: 'Phiên Á' }, ln(1.0863, 'Asian High', 'navy', { x2: 'P5', labelPos: 'mid' }), { type: 'line', x1: 'P4', x2: 'end', y: 'P4.l', color: 'blue', label: 'MSS', labelPos: 'right', below: true },
        { type: 'zone', x1: 'D', x2: 'end', y1: 'D2.h', y2: 'P5.l', color: 'red', opacity: 0.16, label: 'FVG', labelPos: 'right' }, { type: 'label', x: 'end', y: 1.0878, text: 'Bias ngày: giảm', color: 'red', anchor: 'end' }])],
    [12, 'Cả phiên London giá ở trên Midnight Open và tăng 40 pip', W([[1.0850], [1.0846, 2], [1.0853, 2], [1.0892, 7, '+40 pip', null, 'green']], fx({
      ann: [ln(1.0850, 'Midnight Open', 'purple', { labelPos: 'left', below: true }), { type: 'vband', x1: 'P2', x2: 'end', color: 'blue', label: 'Phiên London' }] }))]
  ]);

  A('l9', [
    [7, 'Bias Daily tăng, DOL là PDH', W([[1.0850], [1.0880, 4], [1.0865, 2], [1.0901, 4, 'Chạm PDH', null, 'orange'], [1.0894, 2]], fx({ ann: [ln(1.0900, 'PDH (DOL)', 'navy', { labelPos: 'left' })] }))],
    [11, 'Daily giảm, H4 tăng mạnh 3 nhịp', W([[100], [103, 3, 'HH'], [101.5, 2, 'HL'], [105, 3, 'HH'], [103.5, 2, 'HL'], [106.8, 3, 'HH']], {
      ann: [zn(107, 108.4, 'FVG Daily', 'red', { labelPos: 'right', labelBelow: false }), { type: 'label', x: 0, y: 108.8, text: 'Daily: giảm', color: 'red', anchor: 'start', dx: 4 }] })],
    [12, '"Nếu Daily đóng dưới 1.2620 thì hủy"', W([[1.2680], [1.2640, 4], [1.2655, 2], [1.2612, 3, 'Daily đóng 1.2612', null, 'red'], [1.2640, 3, 'MSS M15', null, 'blue']], fx({ ann: [ln(1.2620, 'Mức hủy 1.2620', 'orange', { labelPos: 'mid' })] }))],
    [13, 'Daily đi ngang trong dải 1.0750 – 1.0900', W([[1.0760], [1.0890, 6], [1.0760, 6], [1.0880, 6, 'Giá 1.0880', null, 'orange']], fx({ ann: [{ type: 'fib', from: 1.0750, to: 1.0900, x1: 0, levels: [0, 0.5, 1], pd: true }] }))]
  ]);

  A('l10', [
    [5, 'Entry 1.0800, SL 1.0780, TP 1.0860', XC.add(W([[1.0830], [1.0800, 3]], fx()), [{ to: 1.0806, n: 3 }], [{ type: 'trade', x1: 'P1', entry: 1.0800, sl: 1.0780, tp: 1.0860 }])],
    [12, 'Mua 1.0840, SL 1.0825', XC.add(W([[1.0860], [1.0840, 3, 'Mua 1.0840', null, 'green']], fx()), [{ to: 1.0870, n: 3, mark: 'T1' }, { to: 1.0862, n: 2 }, { to: 1.0880, n: 2, mark: 'T2' }],
      [ln(1.0825, 'SL 1.0825', 'red', { x1: 'P1', labelPos: 'right', below: true }), { type: 'point', at: 'T1.h', text: 'Chốt 50% · 1.0870', color: 'green' }, { type: 'point', at: 'T2.h', text: 'Thoát 50% · 1.0880', color: 'green' }])],
    [13, 'hết killzone NY AM mà giá chỉ dao động quanh điểm vào', W([[1.0860], [1.0840, 3, 'Entry · POI', null, 'green'], [1.0846, 2], [1.0838, 2], [1.0845, 2], [1.0841, 2]], fx({
      ann: [ln(1.0840, '', 'navy', { x1: 'P1' }), { type: 'vband', x1: 'P1', x2: 'end', color: 'blue', label: 'NY AM killzone (đã hết)' }] }))]
  ]);

  A('l11', [
    [4, 'Có hai OB mua trong Discount', W([[100], [95.5, 3], [104, 5, 'BOS'], [100.8, 3], [103.2, 2], [101.9, 2]], {
      ann: [zn(101.2, 101.6, 'OB-1', 'blue', { x1: 'P3', labelPos: 'right', labelBelow: false }), zn(95.4, 96.4, 'OB-2 (gốc BOS)', 'green', { x1: 'P1', labelPos: 'right' }), { type: 'line', x1: 'P3', x2: 'end', y: 'P3.l', color: 'orange', label: 'Đáy hồi chưa bị quét', labelPos: 'mid', below: true }] })],
    [7, 'ES tạo đỉnh cao hơn đỉnh hôm qua, NQ thì không', W([[100], [106, 4, 'ES: đỉnh hôm qua'], [102, 3], [107, 4, 'ES: đỉnh cao hơn', null, 'blue'], [106, 1]], {
      ann: [{ type: 'path', points: [[0, 99], ['P1', 105.5], ['P2', 101.5], ['P3', 104.6], ['P4', 104]], color: 'purple', dash: true }, { type: 'label', x: 'P3', y: 104.6, dy: 18, text: 'NQ: không vượt', color: 'purple' }] })],
    [8, 'Trendline tăng đã được chạm 4 lần', W([[100], [103, 2], [101.2, 2, '1'], [104.5, 2], [102.4, 2, '2'], [106, 2], [103.6, 2, '3'], [107.3, 2], [104.8, 2, '4'], [106, 2]], {
      ann: [{ type: 'seg', x1: 'P2', y1: 'P2.l', x2: 'P4', y2: 'P4.l', extendTo: 'end', color: 'blue', dash: true }] })],
    [9, 'Giá hồi lên Premium, có FVG-1 tại 0.55', W([[110], [96, 6], [103.7, 3, 'MSS', null, 'orange'], [102.6, 2]], {
      ann: [{ type: 'fib', from: 110, to: 96, x1: 'P1', levels: [0, 0.5, 0.55, 0.75, 1], pd: true }, zn(103.4, 104.0, 'FVG-1 (0.55)', 'orange', { x1: 'P1', labelPos: 'left' }), zn(106.2, 107.0, 'OB gốc (0.75)', 'red', { x1: 'P1', labelPos: 'left', labelBelow: false }), ln(105.1, 'Equal highs', 'navy', { x1: 'P1', labelPos: 'mid' })] })],
    [10, 'Lệnh mua của bạn tại POI dính SL đúng 2 pip', XC.add(W([[104], [100.2, 3], [102.4, 2], [100.2, 2]]), [{ c: [100.4, 100.6, 99.8, 100.3], mark: 'S' }, { to: 103.5, n: 3 }],
      [{ type: 'line', x1: 'P1', x2: 'S', y: 100.2, color: 'navy', label: 'Equal Lows', labelPos: 'left', below: true }, ln(100.0, 'SL của bạn', 'red', { x1: 'P2', labelPos: 'right', below: true })])]
  ]);

  A('l12', [
    [4, 'Đến 10:00 NY, giá đã chạm mục tiêu PDH từ lúc 09:40', W([[1.0850], [1.0870, 3], [1.0862, 2], [1.0901, 3, '09:40 chạm PDH', null, 'orange'], [1.0892, 2]], fx({
      ann: [ln(1.0900, 'PDH', 'navy'), { type: 'vband', x1: 'P3+1', x2: 'end', color: 'blue', label: '10:00' }] }))],
    [5, 'Silver Bullet mua: entry 1.0850', XC.add(W([[1.0866], [1.0850, 3]], fx()), [{ to: 1.0853, n: 3 }],
      [{ type: 'trade', x1: 'P1', entry: 1.0850, sl: 1.0838, tp: 1.0862, tpLabel: 'Thanh khoản 1.0862' }])],
    [7, 'London đã quét low phiên Á và tăng mạnh', W([[1.0850], [1.0858, 3], [1.0846, 3], [1.0838, 2, 'Quét low Á', null, 'orange'], [1.0880, 4, 'London'], [1.0866, 3, 'NY', null, 'green']], fx({
      ann: [zn(1.0862, 1.0868, 'FVG H1', 'green', { x1: 'P3', labelPos: 'left' }), ln(1.0920, 'PDH (+40 pip)', 'navy')] }))],
    [9, 'NY mở cửa, giá quét đỉnh London thêm 5 pip', XC.add(W([[1.0950], [1.0900, 4, 'London'], [1.0925, 3], [1.0905, 2], [1.0930, 2, 'NY quét +5', null, 'orange']], fx()),
      [{ c: [1.0929, 1.0930, 1.0902, 1.0904], mark: 'D' }, { c: [1.0904, 1.0910, 1.0896, 1.0899], mark: 'D2' }, { to: 1.0905, n: 2 }],
      [{ type: 'line', x1: 'P2', x2: 'end', y: 'P2.h', color: 'navy', label: 'Đỉnh London', labelPos: 'mid' }, { type: 'zone', x1: 'D', x2: 'end', y1: 'D2.h', y2: 'P4.l', color: 'red', opacity: 0.16, label: 'FVG', labelPos: 'right' }])]
  ]);
})();
