/* ==========================================================
   VSA  |  Bổ sung ví dụ & bài tập có biểu đồ cho bài 5 – 8
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['vsa'] = window.TT_EXTRA['vsa'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const V = (x, text, color) => ({ type: 'vnote', x, text, color: color || 'navy' });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const VC = (seed, start, seq, ann, height) => ({ seed, start, height: height || 320, volume: true, volAvg: true, seq, ann });

  /* ---------- Chuỗi giá dùng lại ---------- */
  const TESTS = [ { to: 102, n: 5, vol: 1.3 }, { c: [102, 102.3, 99.8, 101.6], vol: 3.0, mark: 'SV' }, { to: 104.5, n: 3, vol: 1.2 },
    { to: 102.2, n: 2, vol: 1.0 }, { c: [102.2, 102.4, 100.6, 101.4], vol: 1.4, mark: 'T1' }, { to: 103.4, n: 2, vol: 1.0 },
    { to: 102.2, n: 2, vol: 0.7 }, { c: [102.2, 102.5, 100.8, 102.1], vol: 0.85, mark: 'T2' }, { to: 103.4, n: 2, vol: 0.9 },
    { to: 102.4, n: 2, vol: 0.6 }, { c: [102.4, 102.7, 101.1, 102.6], vol: 0.35, mark: 'T3' } ];
  const SHAKE = [ { to: 104, n: 3, vol: 1.1, mark: 'S0' }, { to: 101.5, n: 3, vol: 1.0, mark: 'L1' }, { to: 104, n: 3, vol: 1.0 }, { to: 101.6, n: 3, vol: 0.9 },
    { c: [101.6, 101.8, 99.6, 101.5], vol: 2.6, mark: 'SO' }, { to: 102.4, n: 2, vol: 1.1 }, { c: [102.4, 102.5, 101.6, 102.3], vol: 0.4, mark: 'T' } ];
  const UTSEQ = [ { to: 104, n: 4, vol: 1.2, mark: 'R' }, { to: 101.5, n: 3, vol: 1.0 }, { to: 103.6, n: 3, vol: 1.0 },
    { c: [103.8, 105.4, 103.5, 103.6], vol: 2.6, mark: 'UT' }, { to: 102.4, n: 2, vol: 1.3 }, { c: [102.4, 103.2, 102.3, 103.1], vol: 0.4, mark: 'ND' } ];
  const CHAN = [ { to: 102, n: 3, vol: 1.3, mark: 'L1' }, { to: 105, n: 4, vol: 1.4, mark: 'H1' }, { to: 103.5, n: 3, vol: 0.7, mark: 'L2' },
    { to: 106.5, n: 4, vol: 1.4, mark: 'H2' }, { to: 105, n: 2, vol: 0.7 }, { c: [105, 105.1, 104.7, 104.95], vol: 0.3, mark: 'NS' } ];
  const STRONG = [ { to: 104, n: 5, vol: 1.2 }, { c: [104, 104.2, 100.8, 102.4], vol: 3.2, mark: 'SC' }, { to: 105, n: 3, vol: 1.3, mark: 'AR' },
    { to: 102.6, n: 3, vol: 0.8 }, { c: [102.6, 102.8, 101.5, 102.7], vol: 0.4, mark: 'T' }, { to: 106.5, n: 3, vol: [1.6, 1.8, 2.0], mark: 'SOS' },
    { to: 105.4, n: 2, vol: 0.6 }, { c: [105.4, 105.6, 105.1, 105.35], vol: 0.35, mark: 'NS1' }, { to: 109, n: 4, vol: 1.5 },
    { to: 107.8, n: 2, vol: 0.6 }, { c: [107.8, 108.0, 107.4, 107.7], vol: 0.35, mark: 'NS2' } ];

  /* ================= BÀI 5: Test & Shakeout ================= */
  X.add.l5 = {
    examples: [
      {
        title: 'Ba lần Test, volume giảm dần đến khi cạn',
        desc: 'Thị trường thường cần nhiều lần kiểm tra trước khi tăng.',
        chart: VC(201, 110, [ ...TESTS, { to: 106.5, n: 5, vol: 1.5 } ],
          [ B('SV', 'SV', 'teal', true), B('T1', '1.4×', 'red', true), B('T2', '0.85×', 'orange', true), B('T3', '0.35×', 'green', true),
            { type: 'trade', x1: 'T3+1', x2: 'end', entry: 102.9, sl: 100.9, tp: 106.3 } ], 440),
        legend: [['red', 'Cung còn nhiều'], ['orange', 'Cung giảm'], ['green', 'Cung cạn']],
        steps: [
          'Stopping Volume chặn đà giảm. Giá hồi lên rồi bắt đầu kiểm tra lại vùng đáy.',
          '<b>Test 1</b>: volume 1.4× trung bình, đóng ở giữa. Cung vẫn còn, chưa vào lệnh.',
          '<b>Test 2</b>: volume 0.85×, đóng gần đỉnh. Cung đã giảm nhưng chưa cạn.',
          '<b>Test 3</b>: volume chỉ 0.35×, đóng gần đỉnh. Cung đã cạn. Vào lệnh trên đỉnh nến test.'
        ],
        note: '<p>Kiên nhẫn chờ đúng Test có volume thấp. Mua ở Test 1 sẽ phải chịu thêm hai nhịp kiểm tra.</p>'
      },
      {
        title: 'Shakeout rồi Test: hai lớp xác nhận',
        desc: 'Cú rũ bỏ dưới hỗ trợ được xác nhận bằng một Test volume thấp.',
        chart: VC(202, 102, [ ...SHAKE, { to: 106.5, n: 5, vol: 1.5 } ],
          [ { type: 'line', x1: 'L1', x2: 'end', y: 101.4, color: 'teal', label: 'Hỗ trợ', labelPos: 'left', below: true },
            B('SO', 'Shakeout', 'orange', true), B('T', 'Test', 'green', true), V('SO', 'Cao', 'orange'), V('T', 'Thấp', 'green'),
            { type: 'trade', x1: 'T+1', x2: 'end', entry: 102.7, sl: 101.4, tp: 106.2 } ], 420),
        legend: [['orange', 'Rũ bỏ'], ['green', 'Xác nhận']],
        steps: [
          'Giá đi ngang, hỗ trợ quanh 101.5 được chạm hai lần.',
          '<b>Shakeout</b>: nến đâm thủng hỗ trợ, volume cao, nhưng đóng cửa gần đỉnh, trở lại trên hỗ trợ. Lệnh SL của người mua bị quét.',
          '<b>Test</b>: nến giảm nhẹ với volume rất thấp. Không còn ai muốn bán sau cú rũ bỏ.',
          'Entry trên đỉnh nến Test, SL dưới đáy Test, TP biên trên và xa hơn.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Nến X đi vào vùng cung cũ với râu dưới dài, volume rất thấp, đóng gần đỉnh. Đây là gì?',
        chart: VC(211, 110, TESTS.slice(0, 4).concat([ { c: [102.2, 102.4, 100.8, 102.3], vol: 0.3, mark: 'X' } ]), [ B('SV', 'SV', 'teal', true), B('X', 'X', 'navy', true), V('X', '?', 'navy') ]),
        options: ['Test thành công', 'Test thất bại', 'Upthrust', 'Buying Climax'], answer: 0,
        explain: 'Đi vào vùng từng có cung lớn mà volume rất thấp, đóng gần đỉnh: không còn người bán.' },
      { level: 1, q: 'Nến X đâm thủng hỗ trợ với volume cao nhưng đóng cửa gần đỉnh, trên hỗ trợ. Đây là gì?',
        chart: VC(212, 102, SHAKE.slice(0, 5), [ { type: 'line', x1: 'L1', x2: 'end', y: 101.4, color: 'teal', label: 'Hỗ trợ', labelPos: 'left', below: true }, B('SO', 'X', 'navy', true) ]),
        options: ['Phá vỡ hỗ trợ thật', 'Shakeout', 'No Demand', 'Upthrust'], answer: 1,
        explain: 'Đâm thủng để quét SL rồi đóng lại phía trên với volume cao: dòng tiền lớn nhận hàng từ người bị rũ bỏ.' },
      { level: 2, q: 'Nến test X có volume cao và đóng gần đáy. Kết luận?',
        chart: VC(213, 110, TESTS.slice(0, 4).concat([ { c: [102.2, 102.4, 100.4, 100.6], vol: 2.0, mark: 'X' } ]), [ B('SV', 'SV', 'teal', true), B('X', 'X', 'navy', true), V('X', 'Cao', 'navy') ]),
        options: ['Test thành công, mua ngay', 'Test thất bại: cung vẫn còn nhiều, chưa mua', 'Shakeout', 'No Supply'], answer: 1,
        explain: 'Test cần volume thấp và đóng cao. Volume cao, đóng thấp nghĩa là người bán vẫn đang hoạt động.' },
      { level: 2, q: 'Ba lần test vùng đáy với volume lần lượt 1.4×, 0.85×, 0.35×. Nên vào lệnh ở lần nào?',
        chart: VC(214, 110, TESTS, [ B('T1', '1', 'navy', true), B('T2', '2', 'navy', true), B('T3', '3', 'navy', true) ]),
        options: ['Lần 1', 'Lần 2', 'Lần 3', 'Không lần nào'], answer: 2, fixed: true,
        explain: 'Volume giảm dần cho thấy cung đang cạn. Lần 3 có volume rất thấp, đóng gần đỉnh: xác nhận rõ nhất.' },
      { level: 2, q: 'Nến X phá hỗ trợ, spread rộng, volume cao, đóng sát đáy. Nến sau tiếp tục giảm. Đây là gì?',
        chart: VC(215, 102, SHAKE.slice(0, 4).concat([ { big: -2.4, vol: 2.6, mark: 'X' }, { to: 98, n: 3, vol: 1.6 } ]),
          [ { type: 'line', x1: 'L1', x2: 'end', y: 101.4, color: 'teal', label: 'Hỗ trợ', labelPos: 'left' }, B('X', 'X', 'navy', true) ]),
        options: ['Shakeout, mua', 'Phá vỡ hỗ trợ thật: cung thắng', 'Test thành công', 'No Supply'], answer: 1,
        explain: 'Khác biệt với Shakeout nằm ở giá đóng cửa: đóng sát đáy, dưới hỗ trợ, và không có nhịp hồi lại.' },
      { level: 3, q: 'Sau Shakeout và Test, đặt SL cho lệnh mua ở điểm nào là hợp lý nhất?',
        chart: VC(216, 102, SHAKE, [ P('SO.l', 'A', 'navy', 'below'), P('T.l', 'B', 'navy', 'below'), P('T.h', 'C', 'navy'), P('S0.h', 'D', 'navy') ]),
        options: ['A: dưới đáy Shakeout (xa, an toàn nhất)', 'B: dưới đáy nến Test', 'C: trên đỉnh nến Test', 'D: trên đỉnh vùng đi ngang'], answer: 1,
        explain: 'Entry trên đỉnh Test thì SL dưới đáy Test cho R:R tốt nhất. Nếu giá thủng đáy Test, ý tưởng Test thành công đã sai. A an toàn hơn nhưng R:R kém.' }
    ]
  };

  /* ================= BÀI 6: Upthrust & tín hiệu yếu kém ================= */
  X.add.l6 = {
    examples: [
      {
        title: 'Upthrust → No Demand: chuỗi bán hai bước',
        desc: 'Upthrust cho dấu vết, No Demand cho điểm vào.',
        chart: VC(221, 100, [ ...UTSEQ, { to: 99, n: 5, vol: 1.5 } ],
          [ { type: 'line', x1: 'R', y: 104.2, color: 'red', label: 'Kháng cự', labelPos: 'left' }, B('UT', 'Upthrust', 'red'), B('ND', 'No Demand', 'orange'),
            V('UT', 'Cao', 'red'), V('ND', 'Thấp', 'orange'), { type: 'trade', x1: 'ND+1', x2: 'end', entry: 102.2, sl: 103.4, tp: 99.4 } ], 420),
        legend: [['red', 'Dấu vết bán'], ['orange', 'Xác nhận']],
        steps: [
          'Giá dao động dưới kháng cự 104.',
          '<b>Upthrust</b>: râu trên vượt kháng cự, đóng gần đáy, volume cao. Người mua phá vỡ bị bẫy.',
          'Nhịp hồi sau đó có nến tăng spread hẹp, <b>volume thấp</b>: No Demand.',
          'Entry dưới đáy nến No Demand, SL trên đỉnh nến, TP biên dưới vùng. SL ngắn hơn nhiều so với bán ngay tại Upthrust.'
        ]
      },
      {
        title: 'Supply Coming In: cung xuất hiện giữa xu hướng tăng',
        desc: 'Nến giảm spread rộng volume cao là cảnh báo đầu tiên.',
        chart: VC(222, 100, [ { to: 104, n: 4, vol: 1.3 }, { to: 103, n: 2, vol: 0.7 }, { to: 107, n: 4, vol: 1.3 }, { big: -2.2, vol: 2.5, mark: 'SCI' },
          { to: 106.2, n: 3, vol: 0.6, mark: 'H' }, { to: 102.5, n: 4, vol: 1.5 } ],
          [ B('SCI', 'Supply Coming In', 'red', true), V('SCI', 'Cao', 'red'), P('H.h', 'Hồi yếu', 'orange') ], 400),
        legend: [['red', 'Cung xuất hiện'], ['orange', 'Hồi thiếu cầu']],
        steps: [
          'Xu hướng tăng hài hòa: nhịp tăng volume cao, nhịp giảm volume thấp.',
          'Đột nhiên một nến giảm <b>spread rộng, volume cao</b>, đóng gần đáy: Supply Coming In.',
          'Nhịp hồi sau đó có volume thấp và không vượt được đỉnh cũ.',
          'Hai tín hiệu yếu liên tiếp: thoát lệnh mua, chuẩn bị kịch bản giảm.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Nến X có râu trên dài vượt kháng cự, đóng gần đáy, volume cao. Đây là gì?',
        chart: VC(231, 100, UTSEQ.slice(0, 4), [ { type: 'line', x1: 'R', y: 104.2, color: 'red', label: 'Kháng cự', labelPos: 'left' }, B('UT', 'X', 'navy'), V('UT', 'Cao', 'navy') ]),
        options: ['Upthrust', 'Shakeout', 'No Supply', 'Test'], answer: 0,
        explain: 'Vượt kháng cự để bẫy người mua rồi bị bán xuống mạnh với volume cao: Upthrust.' },
      { level: 2, q: 'Sau Upthrust, nến kế tiếp X tăng spread rộng, volume cao, đóng trên đỉnh Upthrust. Kết luận?',
        chart: VC(232, 100, UTSEQ.slice(0, 4).concat([ { c: [103.6, 106.2, 103.5, 106.0], vol: 2.6, mark: 'X' } ]),
          [ { type: 'line', x1: 'R', y: 104.2, color: 'red', label: 'Kháng cự', labelPos: 'left' }, B('UT', 'UT', 'red'), B('X', 'X', 'navy', true), V('X', 'Cao', 'navy') ]),
        options: ['Upthrust vẫn hiệu lực, bán thêm', 'Tín hiệu Upthrust bị hủy: cầu thật đã hấp thụ cung', 'No Demand', 'Selling Climax'], answer: 1,
        explain: 'Upthrust chỉ đúng khi giá không vượt lại đỉnh của nó. Nến tăng volume cao đóng trên đỉnh cho thấy cầu thắng.' },
      { level: 2, q: 'Giữa xu hướng tăng hài hòa, nến X giảm spread rộng, volume cao, đóng gần đáy. Đây là gì?',
        chart: VC(233, 100, [ { to: 104, n: 4, vol: 1.3 }, { to: 103, n: 2, vol: 0.7 }, { to: 107, n: 4, vol: 1.3 }, { big: -2.2, vol: 2.5, mark: 'X' } ],
          [ B('X', 'X', 'navy', true), V('X', 'Cao', 'navy') ]),
        options: ['No Supply', 'Supply Coming In: cung xuất hiện, cảnh báo đầu tiên', 'Test', 'Shakeout'], answer: 1,
        explain: 'Trong xu hướng tăng khỏe, nhịp giảm phải có volume thấp. Nến giảm volume cao, đóng thấp là dấu hiệu cung đã vào.' },
      { level: 2, q: 'Lệnh bán theo Upthrust. Điểm đặt SL hợp lý là điểm nào?',
        chart: VC(234, 100, UTSEQ.slice(0, 4).concat([ { to: 102.6, n: 2, vol: 1.3 } ]),
          [ P('UT.h', 'A', 'navy'), P('UT.c', 'B', 'navy', 'below'), P('R.h', 'C', 'navy'), P('end.l', 'D', 'navy', 'below') ]),
        options: ['A: trên đỉnh râu Upthrust', 'B: giá đóng cửa của Upthrust', 'C: đỉnh kháng cự cũ', 'D: đáy hiện tại'], answer: 0,
        explain: 'Upthrust sai khi giá vượt lại đỉnh râu. SL đặt trên đỉnh râu cộng một khoảng nhỏ.' },
      { level: 3, q: 'Trong xu hướng tăng hài hòa, nến X có râu trên dài nhưng volume thấp. Nên làm gì?',
        chart: VC(235, 100, [ { to: 103.5, n: 4, vol: 1.5 }, { to: 102.6, n: 2, vol: 0.6 }, { to: 106, n: 4, vol: 1.5 },
          { c: [106, 107.2, 105.8, 105.9], vol: 0.45, mark: 'X' } ], [ B('X', 'X', 'navy'), V('X', 'Thấp', 'navy') ]),
        options: ['Bán khống ngay', 'Không bán: thiếu volume và thiếu bối cảnh yếu. Theo dõi thêm', 'Mua gấp đôi', 'Đây là Buying Climax'], answer: 1,
        explain: 'Upthrust mạnh cần volume cao và bối cảnh yếu. Volume thấp trong nền mạnh có thể chỉ là Pseudo Upthrust.' },
      { level: 3, q: 'Điểm BÁN có R:R tốt nhất trên biểu đồ là điểm nào?',
        chart: VC(236, 100, [ ...UTSEQ, { to: 99, n: 4, vol: 1.5, mark: 'Z' } ],
          [ P('R.h', 'A', 'navy'), P('UT.h', 'B', 'navy'), P('ND.h', 'C', 'navy'), P('Z.l', 'D', 'navy', 'below') ]),
        options: ['A: đỉnh đầu tiên chạm kháng cự', 'B: ngay tại đỉnh Upthrust', 'C: No Demand sau Upthrust', 'D: đáy nhịp giảm'], answer: 2,
        explain: 'A chưa có dấu vết. B có dấu vết nhưng chưa xác nhận và SL phải đặt trên râu dài. C có đủ Upthrust + No Demand, SL ngắn trên đỉnh nến.' }
    ]
  };

  /* ================= BÀI 7: VSA + xu hướng / SR / đa khung ================= */
  X.add.l7 = {
    examples: [
      {
        title: 'Kháng cự cũ thành hỗ trợ: Test volume thấp tại vùng đổi vai',
        desc: 'Kết hợp cấu trúc giá và VSA tại một mức giá có ý nghĩa.',
        chart: VC(241, 100, [ { to: 104, n: 4, vol: 1.2, mark: 'R' }, { to: 102, n: 3, vol: 0.9 }, { to: 103.9, n: 3, vol: 1.0 },
          { big: 2.4, vol: 2.4, mark: 'BO' }, { to: 107, n: 2, vol: 1.3 }, { to: 104.6, n: 3, vol: 0.6 }, { c: [104.6, 104.8, 103.9, 104.6], vol: 0.3, mark: 'T' },
          { to: 109, n: 4, vol: 1.5 } ],
          [ { type: 'line', x1: 'R', x2: 'end', y: 104.1, color: 'navy', label: 'Kháng cự → hỗ trợ', labelPos: 'left', below: true },
            B('BO', 'Phá vỡ', 'green'), B('T', 'Test', 'green', true), V('BO', 'Cao', 'green'), V('T', 'Rất thấp', 'green'),
            { type: 'trade', x1: 'T+1', x2: 'end', entry: 105, sl: 103.7, tp: 108.8 } ], 420),
        legend: [['navy', 'Mức đổi vai'], ['green', 'Xác nhận VSA']],
        steps: [
          'Kháng cự 104 bị phá bằng nến spread rộng, volume cao: phá vỡ có cầu thật.',
          'Giá quay về kiểm tra mức 104, nay là hỗ trợ.',
          'Nến Test chạm mức với <b>volume rất thấp</b>: không ai bán ở vùng này.',
          'Hai lớp xác nhận (cấu trúc + volume) cho lệnh mua SL ngắn dưới mức đổi vai.'
        ]
      },
      {
        title: 'Tín hiệu ngược xu hướng: bỏ qua No Demand trong kênh tăng',
        desc: 'Bối cảnh xu hướng lọc bỏ tín hiệu nhiễu.',
        chart: VC(242, 100, [ { to: 102, n: 3, vol: 1.3, mark: 'L1' }, { to: 105, n: 4, vol: 1.5 }, { to: 103.6, n: 3, vol: 0.7, mark: 'L2' },
          { to: 105.6, n: 2, vol: 1.2 }, { c: [105.6, 106.0, 105.5, 105.9], vol: 0.45, mark: 'ND' }, { to: 105.2, n: 1, vol: 0.7 }, { to: 109, n: 5, vol: 1.6 } ],
          [ { type: 'seg', x1: 'L1', y1: 'L1.l', x2: 'L2', y2: 'L2.l', extendTo: 'end', color: 'green', label: 'Kênh tăng' }, B('ND', 'No Demand?', 'gray'), V('ND', 'Thấp', 'gray') ], 400),
        legend: [['green', 'Xu hướng chính'], ['gray', 'Tín hiệu ngược xu hướng']],
        steps: [
          'Kênh tăng rõ ràng, nhịp tăng volume cao, nhịp giảm volume thấp.',
          'Một nến tăng spread hẹp volume thấp xuất hiện giữa kênh, trông như No Demand.',
          'Nhưng nó ngược chiều xu hướng chính và không nằm ở biên trên kênh hay kháng cự nào.',
          'Giá điều chỉnh rất nhẹ rồi tăng tiếp. Bán theo tín hiệu này là đi ngược dòng tiền.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Trong kênh tăng, nến X là No Supply ngay biên dưới kênh. Quyết định hợp lý?',
        chart: VC(251, 100, CHAN, [ { type: 'seg', x1: 'L1', y1: 'L1.l', x2: 'L2', y2: 'L2.l', extendTo: 'end', color: 'green' }, B('NS', 'X', 'navy', true), V('NS', 'Thấp', 'navy') ]),
        options: ['Mua trên đỉnh nến X, SL dưới đáy', 'Bán khống', 'Đứng ngoài vì volume thấp', 'Chờ giá phá kênh'], answer: 0,
        explain: 'No Supply tại biên dưới kênh tăng: ba lớp bối cảnh (xu hướng, vị trí, volume) cùng ủng hộ lệnh mua.' },
      { level: 1, q: 'Trong kênh giảm, nến X là No Demand ngay biên trên kênh. Hướng giao dịch?',
        chart: VC(252, 108, [ { to: 106, n: 3, vol: 1.3, mark: 'H1' }, { to: 103, n: 4, vol: 1.4 }, { to: 104.5, n: 3, vol: 0.7, mark: 'H2' },
          { to: 101.5, n: 4, vol: 1.4 }, { to: 102.9, n: 2, vol: 0.7 }, { c: [102.9, 103.2, 102.8, 103.1], vol: 0.3, mark: 'X' } ],
          [ { type: 'seg', x1: 'H1', y1: 'H1.h', x2: 'H2', y2: 'H2.h', extendTo: 'end', color: 'red' }, B('X', 'X', 'navy'), V('X', 'Thấp', 'navy') ]),
        options: ['Mua', 'Bán dưới đáy nến X', 'Đứng ngoài', 'Mua khi giá vượt đỉnh X'], answer: 1,
        explain: 'No Demand tại biên trên kênh giảm, thuận xu hướng: setup bán chất lượng cao.' },
      { level: 2, q: 'Nến X phá biên dưới kênh tăng với spread rộng, volume cao, đóng gần đáy. Ý nghĩa?',
        chart: VC(253, 100, CHAN.slice(0, 5).concat([ { big: -2.6, vol: 2.7, mark: 'X' } ]),
          [ { type: 'seg', x1: 'L1', y1: 'L1.l', x2: 'L2', y2: 'L2.l', extendTo: 'end', color: 'green' }, B('X', 'X', 'navy', true), V('X', 'Cao', 'navy') ]),
        options: ['Shakeout, mua', 'Xu hướng tăng bị gãy: cung thắng, không mua nữa', 'No Supply', 'Test thành công'], answer: 1,
        explain: 'Phá kênh bằng nỗ lực lớn và kết quả lớn, đóng sát đáy: cung đã chiếm ưu thế.' },
      { level: 2, q: 'Giá quay về vùng từng có Stopping Volume cao. Nến X chạm vùng với volume thấp. Vùng này đóng vai trò gì?',
        chart: VC(254, 110, [ { to: 102, n: 5, vol: 1.3 }, { c: [102, 102.3, 99.8, 101.6], vol: 3.0, mark: 'SV' }, { to: 106, n: 5, vol: 1.3 },
          { to: 102.6, n: 4, vol: 0.7 }, { c: [102.6, 102.8, 101.8, 102.6], vol: 0.35, mark: 'X' } ],
          [ { type: 'zone', x1: 'SV', x2: 'end', y1: 99.8, y2: 102.3, color: 'blue', opacity: 0.1, label: 'Vùng volume cao', labelPos: 'right', labelBelow: true }, B('X', 'X', 'navy', true) ]),
        options: ['Kháng cự', 'Hỗ trợ: dòng tiền lớn đã mua ở đây và sẽ bảo vệ vùng này', 'Không có vai trò', 'Vùng chốt lời bắt buộc'], answer: 1,
        explain: 'Vùng từng có volume rất cao là nơi dòng tiền lớn tham gia. Test volume thấp tại đây xác nhận nó là hỗ trợ.' },
      { level: 2, q: 'Hai nến No Supply A và B trong cùng xu hướng tăng. Nến nào chất lượng cao hơn?',
        chart: VC(255, 100, [ { to: 102, n: 3, vol: 1.3, mark: 'L1' }, { to: 105, n: 4, vol: 1.4 }, { c: [105, 105.1, 104.7, 104.9], vol: 0.35, mark: 'A' },
          { to: 105.8, n: 2, vol: 1.2 }, { to: 103.7, n: 3, vol: 0.7, mark: 'L2' }, { c: [103.7, 103.8, 103.4, 103.65], vol: 0.3, mark: 'B' }, { to: 107, n: 4, vol: 1.5 } ],
          [ { type: 'seg', x1: 'L1', y1: 'L1.l', x2: 'L2', y2: 'L2.l', extendTo: 'end', color: 'green' }, B('A', 'A', 'navy', true), B('B', 'B', 'navy', true) ]),
        options: ['A: ở giữa nhịp tăng', 'B: tại biên dưới kênh tăng', 'Hai nến như nhau', 'Không nến nào'], answer: 1,
        explain: 'B nằm đúng tại hỗ trợ động của kênh. A nằm lưng chừng, không có vị trí hỗ trợ.' },
      { level: 3, q: 'Kênh giảm bị phá lên bằng chuỗi nến X spread rộng, volume tăng dần. Hướng tiếp theo nên tìm?',
        chart: VC(256, 108, [ { to: 106, n: 3, vol: 1.3, mark: 'H1' }, { to: 103, n: 4, vol: 1.4 }, { to: 104.5, n: 3, vol: 0.7, mark: 'H2' },
          { to: 101.5, n: 4, vol: 1.4 }, { to: 105.6, n: 3, vol: [1.8, 2.1, 2.4], mark: 'X' } ],
          [ { type: 'seg', x1: 'H1', y1: 'H1.h', x2: 'H2', y2: 'H2.h', extendTo: 'end', color: 'red' }, B('X-2', 'X', 'navy', true, 'X') ]),
        options: ['Tiếp tục bán theo kênh giảm', 'Tìm điểm mua ở nhịp điều chỉnh volume thấp tiếp theo (Test / No Supply)', 'Bán khi giá chạm biên trên', 'Không làm gì'], answer: 1,
        explain: 'Sign of Strength phá kênh giảm cho thấy bối cảnh đã đổi. Không mua đuổi, chờ nhịp điều chỉnh volume thấp.' }
    ]
  };

  /* ================= BÀI 8: Hệ thống giao dịch VSA ================= */
  X.add.l8 = {
    examples: [
      {
        title: 'Quản lý lệnh: dời SL theo từng No Supply',
        desc: 'Mỗi tín hiệu xác nhận mới là một mức SL mới.',
        chart: VC(261, 112, [ ...STRONG, { to: 111, n: 4, vol: 1.5 } ],
          [ B('SC', 'SC', 'teal', true), B('T', 'Entry', 'green', true), B('NS1', 'NS1', 'green', true), B('NS2', 'NS2', 'green', true),
            { type: 'line', x1: 'T', x2: 'NS1', y: 101.4, color: 'red', dash: true },
            { type: 'line', x1: 'NS1', x2: 'NS2', y: 105.0, color: 'orange', dash: true },
            { type: 'line', x1: 'NS2', x2: 'end', y: 107.3, color: 'teal', dash: true } ], 440),
        legend: [['green', 'Tín hiệu xác nhận'], ['red', 'SL ban đầu'], ['orange', 'SL hòa vốn+'], ['teal', 'SL khóa lời']],
        steps: [
          'Entry ở Test sau Selling Climax, SL 1 dưới đáy Test (101.4).',
          'No Supply 1 xuất hiện sau SOS: dời SL lên dưới đáy NS1 (105.0). Lệnh đã khóa lời.',
          'No Supply 2: dời SL lên dưới đáy NS2 (107.3).',
          'Giữ lệnh cho tới khi SL bị chạm hoặc xuất hiện Buying Climax / Upthrust.'
        ]
      },
      {
        title: 'Khi ý tưởng sai: thoát lệnh trước khi chạm SL',
        desc: 'Tín hiệu yếu kém volume cao xuất hiện ngay sau điểm vào.',
        chart: VC(262, 110, [ { to: 102, n: 5, vol: 1.3 }, { c: [102, 102.3, 99.8, 101.6], vol: 3.0, mark: 'SV' }, { to: 104, n: 3, vol: 1.2 },
          { to: 102.4, n: 2, vol: 0.7 }, { c: [102.4, 102.6, 101.6, 102.4], vol: 0.45, mark: 'T' }, { c: [102.4, 103.0, 102.3, 102.8], vol: 0.8, mark: 'E' },
          { c: [102.8, 103.0, 101.4, 101.6], vol: 2.6, mark: 'W' }, { to: 99, n: 3, vol: 1.6 } ],
          [ B('T', 'Test', 'green', true), B('W', 'Cung mạnh → thoát', 'red', true), V('W', 'Cao', 'red'),
            { type: 'line', x1: 'E', x2: 'end', y: 101.4, color: 'gray', label: 'SL gốc', labelPos: 'right', below: true, dash: true } ], 420),
        legend: [['green', 'Điểm vào'], ['red', 'Tín hiệu hủy']],
        steps: [
          'Mua sau Test volume thấp, SL dưới đáy Test.',
          'Ngay sau đó, một nến giảm <b>spread rộng, volume cao</b>, đóng sát đáy Test.',
          'Đây là bằng chứng cung còn rất mạnh: ý tưởng "Test thành công" đã sai.',
          'Thoát ở giá đóng cửa nến này thay vì chờ chạm SL. Thiệt hại nhỏ hơn, tâm lý thoải mái hơn.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Trong chuỗi sức mạnh trên biểu đồ, điểm vào lệnh đầu tiên hợp lý nhất là điểm nào?',
        chart: VC(271, 112, STRONG.slice(0, 6), [ P('SC.l', 'A', 'navy', 'below'), P('AR.h', 'B', 'navy'), P('T.l', 'C', 'navy', 'below'), P('SOS.h', 'D', 'navy') ]),
        options: ['A: Selling Climax', 'B: đỉnh nhịp hồi', 'C: Test volume thấp', 'D: đỉnh Sign of Strength'], answer: 2,
        explain: 'C có đủ dấu vết mua (SC) và xác nhận (Test volume thấp), SL ngắn dưới đáy Test.' },
      { level: 2, q: 'Đang giữ lệnh mua, xuất hiện nến X tại kháng cự. Nên làm gì?',
        chart: VC(272, 100, UTSEQ.slice(0, 4), [ { type: 'line', x1: 'R', y: 104.2, color: 'red', label: 'Kháng cự', labelPos: 'left' }, B('UT', 'X', 'navy'), V('UT', 'Cao', 'navy') ]),
        options: ['Mua thêm', 'Chốt lời hoặc siết SL: X là Upthrust volume cao', 'Bỏ SL', 'Không làm gì'], answer: 1,
        explain: 'Upthrust volume cao tại kháng cự là dấu vết bán. Bảo vệ lợi nhuận trước.' },
      { level: 2, q: 'Sau No Supply 2, SL của lệnh mua nên dời lên điểm nào?',
        chart: VC(273, 112, STRONG, [ P('T.l', 'A', 'navy', 'below'), P('NS1.l', 'B', 'navy', 'below'), P('NS2.l', 'C', 'navy', 'below'), P('NS2.h', 'D', 'navy') ]),
        options: ['A: đáy Test ban đầu', 'B: đáy No Supply 1', 'C: dưới đáy No Supply 2', 'D: trên đỉnh No Supply 2'], answer: 2,
        explain: 'Mỗi tín hiệu xác nhận mới tạo đáy cấu trúc mới. SL dời lên ngay dưới đáy tín hiệu gần nhất. D nằm trên giá hiện tại, không hợp lệ.' },
      { level: 2, q: 'Xu hướng tăng rất mạnh, bối cảnh nền mạnh. Nến X là No Demand nhỏ. Theo checklist, có nên bán?',
        chart: VC(274, 100, [ { to: 103.5, n: 4, vol: 1.6 }, { to: 102.6, n: 2, vol: 0.6 }, { to: 106, n: 4, vol: 1.6 }, { c: [106, 106.4, 105.9, 106.3], vol: 0.45, mark: 'X' } ],
          [ B('X', 'X', 'navy', true), V('X', 'Thấp', 'navy') ]),
        options: ['Có, bán ngay', 'Không: tín hiệu ngược bối cảnh, không có dấu vết bán, không ở kháng cự', 'Có, bán gấp đôi', 'Có, nếu RSI trên 70'], answer: 1,
        explain: 'Checklist yêu cầu bối cảnh, vị trí và tín hiệu cùng chiều. Ở đây chỉ có tín hiệu, hai yếu tố kia ngược lại.' },
      { level: 3, q: 'Sau khi phá hỗ trợ bằng nến volume cao, giá hồi lên với nến X volume rất thấp. Đây là cơ hội gì?',
        chart: VC(275, 104, [ { to: 102, n: 3, vol: 1.0, mark: 'S' }, { to: 104, n: 3, vol: 0.9 }, { to: 102.1, n: 3, vol: 1.0 }, { big: -2.6, vol: 2.6, mark: 'BD' },
          { to: 100.8, n: 2, vol: 0.8 }, { c: [100.8, 101.7, 100.7, 101.6], vol: 0.35, mark: 'X' } ],
          [ { type: 'line', x1: 'S', x2: 'end', y: 101.9, color: 'navy', label: 'Hỗ trợ → kháng cự', labelPos: 'left' }, B('BD', 'Phá vỡ', 'red', true), B('X', 'X', 'navy', true) ]),
        options: ['Mua vì giá đang hồi', 'Bán: No Demand khi retest hỗ trợ cũ (nay là kháng cự)', 'Đứng ngoài vì volume thấp', 'Shakeout'], answer: 1,
        explain: 'Phá vỡ có volume cao, nhịp hồi thiếu cầu về mức đổi vai: điểm bán SL ngắn trên đỉnh nến X.' },
      { level: 3, q: 'Lệnh mua: Entry 102.8, SL 101.4. Ngay sau đó xuất hiện nến giảm spread rộng volume cao, đóng 101.6. Xử lý tốt nhất?',
        chart: VC(276, 110, [ { to: 102, n: 5, vol: 1.3 }, { c: [102, 102.3, 99.8, 101.6], vol: 3.0, mark: 'SV' }, { to: 104, n: 3, vol: 1.2 },
          { to: 102.4, n: 2, vol: 0.7 }, { c: [102.4, 102.6, 101.6, 102.4], vol: 0.45, mark: 'T' }, { c: [102.4, 103.0, 102.3, 102.8], vol: 0.8, mark: 'E' },
          { c: [102.8, 103.0, 101.5, 101.6], vol: 2.6, mark: 'W' } ],
          [ B('E', 'Entry', 'green'), B('W', '?', 'navy', true), V('W', 'Cao', 'navy') ]),
        options: ['Giữ nguyên, chờ chạm SL', 'Thoát ở 101.6: tín hiệu cung mạnh đã làm ý tưởng sai', 'Mua thêm để trung bình giá', 'Dời SL xuống sâu hơn'], answer: 1,
        explain: 'Thoát sớm khi có bằng chứng ý tưởng sai giúp lỗ 1.2 điểm thay vì 1.4 điểm, và tránh trượt giá nếu cung tiếp tục mạnh.' }
    ]
  };
})();
