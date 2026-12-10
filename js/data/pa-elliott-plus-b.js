/* ==========================================================
   PA – ELLIOTT  |  Bổ sung ví dụ & bài tập có biểu đồ cho bài 5 – 8
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['price-action-elliott'] = window.TT_EXTRA['price-action-elliott'] || { lessons: [], add: {} });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'blue', pos });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const PATH = (pts, color, dash) => ({ type: 'path', points: pts.map((p) => [p.split('.')[0], p]), color: color || 'blue', dash });

  /* ---------- Chuỗi giá dùng lại ---------- */
  const IMP = [ { to: 104, n: 4, mark: 'W1' }, { to: 101.8, n: 3, mark: 'W2' }, { to: 110, n: 6, mark: 'W3' }, { to: 107, n: 3, mark: 'W4' }, { to: 112, n: 4, mark: 'W5' } ];
  const DIMP = [ { to: 111, n: 4, mark: 'W1' }, { to: 113.2, n: 3, mark: 'W2' }, { to: 104, n: 6, mark: 'W3' }, { to: 107, n: 3, mark: 'W4' }, { to: 101.5, n: 4, mark: 'W5' } ];
  const BRK3 = [ { to: 104, n: 4, mark: 'W1' }, { to: 101.8, n: 3, mark: 'W2' }, { to: 103.8, n: 3 }, { big: 1.6, mark: 'BRK' } ];
  const FLAT = [ { to: 110, n: 8, mark: 'T' }, { to: 106, n: 3, mark: 'A' }, { to: 109.8, n: 3, mark: 'B' }, { to: 105.8, n: 3, mark: 'C' } ];
  const DZZ = [ { to: 112, n: 8, mark: 'T' }, { to: 108, n: 3, mark: 'a1' }, { to: 110, n: 2, mark: 'b1' }, { to: 105.5, n: 3, mark: 'W' },
    { to: 108.5, n: 3, mark: 'XW' }, { to: 105, n: 3, mark: 'a2' }, { to: 106.5, n: 2, mark: 'b2' }, { to: 102, n: 3, mark: 'Y' } ];
  const TRI = [ { to: 108, n: 6, mark: 'W3' }, { to: 104, n: 3, mark: 'a' }, { to: 107, n: 3, mark: 'b' }, { to: 105, n: 2, mark: 'c' }, { to: 106.4, n: 2, mark: 'd' }, { to: 105.5, n: 2, mark: 'e' } ];
  const TRIlines = [
    { type: 'seg', x1: 'W3', y1: 'W3.h', x2: 'b', y2: 'b.h', extendTo: 'e+1', color: 'purple' },
    { type: 'seg', x1: 'a', y1: 'a.l', x2: 'c', y2: 'c.l', extendTo: 'e+1', color: 'purple' }
  ];
  const CONF = [ { to: 101.8, n: 3, mark: 'r' }, { to: 101.0, n: 2 }, { to: 105, n: 4, mark: 'W1' }, { to: 101.95, n: 4, mark: 'W2' } ];
  const S2 = [ { to: 104, n: 4, mark: 'W1' }, { to: 102, n: 3 }, { to: 112, n: 6, mark: 'W3' }, { to: 108.6, n: 3 }, { c: [108.6, 108.8, 107.6, 108.7], mark: 'W4' } ];
  const SC = [ { to: 110, n: 8, mark: 'T' }, { to: 105, n: 4, mark: 'A' }, { to: 108, n: 3 }, { c: [108, 108.9, 107.6, 107.7], mark: 'B' } ];

  /* ================= BÀI 5: Sóng đẩy ================= */
  X.add.l5 = {
    examples: [
      {
        title: 'Đếm 5 sóng giảm trong xu hướng giảm',
        desc: 'Nguyên lý và ba quy tắc giống hệt, chỉ đảo chiều.',
        chart: { seed: 501, start: 115, height: 370, seq: DIMP.concat([ { to: 104.5, n: 4 } ]),
          ann: [
            { type: 'path', points: [[0, '0.o'], ['W1', 'W1.l'], ['W2', 'W2.h'], ['W3', 'W3.l'], ['W4', 'W4.h'], ['W5', 'W5.l']], color: 'red' },
            P('W1.l', '(1)', 'red'), P('W2.h', '(2)', 'red'), P('W3.l', '(3)', 'red'), P('W4.h', '(4)', 'red'), P('W5.l', '(5)', 'red'),
            { type: 'line', x1: 'W1', x2: 'W4+1', y: 'W1.l', color: 'gray', label: 'Đáy sóng 1', labelPos: 'right', below: true }
          ] },
        legend: [['red', 'Sóng đẩy giảm 1 – 5']],
        steps: [
          'Sóng 1 giảm từ 115 xuống 111. Sóng 2 hồi lên 113.2, không vượt điểm bắt đầu 115 → quy tắc 1 ✓.',
          'Sóng 3 giảm mạnh nhất, từ 113.2 xuống 104 → không ngắn nhất ✓.',
          'Sóng 4 hồi lên 107, vẫn dưới đáy sóng 1 (111) → không chồng lấn ✓.',
          'Sóng 5 tạo đáy mới 101.5 rồi giá bắt đầu hồi: chuẩn bị cho điều chỉnh A-B-C tăng.'
        ],
        note: '<p>Trong downtrend, cơ hội bán tốt nhất là cuối sóng 2 và cuối sóng 4 (các nhịp hồi lên).</p>'
      },
      {
        title: 'Xác nhận sóng 3: giá phá đỉnh sóng 1',
        desc: 'Vào lệnh khi phá vỡ an toàn hơn nhưng R:R kém hơn mua cuối sóng 2.',
        chart: { seed: 502, start: 100, height: 360, seq: BRK3.concat([ { to: 109, n: 4 } ]),
          ann: [
            { type: 'line', x1: 'W1', y: 'W1.h', color: 'gray', label: 'Đỉnh sóng 1', labelPos: 'left' },
            P('W1.h', '(1)'), P('W2.l', '(2)'),
            B('BRK', 'Phá đỉnh 1', 'green', true),
            { type: 'trade', x1: 'BRK+1', entry: 105.4, sl: 101.5, tp: 108.3 }
          ] },
        legend: [['gray', 'Mốc xác nhận sóng 3']],
        steps: [
          'Sau sóng 2, ta chưa chắc đó là sóng 2 thật hay chỉ là một nhịp giảm khác.',
          'Khi giá đóng cửa vượt đỉnh sóng 1, cách đếm 1 – 2 được xác nhận: sóng 3 đang chạy.',
          'Vào lệnh lúc này an toàn hơn, nhưng SL vẫn phải dưới đáy sóng 2 → R:R chỉ khoảng 1 : 0.75 với mục tiêu 1.618.',
          'Bài học: điểm vào cuối sóng 2 cho R:R tốt nhất; vào khi phá đỉnh 1 phù hợp khi bạn chấp nhận R:R thấp hơn để lấy xác suất cao hơn.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Trên biểu đồ sóng đẩy tăng, điểm nào là đỉnh sóng 3?',
        chart: { seed: 503, start: 100, height: 290, seq: IMP,
          ann: [ P('W1.h', 'a', 'navy'), P('W2.l', 'b', 'navy'), P('W3.h', 'c', 'navy'), P('W4.l', 'd', 'navy'), P('W5.h', 'e', 'navy') ] },
        options: ['Điểm a', 'Điểm c', 'Điểm e', 'Điểm d'], answer: 1,
        explain: 'Đếm từ điểm bắt đầu: a = sóng 1, b = sóng 2, c = sóng 3, d = sóng 4, e = sóng 5.' },
      { level: 1, q: 'Trong xu hướng giảm 5 sóng như hình, điểm X là kết thúc của sóng nào?',
        chart: { seed: 501, start: 115, height: 290, seq: DIMP, ann: [ P('W4.h', 'X', 'navy') ] },
        options: ['Sóng 2', 'Sóng 3', 'Sóng 4', 'Sóng 5'], answer: 2,
        explain: 'X là đỉnh của nhịp hồi thứ hai trong chuỗi giảm: kết thúc sóng 4.' },
      { level: 2, q: 'Nhịp giảm được đếm là sóng (2) đã đi thủng điểm bắt đầu sóng 1. Kết luận?',
        chart: { seed: 504, start: 100, height: 290, seq: [ { to: 104, n: 4, mark: 'W1' }, { to: 99.2, n: 4, mark: 'W2' } ],
          ann: [ P('W1.h', '(1)?'), P('W2.l', '(2)?', 'red'), { type: 'line', y: 100, color: 'gray', label: 'Điểm bắt đầu sóng 1', labelPos: 'left', below: true } ] },
        options: ['Hợp lệ, sóng 2 sâu', 'Vi phạm quy tắc 1: sóng 2 không được thoái lui quá 100% sóng 1, phải đếm lại', 'Đây là sóng 4', 'Sóng 3 sắp bắt đầu'], answer: 1,
        explain: 'Quy tắc bất di bất dịch: sóng 2 không bao giờ vượt quá điểm bắt đầu sóng 1.' },
      { level: 2, q: 'Đo độ dài ba sóng động lực trên biểu đồ. Cách đếm này có hợp lệ không?',
        chart: { seed: 505, start: 100, height: 300,
          seq: [ { to: 106, n: 5, mark: 'W1' }, { to: 103, n: 3, mark: 'W2' }, { to: 107.5, n: 3, mark: 'W3' }, { to: 105.6, n: 2, mark: 'W4' }, { to: 112, n: 5, mark: 'W5' } ],
          ann: [ P('W1.h', '(1) +6'), P('W2.l', '(2)'), P('W3.h', '(3) +4.5'), P('W4.l', '(4)'), P('W5.h', '(5) +6.4') ] },
        options: ['Hợp lệ', 'Không hợp lệ: sóng 3 (4.5) là sóng ngắn nhất', 'Hợp lệ vì sóng 5 dài nhất', 'Không hợp lệ vì sóng 1 quá dài'], answer: 1,
        explain: 'Sóng 3 không bao giờ được là sóng ngắn nhất trong ba sóng 1, 3, 5.' },
      { level: 2, q: 'Sóng 4 vừa kết thúc (điểm X) với nến tăng mạnh. Sóng tiếp theo nhiều khả năng là gì?',
        chart: { seed: 506, start: 100, height: 290, seq: [ { to: 104, n: 4, mark: 'W1' }, { to: 101.8, n: 3, mark: 'W2' }, { to: 110, n: 6, mark: 'W3' }, { to: 107, n: 3, mark: 'X' }, { c: [107, 108.4, 106.9, 108.3] } ],
          ann: [ P('W1.h', '(1)'), P('W2.l', '(2)'), P('W3.h', '(3)'), P('X.l', 'X', 'navy') ] },
        options: ['Sóng A giảm', 'Sóng 5 tăng, thường vượt đỉnh sóng 3', 'Sóng 2 mới', 'Sóng B'], answer: 1,
        explain: 'Sau sóng 4 là sóng 5 cùng chiều xu hướng chính.' },
      { level: 3, q: 'Bạn mua khi giá vừa phá đỉnh sóng 1 (nến BRK) để bắt sóng 3. SL hợp lý theo cấu trúc Elliott ở đâu?',
        chart: { seed: 502, start: 100, height: 300, seq: BRK3,
          ann: [ { type: 'line', x1: 'W1', y: 'W1.h', color: 'gray' }, P('W1.h', '(1)'), P('W2.l', '(2)'), B('BRK', 'BRK', 'green', true) ] },
        options: ['Ngay dưới nến BRK', 'Dưới đáy sóng 2', 'Dưới điểm bắt đầu sóng 1 rất xa', 'Không cần SL vì đã xác nhận'], answer: 1,
        explain: 'Nếu giá thủng đáy sóng 2, cách đếm "sóng 3 đang chạy" bị vô hiệu. Đó là điểm đặt SL hợp lý.' }
    ]
  };

  /* ================= BÀI 6: Sóng điều chỉnh ================= */
  X.add.l6 = {
    examples: [
      {
        title: 'Regular Flat 3-3-5: sóng B hồi gần hết sóng A',
        desc: 'Điều chỉnh đi ngang, C kết thúc quanh đáy A.',
        chart: { seed: 601, start: 100, height: 360, seq: FLAT.concat([ { to: 112, n: 5 } ]),
          ann: [
            PATH(['T.h', 'A.l', 'B.h', 'C.l'], 'red', true),
            P('T.h', 'Đỉnh', 'navy'), P('A.l', 'A', 'red'), P('B.h', 'B', 'red'), P('C.l', 'C', 'red'),
            { type: 'line', x1: 'A', x2: 'C+1', y: 'A.l', color: 'gray', label: 'Đáy A', labelPos: 'right', below: true }
          ] },
        legend: [['red', 'Flat A-B-C']],
        steps: [
          'Sóng A giảm 3 nhịp xuống 106.',
          'Sóng B hồi lên 109.8, gần như về lại đỉnh bắt đầu (≈ 90%+ sóng A): đặc trưng của Flat.',
          'Sóng C giảm 5 nhịp, kết thúc quanh đáy sóng A.',
          'Flat thường xuất hiện ở sóng 4 (luân phiên với sóng 2 dạng zigzag) và báo hiệu xu hướng chính còn mạnh.'
        ]
      },
      {
        title: 'Zigzag kép W-X-Y',
        desc: 'Khi một zigzag chưa đủ, thị trường nối thêm một zigzag thứ hai.',
        chart: { seed: 602, start: 100, height: 380, seq: DZZ.concat([ { to: 108, n: 5 } ]),
          ann: [
            PATH(['T.h', 'a1.l', 'b1.h', 'W.l'], 'red'), PATH(['W.l', 'XW.h'], 'gray', true), PATH(['XW.h', 'a2.l', 'b2.h', 'Y.l'], 'orange'),
            P('W.l', 'W', 'red'), P('XW.h', 'X', 'gray'), P('Y.l', 'Y', 'orange'),
            P('a1.l', 'a', 'red'), P('b1.h', 'b', 'red'), P('a2.l', 'a', 'orange'), P('b2.h', 'b', 'orange')
          ] },
        legend: [['red', 'Zigzag thứ nhất (W)'], ['gray', 'Sóng nối X'], ['orange', 'Zigzag thứ hai (Y)']],
        steps: [
          'Zigzag thứ nhất (W) kết thúc tại 105.5.',
          'Sóng nối X hồi lên 3 nhịp, không tạo đỉnh mới.',
          'Zigzag thứ hai (Y) đưa điều chỉnh xuống sâu hơn tới 102.',
          'Nếu bạn mua ngay sau W, lệnh sẽ bị lỗ. Đây là lý do nên chờ tín hiệu xác nhận (phá đỉnh X) trước khi kết luận điều chỉnh đã xong.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Cấu trúc điều chỉnh sắc, sóng B hồi nông, sóng C vượt đáy A. Đây là dạng nào?',
        chart: { seed: 603, start: 100, height: 290,
          seq: [ { to: 110, n: 7, mark: 'T' }, { to: 105.5, n: 3, mark: 'A' }, { to: 107.4, n: 2, mark: 'B' }, { to: 102.5, n: 4, mark: 'C' } ],
          ann: [ PATH(['T.h', 'A.l', 'B.h', 'C.l'], 'red'), P('A.l', 'A', 'red'), P('B.h', 'B', 'red'), P('C.l', 'C', 'red') ] },
        options: ['Zigzag', 'Flat', 'Tam giác', 'Sóng đẩy'], answer: 0,
        explain: 'Zigzag 5-3-5: sắc, B thường hồi 38 – 62% sóng A, C vượt đáy A.' },
      { level: 1, q: 'Sau sóng 3, giá dao động trong hai đường hội tụ với 5 nhịp a-b-c-d-e. Đây là dạng điều chỉnh nào?',
        chart: { seed: 604, start: 100, height: 290, seq: TRI,
          ann: TRIlines.concat([ P('a.l', 'a', 'purple'), P('b.h', 'b', 'purple'), P('c.l', 'c', 'purple'), P('d.h', 'd', 'purple'), P('e.l', 'e', 'purple') ]) },
        options: ['Zigzag', 'Tam giác (Triangle)', 'Flat', 'Diagonal kết thúc'], answer: 1,
        explain: 'Tam giác hội tụ gồm 5 nhịp a-b-c-d-e, thường ở vị trí sóng 4 hoặc sóng B.' },
      { level: 2, q: 'Sóng B hồi gần như về lại đỉnh, sóng C kết thúc quanh đáy sóng A. Đây là dạng gì?',
        chart: { seed: 601, start: 100, height: 290, seq: FLAT, ann: [ PATH(['T.h', 'A.l', 'B.h', 'C.l'], 'red', true), P('A.l', 'A', 'red'), P('B.h', 'B', 'red'), P('C.l', 'C', 'red') ] },
        options: ['Zigzag', 'Regular Flat', 'Expanded Flat', 'Tam giác'], answer: 1,
        explain: 'B ≈ 90 – 100% A và C kết thúc gần đáy A: Regular Flat (3-3-5).' },
      { level: 2, q: 'Sóng A giảm từ 110 xuống 104, sóng B hồi lên 107. Nếu C = A, mục tiêu sóng C là bao nhiêu?',
        chart: { seed: 605, start: 110, height: 290, seq: [ { to: 104, n: 4, mark: 'A' }, { to: 107, n: 3, mark: 'B' } ],
          ann: [ P('0.o', '110', 'navy', 'above'), P('A.l', 'A: 104', 'red'), P('B.h', 'B: 107', 'red'), { type: 'label', x: 'end', y: 101, text: 'C = ?', color: 'navy', anchor: 'end' } ] },
        options: ['104', '101', '98', '103.5'], answer: 1,
        explain: 'A dài 6 điểm. C = A → 107 − 6 = 101.' },
      { level: 2, q: 'Tam giác ở sóng 4 vừa hoàn tất nhịp e. Kỳ vọng tiếp theo?',
        chart: { seed: 604, start: 100, height: 290, seq: TRI, ann: TRIlines.concat([ P('W3.h', '(3)'), P('e.l', 'e', 'purple') ]) },
        options: ['Phá xuống mạnh', 'Bứt phá lên (sóng 5) theo hướng xu hướng chính', 'Tiếp tục đi ngang thêm 5 nhịp', 'Đảo chiều thành downtrend'], answer: 1,
        explain: 'Sau tam giác sóng 4 là cú "thrust" sóng 5 cùng chiều xu hướng, thường nhanh và dứt khoát.' },
      { level: 3, q: 'Trong cấu trúc điều chỉnh như hình, nhịp hồi X đóng vai trò gì?',
        chart: { seed: 602, start: 100, height: 300, seq: DZZ,
          ann: [ P('W.l', 'W', 'red'), P('XW.h', 'X', 'navy'), P('Y.l', 'Y', 'orange') ] },
        options: ['Sóng 1 của xu hướng tăng mới', 'Sóng nối giữa hai zigzag W và Y trong một điều chỉnh kép', 'Sóng 5 bị cắt cụt', 'Đỉnh của sóng 3'], answer: 1,
        explain: 'Zigzag kép W-X-Y: X là sóng nối (thường 3 sóng) giữa hai cấu trúc điều chỉnh.' }
    ]
  };

  /* ================= BÀI 7: Fibonacci ================= */
  X.add.l7 = {
    examples: [
      {
        title: 'Vùng hội tụ: Fibonacci 61.8% trùng kháng cự cũ',
        desc: 'Hai công cụ độc lập cùng chỉ một vùng giá.',
        chart: { seed: 701, start: 100, height: 370, seq: CONF.concat([ { to: 108, n: 5 } ]),
          ann: [
            { type: 'fib', from: '0.o', to: 'W1.h', x1: 'W1', x2: 'W2+3', levels: [0, 0.382, 0.5, 0.618, 0.786, 1] },
            { type: 'zone', x1: 'r-1', x2: 'W2+3', y1: 101.75, y2: 102.15, color: 'green', opacity: 0.2, label: 'Hội tụ', labelPos: 'left', labelBelow: true },
            P('r.h', 'Đỉnh nhỏ cũ', 'gray'), P('W1.h', '(1)'), P('W2.l', '(2)')
          ] },
        legend: [['green', 'Fibonacci 61.8% + kháng cự cũ thành hỗ trợ']],
        steps: [
          'Bên trong sóng 1 có một đỉnh nhỏ ở khoảng 102: kháng cự cũ.',
          'Kéo Fibonacci từ đầu sóng 1 (100) tới đỉnh sóng 1 (105): mức 61.8% nằm ở 101.9.',
          'Hai mức trùng nhau tạo <b>vùng hội tụ</b>. Kháng cự cũ đổi vai thành hỗ trợ.',
          'Sóng 2 dừng chính xác tại vùng hội tụ rồi sóng 3 bắt đầu.'
        ],
        note: '<p>Một mức Fibonacci đứng một mình chỉ là con số. Khi trùng với hỗ trợ/kháng cự, vùng cung cầu hoặc đường xu hướng, xác suất tăng lên rõ rệt.</p>'
      },
      {
        title: 'Mục tiêu sóng C: 1.0 và 1.618 lần sóng A',
        desc: 'Dùng tỉ lệ để ước lượng nơi điều chỉnh có thể kết thúc.',
        chart: { seed: 702, start: 110, height: 360,
          seq: [ { to: 106, n: 3, mark: 'A' }, { to: 109, n: 3, mark: 'B' }, { to: 102.5, n: 5, mark: 'C' }, { to: 106, n: 3 } ],
          ann: [
            PATH(['0.o', 'A.l', 'B.h', 'C.l'], 'red'),
            P('A.l', 'A', 'red'), P('B.h', 'B', 'red'), P('C.l', 'C', 'red'),
            { type: 'line', x1: 'B', y: 105, color: 'orange', label: 'C = 1.0 × A (105)' },
            { type: 'line', x1: 'B', y: 102.53, color: 'green', label: 'C = 1.618 × A (102.5)', below: true }
          ] },
        legend: [['orange', 'Mục tiêu 1'], ['green', 'Mục tiêu 2']],
        steps: [
          'Sóng A giảm 4 điểm (110 → 106). Sóng B hồi lên 109.',
          'Mục tiêu 1: C = A → 109 − 4 = 105.',
          'Mục tiêu 2: C = 1.618 × A → 109 − 6.47 ≈ 102.5.',
          'Giá vượt qua mục tiêu 1 và dừng tại mục tiêu 2. Vùng 105 – 102.5 là nơi tìm tín hiệu đảo chiều tăng.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Sóng 2 dừng lại tại mức Fibonacci nào của sóng 1?',
        chart: { seed: 703, start: 100, height: 300, seq: [ { to: 110, n: 5, mark: 'W1' }, { to: 105, n: 4, mark: 'W2' }, { to: 107, n: 2 } ],
          ann: [ { type: 'fib', from: '0.o', to: 'W1.h', x1: 'W1', levels: [0, 0.382, 0.5, 0.618, 0.786, 1] }, P('W2.l', '(2)') ] },
        options: ['38.2%', '50%', '61.8%', '78.6%'], answer: 1,
        explain: 'Đáy sóng 2 nằm đúng mức 0.5 (EQ) của sóng 1.' },
      { level: 1, q: 'Để đo mức thoái lui của sóng 2, bạn kéo Fibonacci từ đâu đến đâu?',
        chart: { seed: 703, start: 100, height: 290, seq: [ { to: 110, n: 5, mark: 'W1' }, { to: 105, n: 4, mark: 'W2' } ],
          ann: [ P('0.o', 'M', 'navy', 'below'), P('W1.h', 'N', 'navy'), P('W2.l', 'K', 'navy') ] },
        options: ['Từ K đến N', 'Từ M (đầu sóng 1) đến N (đỉnh sóng 1)', 'Từ N đến K', 'Từ M đến K'], answer: 1,
        explain: 'Thoái lui sóng 2 được đo trên toàn bộ sóng 1: từ điểm bắt đầu M tới đỉnh N.' },
      { level: 2, q: 'Sóng 1 từ 100 lên 110, sóng 2 xuống 104. Sóng 2 đã thoái lui khoảng bao nhiêu %?',
        chart: { seed: 704, start: 100, height: 290, seq: [ { to: 110, n: 5, mark: 'W1' }, { to: 104, n: 4, mark: 'W2' } ],
          ann: [ P('0.o', '100', 'navy', 'below'), P('W1.h', '110'), P('W2.l', '104') ] },
        options: ['40%', '50%', '60% (gần mức 61.8%)', '78.6%'], answer: 2,
        explain: 'Thoái lui = (110 − 104) ÷ (110 − 100) = 6 ÷ 10 = 60%.' },
      { level: 2, q: 'Sóng 3 đi từ 104 lên 120. Nếu sóng 4 thoái lui 38.2% sóng 3, vùng kết thúc sóng 4 khoảng bao nhiêu?',
        chart: { seed: 705, start: 100, height: 300, seq: [ { to: 108, n: 4, mark: 'W1' }, { to: 104, n: 3, mark: 'W2' }, { to: 120, n: 7, mark: 'W3' } ],
          ann: [ P('W2.l', '(2) 104'), P('W3.h', '(3) 120') ] },
        options: ['≈ 113.9', '≈ 112.0', '≈ 116.0', '≈ 110.1'], answer: 0,
        explain: 'Sóng 3 = 16. 38.2% × 16 ≈ 6.1. Sóng 4 ≈ 120 − 6.1 = 113.9 (vẫn trên đỉnh sóng 1 là 108 ✓).' },
      { level: 2, q: 'Trên biểu đồ, vùng nào là vùng hội tụ mạnh nhất để chờ sóng 2 kết thúc?',
        chart: { seed: 701, start: 100, height: 300, seq: CONF.slice(0, 3),
          ann: [ { type: 'fib', from: '0.o', to: 'W1.h', x1: 'W1', levels: [0, 0.382, 0.618, 0.786, 1] }, P('r.h', 'Đỉnh nhỏ cũ', 'gray'),
                 { type: 'label', x: 'W1+2', y: 103.6, text: 'Z1', color: 'navy' }, { type: 'label', x: 'W1+2', y: 101.85, text: 'Z2', color: 'navy' }, { type: 'label', x: 'W1+2', y: 101.0, text: 'Z3', color: 'navy' } ] },
        options: ['Z1 (38.2%)', 'Z2 (61.8% trùng đỉnh nhỏ cũ)', 'Z3 (78.6%)', 'Dưới điểm bắt đầu sóng 1'], answer: 1,
        explain: 'Z2 có hai yếu tố trùng nhau: Fibonacci 61.8% và kháng cự cũ đổi vai thành hỗ trợ.' },
      { level: 3, q: 'Sóng 1 bắt đầu tại 100, đỉnh sóng 3 tại 120, sóng 4 kết thúc tại 114. Mục tiêu sóng 5 theo tỉ lệ 0.618 × (đầu sóng 1 → đỉnh sóng 3), tính từ đáy sóng 4?',
        chart: { seed: 706, start: 100, height: 300, seq: [ { to: 106, n: 4, mark: 'W1' }, { to: 103, n: 3, mark: 'W2' }, { to: 120, n: 7, mark: 'W3' }, { to: 114, n: 3, mark: 'W4' } ],
          ann: [ P('0.o', '100', 'navy', 'below'), P('W3.h', '(3) 120'), P('W4.l', '(4) 114') ] },
        options: ['≈ 120.0', '≈ 126.4', '≈ 132.4', '≈ 124.0'], answer: 1,
        explain: 'Đoạn 1 → 3 = 20. 0.618 × 20 ≈ 12.4. Mục tiêu = 114 + 12.4 ≈ 126.4.' }
    ]
  };

  /* ================= BÀI 8: Kết hợp PA + Elliott ================= */
  X.add.l8 = {
    examples: [
      {
        title: 'Setup 2: Bắt sóng 5 tại cuối sóng 4 với Pin bar',
        desc: 'Sóng 4 nông ở 38.2%, Pin bar tăng xác nhận.',
        chart: { seed: 801, start: 100, height: 370, seq: S2.concat([ { to: 112.2, n: 4 } ]),
          ann: [
            { type: 'fib', from: 'W1+3.l', to: 'W3.h', x1: 'W3', x2: 'W4+2', levels: [0, 0.236, 0.382, 0.5] },
            { type: 'line', x1: 'W1', y: 'W1.h', color: 'red', label: 'Đỉnh sóng 1: giới hạn sóng 4', labelPos: 'left', below: true },
            P('W3.h', '(3)'), P('W4.l', '(4) Pin bar'),
            { type: 'trade', x1: 'W4+1', entry: 108.8, sl: 107.3, tp: 111.8 }
          ] },
        legend: [['red', 'Điểm vô hiệu hóa cách đếm']],
        steps: [
          'Sóng 3 tăng mạnh lên 112. Sóng 4 thoái lui nông về vùng 38.2%.',
          'Tại vùng này xuất hiện Pin bar tăng: lực bán bị từ chối.',
          'Mua khi Pin bar đóng cửa (108.8), SL dưới râu (107.3). Đỉnh sóng 1 (104) là giới hạn cuối cùng: thủng đó cách đếm sai.',
          'Mục tiêu sóng 5 ≈ độ dài sóng 1 tính từ đáy sóng 4: khoảng 111.8 → R:R ≈ 1 : 2.'
        ],
        note: '<p>Sóng 5 thường yếu hơn sóng 3: chốt lời sớm hơn và không kỳ vọng quá xa.</p>'
      },
      {
        title: 'Setup bán: bắt sóng C sau sóng B',
        desc: 'Sau chu kỳ 5 sóng tăng, bán khi sóng B hồi xong.',
        chart: { seed: 802, start: 100, height: 370, seq: SC.concat([ { to: 103.4, n: 5 } ]),
          ann: [
            PATH(['T.h', 'A.l', 'B.h'], 'red'),
            P('T.h', 'Đỉnh sóng 5', 'navy'), P('A.l', 'A', 'red'), P('B.h', 'B: Pin bar giảm', 'red'),
            { type: 'trade', x1: 'B+1', entry: 107.6, sl: 109.2, tp: 103.9, entryLabel: 'Sell', tpLabel: 'TP: C = A' }
          ] },
        legend: [['red', 'Điều chỉnh A-B-C']],
        steps: [
          'Chu kỳ 5 sóng tăng kết thúc tại 110. Sóng A giảm 5 điểm xuống 105.',
          'Sóng B hồi lên 108.9 (khoảng 78.6% sóng A) và xuất hiện Pin bar giảm.',
          'Bán khi Pin bar đóng cửa (107.6), SL trên đỉnh B (109.2).',
          'Mục tiêu C = A: 108.9 − 5 = 103.9. R:R ≈ 1 : 2.3.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Sóng 2 về vùng 61.8% và xuất hiện Bullish Engulfing (nến E). Đây là tín hiệu gì?',
        chart: { seed: 803, start: 100, height: 290,
          seq: [ { to: 105, n: 5, mark: 'W1' }, { to: 102.2, n: 3 }, { c: [102.2, 102.3, 101.8, 101.9] }, { c: [101.85, 103.0, 101.8, 102.9], mark: 'E' } ],
          ann: [ { type: 'fib', from: '0.o', to: 'W1.h', x1: 'W1', levels: [0, 0.5, 0.618, 0.786, 1] }, B('E', 'E', 'green', true) ] },
        options: ['Tín hiệu bán', 'Tín hiệu mua bắt sóng 3: vùng Fibonacci + mô hình nến đảo chiều', 'Không có ý nghĩa', 'Chờ sóng 5'], answer: 1,
        explain: 'Elliott chỉ ra vùng (cuối sóng 2), Price Action cho tín hiệu vào lệnh (Engulfing).' },
      { level: 2, q: 'Mua cuối sóng 4 (hình). Đâu là điểm vô hiệu hóa CỦA CÁCH ĐẾM (không phải SL kỹ thuật)?',
        chart: { seed: 801, start: 100, height: 290, seq: S2,
          ann: [ P('W1.h', '(1)'), P('W3.h', '(3)'), P('W4.l', '(4)?') ] },
        options: ['Đáy pin bar', 'Đỉnh sóng 1: sóng 4 không được đi vào vùng giá sóng 1', 'Đỉnh sóng 3', 'Đáy sóng 2'], answer: 1,
        explain: 'Quy tắc 3: sóng 4 không chồng lấn sóng 1. Giá xuống dưới đỉnh sóng 1 thì cách đếm sai.' },
      { level: 2, q: 'Đang giữ lệnh mua từ sóng 3. Sóng 5 tạo đỉnh mới và xuất hiện Bearish Engulfing tại kháng cự lớn. Hành động hợp lý?',
        chart: { seed: 804, start: 100, height: 290,
          seq: [ { to: 104, n: 4 }, { to: 102, n: 3 }, { to: 110, n: 6, mark: 'W3' }, { to: 107.5, n: 3 }, { to: 111.6, n: 3 }, { c: [111.6, 112.3, 111.4, 112.1] }, { c: [112.2, 112.4, 110.6, 110.8], mark: 'E' } ],
          ann: [ { type: 'zone', x1: 'W3', x2: 'end', y1: 111.8, y2: 112.6, color: 'red', opacity: 0.14, label: 'Kháng cự lớn', labelPos: 'left' }, B('E', 'E', 'red', true) ] },
        options: ['Mua thêm vì đỉnh mới', 'Chốt lời phần lớn hoặc toàn bộ: cuối sóng 5 + tín hiệu đảo chiều tại kháng cự', 'Dời TP xa hơn', 'Không làm gì'], answer: 1,
        explain: 'Cuối sóng 5 là lúc chu kỳ tăng sắp kết thúc. Tín hiệu đảo chiều tại kháng cự là lý do để bảo vệ lợi nhuận.' },
      { level: 2, q: 'Sóng A giảm từ 110 xuống 105, sóng B kết thúc tại 108.9. Mục tiêu sóng C theo tỉ lệ C = A?',
        chart: { seed: 802, start: 100, height: 290, seq: SC, ann: [ P('T.h', '110', 'navy'), P('A.l', 'A: 105', 'red'), P('B.h', 'B: 108.9', 'red') ] },
        options: ['105.0', '103.9', '101.0', '106.5'], answer: 1,
        explain: 'A = 5 điểm. C = A → 108.9 − 5 = 103.9.' },
      { level: 3, q: 'Tại điểm X có Pin bar tăng, nhưng X có thể là cuối sóng 4 (tăng tiếp) hoặc cuối sóng B (giảm tiếp). Cách xử lý chuyên nghiệp?',
        chart: { seed: 805, start: 100, height: 290,
          seq: [ { to: 106, n: 5 }, { to: 103, n: 3 }, { to: 110, n: 5 }, { to: 106.2, n: 3 }, { to: 109.2, n: 3 }, { to: 107.3, n: 2 }, { c: [107.3, 107.6, 106.5, 107.5], mark: 'X' } ],
          ann: [ B('X', 'X', 'navy', true) ] },
        options: ['Vào lệnh lớn vì có tín hiệu nến', 'Giảm khối lượng hoặc chờ xác nhận thêm (ví dụ phá đỉnh gần nhất) vì cách đếm còn mơ hồ', 'Bán khống ngay', 'Bỏ hẳn Elliott'], answer: 1,
        explain: 'Khi có hai cách đếm hợp lý trái chiều, rủi ro sai cao. Giảm khối lượng hoặc chờ thị trường loại bỏ một kịch bản.' },
      { level: 3, q: 'Setup bán sóng C: Entry 107.6, SL 109.2, TP 103.9. R:R xấp xỉ?',
        chart: { seed: 802, start: 100, height: 290, seq: SC.concat([ { to: 107.2, n: 1 } ]), ann: [ { type: 'trade', x1: 'B+1', entry: 107.6, sl: 109.2, tp: 103.9, entryLabel: 'Sell' } ] },
        options: ['1 : 1', '1 : 1.5', '1 : 2.3', '1 : 4'], answer: 2,
        explain: 'Rủi ro 1.6, lợi nhuận 3.7. R:R = 3.7 / 1.6 ≈ 2.3.' }
    ]
  };
})();
