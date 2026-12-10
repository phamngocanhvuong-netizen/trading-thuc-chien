/* ==========================================================
   ICT – SMC  |  Bổ sung ví dụ & bài tập có biểu đồ cho bài 1 – 5
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['ict-smc'] = window.TT_EXTRA['ict-smc'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const C = (seed, start, seq, ann, height) => ({ seed, start, height: height || 320, seq, ann });
  const L = (x1, x2, y, label, color, labelPos, below, dash) => ({ type: 'line', x1, x2, y, label, color: color || 'navy', labelPos: labelPos || 'right', below, dash });
  const Z = (x1, x2, y1, y2, label, color, labelPos) => ({ type: 'zone', x1, x2, y1, y2, label, color: color || 'blue', labelPos: labelPos || 'right' });
  const FIB_UP = (x1, lo, hi) => ({ type: 'fib', x1, x2: 'end', from: lo, to: hi, pd: true, ote: true });
  const FIB_DN = (x1, hi, lo) => ({ type: 'fib', x1, x2: 'end', from: hi, to: lo, pd: true, ote: true });

  /* ---------- Chuỗi giá dùng lại ---------- */
  const EQL = [ { to: 103, n: 3 }, { to: 100.2, n: 3, mark: 'E1' }, { to: 102.6, n: 3 }, { to: 100.25, n: 3, mark: 'E2' }, { to: 101.6, n: 2 },
    { c: [101.6, 101.8, 99.3, 101.2], mark: 'SW' }, { big: 1.8, mark: 'D' } ];
  const EQH = [ { to: 100, n: 3 }, { to: 104.8, n: 4, mark: 'H1' }, { to: 102.8, n: 3 }, { to: 104.85, n: 3, mark: 'H2' }, { to: 101.4, n: 4, mark: 'LOW' } ];
  const UPTREND = [ { to: 102, n: 3, mark: 'L0' }, { to: 105, n: 3, mark: 'H1' }, { to: 103.4, n: 2, mark: 'L1' }, { to: 107, n: 3, mark: 'H2' },
    { to: 105, n: 2, mark: 'L2' }, { to: 109, n: 3, mark: 'H3' }, { to: 107.2, n: 2, mark: 'L3' } ];
  const DOWNTREND = [ { to: 108, n: 3, mark: 'H0' }, { to: 105, n: 3, mark: 'L1' }, { to: 106.6, n: 2, mark: 'H1' }, { to: 103, n: 3, mark: 'L2' },
    { to: 104.8, n: 2, mark: 'H2' }, { to: 101, n: 3, mark: 'L3' }, { to: 102.6, n: 2, mark: 'H3' } ];
  const CHOCH = [ ...DOWNTREND, { to: 100.2, n: 2, mark: 'LL' }, { to: 101.8, n: 2, mark: 'LH2' }, { to: 100.9, n: 1, mark: 'HL' }, { big: 2.6, mark: 'CH' } ];
  const SWING_UP = [ { to: 100, n: 2, mark: 'L' }, { to: 105, n: 5 }, { to: 106, n: 2, mark: 'H' } ];

  /* ================= BÀI 1: Tổng quan ================= */
  X.add.l1 = {
    examples: [
      {
        title: 'Retail đặt SL dưới đáy đôi, Smart Money quét rồi mua',
        desc: 'Câu chuyện thanh khoản đằng sau một cú "phá vỡ hỗ trợ".',
        chart: C(1001, 101, [ ...EQL, { to: 105.5, n: 5 } ],
          [ L('E1', 'SW', 100.2, 'Đáy đôi (SSL)', 'orange', 'left', true), P('SW.l', 'Quét SL', 'orange', 'below'), B('D', 'Đảo chiều', 'green') ], 380),
        legend: [['orange', 'Thanh khoản bên bán'], ['green', 'Smart Money mua']],
        steps: [
          'Hai đáy bằng nhau quanh 100.2 trông như "hỗ trợ cứng". Retail mua ở đây, SL ngay dưới.',
          'Một số người khác chờ "phá hỗ trợ" để bán, lệnh Sell Stop cũng nằm dưới 100.2.',
          'Giá đâm xuống 99.3: SL của người mua và lệnh bán phá vỡ cùng khớp. Smart Money nhận toàn bộ lượng bán đó.',
          'Nến tăng lực đóng ngược lên trên: thanh khoản đã được lấy, giá đi lên.'
        ]
      },
      {
        title: 'Thanh khoản là nam châm: giá tìm đến Equal Highs',
        desc: 'Lệnh chờ phía trên đỉnh bằng nhau hút giá.',
        chart: C(1002, 101, [ ...EQH, { to: 105.8, n: 5, mark: 'RUN' }, { to: 103.5, n: 3 } ],
          [ L('H1', 'RUN', 104.85, 'EQH (BSL)', 'orange', 'left'), P('RUN.h', 'Lấy BSL', 'orange'), { type: 'arrow', x1: 'LOW', y1: 101.6, x2: 'RUN-1', y2: 104.6, color: 'green' } ], 380),
        legend: [['orange', 'Thanh khoản bên mua'], ['green', 'Hướng hút giá']],
        steps: [
          'Hai đỉnh bằng nhau quanh 104.85: rất nhiều lệnh Buy Stop và SL của người bán nằm phía trên.',
          'Giá điều chỉnh xuống, sau đó quay lại hướng thẳng tới vùng thanh khoản.',
          'Giá vượt EQH, kích hoạt lượng lệnh chờ. Smart Money dùng lượng mua này để bán ra.',
          'Sau khi lấy thanh khoản, giá quay đầu giảm.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Trên biểu đồ, thanh khoản bên bán (SSL) tập trung nhiều nhất ở đâu?',
        chart: C(1011, 101, EQL.slice(0, 5), [ P('E1.l', 'A', 'navy', 'below'), P('E1+2.h', 'B', 'navy'), P('end.c', 'C', 'navy'), P('0.o', 'D', 'navy') ]),
        options: ['A: dưới hai đáy bằng nhau', 'B: đỉnh nhịp hồi', 'C: giá hiện tại', 'D: điểm đầu biểu đồ'], answer: 0,
        explain: 'Hai đáy bằng nhau thu hút SL của người mua và lệnh Sell Stop: thanh khoản bên bán.' },
      { level: 1, q: 'Tại X, điều gì vừa xảy ra?',
        chart: C(1012, 101, [ ...EQL, { to: 104.5, n: 3 } ], [ L('E1', 'SW', 100.2, 'EQL', 'orange', 'left', true), P('SW.l', 'X', 'navy', 'below') ]),
        options: ['Phá vỡ hỗ trợ thật', 'Quét thanh khoản bên bán dưới Equal Lows rồi đảo chiều', 'Tạo đỉnh mới', 'Không có gì'], answer: 1,
        explain: 'Giá xuyên đáy rồi đóng lại phía trên và tăng mạnh: dấu hiệu quét SSL.' },
      { level: 1, q: 'Phía trên đường đánh dấu là loại thanh khoản nào?',
        chart: C(1013, 101, EQH, [ L('H1', 'end', 104.85, '?', 'orange', 'left') ]),
        options: ['Sell-side Liquidity', 'Buy-side Liquidity', 'Không có thanh khoản', 'FVG'], answer: 1,
        explain: 'Trên đỉnh bằng nhau có lệnh Buy Stop và SL của người bán: Buy-side Liquidity.' },
      { level: 2, q: 'Giá vượt kháng cự X rồi quay đầu giảm mạnh ngay sau đó. Theo SMC, người bị kẹt là ai?',
        chart: C(1014, 101, [ ...EQH, { to: 105.8, n: 5, mark: 'RUN' }, { big: -2.6, mark: 'DROP' } ], [ L('H1', 'RUN', 104.85, 'Kháng cự', 'red', 'left'), P('RUN.h', 'X', 'navy') ]),
        options: ['Người bán khống ở kháng cự', 'Người mua phá vỡ: họ mua đúng lúc Smart Money bán', 'Không ai bị kẹt', 'Smart Money'], answer: 1,
        explain: 'Lệnh mua phá vỡ là thanh khoản cho Smart Money bán ra. Khi giá quay đầu, họ bị kẹt.' },
      { level: 2, q: 'Vùng được đánh dấu là vùng mất cân bằng do nến lực để lại. Theo SMC, giá thường làm gì với vùng này?',
        chart: C(1015, 100, [ { to: 101, n: 3 }, { c: [101, 101.4, 100.6, 101.2], mark: 'F1' }, { big: 3.4, mark: 'F2' }, { c: [104.6, 105.6, 102.6, 105.3], mark: 'F3' }, { to: 107, n: 3 } ],
          [ Z('F1', 'end', 'F1.h', 'F3.l', '?', 'blue') ]),
        options: ['Không bao giờ quay lại', 'Thường quay lại lấp một phần hoặc toàn bộ trước khi đi tiếp', 'Giá luôn giảm', 'Đây là thanh khoản bên mua'], answer: 1,
        explain: 'Giá có xu hướng quay lại cân bằng vùng mất cân bằng (FVG) trước khi tiếp tục.' },
      { level: 3, q: 'Theo tư duy SMC, trader nên đặt SL ở đâu để tránh bị quét như đám đông?',
        chart: C(1016, 101, EQL.slice(0, 5), [ P('E2.l', 'A', 'navy', 'below'), { type: 'label', x: 'E2', y: 99.0, text: 'B', color: 'navy' }, P('end.c', 'C', 'navy') ]),
        options: ['A: sát ngay dưới đáy đôi như mọi người', 'B: dưới vùng thanh khoản hoặc dưới POI thật bên dưới, sau khi có xác nhận', 'C: không cần SL', 'Đặt SL rất xa, 10% tài khoản'], answer: 1,
        explain: 'SL nằm cùng chỗ với đám đông dễ bị quét. Tốt hơn là chờ quét xong, vào lệnh sau xác nhận, SL dưới đáy quét.' }
    ]
  };

  /* ================= BÀI 2: Cấu trúc thị trường ================= */
  X.add.l2 = {
    examples: [
      {
        title: 'Gọi tên từng điểm swing trong xu hướng tăng',
        desc: 'Chuỗi HH – HL và Strong Low.',
        chart: C(1021, 100, [ ...UPTREND, { to: 110.5, n: 3, mark: 'H4' } ],
          [ P('H1.h', 'H', 'gray'), P('L1.l', 'HL', 'green', 'below'), P('H2.h', 'HH', 'green'), P('L2.l', 'HL', 'green', 'below'), P('H3.h', 'HH', 'green'),
            P('L3.l', 'Strong Low', 'teal', 'below'), P('H4.h', 'Weak High', 'orange') ], 380),
        legend: [['green', 'Cấu trúc tăng'], ['teal', 'Đáy tạo ra BOS gần nhất'], ['orange', 'Đỉnh chưa bị phá']],
        steps: [
          'Mỗi đỉnh mới cao hơn đỉnh trước (HH), mỗi đáy mới cao hơn đáy trước (HL).',
          '<b>Strong Low</b>: đáy đã tạo ra cú phá đỉnh (BOS) gần nhất. Nếu đáy này bị phá, xu hướng tăng bị nghi ngờ.',
          '<b>Weak High</b>: đỉnh mới nhất, chưa được bảo vệ, thường bị phá tiếp nếu xu hướng còn.',
          'Mua ở vùng gần Strong Low, mục tiêu vượt Weak High.'
        ]
      },
      {
        title: 'Xu hướng tăng yếu đi: đỉnh không còn cao hơn',
        desc: 'Lower High đầu tiên là cảnh báo.',
        chart: C(1022, 100, [ ...UPTREND.slice(0, 6), { to: 106.8, n: 2, mark: 'L3' }, { to: 108.4, n: 2, mark: 'LH' }, { to: 104.4, n: 4, mark: 'BRK' } ],
          [ P('H3.h', 'HH', 'green'), P('LH.h', 'LH', 'red'), L('L2', 'end', 105, 'Đáy L2', 'gray', 'left', true, true), P('BRK.l', 'Phá đáy', 'red', 'below') ], 380),
        legend: [['green', 'Đỉnh cuối của xu hướng tăng'], ['red', 'Dấu hiệu đảo chiều']],
        steps: [
          'Xu hướng tăng với HH – HL rõ ràng.',
          'Nhịp tăng sau không vượt được đỉnh cũ: tạo <b>Lower High</b>.',
          'Giá giảm phá đáy gần nhất: cấu trúc tăng bị phá.',
          'Đây là bối cảnh để chuyển từ tìm lệnh mua sang quan sát lệnh bán.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Biểu đồ đang ở xu hướng nào?',
        chart: C(1031, 100, UPTREND, []),
        options: ['Tăng (HH – HL)', 'Giảm (LH – LL)', 'Đi ngang', 'Không xác định'], answer: 0,
        explain: 'Các đỉnh và đáy đều cao dần: xu hướng tăng.' },
      { level: 1, q: 'Điểm X là gì trong cấu trúc giảm?',
        chart: C(1032, 108, DOWNTREND, [ P('L2.l', 'X', 'navy', 'below') ]),
        options: ['HH', 'HL', 'LH', 'LL'], answer: 3, fixed: true,
        explain: 'X thấp hơn đáy trước: Lower Low.' },
      { level: 1, q: 'Điểm X là gì trong cấu trúc giảm?',
        chart: C(1033, 108, DOWNTREND, [ P('H2.h', 'X', 'navy') ]),
        options: ['HH', 'HL', 'LH', 'LL'], answer: 2, fixed: true,
        explain: 'X là đỉnh hồi thấp hơn đỉnh hồi trước: Lower High.' },
      { level: 2, q: 'Đâu là Strong Low trong xu hướng tăng này?',
        chart: C(1034, 100, [ ...UPTREND, { to: 110.5, n: 3 } ], [ P('L0.l', 'A', 'navy', 'below'), P('L1.l', 'B', 'navy', 'below'), P('L3.l', 'C', 'navy', 'below'), P('H3.h', 'D', 'navy') ]),
        options: ['A', 'B', 'C', 'D'], answer: 2, fixed: true,
        explain: 'C là đáy gần nhất đã tạo ra cú phá đỉnh mới. Đáy này cần được giữ để xu hướng tăng còn hiệu lực.' },
      { level: 2, q: 'Trong xu hướng giảm này, vùng nào hợp lý để tìm lệnh bán?',
        chart: C(1035, 108, DOWNTREND, [ P('H3.h', 'A', 'navy'), P('L3.l', 'B', 'navy', 'below'), P('0.o', 'C', 'navy') ]),
        options: ['A: nhịp hồi lên tạo LH', 'B: đáy thấp nhất', 'C: điểm đầu biểu đồ', 'Không có vùng nào'], answer: 0,
        explain: 'Trong xu hướng giảm, bán ở nhịp hồi (Premium) gần LH, không bán đuổi ở đáy.' },
      { level: 3, q: 'Xu hướng tăng vừa tạo Lower High, giá đang giảm về đáy L2. Nhận định đúng?',
        chart: C(1036, 100, [ ...UPTREND.slice(0, 6), { to: 106.8, n: 2 }, { to: 108.4, n: 2, mark: 'LH' }, { to: 105.6, n: 3 } ],
          [ P('LH.h', 'LH', 'red'), L('L2', 'end', 105, 'Đáy L2', 'gray', 'left', true, true) ]),
        options: ['Xu hướng tăng vẫn mạnh, mua thêm', 'Cảnh báo yếu đi; nếu thân nến đóng dưới L2 thì cấu trúc tăng bị phá', 'Xu hướng giảm đã xác nhận', 'Không có ý nghĩa'], answer: 1,
        explain: 'LH là cảnh báo. Xác nhận cần phá đáy cấu trúc bằng thân nến.' }
    ]
  };

  /* ================= BÀI 3: BOS & CHoCH ================= */
  X.add.l3 = {
    examples: [
      {
        title: 'CHoCH tăng sau chuỗi LH – LL',
        desc: 'Lần đầu tiên giá phá lên trên một đỉnh hồi.',
        chart: C(1041, 108, [ ...CHOCH, { to: 104.6, n: 4 } ],
          [ P('H3.h', 'LH', 'red'), P('LL.l', 'LL', 'red', 'below'), L('H3', 'CH+1', 102.6, 'CHoCH', 'green', 'right'), B('CH', 'Nến lực', 'green', true) ], 380),
        legend: [['red', 'Cấu trúc giảm cũ'], ['green', 'Đổi tính chất']],
        steps: [
          'Xu hướng giảm với LH – LL.',
          'Giá tạo đáy LL mới, hồi lên tạo đỉnh nhỏ, rồi một nến lực tăng.',
          'Nến lực <b>đóng cửa trên đỉnh LH gần nhất</b> (102.6): CHoCH tăng.',
          'Đây mới là dấu hiệu đầu tiên. Cần thêm HL và BOS tăng để xác nhận xu hướng mới.'
        ]
      },
      {
        title: 'BOS bằng thân nến và râu nến: khác nhau thế nào?',
        desc: 'Chỉ giá đóng cửa mới xác nhận phá cấu trúc.',
        chart: C(1042, 100, [ { to: 104, n: 3, mark: 'H1' }, { to: 102, n: 3 }, { c: [102, 104.8, 101.9, 103.6], mark: 'W' }, { to: 102.4, n: 2 }, { big: 2.4, mark: 'BOS' }, { to: 106, n: 2 } ],
          [ L('H1', 'end', 104.1, 'Đỉnh H1', 'navy', 'left'), B('W', 'Chỉ râu', 'orange'), B('BOS', 'Thân đóng trên', 'green', true) ], 380),
        legend: [['orange', 'Không phải BOS'], ['green', 'BOS hợp lệ']],
        steps: [
          'Đỉnh H1 tại 104.1.',
          'Nến W có râu vượt lên 104.8 nhưng đóng cửa dưới 104.1: đây là quét thanh khoản, không phải BOS.',
          'Sau đó một nến lực đóng cửa hẳn trên H1: <b>BOS hợp lệ</b>.',
          'Dùng đóng cửa để xác nhận giúp tránh nhầm quét thanh khoản là phá cấu trúc.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Đường X là sự kiện gì?',
        chart: C(1051, 100, [ ...UPTREND, { to: 110, n: 3 } ], [ L('H2', 'H3', 107, 'X', 'navy', 'left') ]),
        options: ['BOS tăng (tiếp diễn)', 'CHoCH giảm', 'Quét thanh khoản', 'Equal Highs'], answer: 0,
        explain: 'Trong xu hướng tăng, giá đóng cửa vượt đỉnh trước: Break of Structure theo hướng xu hướng.' },
      { level: 1, q: 'Nến X có phải BOS tăng không?',
        chart: C(1052, 100, [ { to: 104, n: 3, mark: 'H1' }, { to: 102, n: 3 }, { c: [102, 104.8, 101.9, 103.6], mark: 'X' }, { to: 102.6, n: 2 } ], [ L('H1', 'end', 104.1, 'Đỉnh', 'navy', 'left'), B('X', 'X', 'navy') ]),
        options: ['Có, vì râu vượt đỉnh', 'Không: thân nến đóng cửa dưới đỉnh, chỉ là quét thanh khoản', 'Có, là CHoCH', 'Không thể biết'], answer: 1,
        explain: 'BOS cần thân nến đóng cửa vượt mức. Râu vượt rồi rút về là quét.' },
      { level: 2, q: 'Sau chuỗi LH – LL, nến X đóng cửa trên đỉnh LH gần nhất. Đây là gì?',
        chart: C(1053, 108, CHOCH, [ P('LH2.h', 'LH', 'red'), B('CH', 'X', 'navy', true) ]),
        options: ['BOS giảm', 'CHoCH tăng: dấu hiệu đầu tiên của đảo chiều', 'Quét thanh khoản', 'Equal Lows'], answer: 1,
        explain: 'Phá cấu trúc ngược hướng xu hướng hiện tại lần đầu tiên: Change of Character.' },
      { level: 2, q: 'Sau CHoCH tăng, dấu hiệu nào xác nhận xu hướng tăng mới?',
        chart: C(1054, 108, [ ...CHOCH, { to: 102, n: 2, mark: 'HL2' }, { to: 104.6, n: 3, mark: 'BOS' } ], [ L('H3', 'CH+1', 102.6, 'CHoCH', 'green', 'right'), P('HL2.l', 'A', 'navy', 'below'), P('BOS.h', 'B', 'navy') ]),
        options: ['Chỉ cần CHoCH là đủ', 'Đáy HL (A) giữ trên LL, rồi BOS tăng (B) phá đỉnh CHoCH', 'Giá giảm lại về LL', 'RSI trên 70'], answer: 1,
        explain: 'Xu hướng mới cần cấu trúc mới: HL rồi HH (BOS) theo hướng tăng.' },
      { level: 2, q: 'Trong xu hướng tăng, nến X đóng cửa dưới đáy tạo BOS gần nhất (Strong Low). Đây là gì?',
        chart: C(1055, 100, [ ...UPTREND, { to: 108.6, n: 2 }, { big: -2.6, mark: 'X' } ], [ L('L3', 'end', 107.2, 'Strong Low', 'teal', 'left', true), B('X', 'X', 'navy', true) ]),
        options: ['BOS tăng', 'CHoCH giảm', 'Quét thanh khoản bên mua', 'FVG'], answer: 1,
        explain: 'Phá đáy bảo vệ xu hướng tăng bằng thân nến: dấu hiệu đầu tiên xu hướng đổi chiều.' },
      { level: 3, q: 'CHoCH tăng trên M5 có nến lực để lại FVG, xảy ra trong POI H4 vùng Discount. Theo ICT đây gọi là gì và ý nghĩa?',
        chart: C(1056, 108, [ ...CHOCH, { to: 103.2, n: 2 } ], [ L('H3', 'end', 102.6, 'MSS', 'green', 'left'), B('CH', 'Displacement', 'green', true) ]),
        options: ['MSS (Market Structure Shift): xác nhận mạnh cho lệnh mua theo bias HTF', 'BOS giảm', 'Không có giá trị', 'Judas Swing giảm'], answer: 0,
        explain: 'MSS là CHoCH có displacement. Khi xảy ra tại POI HTF cùng bias, đây là xác nhận vào lệnh chất lượng.' }
    ]
  };

  /* ================= BÀI 4: Thanh khoản ================= */
  X.add.l4 = {
    examples: [
      {
        title: 'Quét đáy ngày trước (PDL) rồi đảo chiều',
        desc: 'Mức PDL là vùng thanh khoản quen thuộc trong ngày.',
        chart: C(1061, 103, [ { to: 101, n: 4, mark: 'PDL' }, { to: 104, n: 4 }, { to: 102.4, n: 3 }, { c: [102.4, 102.6, 100.2, 101.6], mark: 'SW' }, { big: 2.2, mark: 'MSS' }, { to: 106, n: 4 } ],
          [ L('PDL', 'SW', 100.9, 'PDL', 'orange', 'left', true), P('SW.l', 'Quét PDL', 'orange', 'below'), B('MSS', 'MSS', 'green') ], 380),
        legend: [['orange', 'Thanh khoản bên bán của ngày trước'], ['green', 'Xác nhận đảo chiều']],
        steps: [
          'Đáy ngày hôm trước (PDL) là nơi tập trung SL của người mua trong ngày.',
          'Đầu phiên mới, giá giảm xuyên PDL: lấy thanh khoản bên bán.',
          'Nến đóng lại trên PDL, sau đó nến lực tăng tạo MSS.',
          'Mục tiêu tiếp theo: đỉnh ngày trước (PDH), thanh khoản bên mua.'
        ]
      },
      {
        title: 'Thanh khoản đường xu hướng',
        desc: 'Các đáy tăng dần đều đặn là "đường ray" chứa SL.',
        chart: C(1062, 100, [ { to: 101, n: 2, mark: 'T1' }, { to: 103, n: 3 }, { to: 102, n: 2, mark: 'T2' }, { to: 104, n: 3 }, { to: 103, n: 2, mark: 'T3' }, { to: 105, n: 3 },
          { to: 103.2, n: 2 }, { big: -2.6, mark: 'SW' }, { to: 100.2, n: 2, mark: 'BOT' }, { to: 106.5, n: 5 } ],
          [ { type: 'seg', x1: 'T1', y1: 'T1.l', x2: 'T2', y2: 'T2.l', extendTo: 'SW', color: 'orange', label: 'Trendline liquidity' }, P('BOT.l', 'Quét xong', 'green', 'below') ], 380),
        legend: [['orange', 'SL dọc theo đường xu hướng']],
        steps: [
          'Ba đáy tăng dần nối thành đường xu hướng đẹp. Retail mua mỗi lần chạm, SL dưới đường.',
          'Lượng SL tích tụ dọc đường xu hướng.',
          'Giá đâm thủng đường xu hướng, quét toàn bộ SL.',
          'Sau khi lấy thanh khoản, giá đảo chiều tăng mạnh.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Buy-side Liquidity trên biểu đồ nằm ở đâu?',
        chart: C(1071, 101, EQH, [ P('H1.h', 'A', 'navy'), P('LOW.l', 'B', 'navy', 'below'), P('H1+2.l', 'C', 'navy', 'below') ]),
        options: ['A: trên các đỉnh bằng nhau', 'B: dưới đáy gần nhất', 'C: giữa nhịp', 'Không có'], answer: 0,
        explain: 'BSL nằm trên các đỉnh, đặc biệt là đỉnh bằng nhau.' },
      { level: 1, q: 'Tại X, giá đã làm gì?',
        chart: C(1072, 103, [ { to: 101, n: 4, mark: 'PDL' }, { to: 104, n: 4 }, { to: 102.4, n: 3 }, { c: [102.4, 102.6, 100.2, 101.6], mark: 'SW' }, { big: 2.2 } ],
          [ L('PDL', 'end', 100.9, 'PDL', 'orange', 'left', true), P('SW.l', 'X', 'navy', 'below') ]),
        options: ['Phá PDL thật, giảm tiếp', 'Quét thanh khoản dưới PDL rồi đóng lại phía trên', 'Tạo FVG', 'Quét BSL'], answer: 1,
        explain: 'Râu xuyên PDL, thân đóng lại trên PDL, nến sau tăng lực: quét SSL.' },
      { level: 2, q: 'Đâu là dấu hiệu cho thấy X là phá vỡ thật chứ không phải quét?',
        chart: C(1073, 103, [ { to: 101, n: 4, mark: 'PDL' }, { to: 104, n: 4 }, { to: 102.4, n: 3 }, { big: -2.6, mark: 'X' }, { to: 99.2, n: 2 }, { to: 100.6, n: 2, mark: 'RT' }, { to: 97.5, n: 3 } ],
          [ L('PDL', 'end', 100.9, 'PDL', 'orange', 'left'), B('X', 'X', 'navy', true) ]),
        options: ['Nến X có râu dưới dài', 'Thân nến đóng hẳn dưới PDL, nhịp hồi bị chặn dưới PDL và giá giảm tiếp', 'Giá quay lại trên PDL ngay', 'Không có dấu hiệu'], answer: 1,
        explain: 'Quét thì đóng lại bên trong. Phá thật thì đóng ngoài, retest thất bại và đi tiếp.' },
      { level: 2, q: 'Các đáy tăng dần nối thành đường xu hướng. Theo SMC, vùng dưới đường này chứa gì?',
        chart: C(1074, 100, [ { to: 101, n: 2, mark: 'T1' }, { to: 103, n: 3 }, { to: 102, n: 2, mark: 'T2' }, { to: 104, n: 3 }, { to: 103, n: 2, mark: 'T3' }, { to: 105, n: 3 } ],
          [ { type: 'seg', x1: 'T1', y1: 'T1.l', x2: 'T2', y2: 'T2.l', extendTo: 'end', color: 'navy', label: '?' } ]),
        options: ['Hỗ trợ không thể phá', 'Thanh khoản bên bán (SL của người mua theo đường xu hướng)', 'Thanh khoản bên mua', 'FVG'], answer: 1,
        explain: 'Đường xu hướng càng "đẹp", càng nhiều SL tích tụ bên dưới: mục tiêu của Smart Money.' },
      { level: 2, q: 'Mua sau khi giá quét EQL và có MSS. SL hợp lý ở đâu?',
        chart: C(1075, 101, EQL, [ P('SW.l', 'A', 'navy', 'below'), P('E2.l', 'B', 'navy', 'below'), P('D.h', 'C', 'navy'), P('E1+2.h', 'D', 'navy') ]),
        options: ['A: dưới đáy quét', 'B: ngay dưới EQL cũ', 'C: trên đỉnh nến MSS', 'D: đỉnh nhịp hồi'], answer: 0,
        explain: 'Đáy quét là mức Smart Money đã bảo vệ. Nếu bị phá, ý tưởng sai. B nằm ngay trong vùng vừa bị quét.' },
      { level: 3, q: 'Giá vừa quét thanh khoản dưới EQL và đảo chiều. Mục tiêu chốt lời hợp lý nhất?',
        chart: C(1076, 101, [ { to: 104.5, n: 3, mark: 'TOP' }, ...EQL.slice(1) ], [ L('TOP', 'end', 104.5, 'Đỉnh gần nhất (BSL)', 'green', 'left'), P('SW.l', 'Quét', 'orange', 'below') ]),
        options: ['Ngay tại EQL', 'Đỉnh gần nhất phía trên: nơi có thanh khoản bên mua', 'Không cần TP', 'Đáy quét'], answer: 1,
        explain: 'Giá di chuyển từ thanh khoản này sang thanh khoản khác. Sau khi lấy SSL, mục tiêu là BSL đối diện.' }
    ]
  };

  /* ================= BÀI 5: Premium & Discount, OTE ================= */
  X.add.l5 = {
    examples: [
      {
        title: 'Vẽ dealing range và xác định EQ',
        desc: 'Từ đáy swing đến đỉnh swing gần nhất.',
        chart: C(1081, 100, [ ...SWING_UP, { to: 103.4, n: 3, mark: 'R' } ], [ FIB_UP('L', 'L.l', 'H.h'), P('R.l', 'Giá ở Discount', 'green', 'below') ], 380),
        legend: [['red', 'Premium: trên 50%'], ['green', 'Discount: dưới 50%'], ['blue', 'OTE']],
        steps: [
          'Dealing range: từ đáy swing 100 đến đỉnh swing 106.',
          'EQ (50%) = 103. Trên EQ là Premium, dưới EQ là Discount.',
          'Trong xu hướng tăng, chỉ tìm lệnh mua khi giá điều chỉnh về Discount.',
          'Vùng OTE (62% – 79%) là nơi ưu tiên nhất trong Discount.'
        ]
      },
      {
        title: 'OTE trùng với FVG: điểm vào chất lượng cao',
        desc: 'Hai yếu tố cùng một vùng giá.',
        chart: C(1082, 100, [ { to: 100, n: 2, mark: 'L' }, { to: 101.2, n: 2 }, { c: [101.2, 101.6, 100.9, 101.4], mark: 'F1' }, { big: 3, mark: 'F2' }, { c: [104.4, 105.2, 102.6, 104.9], mark: 'F3' },
          { to: 106, n: 2, mark: 'H' }, { to: 102.1, n: 4, mark: 'R' }, { to: 107, n: 4 } ],
          [ FIB_UP('L', 'L.l', 'H.h'), Z('F1', 'end', 'F1.h', 'F3.l', 'FVG', 'purple'), P('R.l', 'OTE + FVG', 'green', 'below') ], 400),
        legend: [['blue', 'OTE'], ['purple', 'FVG']],
        steps: [
          'Nhịp tăng 100 → 106 để lại FVG 101.6 – 102.6.',
          'OTE 62% – 79% nằm khoảng 101.3 – 102.3, trùng phần lớn với FVG.',
          'Giá điều chỉnh vào vùng trùng lặp và bật lên.',
          'Nhiều yếu tố cùng vùng (OTE, FVG, Discount) tăng xác suất phản ứng.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Giá hiện tại (X) nằm ở vùng nào của dealing range?',
        chart: C(1091, 100, [ ...SWING_UP, { to: 105, n: 2, mark: 'R' } ], [ FIB_UP('L', 'L.l', 'H.h'), P('R.c', 'X', 'navy') ]),
        options: ['Premium', 'Discount', 'Đúng EQ', 'Ngoài range'], answer: 0, fixed: true,
        explain: 'X nằm trên mức 50%: vùng Premium. Không mua ở đây trong xu hướng tăng.' },
      { level: 1, q: 'Giá hiện tại (X) nằm ở vùng nào?',
        chart: C(1092, 100, [ ...SWING_UP, { to: 101.8, n: 4, mark: 'R' } ], [ FIB_UP('L', 'L.l', 'H.h'), P('R.c', 'X', 'navy', 'below') ]),
        options: ['Premium', 'Discount (trong OTE)', 'Đúng EQ', 'Ngoài range'], answer: 1, fixed: true,
        explain: 'X nằm dưới 50% và trong dải 62% – 79%: Discount, vùng OTE.' },
      { level: 2, q: 'Xu hướng giảm. Vùng nào để tìm lệnh bán?',
        chart: C(1093, 106, [ { to: 106, n: 2, mark: 'H' }, { to: 100, n: 5, mark: 'L' }, { to: 103.5, n: 3 } ], [ FIB_DN('H', 'H.h', 'L.l') ]),
        options: ['Discount', 'Premium, đặc biệt vùng OTE phía trên', 'Ngay tại đáy', 'Bất kỳ đâu'], answer: 1,
        explain: 'Bán khi giá hồi lên vùng đắt (Premium), tốt nhất là OTE 62% – 79% của nhịp giảm.' },
      { level: 2, q: 'Hai POI: OB ở mức hồi 30% và FVG trùng OTE. Ưu tiên POI nào cho lệnh mua?',
        chart: C(1094, 100, [ { to: 100, n: 2, mark: 'L' }, { to: 101.2, n: 2 }, { c: [101.2, 101.6, 100.9, 101.4], mark: 'F1' }, { big: 3, mark: 'F2' }, { c: [104.4, 105.2, 102.6, 104.9], mark: 'F3' },
          { c: [104.9, 105.1, 104.2, 104.4], mark: 'OB' }, { big: 1.6 }, { to: 106, n: 1, mark: 'H' } ],
          [ FIB_UP('L', 'L.l', 'H.h'), Z('OB', 'end', 104.2, 105.1, 'OB (Premium)', 'orange'), Z('F1', 'end', 'F1.h', 'F3.l', 'FVG (OTE)', 'purple') ]),
        options: ['OB ở Premium', 'FVG trùng OTE trong Discount', 'Như nhau', 'Không POI nào'], answer: 1,
        explain: 'POI trong Discount, trùng OTE có xác suất cao hơn POI ở Premium.' },
      { level: 2, q: 'Nhịp tăng từ 100 lên 106. Mức OTE 70.5% để mua xấp xỉ bao nhiêu?',
        options: ['101.77', '103.00', '104.23', '105.00'], answer: 0,
        explain: '106 − 6 × 0.705 = 106 − 4.23 = 101.77.' },
      { level: 3, q: 'Mua tại OTE 101.8, SL 99.8 (dưới đáy range), TP đỉnh 106. R:R xấp xỉ?',
        options: ['1:1.2', '1:2.1', '1:3', '1:4'], answer: 1,
        explain: 'Rủi ro 2, lợi nhuận 4.2. 4.2 / 2 = 2.1.' }
    ]
  };
})();
