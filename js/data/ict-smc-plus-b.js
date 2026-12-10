/* ==========================================================
   ICT – SMC  |  Bổ sung ví dụ & bài tập có biểu đồ cho bài 6 – 10
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['ict-smc'] = window.TT_EXTRA['ict-smc'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const C = (seed, start, seq, ann, height) => ({ seed, start, height: height || 320, seq, ann });
  const L = (x1, x2, y, label, color, labelPos, below, dash) => ({ type: 'line', x1, x2, y, label, color: color || 'navy', labelPos: labelPos || 'right', below, dash });
  const Z = (x1, x2, y1, y2, label, color, labelPos) => ({ type: 'zone', x1, x2, y1, y2, label, color: color || 'blue', labelPos: labelPos || 'right' });
  const VB = (x1, x2, label, color) => ({ type: 'vband', x1, x2, label, color: color || 'navy' });

  /* ---------- Chuỗi giá dùng lại ---------- */
  // Hai tầng FVG trong một nhịp tăng
  const FVG2 = [ { to: 100.8, n: 2 }, { c: [100.8, 101.1, 100.5, 100.9], mark: 'A1' }, { big: 2.6, mark: 'A2' }, { c: [103.5, 104.0, 102.1, 103.8], mark: 'A3' },
    { to: 104.2, n: 1 }, { c: [104.2, 104.5, 103.9, 104.3], mark: 'B1' }, { big: 2.2, mark: 'B2' }, { c: [106.5, 107.0, 105.2, 106.8], mark: 'B3' }, { to: 107.4, n: 1, mark: 'TOP' } ];
  const BEARFVG = [ { to: 106, n: 2 }, { c: [106, 106.3, 105.6, 105.8], mark: 'F1' }, { big: -2.8, mark: 'F2' }, { c: [103.0, 104.4, 102.6, 102.8], mark: 'F3' }, { to: 101.6, n: 2 } ];
  // Order Block
  const OB_UP = [ { to: 103, n: 3 }, { to: 101.4, n: 3 }, { c: [101.4, 101.6, 100.6, 100.8], mark: 'OB' }, { big: 3.2, mark: 'D' }, { c: [104.0, 105.0, 102.4, 104.8], mark: 'F3' },
    { to: 106, n: 2, mark: 'H' } ];
  const OB_DN = [ { to: 104, n: 3 }, { to: 106, n: 3 }, { c: [106, 106.9, 105.8, 106.7], mark: 'OB' }, { big: -3.2, mark: 'D' }, { c: [103.5, 104.6, 102.8, 103.0], mark: 'F3' },
    { to: 101.6, n: 2, mark: 'L' } ];
  const BREAKER = [ { to: 104, n: 3, mark: 'H0' }, { to: 102.2, n: 3 }, { c: [102.2, 103.2, 102.0, 103.0], mark: 'BB' }, { to: 104.8, n: 2, mark: 'SWH' },
    { to: 101, n: 4, mark: 'LL' }, { to: 102.6, n: 2 } ];
  // Ngày PO3
  const PO3_UP = [ { to: 100.3, n: 2 }, { to: 100.0, n: 2 }, { to: 100.4, n: 2 }, { to: 100.1, n: 2, mark: 'AE' }, { to: 99.4, n: 2, mark: 'MAN' },
    { big: 1.4, mark: 'MSS' }, { to: 101.6, n: 2 }, { to: 104, n: 5, mark: 'DIS' } ];
  const PO3_DN = [ { to: 100, n: 2 }, { to: 100.4, n: 2 }, { to: 100.1, n: 2 }, { to: 100.3, n: 2, mark: 'AE' }, { to: 101.0, n: 2, mark: 'MAN' },
    { big: -1.4, mark: 'MSS' }, { to: 99.0, n: 2 }, { to: 96.6, n: 5, mark: 'DIS' } ];
  // Mô hình vào lệnh hoàn chỉnh
  const MODEL = [ { to: 104, n: 3, mark: 'H0' }, { to: 101.5, n: 3, mark: 'L0' }, { to: 103, n: 2, mark: 'H1' }, { to: 101.55, n: 2, mark: 'L1' }, { c: [101.55, 101.7, 100.6, 101.3], mark: 'SW' },
    { c: [101.3, 101.6, 101.1, 101.5], mark: 'K1' }, { big: 2.0, mark: 'K2' }, { c: [103.5, 104.0, 102.1, 103.8], mark: 'K3' }, { to: 102.4, n: 2, mark: 'RT' } ];

  /* ================= BÀI 6: FVG ================= */
  X.add.l6 = {
    examples: [
      {
        title: 'Hai tầng FVG: chọn tầng nào?',
        desc: 'FVG gần đỉnh dễ bị lấp, FVG gốc thường giữ tốt hơn.',
        chart: C(1101, 100, [ ...FVG2, { to: 104.4, n: 2 }, { to: 101.8, n: 3, mark: 'R' }, { to: 108.5, n: 5 } ],
          [ Z('A1', 'end', 'A1.h', 'A3.l', 'FVG 1 (gốc)', 'green'), Z('B1', 'end', 'B1.h', 'B3.l', 'FVG 2 (gần)', 'orange'), P('R.l', 'Giữ tại FVG 1', 'green', 'below') ], 400),
        legend: [['orange', 'FVG trong vùng Premium'], ['green', 'FVG trong vùng Discount']],
        steps: [
          'Nhịp tăng 100.5 → 107.4 để lại hai FVG: FVG 1 (101.1 – 102.1) và FVG 2 (104.5 – 105.2).',
          'FVG 2 nằm ở Premium của nhịp tăng. Giá xuyên qua mà không dừng.',
          'FVG 1 nằm ở Discount, gần gốc nhịp tăng. Giá chạm và bật lên mạnh.',
          'Ưu tiên FVG ở Discount, gần gốc nhịp và trùng OTE.'
        ]
      },
      {
        title: 'Bearish FVG trong nhịp hồi của xu hướng giảm',
        desc: 'Bán khi giá hồi lấp vào CE của FVG.',
        chart: C(1102, 107, [ ...BEARFVG, { to: 104.9, n: 3, mark: 'R' }, { to: 99.5, n: 4 } ],
          [ Z('F1', 'end', 'F3.h', 'F1.l', 'Bearish FVG', 'red'), L('F1', 'end', 105.0, 'CE', 'navy', 'left', false, true),
            { type: 'trade', x1: 'R', x2: 'end', entry: 104.6, sl: 106.4, tp: 99.8 } ], 400),
        legend: [['red', 'Bearish FVG'], ['navy', 'Consequent Encroachment 50%']],
        steps: [
          'Nhịp giảm lực để lại Bearish FVG từ 104.4 đến 105.6.',
          'CE (50%) của FVG là 105.0.',
          'Giá hồi lên chạm biên dưới FVG và bị đẩy xuống.',
          'Entry 104.6, SL 106.4 trên đỉnh nến 1, TP 99.8. R:R ≈ 1:2.7.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Vùng được đánh dấu là loại FVG nào?',
        chart: C(1111, 100, FVG2.slice(0, 5), [ Z('A1', 'end', 'A1.h', 'A3.l', '?', 'navy') ]),
        options: ['Bullish FVG', 'Bearish FVG', 'BPR', 'Order Block'], answer: 0,
        explain: 'Vùng giữa đỉnh nến 1 và đáy nến 3 của nhịp tăng lực: Bullish FVG.' },
      { level: 1, q: 'Vùng được đánh dấu là loại FVG nào?',
        chart: C(1112, 107, BEARFVG, [ Z('F1', 'end', 'F3.h', 'F1.l', '?', 'navy') ]),
        options: ['Bullish FVG', 'Bearish FVG', 'BPR', 'Breaker'], answer: 1,
        explain: 'Vùng giữa đáy nến 1 và đỉnh nến 3 của nhịp giảm lực: Bearish FVG.' },
      { level: 2, q: 'FVG từ 101.1 đến 102.1. CE nằm ở đâu?',
        chart: C(1113, 100, FVG2.slice(0, 5), [ Z('A1', 'end', 'A1.h', 'A3.l', 'FVG', 'blue') ]),
        options: ['101.1', '101.6', '102.1', '103.0'], answer: 1,
        explain: 'CE là 50% của FVG: (101.1 + 102.1) / 2 = 101.6.' },
      { level: 2, q: 'Nến X đóng cửa dưới toàn bộ Bullish FVG. FVG này giờ thế nào?',
        chart: C(1114, 100, FVG2.slice(0, 5).concat([ { to: 103, n: 2 }, { big: -2.4, mark: 'X' } ]), [ Z('A1', 'end', 'A1.h', 'A3.l', 'FVG', 'blue'), B('X', 'X', 'navy', true) ]),
        options: ['Vẫn là hỗ trợ', 'Mất hiệu lực hỗ trợ, có thể thành Inversion FVG (kháng cự)', 'Biến thành BPR', 'Không thay đổi'], answer: 1,
        explain: 'Thân nến đóng xuyên qua biên xa: FVG thất bại và đổi vai.' },
      { level: 2, q: 'Xu hướng tăng. Hai FVG: A ở Premium, B ở Discount. Ưu tiên FVG nào?',
        chart: C(1115, 100, FVG2, [ Z('B1', 'end', 'B1.h', 'B3.l', 'A', 'navy'), Z('A1', 'end', 'A1.h', 'A3.l', 'B', 'navy') ]),
        options: ['A', 'B', 'Như nhau', 'Không FVG nào'], answer: 1, fixed: true,
        explain: 'FVG ở Discount, gần gốc nhịp tăng có xác suất giữ giá cao hơn.' },
      { level: 3, q: 'Bán tại Bearish FVG: Entry 104.6, SL 106.4, TP 99.8. R:R xấp xỉ?',
        options: ['1:1.5', '1:2.7', '1:3.5', '1:4'], answer: 1,
        explain: 'Rủi ro 1.8, lợi nhuận 4.8. 4.8 / 1.8 ≈ 2.67.' }
    ]
  };

  /* ================= BÀI 7: Order Block ================= */
  X.add.l7 = {
    examples: [
      {
        title: 'Order Block có displacement và FVG',
        desc: 'Ba tiêu chí của một OB chất lượng.',
        chart: C(1121, 103, [ ...OB_UP, { to: 101.6, n: 3, mark: 'R' }, { to: 107, n: 4 } ],
          [ Z('OB', 'end', 100.6, 101.6, 'Bullish OB', 'green', 'left'), L('OB', 'end', 101.1, 'Mean Threshold', 'navy', 'right', true, true),
            Z('OB+1', 'R', 101.6, 102.4, 'FVG', 'purple'), B('D', 'Displacement', 'green') ], 400),
        legend: [['green', 'Order Block'], ['purple', 'FVG do displacement']],
        steps: [
          'Nến giảm cuối cùng trước nhịp tăng lực là <b>Bullish OB</b> (100.6 – 101.6).',
          'Nhịp tăng sau OB có displacement, để lại FVG: dấu hiệu Smart Money thật sự tham gia.',
          'Mean Threshold (50% thân OB) quanh 101.1: giá không nên đóng cửa dưới mức này.',
          'Giá quay về OB, giữ trên Mean Threshold và tăng mạnh.'
        ]
      },
      {
        title: 'Breaker Block: OB thất bại đổi vai',
        desc: 'Đỉnh bị quét, cấu trúc bị phá, OB cũ thành kháng cự.',
        chart: C(1122, 102, [ ...BREAKER, { to: 103, n: 2, mark: 'RT' }, { to: 99, n: 4 } ],
          [ Z('BB', 'end', 102.0, 103.2, 'Bearish Breaker', 'red', 'left'), P('SWH.h', 'Quét đỉnh', 'orange'), P('LL.l', 'Phá đáy', 'red', 'below'), P('RT.h', 'Retest', 'red') ], 400),
        legend: [['red', 'Breaker Block'], ['orange', 'Quét thanh khoản']],
        steps: [
          'Nến tăng trước nhịp quét đỉnh (lẽ ra là Bullish OB).',
          'Giá quét đỉnh cũ rồi giảm mạnh, phá đáy cấu trúc: OB đó đã thất bại.',
          'Vùng OB thất bại trở thành <b>Bearish Breaker</b>: kháng cự.',
          'Giá hồi lên retest Breaker và giảm tiếp.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Nến nào là Bullish Order Block?',
        chart: C(1131, 103, OB_UP, [ P('OB.l', 'A', 'navy', 'below'), P('D.h', 'B', 'navy'), P('F3.h', 'C', 'navy'), P('H.h', 'D', 'navy') ]),
        options: ['A: nến giảm cuối cùng trước nhịp tăng lực', 'B: nến tăng lực', 'C: nến sau nến lực', 'D: đỉnh nhịp tăng'], answer: 0,
        explain: 'Bullish OB là nến giảm cuối cùng trước displacement tăng.' },
      { level: 1, q: 'Nến nào là Bearish Order Block?',
        chart: C(1132, 104, OB_DN, [ P('OB.h', 'A', 'navy'), P('D.l', 'B', 'navy', 'below'), P('F3.l', 'C', 'navy', 'below'), P('L.l', 'D', 'navy', 'below') ]),
        options: ['A: nến tăng cuối cùng trước nhịp giảm lực', 'B: nến giảm lực', 'C', 'D'], answer: 0,
        explain: 'Bearish OB là nến tăng cuối cùng trước displacement giảm.' },
      { level: 2, q: 'Mean Threshold của Bullish OB (thân 100.8 – 101.4) là bao nhiêu và có ý nghĩa gì?',
        chart: C(1133, 103, OB_UP, [ Z('OB', 'end', 100.6, 101.6, 'OB', 'green', 'left') ]),
        options: ['101.1: giá không nên đóng cửa dưới mức này nếu OB còn hiệu lực', '100.6: mức vào lệnh', '102: mức chốt lời', '101.6: mức SL'], answer: 0,
        explain: 'Mean Threshold = 50% thân OB = (100.8 + 101.4) / 2 = 101.1.' },
      { level: 2, q: 'Mua tại Bullish OB. SL đặt ở đâu hợp lý?',
        chart: C(1134, 103, [ ...OB_UP, { to: 101.6, n: 3, mark: 'R' } ], [ Z('OB', 'end', 100.6, 101.6, 'OB', 'green', 'left'), P('OB.l', 'A', 'navy', 'below'), P('R.l', 'B', 'navy', 'below'), P('H.h', 'C', 'navy'), P('D.h', 'D', 'navy') ]),
        options: ['A: dưới đáy Order Block', 'B: tại giá vào lệnh', 'C: trên đỉnh', 'D: trên nến lực'], answer: 0,
        explain: 'OB sai khi giá đóng cửa dưới đáy OB. SL ngay dưới đáy OB.' },
      { level: 2, q: 'Vùng đỏ hình thành sau khi giá quét đỉnh rồi phá đáy. Đây là gì?',
        chart: C(1135, 102, BREAKER, [ Z('BB', 'end', 102.0, 103.2, '?', 'red', 'left') ]),
        options: ['Bullish OB', 'Bearish Breaker Block', 'FVG', 'Mitigation Block'], answer: 1,
        explain: 'OB tăng thất bại sau khi quét đỉnh và phá cấu trúc đổi vai thành Bearish Breaker.' },
      { level: 3, q: 'Order Block X không có displacement theo sau và không để lại FVG. Đánh giá?',
        chart: C(1136, 103, [ { to: 103, n: 3 }, { to: 101.4, n: 3 }, { c: [101.4, 101.6, 100.6, 100.8], mark: 'X' }, { to: 102, n: 3 }, { to: 102.8, n: 3 } ], [ Z('X', 'end', 100.6, 101.6, 'X', 'navy', 'left') ]),
        options: ['OB chất lượng cao', 'OB yếu: thiếu dấu hiệu Smart Money tham gia, độ tin cậy thấp', 'Breaker Block', 'BPR'], answer: 1,
        explain: 'OB chất lượng cần displacement (nến lực, có FVG) và thường gây BOS.' }
    ]
  };

  /* ================= BÀI 8: Phiên & Power of 3 ================= */
  X.add.l8 = {
    examples: [
      {
        title: 'Ngày tăng: phiên Á tích lũy, London quét đáy, NY phân phối',
        desc: 'AMD trên khung M15.',
        chart: C(1141, 100, [ ...PO3_UP, { to: 103.4, n: 2 } ],
          [ VB(0, 'AE', 'Phiên Á', 'gray'), VB('AE+1', 'MSS', 'London mở', 'orange'), VB('MSS+1', 'end', 'Phân phối', 'green'),
            L(0, 'MAN', 99.95, 'Asian Low', 'gray', 'left', true, true), P('MAN.l', 'Judas', 'orange', 'below') ], 380),
        legend: [['gray', 'Accumulation'], ['orange', 'Manipulation'], ['green', 'Distribution']],
        steps: [
          '<b>Phiên Á</b>: giá đi ngang trong biên hẹp, tạo Asian High/Low.',
          '<b>London mở</b>: giá giảm xuyên Asian Low (Judas Swing), quét SSL.',
          'MSS tăng xác nhận hướng thật của ngày.',
          '<b>Phân phối</b>: giá tăng mạnh suốt phần còn lại của ngày.'
        ]
      },
      {
        title: 'Ngày giảm: London quét đỉnh phiên Á',
        desc: 'Đối xứng với ngày tăng.',
        chart: C(1142, 100, [ ...PO3_DN, { to: 97, n: 2 } ],
          [ VB(0, 'AE', 'Phiên Á', 'gray'), VB('AE+1', 'MSS', 'London mở', 'orange'), VB('MSS+1', 'end', 'Phân phối', 'red'),
            L(0, 'MAN', 100.5, 'Asian High', 'gray', 'left', false, true), P('MAN.h', 'Judas', 'orange') ], 380),
        legend: [['gray', 'Accumulation'], ['orange', 'Manipulation'], ['red', 'Distribution']],
        steps: [
          'Phiên Á đi ngang.',
          'London mở: giá tăng vượt Asian High, quét BSL, người mua phá vỡ bị kẹt.',
          'MSS giảm xác nhận hướng thật.',
          'Giá giảm mạnh suốt phiên London và New York.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Vùng X là giai đoạn nào của Power of 3?',
        chart: C(1151, 100, PO3_UP, [ VB(0, 'AE', 'X') ]),
        options: ['Accumulation', 'Manipulation', 'Distribution', 'Không thuộc PO3'], answer: 0, fixed: true,
        explain: 'Phiên Á đi ngang, biên hẹp: giai đoạn tích lũy.' },
      { level: 1, q: 'Vùng X là giai đoạn nào?',
        chart: C(1152, 100, PO3_UP, [ VB('AE+1', 'MSS', 'X') ]),
        options: ['Accumulation', 'Manipulation', 'Distribution', 'Không thuộc PO3'], answer: 1, fixed: true,
        explain: 'Cú giảm giả quét Asian Low đầu phiên London: Manipulation (Judas Swing).' },
      { level: 2, q: 'Bias ngày tăng. Tại X giá xuyên Asian Low. Hành động hợp lý?',
        chart: C(1153, 100, PO3_UP.slice(0, 5), [ L(0, 'end', 99.95, 'Asian Low', 'gray', 'left', true, true), P('MAN.l', 'X', 'navy', 'below') ]),
        options: ['Bán theo phá vỡ', 'Chờ MSS tăng trên LTF rồi tìm lệnh mua', 'Mua ngay không cần xác nhận', 'Đứng ngoài cả ngày'], answer: 1,
        explain: 'Đây có thể là Judas Swing. Chờ MSS tăng để xác nhận rồi mới mua theo bias.' },
      { level: 2, q: 'Bias ngày giảm. Giá vượt Asian High tại X. Đây có thể là gì?',
        chart: C(1154, 100, PO3_DN.slice(0, 5), [ L(0, 'end', 100.5, 'Asian High', 'gray', 'left', false, true), P('MAN.h', 'X', 'navy') ]),
        options: ['Xu hướng tăng mới', 'Judas Swing: quét BSL trước khi giảm', 'Accumulation', 'Distribution tăng'], answer: 1,
        explain: 'Bias giảm + cú tăng đầu London vượt Asian High: dấu hiệu Manipulation.' },
      { level: 2, q: 'Điểm vào lệnh mua hợp lý nhất trong ngày tăng PO3 là điểm nào?',
        chart: C(1155, 100, PO3_UP, [ P('AE.c', 'A', 'navy'), P('MAN.l', 'B', 'navy', 'below'), P('MSS+1.l', 'C', 'navy', 'below'), P('DIS.h', 'D', 'navy') ]),
        options: ['A: giữa phiên Á', 'B: ngay tại đáy Judas', 'C: sau MSS, nhịp hồi đầu tiên', 'D: đỉnh ngày'], answer: 2,
        explain: 'A chưa có hướng. B bắt dao rơi chưa xác nhận. D quá muộn. C có quét + MSS xác nhận.' },
      { level: 3, q: 'Vì sao không nên giao dịch theo PO3 giữa phiên Á?',
        chart: C(1156, 100, PO3_UP, [ VB(0, 'AE', 'Phiên Á', 'gray'), P('AE.c', 'Đang ở đây?', 'navy') ]),
        options: ['Vì sàn đóng cửa', 'Vì giá đang tích lũy, chưa có Manipulation để xác định hướng thật', 'Vì phiên Á luôn tăng', 'Vì không có thanh khoản nào'], answer: 1,
        explain: 'Phiên Á tạo thanh khoản (Asian High/Low) cho cú quét sau đó. Hướng thật chỉ rõ sau Manipulation.' }
    ]
  };

  /* ================= BÀI 9: Đa khung thời gian ================= */
  X.add.l9 = {
    examples: [
      {
        title: 'H1 xác định POI, M5 xác nhận bằng MSS',
        desc: 'Không vào lệnh chỉ vì giá chạm POI.',
        chart: C(1161, 103, [ ...MODEL, { to: 106, n: 4 } ],
          [ Z('L0', 'end', 100.6, 101.8, 'POI H1 (Discount)', 'green', 'left'), P('SW.l', 'Quét SSL', 'orange', 'below'), L('H1', 'K3', 103, 'MSS M5', 'navy', 'right'),
            Z('K1', 'end', 'K1.h', 'K3.l', 'FVG M5', 'purple'), { type: 'trade', x1: 'RT+1', x2: 'end', entry: 102.2, sl: 100.4, tp: 105.8 } ], 400),
        legend: [['green', 'POI khung lớn'], ['purple', 'Điểm vào khung nhỏ']],
        steps: [
          '<b>H4</b>: bias tăng. <b>H1</b>: vùng POI Discount 100.6 – 101.8.',
          'Giá vào POI, quét đáy nội bộ (SSL).',
          '<b>M5</b>: nến lực tăng tạo MSS và để lại FVG.',
          'Entry tại FVG M5 (102.2), SL dưới đáy quét (100.4), TP đỉnh H1 (105.8). R:R ≈ 1:2.'
        ]
      },
      {
        title: 'LTF ngược HTF: bỏ qua kèo',
        desc: 'Tín hiệu M5 đẹp nhưng ngược bias H4 thường thất bại.',
        chart: C(1162, 106, [ { to: 106, n: 2, mark: 'H' }, { to: 101.5, n: 5, mark: 'L' }, { to: 102.4, n: 2 }, { to: 101.8, n: 1 }, { big: 1.4, mark: 'CH' }, { to: 104.2, n: 2, mark: 'R' }, { to: 99.5, n: 4 } ],
          [ { type: 'fib', x1: 'H', x2: 'end', from: 'H.h', to: 'L.l', pd: true }, B('CH', 'CHoCH M5', 'gray', true), P('R.h', 'Premium H4', 'red') ], 400),
        legend: [['gray', 'Tín hiệu ngược bias'], ['red', 'Vùng bán của HTF']],
        steps: [
          'H4 đang giảm mạnh. Giá ở đáy nhịp giảm.',
          'M5 xuất hiện CHoCH tăng đẹp, nhiều người mua.',
          'Giá hồi lên đúng vùng Premium của H4 rồi giảm tiếp, quét SL của người mua.',
          'Quy tắc: LTF dùng để <b>vào lệnh theo</b> HTF, không dùng để <b>chống lại</b> HTF.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Giá đã vào POI H1 nhưng M5 chưa có MSS tăng. Nên làm gì?',
        chart: C(1171, 103, MODEL.slice(0, 5), [ Z('L0', 'end', 100.6, 101.8, 'POI H1', 'green', 'left') ]),
        options: ['Mua ngay toàn bộ', 'Kiên nhẫn chờ MSS trên M5', 'Bán vì giá đang giảm', 'Bỏ POI'], answer: 1,
        explain: 'POI là vùng tiềm năng. MSS là xác nhận Smart Money đã phản ứng.' },
      { level: 2, q: 'Điểm vào lệnh tối ưu trên M5 (giá trong POI H1 tăng) là điểm nào?',
        chart: C(1172, 103, [ ...MODEL, { to: 105, n: 3, mark: 'Z' } ], [ P('SW.l', 'A', 'navy', 'below'), P('K2.h', 'B', 'navy'), P('RT.l', 'C', 'navy', 'below'), P('Z.h', 'D', 'navy') ]),
        options: ['A: ngay tại đáy quét', 'B: đỉnh nến MSS', 'C: nhịp hồi vào FVG sau MSS', 'D: sau khi giá tăng xa'], answer: 2,
        explain: 'C có đủ quét + MSS + FVG, SL ngắn dưới đáy quét.' },
      { level: 2, q: 'H4 giảm mạnh, M5 vừa có CHoCH tăng. Trader intraday nên hiểu thế nào?',
        chart: C(1173, 106, [ { to: 106, n: 2, mark: 'H' }, { to: 101.5, n: 5, mark: 'L' }, { to: 102.4, n: 2 }, { to: 101.8, n: 1 }, { big: 1.4, mark: 'CH' } ],
          [ { type: 'fib', x1: 'H', x2: 'end', from: 'H.h', to: 'L.l', pd: true }, B('CH', 'CHoCH M5', 'navy', true) ]),
        options: ['Xu hướng H4 đã đảo chiều', 'Có thể chỉ là nhịp hồi về Premium H4; chờ ở đó để tìm lệnh bán', 'Mua mạnh', 'Không có cách hiểu nào'], answer: 1,
        explain: 'CHoCH M5 ngược bias H4 thường chỉ là nhịp hồi. Vùng Premium H4 là nơi tìm lệnh bán.' },
      { level: 2, q: 'Draw on Liquidity của lệnh mua này là đâu?',
        chart: C(1174, 103, [ ...MODEL, { to: 103.6, n: 2 } ], [ L('H0', 'end', 104, 'Đỉnh H1 (BSL)', 'green', 'left'), P('SW.l', 'Entry vùng', 'navy', 'below') ]),
        options: ['Đáy vừa bị quét', 'Đỉnh H1 phía trên: thanh khoản bên mua', 'Giá hiện tại', 'Không có'], answer: 1,
        explain: 'DOL là thanh khoản mà giá đang hướng tới. Với lệnh mua, đó là BSL trên đỉnh gần nhất.' },
      { level: 2, q: 'Thứ tự đúng của phân tích top-down cho intraday là gì?',
        options: ['H4/D1: bias và DOL → H1/M15: POI → M5/M1: MSS và entry', 'M1 → H4 → D1', 'Chỉ nhìn M5', 'D1 → M1, bỏ qua khung giữa'], answer: 0, fixed: true,
        explain: 'Khung lớn cho hướng, khung giữa cho vùng, khung nhỏ cho thời điểm.' },
      { level: 3, q: 'Lệnh mua: Entry 102.2, SL 100.4, TP 105.8. R:R xấp xỉ?',
        options: ['1:1.5', '1:2', '1:3', '1:4'], answer: 1,
        explain: 'Rủi ro 1.8, lợi nhuận 3.6. 3.6 / 1.8 = 2.' }
    ]
  };

  /* ================= BÀI 10: Mô hình vào lệnh & quản trị rủi ro ================= */
  X.add.l10 = {
    examples: [
      {
        title: 'Mô hình ICT 2022: quét → MSS → FVG',
        desc: 'Ba bước, một lệnh.',
        chart: C(1181, 103, [ ...MODEL, { to: 106.4, n: 5 } ],
          [ L('L0', 'SW', 101.5, 'SSL', 'orange', 'left', true), P('SW.l', '1. Quét', 'orange', 'below'), L('H1', 'K3', 103, '2. MSS', 'navy', 'right'),
            Z('K1', 'end', 'K1.h', 'K3.l', '3. FVG', 'purple'), { type: 'trade', x1: 'RT+1', x2: 'end', entry: 102.1, sl: 100.4, tp: 106 } ], 400),
        legend: [['orange', 'Thanh khoản bị quét'], ['navy', 'Đổi cấu trúc'], ['purple', 'Điểm vào']],
        steps: [
          '<b>1. Quét</b>: giá xuyên đáy bằng nhau, lấy SSL.',
          '<b>2. MSS</b>: nến lực tăng đóng cửa trên đỉnh nhỏ gần nhất.',
          '<b>3. FVG</b>: nến lực để lại FVG. Đặt lệnh mua chờ tại FVG.',
          'SL dưới đáy quét, TP tại BSL phía trên. R:R ≈ 1:2.3.'
        ]
      },
      {
        title: 'Lệnh thua đúng kế hoạch',
        desc: 'Mô hình đúng không có nghĩa lệnh nào cũng thắng.',
        chart: C(1182, 103, [ ...MODEL, { to: 101.6, n: 2 }, { big: -1.8, mark: 'STOP' }, { to: 98.5, n: 3 } ],
          [ Z('K1', 'RT+2', 'K1.h', 'K3.l', 'FVG', 'purple'), L('RT', 'end', 100.4, 'SL', 'red', 'right', true, true), P('STOP.l', 'Chạm SL', 'red', 'below') ], 400),
        legend: [['red', 'Mất 1R theo kế hoạch']],
        steps: [
          'Thiết lập giống hệt ví dụ trước: quét, MSS, FVG.',
          'Giá vào FVG nhưng không bật lên. Nến giảm lực xuyên đáy quét.',
          'SL bị chạm: thua 1R, đúng mức đã tính trước.',
          'Với tỷ lệ thắng 45% và R:R 1:2.3, chuỗi thua 3–4 lệnh vẫn bình thường. Kỷ luật quan trọng hơn từng lệnh.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Thứ tự ba bước của mô hình trên biểu đồ là gì?',
        chart: C(1191, 103, MODEL, [ P('SW.l', '1', 'navy', 'below'), P('K2.h', '2', 'navy'), P('RT.l', '3', 'navy', 'below') ]),
        options: ['Quét thanh khoản → MSS → vào lệnh tại FVG', 'FVG → quét → MSS', 'MSS → FVG → quét', 'Vào lệnh → quét → MSS'], answer: 0, fixed: true,
        explain: 'Đây là mô hình ICT 2022: quét, đổi cấu trúc, rồi vào tại FVG.' },
      { level: 1, q: 'SL hợp lý cho lệnh mua trong mô hình là điểm nào?',
        chart: C(1192, 103, MODEL, [ P('SW.l', 'A', 'navy', 'below'), P('L1.l', 'B', 'navy', 'below'), P('K1.h', 'C', 'navy'), P('H1.h', 'D', 'navy') ]),
        options: ['A: dưới đáy quét', 'B: dưới EQL cũ', 'C: dưới FVG', 'D: dưới đỉnh MSS'], answer: 0,
        explain: 'Đáy quét là mức bảo vệ của mô hình. B và C quá sát, D nằm trên entry.' },
      { level: 2, q: 'TP hợp lý cho lệnh mua này là đâu?',
        chart: C(1193, 103, MODEL, [ L('H0', 'end', 104, 'Đỉnh H0', 'navy', 'left') ]),
        options: ['Ngay đỉnh nến MSS', 'Đỉnh H0: thanh khoản bên mua gần nhất', 'Đáy quét', 'Không cần TP'], answer: 1,
        explain: 'TP tại thanh khoản đối diện (BSL trên đỉnh gần nhất).' },
      { level: 2, q: 'Entry 102.1, SL 100.4, TP 106. R:R xấp xỉ?',
        options: ['1:1.5', '1:2.3', '1:3', '1:4'], answer: 1,
        explain: 'Rủi ro 1.7, lợi nhuận 3.9. 3.9 / 1.7 ≈ 2.3.' },
      { level: 2, q: 'Vốn 10,000 USD, rủi ro 1%. Lệnh có SL 1.7 điểm, mỗi điểm 100 USD/lot. Khối lượng?',
        options: ['0.29 lot', '0.59 lot', '1 lot', '1.7 lot'], answer: 1,
        explain: 'Rủi ro 100 USD. Mỗi lot rủi ro 1.7 × 100 = 170 USD. 100 / 170 ≈ 0.59 lot.' },
      { level: 3, q: 'Lệnh vừa thua đúng kế hoạch (chạm SL). Đây là lệnh thua thứ 3 trong ngày, đã chạm giới hạn lỗ ngày. Xuất hiện setup mới rất đẹp. Làm gì?',
        chart: C(1194, 103, [ ...MODEL, { to: 101.6, n: 2 }, { big: -1.8, mark: 'STOP' } ], [ P('STOP.l', 'Thua lệnh 3', 'red', 'below') ]),
        options: ['Vào lệnh gấp đôi để gỡ', 'Dừng giao dịch trong ngày theo quy tắc, ghi nhật ký', 'Vào lệnh bình thường', 'Bỏ SL lệnh sau'], answer: 1,
        explain: 'Giới hạn lỗ ngày tồn tại để bảo vệ tài khoản và tâm lý. Setup đẹp sẽ còn xuất hiện vào ngày khác.' }
    ]
  };
})();
