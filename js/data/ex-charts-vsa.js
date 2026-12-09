/* Biểu đồ nến minh họa cho bài tập — KHÓA VSA */
(function () {
  const B = XC.bars, W = XC.waves, A = (lid, list) => XC.attach('vsa', lid, list);

  A('l1', [
    [3, 'khối lượng cực cao nhưng đóng cửa gần đáy', B({ ctx: 'up', bars: [{ d: 1, s: 'w', of: 0.1, cl: 0.2, vol: 3, lab: '?', vt: 'Cực cao' }, { go: 0, n: 1, vol: 0.8 }] })],
    [4, 'Nến giảm biên độ hẹp, khối lượng thấp hơn', B({ ctx: 'up', bars: [{ d: -1, s: 'm', vol: 1.3 }, { d: 1, s: 'm', vol: 1.2 }, { d: -1, s: 'n', cl: 0.4, vol: 0.45, lab: '?', vt: 'Thấp' }] })],
    [9, 'High 110, Low 106, Close 109', B({ ctx: 'up', start: 97.8, u: 0.9, volume: false, bars: [{ d: 1, s: 4.444, of: 0.2, cl: 0.75 }],
      ann: [{ type: 'label', x: 'B1', y: 110, dy: -8, text: 'High 110', color: 'navy' }, { type: 'label', x: 'B1', y: 106, dy: 16, text: 'Low 106', color: 'navy' }, { type: 'line', x1: 'B1', x2: 'end', y: 109, color: 'blue', label: 'Close 109', labelPos: 'right' }] })],
    [11, 'Nến tăng biên độ hẹp, volume 2.4x', B({ ctx: 'upLong', bars: [{ d: 1, s: 'n', cl: 0.3, vol: 2.4, lab: '?', vt: '2.4x' }] })],
    [12, 'Chuỗi ba nến tăng ở đỉnh', B({ ctx: 'up', bars: [{ d: 1, s: 'w', cl: 0.85, vol: 2.1, lab: '1', vt: '2.1x' }, { d: 1, s: 'n', cl: 0.3, vol: 2.4, lab: '2', vt: '2.4x' }, { d: 1, s: 'n', cl: 0.5, vol: 0.5, lab: '3', vt: '0.5x' }] })],
    [13, 'nến giảm có volume 2.6x, đóng ở 0.83', B({ ctx: 'downLong', bars: [{ d: -1, s: 'w', cl: 0.83, vol: 2.6, lab: '1', vt: '2.6x' }, { d: 1, s: 'n', cl: 0.6, vol: 0.5, lab: '2', vt: '0.5x' }] })]
  ]);

  A('l2', [
    [3, 'Volume rất lớn ở nhịp giảm nhưng giá không giảm', B({ ctx: 'down', bars: [{ d: -1, s: 'n', cl: 0.6, vol: 2.5, lab: '?', vt: 'Rất lớn' }, { d: -1, s: 'n', cl: 0.7, vol: 2.3 }] })],
    [4, 'Giá tạo đỉnh mới nhưng volume thấp hơn', W([[100], [108, 5, 'Đỉnh 1', 1.7], [104, 3, null, 0.9], [110, 4, 'Đỉnh 2', 0.7], [108.6, 2, null, 0.6]], { volume: true,
      ann: [{ type: 'vnote', x: 'P1', text: 'Cao', color: 'blue' }, { type: 'vnote', x: 'P3', text: 'Thấp hơn', color: 'orange' }] })],
    [7, 'Bối cảnh nền đang yếu kém', B({ ctx: 'up', bars: [{ d: 1, s: 'w', of: 0.1, cl: 0.15, vol: 3, lab: 'Nền yếu', labC: 'red', vt: 'Cực lớn' }, { go: -2, n: 3, vol: 0.9 }, { d: -1, s: 'n', cl: 0.5, vol: 0.4, lab: 'Tín hiệu mua?', labC: 'green', below: true }] })],
    [8, 'các nhịp điều chỉnh bắt đầu có volume CAO', W([[100], [105, 4, null, 0.9], [102.4, 3, 'Hồi', 1.7, 'orange'], [107, 4, null, 0.8], [104.4, 3, 'Hồi', 1.8, 'orange'], [108, 3, null, 0.7]], { volume: true })],
    [10, 'Ba nhịp tăng', W([[100], [108, 4, '+8', 1.0], [105, 2, null, 0.6], [114, 4, '+9', 1.3], [111, 2, null, 0.6], [114, 4, '+3', 1.6]], { volume: true,
      ann: [{ type: 'vnote', x: 'P1', text: '100' }, { type: 'vnote', x: 'P3', text: '130' }, { type: 'vnote', x: 'P5', text: '160', color: 'orange' }] })],
    [13, 'Nhịp giảm gần nhất có tổng volume lớn hơn', W([[100], [104, 3, null, 1], [102.5, 2, null, 0.6], [110, 5, null, 1.0], [105.5, 4, '?', 1.9, 'red']], { volume: true })]
  ]);

  A('l3', [
    [6, 'Sau nến No Supply, nến tiếp theo giảm mạnh', B({ ctx: 'up', bars: [{ go: -2, n: 2, vol: 0.8 }, { d: -1, s: 'n', cl: 0.5, vol: 0.4, lab: 'No Supply', labC: 'green', vt: 'Thấp' }, { d: -1, s: 'w', cl: 0.15, vol: 2, lab: '?', labC: 'red', vt: 'Cao' }] })],
    [7, 'Xuất hiện một nến No Demand', B({ ctx: 'upLong', bars: [{ d: 1, s: 'n', cl: 0.5, vol: 0.45, lab: 'No Demand', labC: 'orange', vt: 'Thấp' }] })],
    [8, 'đỉnh nến 1.2050, đáy 1.2030', B({ ctx: 'down', start: 1.2140, u: 0.001, dec: 4, bars: [{ d: -1, s: 2, of: 0.5, cl: 0.5, vol: 0.4, lab: 'No Supply', labC: 'green', vt: 'Thấp', below: true }, { go: 0.3, n: 3, vol: 0.7 }],
      trade: { x1: 'B1+1', entry: 1.2052, sl: 1.2027, tp: 1.2152 } })],
    [10, 'Sau No Supply, nến tiếp theo giảm rộng', B({ ctx: 'upLong', bars: [{ go: -2.5, n: 3, vol: 0.8 }, { d: -1, s: 'n', cl: 0.45, vol: 0.35, lab: 'No Supply', labC: 'green' }, { d: -1, s: 'xw', cl: 0.1, vol: 2.3, lab: '?', labC: 'red', vt: 'Cao' }] })],
    [12, 'Ba nến No Demand liên tiếp tại kháng cự', B({ ctx: 'rangeHigh', lines: [{ y: 'res', label: 'Kháng cự' }], bars: [{ d: 1, s: 'n', cl: 0.5, vol: 0.45 }, { d: 1, s: 'n', cl: 0.5, vol: 0.4 }, { d: 1, s: 'n', cl: 0.45, vol: 0.4 }],
      ann: [{ type: 'box', x1: 'B1', x2: 'B3', label: '3 nến No Demand', color: 'orange', below: true }] })],
    [13, 'Bạn đặt Buy Stop trên đỉnh No Supply', B({ ctx: 'up', bars: [{ go: -2, n: 2, vol: 0.8 }, { d: -1, s: 'n', cl: 0.5, vol: 0.4, lab: 'No Supply', labC: 'green', mark: 'NS', below: true }, { d: 1, s: 'xn', cl: 0.5, vol: 0.4, lab: '1' }, { d: 1, s: 'w', of: 0.1, cl: 0.92, vol: 2, lab: '2', vt: 'Cao' }],
      ann: [{ type: 'line', x1: 'NS', x2: 'end', y: 'NS.h', color: 'navy', label: 'Buy Stop', labelPos: 'right', below: true }] })],
    [14, 'No Demand xuất hiện trong xu hướng TĂNG khỏe', B({ ctx: 'up', bars: [{ d: 1, s: 'n', cl: 0.5, vol: 0.45, lab: 'No Demand', labC: 'orange' }, { go: 0.5, n: 1, vol: 0.9 }] })]
  ]);

  A('l4', [
    [8, 'giá quay lại vùng climax với volume CAO', B({ ctx: 'downLong', bars: [{ d: -1, s: 'xw', cl: 0.6, vol: 3.2, lab: 'Climax', labC: 'red', below: true }, { go: 5, n: 4, vol: 1.2 }, { go: -5, n: 3, vol: 1.6 }, { d: -1, s: 'w', cl: 0.25, vol: 2.9, lab: '?', labC: 'orange', vt: '≈ Climax' }] })],
    [13, 'SC volume 3.4x', B({ ctx: 'downLong', bars: [{ d: -1, s: 'xw', cl: 0.6, vol: 3.4, lab: 'SC', labC: 'red', vt: '3.4x', below: true }, { go: 5, n: 4, vol: 1.2 }, { go: -5.5, n: 3, vol: 1.5 }, { d: -1, s: 'xw', cl: 0.1, vol: 2.8, lab: '?', labC: 'orange', vt: '2.8x' }] })],
    [14, 'Mua tại ST 102.9', W([[112], [100.5, 6, 'SC', 2.2, 'red'], [105.8, 4, 'AR', 1.3, 'blue'], [102.9, 4, 'ST', 0.6, 'green'], [103.3, 3, null, 0.6]], { volume: true,
      ann: [{ type: 'trade', x1: 'P3', entry: 102.9, sl: 99.9, tp: 105.8 }] })]
  ]);

  A('l5', [
    [3, 'Nến test đi vào vùng climax nhưng có volume cao', B({ ctx: 'downLong', bars: [{ d: -1, s: 'xw', cl: 0.6, vol: 3, lab: 'Climax', labC: 'red', below: true }, { go: 4, n: 3, vol: 1 }, { go: -3, n: 2, vol: 1 }, { d: -1, s: 'w', cl: 0.12, vol: 2.2, lab: 'Test?', labC: 'orange', vt: 'Cao' }] })],
    [7, 'Giá test vùng cung cũ 3 lần', W([[100], [103, 3], [97.5, 3], [103, 3], [106.5, 3, null, 1.7], [103.4, 2, 'Test 1', 1.2], [105.6, 2, null, 0.9], [103.5, 2, 'Test 2', 0.8], [105.6, 2, null, 0.8], [103.6, 2, 'Test 3', 0.4], [104.8, 1, null, 0.6]], { volume: true,
      ann: [{ type: 'zone', x1: 0, x2: 'end', y1: 102.4, y2: 103.4, color: 'navy', opacity: 0.1, label: 'Vùng cung cũ', labelPos: 'left', labelBelow: true }] })],
    [8, 'nến xuyên hỗ trợ có vol cao nhưng đóng cửa gần đỉnh', B({ ctx: 'rangeLow', lines: [{ y: 'sup', label: 'Hỗ trợ', below: true }], bars: [{ to: 'sup', off: 0.3, n: 1, vol: 0.9 }, { d: 1, s: 'w', of: 0.7, cl: 0.9, vol: 2.2, lab: '?', vt: 'Cao' }],
      ann: [{ type: 'line', x1: 'C', x2: 'end', y: 96, color: 'red', label: 'SL của bạn', labelPos: 'left', below: true }] })],
    [9, 'đỉnh nến 50.40, đáy 49.80', B({ ctx: 'down', start: 53, u: 0.3, dec: 2, bars: [{ d: 1, s: 2, of: 0.333, cl: 0.8, vol: 0.4, lab: 'Test', labC: 'green', vt: 'Thấp', below: true }, { go: 0.4, n: 3, vol: 0.7 }],
      trade: { x1: 'B1+1', entry: 50.45, sl: 49.75, tp: 52.55 } })],
    [11, 'Test 1 volume 0.9x, test 2 volume 0.4x', W([[108], [100, 5, 'Climax', 2.5, 'red'], [105, 3, null, 1.2], [100.8, 3, 'Test 1', 0.9], [104, 3, null, 0.9], [101.2, 3, 'Test 2', 0.4], [102, 1, null, 0.5]], { volume: true })],
    [12, 'Test 2 có volume CAO hơn test 1', W([[108], [100, 5, 'Climax', 2.5, 'red'], [105, 3, null, 1.2], [100.8, 3, 'Test 1', 0.6], [104, 3, null, 0.9], [100.9, 3, 'Test 2', 1.4, 'orange'], [101.3, 1, null, 1]], { volume: true })],
    [13, 'Mua trên đỉnh test 2 tại 103.5', W([[106.5], [101.4, 4, 'Test 1', 0.8], [104.8, 3, null, 1], [102.3, 3, 'Test 2', 0.45], [103.2, 2, null, 0.6]], { volume: true,
      ann: [{ type: 'trade', x1: 'P4', entry: 103.5, sl: 101.4, tp: 107.2 }] })],
    [14, 'giá test vùng cũ với volume 0.35x', B({ ctx: 'rangeHigh', lines: [{ y: 'res', label: 'Kháng cự cũ' }], bars: [{ go: 3, n: 3, vol: 1.8 }, { to: 'res', off: 0.5, n: 2, vol: 0.6 }, { d: -1, s: 'm', cl: 0.3, vol: 0.35, lab: 'Test', vt: '0.35x', below: true }, { d: 1, s: 'w', of: 0.05, cl: 0.92, vol: 2, lab: '?', vt: 'Cao' }] })]
  ]);

  A('l6', [
    [6, 'Nến tiếp theo sau Upthrust tăng mạnh', B({ ctx: 'up', bars: [{ d: -1, s: 'w', of: 0.35, cl: 0.1, vol: 2, lab: 'Upthrust', labC: 'red' }, { d: 1, s: 'xw', of: 0.05, cl: 0.95, vol: 2.4, lab: '?', vt: 'Cao' }] })],
    [8, 'xuất hiện một Upthrust volume thấp', B({ ctx: 'upLong', bars: [{ d: -1, s: 'm', of: 0.35, cl: 0.1, vol: 0.6, lab: 'Upthrust', labC: 'red', vt: 'Thấp' }] })],
    [9, 'đỉnh 1.3080, đáy 1.3030', B({ ctx: 'up', start: 1.2950, u: 0.001, dec: 4, bars: [{ d: -1, s: 5, of: 0.4, cl: 0.1, vol: 1.8, lab: 'Upthrust', labC: 'red' }, { go: -0.2, n: 3, vol: 0.8 }],
      trade: { x1: 'B1+1', entry: 1.3027, sl: 1.3085, tp: 1.2911 } })],
    [13, 'Bán Sell Stop 105.3', B({ ctx: 'up', start: 97, bars: [{ d: -1, s: 2.6, of: 0.4, cl: 0.1, vol: 2, lab: 'Upthrust', labC: 'red' }, { go: -0.3, n: 1, vol: 0.8 }, { d: 1, s: 'n', cl: 0.5, vol: 0.4, lab: 'No Demand', labC: 'orange', below: true }, { go: -0.2, n: 2, vol: 0.7 }],
      trade: { x1: 'B2+1', entry: 105.3, sl: 108.7, tp: 101.2 } })],
    [14, 'Upthrust tại đỉnh mới, volume cao', B({ ctx: 'upLong', bars: [{ d: -1, s: 'w', of: 0.35, cl: 0.1, vol: 2, lab: 'Upthrust', labC: 'red', vt: 'Cao' }, { d: 1, s: 'xw', of: 0.05, cl: 0.95, vol: 2.6, lab: '?', vt: 'Cao hơn' }] })]
  ]);

  A('l7', [
    [4, 'Giá phá biên dưới kênh tăng', XC.add(W([[100], [104, 3], [102, 2], [106, 3], [104, 2], [108, 3], [106.2, 2]], { volume: true }),
      [{ c: [106.2, 106.4, 102.8, 103.0], vol: 2.6, mark: 'X' }],
      [{ type: 'seg', x1: 'P2', y1: 'P2.l', x2: 'P4', y2: 'P4.l', extendTo: 'X', color: 'navy', dash: true },
       { type: 'seg', x1: 'P1', y1: 'P1.h', x2: 'P3', y2: 'P3.h', extendTo: 'X', color: 'navy', dash: true },
       { type: 'box', x1: 'X', label: '?', color: 'red' }, { type: 'vnote', x: 'X', text: 'Cao', color: 'red' }])],
    [13, 'Giá giảm về vùng volume cao cũ', B({ ctx: 'none', start: 95, bars: [{ go: 3, n: 4, vol: 2.2 }, { go: -1, n: 2, vol: 2 }, { go: 1, n: 2, vol: 2.1 }, { go: 8, n: 5, vol: 1.2 }, { go: -6.6, n: 5, vol: 0.8 }, { d: -1, s: 'm', cl: 0.85, vol: 0.3, lab: 'Test', labC: 'green', vt: 'Rất thấp', below: true }],
      ann: [{ type: 'zone', x1: 0, x2: 'end', y1: 96.8, y2: 99, color: 'blue', opacity: 0.1, label: 'Vùng volume cao cũ', labelPos: 'left', labelBelow: true }] })]
  ]);

  A('l8', [
    [4, 'xuất hiện Upthrust vol cao tại kháng cự', B({ ctx: 'up', lines: [{ y: 110.6, label: 'Kháng cự' }], bars: [{ d: -1, s: 'w', of: 0.35, cl: 0.1, vol: 2.4, lab: 'Upthrust', labC: 'red', vt: 'Cao' }] })],
    [8, 'giá phá hỗ trợ với volume cao rồi hồi lên', B({ ctx: 'range', lines: [{ y: 'sup', label: 'Hỗ trợ', below: true }], bars: [{ to: 'sup', off: 0.4, n: 2, vol: 1 }, { d: -1, s: 'w', cl: 0.1, vol: 2.3, lab: 'Phá', labC: 'red', vt: 'Cao', below: true }, { go: 1.6, n: 3, vol: 0.5, mark: 'R' }],
      ann: [{ type: 'box', x1: 'R-2', x2: 'R', label: '?', color: 'orange' }] })],
    [12, 'nhịp giảm có volume thấp', B({ ctx: 'up', bars: [{ go: -2, n: 3, vol: 0.5, mark: 'R' }], ann: [{ type: 'box', x1: 'R-2', x2: 'R', label: 'Nhịp giảm vol thấp', color: 'orange', below: true }] })],
    [13, 'Mua 1.000 cp tại 50.0', W([[46.5], [50, 3, 'Mua 1.000', 1], [53, 3], [51.6, 2], [55, 3, 'Thêm 500', 1.2], [54.6, 1]], { volume: true,
      ann: [{ type: 'line', x1: 'P1', x2: 'end', y: 52.5, color: 'red', label: 'SL chung 52.5', labelPos: 'right', below: true }] })],
    [14, 'Buying Climax tại 62.0', W([[50], [62, 8, 'BC', 2.8, 'red'], [59, 3, null, 1], [64, 3, '?', 2]], { volume: true })]
  ]);

  A('l9', [
    [5, 'nến râu trên dài, đóng gần đáy, volume 0.6', B({ ctx: 'upLong', bars: [{ d: -1, s: 'w', of: 0.35, cl: 0.1, vol: 0.6, lab: '1', vt: '0.6x' }, { d: -1, s: 'n', cl: 0.5, vol: 0.4, lab: 'No Supply', labC: 'green', below: true }] })],
    [7, 'nến 2 đóng cửa chỉ ở 40% chiều cao nến 1', B({ ctx: 'down', bars: [{ d: -1, s: 'xw', of: 0.98, cl: 0.05, vol: 2, lab: '1', vt: 'Cao' }, { d: 1, s: 1.6, of: 0.05, cl: 0.9, vol: 0.8, lab: '2', vt: 'Thấp' }] })],
    [8, 'đáy hai nến 1.0805', B({ ctx: 'down', start: 1.0960, u: 0.001, dec: 4, bars: [{ d: -1, s: 5.5, of: 0.98, cl: 0.1, vol: 2, lab: '1' }, { d: 1, s: 5.6, of: 0.05, cl: 0.92, vol: 2.2, lab: '2' }, { go: 0.5, n: 3, vol: 0.8 }],
      trade: { x1: 'B2+1', entry: 1.0865, sl: 1.0800, tp: 1.0990 } })],
    [9, 'Sau End of Rising Market', B({ ctx: 'up', bars: [{ d: 1, s: 'w', of: 0.1, cl: 0.35, vol: 2.6, lab: 'END', labC: 'red', mark: 'END' }, { go: -3, n: 3, vol: 1.2 }, { to: 109.75, n: 2, vol: 0.5, mark: 'R' }],
      ann: [{ type: 'line', x1: 'END', x2: 'end', y: 'END.l', color: 'red', label: 'Đáy nến END', labelPos: 'left' }, { type: 'box', x1: 'R-1', x2: 'R', label: '?', color: 'orange', below: true }] })],
    [10, '"Bag Holding" sau một nhịp giảm chỉ 3 nến', B({ ctx: 'range', bars: [{ go: -2.5, n: 3, vol: 1 }, { d: -1, s: 'w', cl: 0.6, vol: 1.3, lab: '?', vt: '1.3x', below: true }] })],
    [11, 'Nến 1 giảm rộng, vol 2.0x', B({ ctx: 'up', bars: [{ d: -1, s: 'w', cl: 0.15, vol: 2, lab: '1', vt: '2.0x' }, { d: 1, s: 'w', of: 0.05, cl: 0.95, vol: 2.4, lab: '2', vt: '2.4x' }, { d: -1, s: 'w', cl: 0.1, vol: 2.2, lab: '3', vt: '2.2x' }] })]
  ]);

  A('l10', [
    [3, 'volume chỉ 0.6 lần trung bình', B({ ctx: 'rangeHigh', lines: [{ y: 'res', label: 'Kháng cự' }], bars: [{ d: 1, s: 'm', of: 0.2, cl: 0.85, vol: 0.6, lab: '?', vt: '0.6x' }] })],
    [5, 'giá lùi về kháng cự cũ với nến giảm rộng', B({ ctx: 'rangeHigh', lines: [{ y: 'res', label: 'Kháng cự cũ' }], bars: [{ d: 1, s: 'w', of: 0.1, cl: 0.9, vol: 2.2, lab: 'Breakout' }, { go: 1, n: 2, vol: 1 }, { d: -1, s: 'xw', of: 0.95, cl: 0.05, vol: 1.8, lab: '?', labC: 'orange', vt: '1.8x' }] })],
    [7, 'Back-up: mua 51.000', W([[46], [50, 4, null, 1], [48.6, 2, null, 0.8], [52.6, 3, 'Breakout', 2], [51, 3, 'Back-up', 0.5, 'green'], [51.3, 1, null, 0.6]], { volume: true,
      ann: [{ type: 'trade', x1: 'P5', entry: 51, sl: 49.4, tp: 55 }] })],
    [9, 'Bạn lỡ nến breakout', B({ ctx: 'rangeHigh', lines: [{ y: 'res', label: 'Kháng cự' }], bars: [{ d: 1, s: 'xw', of: 0.05, cl: 0.95, vol: 2.5, lab: '+6%' }, { d: 1, s: 'm', cl: 0.8, vol: 0.6, lab: '?', vt: 'Thấp' }] })],
    [10, 'Breakout giảm (Effort to Fall)', B({ ctx: 'range', lines: [{ y: 'sup', label: 'Hỗ trợ cũ', below: true }], bars: [{ to: 'sup', off: 0.4, n: 2, vol: 1 }, { d: -1, s: 'w', cl: 0.1, vol: 2, lab: 'Phá', labC: 'red', below: true }, { go: -1, n: 2, vol: 1.2 }, { to: 'sup', off: -0.5, n: 2, vol: 0.5, mark: 'H' }, { d: 1, s: 'xw', of: 0.05, cl: 0.95, vol: 2, lab: '?', vt: '2x' }],
      ann: [{ type: 'box', x1: 'H-1', x2: 'H', label: 'Hồi 0.5x', color: 'orange', below: true }] })],
    [11, 'ba tuần liên tiếp volume cao', W([[44], [49.8, 5, null, 1.1], [48.9, 1, null, 2], [49.9, 1, null, 2.1], [48.8, 1, null, 2], [49.3, 1, '?', 0.4]], { volume: true, dec: 1,
      ann: [{ type: 'line', x1: 'P1', x2: 'end', y: 50, color: 'navy', label: 'Kháng cự 50.000', labelPos: 'left' }, { type: 'box', x1: 'P2', x2: 'P4', label: 'Vol 2x', color: 'orange', below: true }] })]
  ]);
})();
