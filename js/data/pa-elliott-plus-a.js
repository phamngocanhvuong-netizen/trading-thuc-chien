/* ==========================================================
   PA – ELLIOTT  |  Bổ sung ví dụ & bài tập có biểu đồ cho bài 1 – 4
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['price-action-elliott'] = window.TT_EXTRA['price-action-elliott'] || { lessons: [], add: {} });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });

  /* ---------- Chuỗi giá dùng lại ---------- */
  const TWO_PINS = [ { to: 98.6, n: 3, mark: 'S0' }, { to: 104, n: 5 }, { to: 102.4, n: 2 }, { c: [102.4, 102.8, 101.2, 102.6], mark: 'A' },
    { to: 99.4, n: 4 }, { c: [99.4, 99.6, 98.2, 99.5], mark: 'B' } ];
  const RBD = [ { to: 105, n: 5 }, { c: [105, 105.5, 104.7, 105.2] }, { c: [105.2, 105.6, 104.8, 104.9] }, { c: [104.9, 105.4, 104.6, 105.1], mark: 'BASE' },
    { big: -3.2, mark: 'DROP' }, { to: 100.5, n: 4 } ];
  const WEAK = [ { to: 100.2, n: 4, mark: 'T1' }, { to: 103.8, n: 4 }, { to: 100.3, n: 3, mark: 'T2' }, { to: 102.6, n: 3 }, { to: 100.3, n: 2, mark: 'T3' },
    { to: 101.4, n: 2 }, { to: 100.4, n: 1, mark: 'T4' } ];
  const DOWN = [ { to: 108, n: 4, mark: 'L1' }, { to: 110.5, n: 3, mark: 'H1' }, { to: 105.5, n: 4, mark: 'L2' }, { to: 108, n: 3, mark: 'H2' },
    { to: 103, n: 4, mark: 'L3' }, { to: 105.4, n: 3, mark: 'H3' }, { to: 100.5, n: 4, mark: 'L4' } ];
  const MSTAR = [ { to: 100.2, n: 3, mark: 'S0' }, { to: 105, n: 4 }, { to: 101.8, n: 3 }, { c: [101.8, 101.9, 100.3, 100.4], mark: 'M1' },
    { c: [100.3, 100.6, 99.9, 100.4], mark: 'M2' }, { c: [100.5, 102.2, 100.4, 102.0], mark: 'M3' } ];
  const ESTAR = [ { to: 107.8, n: 3, mark: 'R0' }, { to: 103, n: 4 }, { to: 106.2, n: 3 }, { c: [106.2, 107.6, 106.1, 107.5], mark: 'E1' },
    { c: [107.5, 108.0, 107.2, 107.6], mark: 'E2' }, { c: [107.5, 107.6, 105.6, 105.8], mark: 'E3' } ];

  /* ================= BÀI 1: Nến Nhật ================= */
  X.add.l1 = {
    examples: [
      {
        title: 'Marubozu → Doji → nến giảm: tâm lý đổi chiều ở đỉnh',
        desc: 'Đọc câu chuyện của ba cây nến liên tiếp.',
        chart: { seed: 101, start: 100, height: 350,
          seq: [ { to: 103, n: 4 }, { c: [103, 106.2, 102.95, 106.15], mark: 'M' }, { to: 107.2, n: 2 }, { c: [107.2, 108.0, 106.4, 107.25], mark: 'D' },
                 { c: [107.2, 107.4, 104.8, 105.0], mark: 'R' }, { to: 103, n: 4 } ],
          ann: [ B('M', 'Marubozu tăng', 'green'), B('D', 'Doji', 'orange'), B('R', 'Nến giảm mạnh', 'red', true) ] },
        legend: [['green', 'Phe mua áp đảo'], ['orange', 'Cân bằng'], ['red', 'Phe bán giành quyền']],
        steps: [
          '<b>Marubozu tăng</b>: thân dài, gần như không râu. Phe mua kiểm soát từ đầu đến cuối phiên.',
          'Giá tiếp tục lên nhưng chậm dần, rồi xuất hiện <b>Doji</b>: mở và đóng gần bằng nhau, râu hai phía. Hai phe cân bằng.',
          'Nến tiếp theo giảm mạnh, đóng cửa sâu dưới Doji: phe bán đã giành quyền.',
          'Ba nến kể câu chuyện: <b>mua áp đảo → lưỡng lự → bán thắng</b>. Đây chính là logic của mô hình Evening Star.'
        ],
        note: '<p>Đừng học thuộc tên mô hình. Hãy tập "đọc" từng cây nến: ai đang thắng, và thắng mạnh hay yếu hơn cây trước.</p>'
      },
      {
        title: 'Cùng là Pin bar: giữa không trung và tại hỗ trợ',
        desc: 'Vị trí quyết định giá trị của tín hiệu nến.',
        chart: { seed: 102, start: 100, height: 360, seq: TWO_PINS.concat([ { to: 103.5, n: 4 } ]),
          ann: [
            { type: 'zone', x1: 'S0', x2: 'end', y1: 98.2, y2: 98.9, color: 'green', opacity: 0.14, label: 'Hỗ trợ', labelPos: 'left', labelBelow: true },
            B('A', 'A: giữa không trung', 'gray'), B('B', 'B: tại hỗ trợ', 'green', true)
          ] },
        legend: [['gray', 'Tín hiệu yếu'], ['green', 'Tín hiệu mạnh']],
        steps: [
          'Pin bar A trông đẹp nhưng nằm giữa nhịp giảm, không có vùng giá nào phía dưới hỗ trợ nó.',
          'Giá đi qua A dễ dàng và giảm tiếp: tín hiệu thất bại.',
          'Pin bar B xuất hiện đúng tại vùng hỗ trợ đã được kiểm chứng trước đó.',
          'Lực mua tại vùng + nến từ chối giá thấp = tín hiệu có xác suất cao. Giá tăng mạnh sau B.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Nến X là loại nến gì và thể hiện điều gì?',
        chart: { seed: 103, start: 100, height: 280, seq: [ { to: 102, n: 4 }, { c: [102, 105, 101.95, 104.98], mark: 'X' }, { to: 105.5, n: 2 } ], ann: [ B('X', 'X', 'navy') ] },
        options: ['Marubozu tăng: phe mua kiểm soát gần như toàn bộ phiên', 'Doji: hai phe cân bằng', 'Pin bar giảm: phe bán từ chối giá cao', 'Inside bar: thị trường nén lại'], answer: 0,
        explain: 'Thân dài, gần như không có râu, đóng cửa sát đỉnh: Marubozu tăng.' },
      { level: 1, q: 'Sau một nhịp tăng dài, xuất hiện nến X. Nến này cho biết điều gì?',
        chart: { seed: 104, start: 100, height: 280, seq: [ { to: 106, n: 6 }, { c: [106, 106.9, 105.1, 106.02], mark: 'X' } ], ann: [ B('X', 'X', 'navy') ] },
        options: ['Phe mua cực mạnh, mua thêm', 'Doji: thị trường lưỡng lự, lực tăng đang chững lại', 'Phe bán đã thắng hoàn toàn', 'Không có ý nghĩa gì'], answer: 1,
        explain: 'Doji (mở ≈ đóng, râu hai phía) sau nhịp tăng dài cảnh báo động lượng tăng đang suy yếu. Cần nến xác nhận tiếp theo.' },
      { level: 2, q: 'Nến X xuất hiện tại vùng kháng cự. Râu trên dài cho thấy điều gì?',
        chart: { seed: 105, start: 100, height: 290,
          seq: [ { to: 105, n: 4, mark: 'R' }, { to: 102.5, n: 3 }, { to: 104.4, n: 3 }, { c: [104.4, 106.0, 104.1, 104.3], mark: 'X' } ],
          ann: [ { type: 'zone', x1: 'R', x2: 'end', y1: 104.8, y2: 105.4, color: 'red', opacity: 0.14, label: 'Kháng cự', labelPos: 'left' }, B('X', 'X', 'navy', true) ] },
        options: ['Phe mua đã phá vỡ kháng cự', 'Giá bị đẩy lên vùng cao rồi bị phe bán đạp xuống: áp lực bán mạnh tại kháng cự', 'Tín hiệu mua tiếp diễn', 'Thị trường đóng cửa sớm'], answer: 1,
        explain: 'Râu trên dài = giá cao bị từ chối. Tại kháng cự, đây là dấu hiệu phe bán đang bảo vệ vùng giá.' },
      { level: 2, q: 'Quan sát chuỗi nến tăng gần nhất (vùng tô màu). Nhận định nào đúng?',
        chart: { seed: 106, start: 100, height: 290,
          seq: [ { to: 101, n: 2 }, { c: [101, 103.4, 100.9, 103.3], mark: 'K1' }, { c: [103.3, 104.9, 103.2, 104.7] }, { c: [104.7, 105.8, 104.6, 105.5] },
                 { c: [105.5, 106.6, 105.4, 105.9] }, { c: [105.9, 106.9, 105.8, 106.0], mark: 'K5' } ],
          ann: [ { type: 'vband', x1: 'K1', x2: 'K5', color: 'orange', label: 'Chuỗi nến tăng' } ] },
        options: ['Lực mua đang mạnh dần', 'Thân nến ngắn dần, râu trên dài dần: động lượng tăng đang suy yếu', 'Không có thông tin gì', 'Phe bán đã kiệt sức'], answer: 1,
        explain: 'Giá vẫn tăng nhưng mỗi nến tăng được ít hơn và bị từ chối nhiều hơn ở phía trên: cảnh báo sớm về sự cạn kiệt.' },
      { level: 2, q: 'Có hai Pin bar tăng A và B. Pin bar nào đáng tin cậy hơn để mua?',
        chart: { seed: 102, start: 100, height: 300, seq: TWO_PINS,
          ann: [ { type: 'zone', x1: 'S0', x2: 'end', y1: 98.2, y2: 98.9, color: 'green', opacity: 0.14, label: 'Hỗ trợ', labelPos: 'left', labelBelow: true }, B('A', 'A', 'navy'), B('B', 'B', 'navy', true) ] },
        options: ['A, vì xuất hiện sớm hơn', 'B, vì xuất hiện tại vùng hỗ trợ đã được kiểm chứng', 'Cả hai như nhau', 'Không cái nào'], answer: 1,
        explain: 'Tín hiệu nến chỉ có giá trị cao khi xuất hiện tại vùng giá quan trọng. A nằm giữa không trung.' },
      { level: 3, q: 'Mua khi giá vượt đỉnh Pin bar B tại 99.7, SL dưới râu ở 98.0, TP tại 103.1. R:R của lệnh là bao nhiêu?',
        chart: { seed: 102, start: 100, height: 300, seq: TWO_PINS.concat([ { to: 100.2, n: 1 } ]),
          ann: [ { type: 'zone', x1: 'S0', x2: 'end', y1: 98.2, y2: 98.9, color: 'green', opacity: 0.12 }, B('B', 'B', 'green', true), { type: 'trade', x1: 'B+1', entry: 99.7, sl: 98.0, tp: 103.1 } ] },
        options: ['1 : 1', '1 : 1.5', '1 : 2', '1 : 3'], answer: 2,
        explain: 'Rủi ro = 99.7 − 98.0 = 1.7. Lợi nhuận = 103.1 − 99.7 = 3.4. R:R = 3.4 / 1.7 = 2.' }
    ]
  };

  /* ================= BÀI 2: Hỗ trợ – Kháng cự ================= */
  X.add.l2 = {
    examples: [
      {
        title: 'Vùng cung Rally – Base – Drop (RBD)',
        desc: 'Lần đầu giá quay lại vùng cung là cơ hội bán tốt nhất.',
        chart: { seed: 201, start: 100, height: 370, seq: RBD.concat([ { to: 104.5, n: 5, mark: 'RET' }, { to: 100.2, n: 5 } ]),
          ann: [
            { type: 'zone', x1: 'BASE-2', x2: 'end', y1: 104.6, y2: 105.6, color: 'red', opacity: 0.14, label: 'Vùng cung RBD', labelPos: 'left' },
            B('DROP', 'Drop mạnh', 'red', true), P('RET.h', 'Quay lại lần đầu', 'red'),
            { type: 'trade', x1: 'RET+1', entry: 104.3, sl: 106.0, tp: 100.8, entryLabel: 'Sell' }
          ] },
        legend: [['red', 'Vùng cung (supply)']],
        steps: [
          '<b>Rally</b>: giá tăng lên vùng 105.',
          '<b>Base</b>: 3 nến nhỏ đi ngang, nơi dòng tiền lớn âm thầm đặt lệnh bán.',
          '<b>Drop</b>: nến giảm mạnh rời khỏi base, để lại nhiều lệnh bán chưa khớp hết.',
          'Khi giá quay lại vùng base lần đầu, các lệnh bán còn lại được kích hoạt: giá giảm mạnh lần nữa.',
          'Bán tại vùng, SL trên vùng 106.0, TP 100.8: R:R ≈ 1 : 2.'
        ],
        note: '<p>Vùng cung/cầu mạnh nhất khi: rời vùng rất mạnh, base ngắn (1 – 3 nến), và giá chưa từng quay lại.</p>'
      },
      {
        title: 'Hỗ trợ yếu dần sau nhiều lần chạm',
        desc: 'Mỗi lần chạm "tiêu thụ" bớt lệnh mua tại vùng.',
        chart: { seed: 202, start: 104, height: 360, seq: WEAK.concat([ { big: -2.4, mark: 'BRK' }, { to: 96.5, n: 4 } ]),
          ann: [
            { type: 'zone', x1: 'T1', x2: 'end', y1: 99.9, y2: 100.6, color: 'green', opacity: 0.14, label: 'Hỗ trợ', labelPos: 'left', labelBelow: true },
            P('T1.l', '1'), P('T2.l', '2'), P('T3.l', '3'), P('T4.l', '4'),
            B('BRK', 'Phá vỡ', 'red', true)
          ] },
        legend: [['green', 'Vùng hỗ trợ bị bào mòn']],
        steps: [
          'Lần chạm 1: giá bật lên mạnh tới 103.8.',
          'Lần chạm 2: chỉ bật tới 102.6. Lần 3: chỉ tới 101.4. Các nhịp bật ngày càng yếu.',
          'Lần chạm 4 gần như không bật: lệnh mua tại vùng đã bị hấp thụ gần hết.',
          'Giá phá xuống bằng nến giảm mạnh. Người mua ở hỗ trợ bị kẹt.'
        ],
        note: '<p>Một vùng hỗ trợ bị chạm càng nhiều lần thì càng <b>yếu</b>, không phải càng mạnh. Hãy để ý độ mạnh của các nhịp bật.</p>'
      }
    ],
    exercises: [
      { level: 1, q: 'Vùng màu đỏ trên biểu đồ đóng vai trò gì?',
        chart: { seed: 203, start: 100, height: 280,
          seq: [ { to: 105, n: 4, mark: 'R1' }, { to: 102, n: 3 }, { to: 105.1, n: 3 }, { to: 102.2, n: 3 }, { to: 104.8, n: 3 } ],
          ann: [ { type: 'zone', x1: 'R1', x2: 'end', y1: 104.8, y2: 105.5, color: 'red', opacity: 0.16 } ] },
        options: ['Hỗ trợ', 'Kháng cự: nơi lực bán áp đảo, giá nhiều lần bị đẩy xuống', 'Vùng cầu', 'Không có ý nghĩa'], answer: 1,
        explain: 'Giá chạm vùng này nhiều lần rồi đều giảm: đây là kháng cự.' },
      { level: 1, q: 'Mô hình giá tại vùng được khoanh là gì và tạo ra loại vùng nào?',
        chart: { seed: 201, start: 100, height: 290, seq: RBD, ann: [ B('BASE-2', 'Base', 'navy', false, 'BASE') ] },
        options: ['Drop – Base – Rally, tạo vùng cầu', 'Rally – Base – Drop, tạo vùng cung', 'Rally – Base – Rally, tạo vùng cầu', 'Không phải mô hình nào'], answer: 1,
        explain: 'Tăng lên (Rally), đi ngang ngắn (Base), giảm mạnh (Drop): vùng cung RBD.' },
      { level: 2, q: 'Hỗ trợ đã bị chạm 4 lần với các nhịp bật ngày càng yếu. Kịch bản có xác suất cao hơn?',
        chart: { seed: 202, start: 104, height: 290, seq: WEAK,
          ann: [ { type: 'zone', x1: 'T1', x2: 'end', y1: 99.9, y2: 100.6, color: 'green', opacity: 0.14 }, P('T1.l', '1'), P('T2.l', '2'), P('T3.l', '3'), P('T4.l', '4') ] },
        options: ['Bật lên mạnh vì hỗ trợ đã được xác nhận 4 lần', 'Hỗ trợ có nguy cơ bị phá vì lệnh mua tại vùng đã bị hấp thụ dần', 'Đi ngang mãi', 'Không thể nhận định'], answer: 1,
        explain: 'Nhịp bật yếu dần và đáy dồn sát vùng: lực mua cạn dần, khả năng phá vỡ tăng lên.' },
      { level: 2, q: 'Giá quay về vùng cầu Drop – Base – Rally lần đầu tiên tại X. Nhận định nào hợp lý?',
        chart: { seed: 204, start: 106, height: 300,
          seq: [ { to: 101.2, n: 5 }, { c: [101.2, 101.5, 100.7, 101.0], mark: 'BS' }, { c: [101.0, 101.4, 100.6, 101.2] }, { big: 3.6 }, { to: 106, n: 4 }, { to: 101.7, n: 5, mark: 'X' } ],
          ann: [ { type: 'zone', x1: 'BS', x2: 'end', y1: 100.6, y2: 101.5, color: 'green', opacity: 0.15, label: 'Vùng cầu DBR', labelPos: 'left', labelBelow: true }, P('X.l', 'X') ] },
        options: ['Vùng đã hết tác dụng', 'Vùng còn "tươi" (chưa bị kiểm tra), xác suất bật lên cao: tìm tín hiệu mua', 'Nên bán vì giá đang giảm', 'Chỉ mua khi giá thủng vùng'], answer: 1,
        explain: 'Lần quay lại đầu tiên là lúc vùng cầu mạnh nhất, các lệnh mua chưa khớp vẫn còn ở đó.' },
      { level: 2, q: 'Mua tại hỗ trợ 50.2, SL 49.6. Kháng cự gần nhất ở 51.0. Quyết định theo quy tắc R:R tối thiểu 1 : 2?',
        chart: { seed: 205, start: 51.5, height: 290, decimals: 1,
          seq: [ { to: 50.2, n: 4, mark: 'S' }, { to: 51.0, n: 3 }, { to: 50.3, n: 3, mark: 'E' } ],
          ann: [ { type: 'line', x1: 'S', y: 51.0, color: 'red', label: 'Kháng cự 51.0', labelPos: 'left' }, { type: 'trade', x1: 'E', entry: 50.2, sl: 49.6, tp: 51.0 } ] },
        options: ['Vào lệnh, R:R ≈ 1 : 2.5', 'Bỏ qua: R:R chỉ ≈ 1 : 1.33', 'Vào lệnh với SL 49.9 cho đẹp R:R', 'Vào gấp đôi khối lượng'], answer: 1,
        explain: 'Rủi ro 0.6, lợi nhuận 0.8 → 1 : 1.33. Không đạt tiêu chuẩn. Thu hẹp SL không theo cấu trúc là sai.' },
      { level: 3, q: 'Hỗ trợ cũ đã bị phá xuống. Giá hồi lên chạm lại vùng này từ bên dưới (RT). Kịch bản ưu tiên?',
        chart: { seed: 206, start: 104, height: 300,
          seq: [ { to: 100.3, n: 4, mark: 'S1' }, { to: 102.5, n: 3 }, { to: 100.4, n: 3 }, { big: -2.2 }, { to: 97.4, n: 2 }, { to: 100.1, n: 3, mark: 'RT' } ],
          ann: [ { type: 'zone', x1: 'S1', x2: 'end', y1: 99.9, y2: 100.6, color: 'navy', opacity: 0.14, label: 'Hỗ trợ cũ', labelPos: 'left' }, P('RT.h', 'RT') ] },
        options: ['Mua vì đây là hỗ trợ', 'Tìm tín hiệu bán: hỗ trợ bị phá đã đổi vai thành kháng cự', 'Đứng ngoài vĩnh viễn', 'Mua khi giá chạm đáy mới'], answer: 1,
        explain: 'Nguyên lý đổi vai: hỗ trợ bị phá trở thành kháng cự. RT là điểm bán có SL ngắn trên vùng.' }
    ]
  };

  /* ================= BÀI 3: Xu hướng & cấu trúc ================= */
  X.add.l3 = {
    examples: [
      {
        title: 'Xu hướng giảm: chuỗi LH – LL và trendline giảm',
        desc: 'Mỗi đỉnh thấp hơn đỉnh trước, mỗi đáy thấp hơn đáy trước.',
        chart: { seed: 301, start: 112, height: 370, seq: DOWN,
          ann: [
            { type: 'seg', x1: 'H1', y1: 'H1.h', x2: 'H2', y2: 'H2.h', extendTo: 'end', color: 'red', width: 2 },
            P('H1.h', 'LH', 'red'), P('H2.h', 'LH', 'red'), P('H3.h', 'LH', 'red'),
            P('L1.l', 'LL', 'blue'), P('L2.l', 'LL', 'blue'), P('L3.l', 'LL', 'blue'), P('L4.l', 'LL', 'blue')
          ] },
        legend: [['red', 'Đỉnh thấp dần (LH) + trendline'], ['blue', 'Đáy thấp dần (LL)']],
        steps: [
          'Mỗi nhịp hồi lên tạo đỉnh <b>thấp hơn</b> đỉnh trước (LH): người bán sẵn sàng bán ở giá ngày càng thấp.',
          'Mỗi nhịp giảm tạo đáy <b>thấp hơn</b> đáy trước (LL).',
          'Trendline giảm nối các đỉnh LH: vùng tìm điểm bán khi giá hồi lên.',
          'Xu hướng giảm còn nguyên chừng nào giá chưa phá đỉnh LH gần nhất.'
        ]
      },
      {
        title: 'Thị trường đi ngang: không có HH/HL hay LH/LL rõ ràng',
        desc: 'Nhận ra lúc không có xu hướng để đổi chiến lược.',
        chart: { seed: 302, start: 100, height: 340,
          seq: [ { to: 104, n: 3, mark: 'a' }, { to: 100.4, n: 3, mark: 'b' }, { to: 103.7, n: 3, mark: 'c' }, { to: 100.6, n: 3, mark: 'd' }, { to: 104.1, n: 3, mark: 'e' }, { to: 100.3, n: 3, mark: 'f' }, { to: 102, n: 2 } ],
          ann: [
            { type: 'zone', x1: 'a', x2: 'end', y1: 103.6, y2: 104.5, color: 'red', opacity: 0.12, label: 'Biên trên: cân nhắc bán', labelPos: 'right' },
            { type: 'zone', x1: 'a', x2: 'end', y1: 99.9, y2: 100.8, color: 'green', opacity: 0.12, label: 'Biên dưới: cân nhắc mua', labelPos: 'right', labelBelow: true }
          ] },
        legend: [['red', 'Kháng cự vùng đi ngang'], ['green', 'Hỗ trợ vùng đi ngang']],
        steps: [
          'Các đỉnh xấp xỉ ngang nhau, các đáy cũng vậy: không có HH – HL hay LH – LL.',
          'Chiến lược theo xu hướng (mua nhịp hồi, bán nhịp hồi) sẽ liên tục bị "cắt" trong vùng này.',
          'Có hai lựa chọn: giao dịch ở biên (mua đáy, bán đỉnh, mục tiêu biên đối diện) hoặc đứng ngoài chờ phá vỡ.',
          'Tuyệt đối không mua ở biên trên hay bán ở biên dưới.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Trong cấu trúc như hình, điểm X là gì?',
        chart: { seed: 303, start: 100, height: 280, seq: [ { to: 104, n: 4, mark: 'H1' }, { to: 102, n: 3, mark: 'X' }, { to: 106, n: 4, mark: 'H2' }, { to: 104.4, n: 2 } ],
          ann: [ P('H1.h', 'H1'), P('X.l', 'X'), P('H2.h', 'H2') ] },
        options: ['Đỉnh cao hơn (HH)', 'Đáy cao hơn (HL)', 'Đỉnh thấp hơn (LH)', 'Đáy thấp hơn (LL)'], answer: 1,
        explain: 'X là đáy của nhịp hồi, cao hơn đáy trước đó và giá sau đó tạo đỉnh mới: HL.' },
      { level: 1, q: 'Cấu trúc thị trường trong hình là gì?',
        chart: { seed: 301, start: 112, height: 280, seq: DOWN, ann: [] },
        options: ['Xu hướng tăng (HH – HL)', 'Xu hướng giảm (LH – LL)', 'Đi ngang', 'Không xác định'], answer: 1,
        explain: 'Đỉnh và đáy đều thấp dần: xu hướng giảm.' },
      { level: 2, q: 'Giá đang hồi về trendline tăng lần thứ 3 (điểm Q). Chiến lược hợp lý?',
        chart: { seed: 304, start: 100, height: 300,
          seq: [ { to: 101.5, n: 2 }, { c: [101.5, 101.7, 100.8, 101.4], mark: 'P1' }, { to: 105, n: 4 }, { to: 103.6, n: 2 }, { c: [103.6, 103.8, 102.9, 103.5], mark: 'P2' }, { to: 107, n: 4 }, { to: 105.4, n: 3, mark: 'Q' } ],
          ann: [ { type: 'seg', x1: 'P1', y1: 'P1.l', x2: 'P2', y2: 'P2.l', extendTo: 'Q+2', color: 'green', width: 2 }, P('P1.l', '1', 'green'), P('P2.l', '2', 'green'), P('Q.l', 'Q') ] },
        options: ['Bán ngay vì giá đang giảm', 'Chờ tín hiệu nến tăng tại trendline để mua thuận xu hướng', 'Mua ngay không cần tín hiệu, SL rất xa', 'Đứng ngoài vì trendline đã hết tác dụng'], answer: 1,
        explain: 'Trendline tăng là vùng mua thuận xu hướng. Chờ nến xác nhận để tránh trường hợp trendline bị phá.' },
      { level: 2, q: 'Giá đóng cửa dưới đáy HL gần nhất (nến X). Ý nghĩa?',
        chart: { seed: 305, start: 100, height: 290, seq: [ { to: 104, n: 4, mark: 'H1' }, { to: 102, n: 3, mark: 'HL' }, { to: 106, n: 4 }, { to: 101.2, n: 5, mark: 'X' } ],
          ann: [ { type: 'line', x1: 'HL', y: 'HL.l', color: 'navy', label: 'Đáy HL', labelPos: 'left', below: true }, B('X', 'X', 'red', true) ] },
        options: ['Xu hướng tăng mạnh hơn', 'Cấu trúc tăng bị phá: cảnh báo đảo chiều, không mua mới', 'Không có ý nghĩa', 'Chắc chắn đã thành xu hướng giảm dài hạn'], answer: 1,
        explain: 'Phá đáy HL gần nhất là phá cấu trúc tăng. Cần thêm một LH để xác nhận xu hướng giảm.' },
      { level: 2, q: 'Giá chạm biên trên của kênh tăng (điểm T). Hành động hợp lý?',
        chart: { seed: 306, start: 100, height: 300,
          seq: [ { to: 101.5, n: 2 }, { c: [101.5, 101.7, 100.8, 101.4], mark: 'P1' }, { to: 104.6, n: 4, mark: 'U1' }, { to: 103.6, n: 2 }, { c: [103.6, 103.8, 102.9, 103.5], mark: 'P2' }, { to: 107.5, n: 5, mark: 'T' } ],
          ann: [ { type: 'seg', x1: 'P1', y1: 'P1.l', x2: 'P2', y2: 'P2.l', extendTo: 'T+1', color: 'green', width: 2 },
                 { type: 'seg', x1: 'U1', y1: 'U1.h', x2: 'T', y2: 107.85, extendTo: 'T+1', color: 'green', width: 2, dash: true }, P('T.h', 'T') ] },
        options: ['Mua đuổi với khối lượng lớn', 'Người đang giữ lệnh mua cân nhắc chốt một phần; người muốn mua mới chờ giá về biên dưới', 'Bán khống mạnh vì xu hướng đã đảo chiều', 'Dời SL ra xa hơn'], answer: 1,
        explain: 'Biên trên kênh là vùng chốt lời, không phải vùng mua mới. Xu hướng chưa đảo chiều nên không bán khống mạnh.' },
      { level: 3, q: 'Sau chuỗi HH – HL, đỉnh H3 thấp hơn đỉnh H2. Đảo chiều giảm được XÁC NHẬN khi nào?',
        chart: { seed: 307, start: 100, height: 290,
          seq: [ { to: 104, n: 4, mark: 'H1' }, { to: 102, n: 3, mark: 'L1' }, { to: 106.5, n: 4, mark: 'H2' }, { to: 103.6, n: 3, mark: 'L2' }, { to: 105.6, n: 3, mark: 'H3' } ],
          ann: [ P('H2.h', 'H2'), P('H3.h', 'H3 (LH)', 'red'), P('L2.l', 'L2'), { type: 'line', x1: 'L2', y: 'L2.l', color: 'navy' } ] },
        options: ['Ngay khi H3 hình thành', 'Khi giá đóng cửa phá xuống dưới đáy L2', 'Khi giá vượt đỉnh H2', 'Không bao giờ'], answer: 1,
        explain: 'LH là dấu hiệu sớm. Đảo chiều được xác nhận khi có cả LH và LL, tức là giá phá xuống đáy L2.' }
    ]
  };

  /* ================= BÀI 4: Mô hình nến ================= */
  X.add.l4 = {
    examples: [
      {
        title: 'Morning Star tại vùng hỗ trợ',
        desc: 'Mô hình 3 nến đảo chiều tăng.',
        chart: { seed: 401, start: 104, height: 360, seq: MSTAR.concat([ { to: 104.5, n: 4 } ]),
          ann: [
            { type: 'zone', x1: 'S0', x2: 'end', y1: 99.7, y2: 100.6, color: 'green', opacity: 0.14, label: 'Hỗ trợ', labelPos: 'left', labelBelow: true },
            B('M1', 'Morning Star', 'green', false, 'M3'),
            { type: 'trade', x1: 'M3+1', entry: 102.0, sl: 99.6, tp: 106.8 }
          ] },
        legend: [['green', 'Mô hình + hỗ trợ']],
        steps: [
          'Nến 1: giảm mạnh, phe bán đang kiểm soát.',
          'Nến 2: thân nhỏ ngay tại vùng hỗ trợ. Lực bán chững lại, hai phe cân bằng.',
          'Nến 3: tăng mạnh, đóng cửa vượt quá giữa thân nến 1. Phe mua giành quyền.',
          'Mua khi nến 3 đóng cửa, SL dưới đáy mô hình (99.6), mục tiêu đỉnh gần nhất: R:R ≈ 1 : 2.'
        ]
      },
      {
        title: 'Evening Star tại kháng cự',
        desc: 'Phiên bản đảo chiều giảm, tín hiệu thoát lệnh mua.',
        chart: { seed: 402, start: 104, height: 350, seq: ESTAR.concat([ { to: 103, n: 4 } ]),
          ann: [
            { type: 'zone', x1: 'R0', x2: 'end', y1: 107.3, y2: 108.2, color: 'red', opacity: 0.14, label: 'Kháng cự', labelPos: 'left' },
            B('E1', 'Evening Star', 'red', true, 'E3')
          ] },
        legend: [['red', 'Mô hình + kháng cự']],
        steps: [
          'Nến 1 tăng mạnh vào vùng kháng cự.',
          'Nến 2 thân nhỏ: phe mua không còn đẩy giá lên được.',
          'Nến 3 giảm mạnh, đóng sâu vào thân nến 1: phe bán thắng.',
          'Với người đang mua: tín hiệu chốt lời / thoát lệnh. Với người muốn bán: cân nhắc R:R tới hỗ trợ gần nhất trước khi vào.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Hai nến được khoanh là mô hình gì?',
        chart: { seed: 403, start: 100, height: 280, seq: [ { to: 105, n: 5 }, { c: [105, 106.1, 104.9, 106.0], mark: 'A' }, { c: [106.2, 106.3, 104.3, 104.5], mark: 'B' } ], ann: [ B('A', '', 'navy', false, 'B') ] },
        options: ['Bullish Engulfing', 'Bearish Engulfing', 'Inside bar', 'Morning Star'], answer: 1,
        explain: 'Nến giảm thứ hai có thân bao trùm hoàn toàn thân nến tăng trước đó: Bearish Engulfing.' },
      { level: 1, q: 'Nến I so với nến M tạo thành mô hình gì?',
        chart: { seed: 404, start: 100, height: 280, seq: [ { to: 104, n: 4 }, { c: [104, 106, 103.8, 105.8], mark: 'M' }, { c: [105.6, 105.7, 104.6, 105.0], mark: 'I' } ], ann: [ B('M', 'M', 'navy'), B('I', 'I', 'orange', true) ] },
        options: ['Engulfing', 'Inside bar: toàn bộ biên độ nến I nằm trong nến M', 'Pin bar', 'Doji'], answer: 1,
        explain: 'Đỉnh I thấp hơn đỉnh M, đáy I cao hơn đáy M: Inside bar, thị trường đang nén.' },
      { level: 2, q: 'Mô hình 3 nến tại vùng hỗ trợ là gì và báo hiệu điều gì?',
        chart: { seed: 401, start: 104, height: 290, seq: MSTAR,
          ann: [ { type: 'zone', x1: 'S0', x2: 'end', y1: 99.7, y2: 100.6, color: 'green', opacity: 0.14 }, B('M1', '', 'navy', false, 'M3') ] },
        options: ['Evening Star, đảo chiều giảm', 'Morning Star, đảo chiều tăng', 'Ba nến tiếp diễn giảm', 'Inside bar'], answer: 1,
        explain: 'Giảm mạnh → nến nhỏ → tăng mạnh vượt giữa thân nến đầu: Morning Star.' },
      { level: 2, q: 'Bạn đang giữ lệnh mua. Mô hình như hình xuất hiện tại kháng cự. Hành động hợp lý?',
        chart: { seed: 402, start: 104, height: 290, seq: ESTAR,
          ann: [ { type: 'zone', x1: 'R0', x2: 'end', y1: 107.3, y2: 108.2, color: 'red', opacity: 0.14 }, B('E1', '', 'navy', true, 'E3') ] },
        options: ['Mua thêm', 'Chốt lời hoặc thắt chặt SL: Evening Star tại kháng cự cảnh báo đảo chiều', 'Bỏ qua', 'Dời TP xa hơn'], answer: 1,
        explain: 'Evening Star tại kháng cự là tín hiệu bảo vệ lợi nhuận rõ ràng.' },
      { level: 2, q: 'Inside bar trong xu hướng tăng (hình). Cách vào lệnh theo xu hướng phổ biến nhất?',
        chart: { seed: 405, start: 100, height: 290, seq: [ { to: 105, n: 5 }, { c: [105, 107, 104.8, 106.8], mark: 'M' }, { c: [106.6, 106.7, 105.6, 106.2], mark: 'I' } ],
          ann: [ B('M', 'Nến mẹ', 'navy'), B('I', 'Inside', 'orange', true) ] },
        options: ['Sell stop dưới đáy nến mẹ', 'Buy stop trên đỉnh nến mẹ, SL dưới đáy inside bar (hoặc nến mẹ)', 'Mua ngay giữa inside bar không cần SL', 'Bán khi giá vượt đỉnh'], answer: 1,
        explain: 'Inside bar thuận xu hướng: chờ giá phá đỉnh nến mẹ để vào theo hướng xu hướng chính.' },
      { level: 3, q: 'Bullish Engulfing E xuất hiện giữa xu hướng giảm mạnh, không có hỗ trợ nào gần. Đánh giá?',
        chart: { seed: 406, start: 112, height: 290, seq: [ { to: 104, n: 7 }, { c: [104, 104.2, 102.9, 103.0] }, { c: [102.9, 104.5, 102.8, 104.4], mark: 'E' } ], ann: [ B('E', 'E', 'navy', true) ] },
        options: ['Tín hiệu mua mạnh, vào lệnh lớn', 'Chất lượng thấp: ngược xu hướng và không có vùng giá hỗ trợ, nên bỏ qua', 'Tín hiệu bán', 'Chắc chắn đảo chiều'], answer: 1,
        explain: 'Mô hình nến cần bối cảnh (vùng giá, xu hướng). Engulfing giữa không trung ngược xu hướng mạnh rất dễ thất bại.' }
    ]
  };
})();
