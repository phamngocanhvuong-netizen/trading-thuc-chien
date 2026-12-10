/* ==========================================================
   KHÓA HỌC ORDER FLOW – FOOTPRINT CHART  |  Phần B: Bài 4 – 6
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
(function () {
  const FP = (seed, bars, ann, o) => Object.assign({ kind: 'footprint', seed, tick: 0.25, bars, ann: ann || [] }, o || {});
  const K = (o, h, l, c, x) => Object.assign({ o, h, l, c }, x || {});
  const CELL = (x, y, y2, label, color, labelPos) => ({ type: 'cell', x, y, y2, label, color: color || 'navy', labelPos });
  const COL = (x, label, color, below, x2) => ({ type: 'col', x, x2, label, color: color || 'navy', below });
  const LN = (y, label, color, o) => Object.assign({ type: 'line', y, label, color: color || 'navy' }, o || {});
  const ZN = (x1, x2, y1, y2, label, color, labelPos) => ({ type: 'zone', x1, x2, y1, y2, label, color: color || 'blue', labelPos });

  /* ---------- Bài 4: Imbalance ---------- */
  // Một nến có 3 ask imbalance liên tiếp (100.50 – 101.00)
  const STACK_UP = [
    K(100.00, 100.50, 99.75, 100.25, { rows: [[20, 26], [34, 40], [30, 28], [14, 12]] }),
    K(100.25, 101.50, 100.00, 101.25, { rows: [[6, 20], [14, 52], [12, 96], [10, 84], [8, 66], [22, 30], [18, 12]], mark: 'S' }),
    K(101.25, 101.75, 100.75, 101.50, { rows: [[12, 20], [30, 34], [36, 30], [22, 18], [10, 8]] }),
    K(101.50, 101.75, 100.75, 101.00, { d: -0.3 }),
    K(101.00, 101.50, 100.50, 101.25, { rows: [[14, 30], [26, 52], [40, 66], [52, 40], [30, 12]], mark: 'T' }),
    K(101.25, 102.25, 101.00, 102.00, { d: 0.35 })
  ];
  // Bid imbalance chồng: kháng cự
  const STACK_DN = [
    K(102.00, 102.50, 101.75, 102.25, { rows: [[24, 20], [40, 36], [30, 34], [12, 15]] }),
    K(102.25, 102.50, 101.25, 101.50, { rows: [[14, 10], [66, 18], [90, 14], [80, 12], [58, 10], [30, 26]], mark: 'S' }),
    K(101.50, 101.75, 101.00, 101.25, { d: -0.2 }),
    K(101.25, 102.00, 101.00, 101.75, { d: 0.25 }),
    K(101.75, 102.00, 101.25, 101.50, { rows: [[12, 26], [40, 30], [62, 28], [30, 12]], mark: 'T' }),
    K(101.50, 101.75, 100.50, 100.75, { d: -0.35 })
  ];

  /* ---------- Bài 5: Hấp thụ & cạn kiệt ---------- */
  const ABSORB_LOW = [
    K(101.50, 101.75, 100.75, 101.00, { d: -0.3 }),
    K(101.00, 101.25, 100.25, 100.50, { d: -0.3 }),
    K(100.50, 100.75, 100.00, 100.25, { rows: [[20, 18], [40, 22], [90, 30], [260, 70]], mark: 'A' }),
    K(100.25, 100.50, 100.00, 100.25, { rows: [[60, 40], [180, 70], [230, 80]], mark: 'A2' }),
    K(100.25, 101.00, 100.25, 100.75, { d: 0.35 }),
    K(100.75, 101.50, 100.50, 101.25, { d: 0.35 })
  ];
  const ABSORB_HIGH = [
    K(100.00, 100.75, 99.75, 100.50, { d: 0.3 }),
    K(100.50, 101.25, 100.25, 101.00, { d: 0.3 }),
    K(101.00, 101.50, 100.75, 101.25, { rows: [[75, 280], [40, 110], [30, 64], [20, 26]], mark: 'A' }),
    K(101.25, 101.50, 101.00, 101.25, { rows: [[90, 240], [70, 190], [38, 55]], mark: 'A2' }),
    K(101.25, 101.25, 100.50, 100.75, { d: -0.35 }),
    K(100.75, 101.00, 100.00, 100.25, { d: -0.35 })
  ];
  // Cạn kiệt: khối lượng nhỏ dần ở đỉnh
  const EXHAUST_TOP = [
    K(100.00, 100.75, 99.75, 100.50, { d: 0.3 }),
    K(100.50, 101.25, 100.25, 101.00, { d: 0.25 }),
    K(101.00, 101.75, 100.75, 101.50, { rows: [[2, 3], [10, 12], [26, 40], [32, 46], [20, 18]], mark: 'E' }),
    K(101.50, 101.50, 100.75, 101.00, { d: -0.3 }),
    K(101.00, 101.25, 100.25, 100.50, { d: -0.3 })
  ];
  const EXHAUST_LOW = [
    K(102.00, 102.25, 101.25, 101.50, { d: -0.3 }),
    K(101.50, 101.75, 100.75, 101.00, { d: -0.25 }),
    K(101.00, 101.25, 100.25, 100.50, { rows: [[18, 22], [44, 30], [40, 26], [14, 9], [4, 1]], mark: 'E' }),
    K(100.50, 101.25, 100.50, 101.00, { d: 0.3 }),
    K(101.00, 101.75, 100.75, 101.50, { d: 0.3 })
  ];

  /* ---------- Bài 6: Đấu giá ---------- */
  // Đỉnh chưa hoàn tất (hai phía đều có khối lượng ở đỉnh)
  const UNF_HIGH = [
    K(100.00, 100.75, 99.75, 100.50, { d: 0.25 }),
    K(100.50, 101.25, 100.25, 101.00, { rows: [[14, 18], [26, 40], [30, 44], [22, 20], [10, 8]], mark: 'U' }),
    K(101.00, 101.00, 100.25, 100.50, { d: -0.3 }),
    K(100.50, 100.75, 100.00, 100.25, { d: -0.2 }),
    K(100.25, 101.00, 100.00, 100.75, { d: 0.3 }),
    K(100.75, 101.75, 100.50, 101.50, { d: 0.3, mark: 'R' })
  ];
  // Đỉnh hoàn tất: không còn mua chủ động ở đỉnh
  const FIN_HIGH = [
    K(100.00, 100.75, 99.75, 100.50, { d: 0.25 }),
    K(100.50, 101.25, 100.25, 100.75, { rows: [[16, 0], [30, 22], [34, 40], [20, 24], [12, 9]], mark: 'F' }),
    K(100.75, 101.00, 100.00, 100.25, { d: -0.3 }),
    K(100.25, 100.50, 99.50, 99.75, { d: -0.3 })
  ];
  const FIN_LOW = [
    K(101.50, 101.75, 100.75, 101.00, { d: -0.3 }),
    K(101.00, 101.25, 100.25, 100.50, { rows: [[10, 12], [18, 14], [40, 28], [34, 30], [0, 22]], mark: 'F' }),
    K(100.50, 101.25, 100.50, 101.00, { d: 0.3 }),
    K(101.00, 101.75, 100.75, 101.50, { d: 0.3 })
  ];
  const UNF_LOW = [
    K(101.50, 101.75, 100.75, 101.00, { d: -0.3 }),
    K(101.00, 101.25, 100.25, 100.50, { rows: [[12, 10], [20, 14], [42, 26], [38, 30], [24, 18]], mark: 'U' }),
    K(100.50, 101.25, 100.50, 101.00, { d: 0.3 }),
    K(101.00, 101.25, 100.50, 100.75, { d: -0.1 }),
    K(100.75, 101.00, 100.00, 100.25, { d: -0.3, mark: 'R' })
  ];
  // Bẫy phá đỉnh: delta dương lớn ở nến phá, nến sau đảo chiều
  const TRAP_UP = [
    K(100.00, 100.75, 99.75, 100.50, { d: 0.2 }),
    K(100.50, 100.75, 100.00, 100.25, { d: -0.1 }),
    K(100.25, 100.75, 100.00, 100.50, { d: 0.1 }),
    K(100.50, 101.50, 100.25, 101.25, { rows: [[20, 60], [30, 110], [22, 70], [16, 30], [12, 16], [10, 8]], mark: 'T' }),
    K(101.25, 101.25, 100.00, 100.25, { d: -0.45, mark: 'X' }),
    K(100.25, 100.50, 99.50, 99.75, { d: -0.3 })
  ];

  window.TT_LESSONS['order-flow'] = (window.TT_LESSONS['order-flow'] || []).concat([

/* ======================================================
   BÀI 4 — IMBALANCE & STACKED IMBALANCE
   ====================================================== */
{
  id: 'l4',
  level: 2,
  duration: '30 phút',
  title: 'Imbalance & Stacked Imbalance',
  summary: 'Mất cân bằng chéo giữa mua và bán chủ động, chuỗi imbalance chồng nhau và cách dùng làm vùng hỗ trợ/kháng cự.',
  goals: 'Tính được imbalance theo đường chéo, nhận diện stacked imbalance, biết cách giao dịch khi giá quay lại vùng imbalance.',
  theory: `
    <h2>1. Imbalance là gì?</h2>
    <p><b>Imbalance (mất cân bằng)</b> xảy ra khi một bên chủ động áp đảo bên kia tại một mức giá, thường từ <b>300%</b> (gấp 3 lần) trở lên. Imbalance được so sánh <b>theo đường chéo</b>.</p>
    <div class="def">
      <div>Ask imbalance (mua)</div>
      <div>Ask tại giá P ≥ 3 × Bid tại giá P − 1 tick. Người mua chủ động áp đảo. Trên biểu đồ: số Ask in đậm màu xanh, ô tô xanh.</div>
      <div>Bid imbalance (bán)</div>
      <div>Bid tại giá P ≥ 3 × Ask tại giá P + 1 tick. Người bán chủ động áp đảo. Số Bid in đậm màu đỏ, ô tô đỏ.</div>
    </div>
    <div class="table-wrap"><table>
      <tr><th>Giá</th><th>Bid</th><th>Ask</th><th>So sánh chéo</th></tr>
      <tr><td>100.75</td><td>10</td><td><b>84</b></td><td>84 so với Bid 100.50 (8): gấp 10.5 lần → Ask imbalance</td></tr>
      <tr><td>100.50</td><td>8</td><td><b>66</b></td><td>66 so với Bid 100.25 (22): gấp 3 lần → Ask imbalance</td></tr>
      <tr><td>100.25</td><td>22</td><td>30</td><td>30 so với Bid 100.00 (18): 1.7 lần → không</td></tr>
      <tr><td>100.00</td><td>18</td><td>12</td><td>Mức thấp nhất, không có mức dưới để so</td></tr>
    </table></div>

    <h2>2. Stacked Imbalance</h2>
    <p>Khi có <b>3 imbalance cùng chiều liên tiếp trở lên</b> trong một nến, ta có <b>stacked imbalance</b> (imbalance chồng). Đó là dấu vết của bên chủ động quyết liệt, sẵn sàng mua (hoặc bán) ở nhiều mức giá liên tiếp.</p>
    <ul>
      <li><b>Stacked ask imbalance</b>: vùng hỗ trợ tiềm năng. Khi giá quay lại, người mua đã hành động ở đó thường bảo vệ vị thế.</li>
      <li><b>Stacked bid imbalance</b>: vùng kháng cự tiềm năng.</li>
    </ul>

    <div class="callout">
      <b class="c-title">Liên hệ với các khóa trước</b>
      <p>Stacked imbalance là phiên bản "nhìn bên trong" của nến lực (displacement) và Fair Value Gap trong ICT. Giá đi nhanh một chiều vì bên kia không kịp đối ứng.</p>
    </div>

    <h2>3. Khi nào stacked imbalance mất hiệu lực?</h2>
    <ul>
      <li>Giá đóng cửa xuyên qua toàn bộ vùng imbalance theo chiều ngược lại.</li>
      <li>Khi giá quay lại vùng, xuất hiện imbalance ngược chiều mạnh.</li>
      <li>Vùng đã được kiểm tra nhiều lần: lần đầu là mạnh nhất.</li>
    </ul>

    <h2>4. Imbalance ở đâu thì đáng chú ý?</h2>
    <p>Imbalance xuất hiện liên tục trên footprint. Chỉ những imbalance <b>tại vùng giá quan trọng</b> hoặc <b>bắt đầu một nhịp di chuyển</b> mới có giá trị. Imbalance đơn lẻ giữa vùng đi ngang hầu như không có ý nghĩa.</p>
  `,
  practice: `
    <h2>Giao dịch lần kiểm tra đầu tiên của stacked imbalance</h2>
    <ol class="steps">
      <li>Tìm stacked imbalance (≥ 3 mức) trong nến khởi động một nhịp mạnh.</li>
      <li>Đánh dấu vùng từ mức imbalance thấp nhất đến cao nhất.</li>
      <li>Chờ giá quay lại vùng lần đầu.</li>
      <li>Xác nhận trên footprint: bên bán chủ động không tạo được imbalance mạnh trong vùng, hoặc xuất hiện ask imbalance mới.</li>
      <li>Entry trong vùng. SL ngoài vùng 1–2 tick. TP tại đỉnh gần nhất hoặc vùng thanh khoản tiếp theo.</li>
    </ol>
    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Ít nhất 3 imbalance cùng chiều liên tiếp.</li>
      <li>Vùng chưa bị kiểm tra trước đó.</li>
      <li>Thuận xu hướng hoặc tại vùng giá khung lớn.</li>
      <li>SL đặt ngoài vùng, không đặt giữa vùng.</li>
    </ul>
  `,
  examples: [
    {
      title: 'Stacked ask imbalance tạo hỗ trợ',
      desc: 'Ba mức mua áp đảo liên tiếp, giá quay lại và bật lên.',
      chart: FP(101, STACK_UP, [ ZN('S', 'end', 100.50, 101.25, 'Stacked ask imbalance', 'green', 'left'), COL('T', 'Kiểm tra lần đầu', 'green', true) ]),
      legend: [['green', 'Vùng mua áp đảo']],
      steps: [
        'Nến S: Ask tại 100.50, 100.75, 101.00 và 101.25 đều gấp từ 3 lần trở lên Bid ở mức ngay dưới.',
        'Bốn imbalance liên tiếp: stacked ask imbalance, vùng 100.50 – 101.25.',
        'Giá điều chỉnh về vùng ở nến T. Người mua quay lại (Ask lớn), không có bid imbalance.',
        'Giá bật lên tạo đỉnh mới.'
      ]
    },
    {
      title: 'Stacked bid imbalance tạo kháng cự',
      desc: 'Người bán áp đảo nhiều mức liên tiếp.',
      chart: FP(102, STACK_DN, [ ZN('S', 'end', 101.50, 102.25, 'Stacked bid imbalance', 'red', 'left'), COL('T', 'Kiểm tra lần đầu', 'red', true) ]),
      legend: [['red', 'Vùng bán áp đảo']],
      steps: [
        'Nến S giảm mạnh, Bid tại 5 mức liên tiếp (101.25 – 102.25) gấp từ 3 lần trở lên Ask ở mức ngay trên.',
        'Giá hồi lên vùng ở nến T.',
        'Người bán chủ động xuất hiện lại, giá giảm tiếp.'
      ]
    },
    {
      title: 'Cách tính imbalance theo đường chéo',
      desc: 'So Ask ở giá P với Bid ở giá P − 1 tick.',
      chart: FP(103, [ STACK_UP[1] ], [ { type: 'arrow', x1: 0, y1: 100.25, x2: 0, y2: 100.5, color: 'green' }, CELL(0, 100.50, undefined, '66 vs 22: gấp 3', 'green', 'right'), CELL(0, 100.25, undefined, '30 vs 18: không', 'gray', 'right') ]),
      legend: [['green', 'Đạt tỉ lệ 300%']],
      steps: [
        'Mức 100.50: Ask = 66. Bid ở mức dưới (100.25) = 22. 66 / 22 = 3 → đạt ngưỡng imbalance.',
        'Mức 100.25: Ask = 30. Bid ở 100.00 = 18. 30 / 18 ≈ 1.7 → không.',
        'Mức 101.00: Ask = 96. Bid ở 100.75 = 10. Gấp 9.6 lần → imbalance.',
        'Các mức 100.50, 100.75, 101.00, 101.25 đều đạt: chuỗi 4 imbalance liên tiếp.'
      ]
    },
    {
      title: 'Stacked imbalance mất hiệu lực',
      desc: 'Giá đóng cửa xuyên toàn bộ vùng.',
      chart: FP(104, STACK_UP.slice(0, 4).concat([ K(101.00, 101.25, 100.00, 100.25, { rows: [[10, 8], [40, 12], [70, 15], [80, 14], [60, 20], [30, 12]], mark: 'X' }), K(100.25, 100.50, 99.75, 100.00, { d: -0.3 }) ]),
        [ ZN('S', 'X', 100.50, 101.25, 'Vùng imbalance', 'green', 'left'), COL('X', 'Đóng cửa dưới vùng', 'red', true) ]),
      legend: [['red', 'Imbalance bị phá']],
      steps: [
        'Giá quay lại vùng nhưng xuất hiện bid imbalance mạnh ngay trong vùng.',
        'Nến X đóng cửa dưới toàn bộ vùng.',
        'Người mua ở vùng imbalance giờ đang lỗ. Vùng không còn là hỗ trợ.',
        'Không mua lại vùng này.'
      ]
    },
    {
      title: 'Imbalance đơn lẻ giữa vùng đi ngang: bỏ qua',
      desc: 'Không phải imbalance nào cũng đáng giao dịch.',
      chart: FP(105, [ K(100.00, 100.50, 99.75, 100.25, { d: 0.05 }), K(100.25, 100.50, 99.75, 100.00, { d: -0.05 }), K(100.00, 100.50, 99.75, 100.25, { rows: [[12, 20], [10, 36], [30, 14], [18, 10]], mark: 'I' }),
        K(100.25, 100.50, 99.75, 100.00, { d: -0.05 }), K(100.00, 100.50, 99.75, 100.25, { d: 0.05 }) ],
        [ CELL('I', 100.25, undefined, 'Imbalance lẻ', 'gray', 'above') ]),
      legend: [['gray', 'Không có bối cảnh']],
      steps: [
        'Giá đi ngang trong biên 3 tick.',
        'Một ask imbalance đơn lẻ xuất hiện ở 100.25.',
        'Không có chuỗi, không có vùng giá quan trọng, không khởi động nhịp nào.',
        'Imbalance như vậy xuất hiện liên tục và không có giá trị giao dịch.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Ask tại 101.00 là 96, Bid tại 100.75 là 10. Với tỉ lệ 300%, đây có phải ask imbalance?',
      options: ['Có, 96 ≥ 3 × 10', 'Không', 'Chỉ khi nến tăng', 'Phải so với Bid cùng mức 101.00'], answer: 0,
      explain: 'So chéo: Ask ở P với Bid ở P − 1 tick. 96 / 10 = 9.6 lần.' },
    { level: 1, q: 'Ask tại 100.25 là 30, Bid tại 100.00 là 18. Có imbalance không?',
      options: ['Có', 'Không, chỉ gấp 1.7 lần', 'Có, vì Ask > Bid', 'Là bid imbalance'], answer: 1,
      explain: '30 / 18 ≈ 1.67, chưa đạt 3 lần.' },
    { level: 1, q: 'Stacked imbalance là gì?',
      options: ['Một imbalance rất lớn', 'Từ 3 imbalance cùng chiều liên tiếp trở lên trong một nến', 'Hai nến có imbalance', 'Imbalance ở đỉnh nến'], answer: 1,
      explain: 'Chuỗi imbalance cùng chiều cho thấy bên chủ động quyết liệt ở nhiều mức giá.' },
    { level: 1, q: 'Vùng được đánh dấu là loại gì?',
      chart: FP(111, STACK_UP.slice(0, 3), [ ZN('S', 'end', 100.50, 101.25, '?', 'navy', 'left') ]),
      options: ['Stacked ask imbalance', 'Stacked bid imbalance', 'POC', 'Đấu giá dang dở'], answer: 0,
      explain: 'Các số Ask in đậm xanh liên tiếp: mua chủ động áp đảo.' },
    { level: 1, q: 'Vùng được đánh dấu là loại gì?',
      chart: FP(112, STACK_DN.slice(0, 3), [ ZN('S', 'end', 101.50, 102.25, '?', 'navy', 'left') ]),
      options: ['Stacked ask imbalance', 'Stacked bid imbalance', 'POC', 'Hấp thụ'], answer: 1,
      explain: 'Các số Bid in đậm đỏ liên tiếp: bán chủ động áp đảo.' },
    { level: 2, q: 'Stacked ask imbalance thường được dùng như thế nào?',
      options: ['Kháng cự', 'Hỗ trợ khi giá quay lại lần đầu', 'Mục tiêu chốt lời', 'Không dùng được'], answer: 1,
      explain: 'Người mua quyết liệt ở vùng đó thường bảo vệ vị thế khi giá quay lại.' },
    { level: 2, q: 'Giá quay lại vùng stacked ask imbalance ở nến T. Điều gì xác nhận vùng còn hiệu lực?',
      chart: FP(113, STACK_UP.slice(0, 5), [ ZN('S', 'end', 100.50, 101.25, 'Vùng', 'green', 'left'), COL('T', 'T', 'navy', true) ]),
      options: ['Bid imbalance mạnh trong vùng', 'Người mua chủ động quay lại, không có bid imbalance, giá giữ trên vùng', 'Nến T đóng dưới vùng', 'Khối lượng bằng 0'], answer: 1,
      explain: 'Vùng giữ được khi bên bán không áp đảo được và người mua quay lại.' },
    { level: 2, q: 'Nến X đóng cửa dưới toàn bộ vùng stacked ask imbalance. Kết luận?',
      chart: FP(114, STACK_UP.slice(0, 4).concat([ K(101.00, 101.25, 100.00, 100.25, { rows: [[10, 8], [40, 12], [70, 15], [80, 14], [60, 20], [30, 12]], mark: 'X' }) ]), [ ZN('S', 'X', 100.50, 101.25, 'Vùng', 'green', 'left'), COL('X', 'X', 'navy', true) ]),
      options: ['Vùng vẫn là hỗ trợ', 'Vùng mất hiệu lực, người mua ở đó đang lỗ', 'Mua thêm', 'Không thay đổi gì'], answer: 1,
      explain: 'Đóng cửa xuyên toàn bộ vùng theo chiều ngược lại: imbalance thất bại.' },
    { level: 2, q: 'Bid tại 102.00 là 90, Ask tại 102.25 là 14. Đây là gì?',
      options: ['Ask imbalance', 'Bid imbalance (90 ≥ 3 × 14)', 'Không có imbalance', 'POC'], answer: 1,
      explain: 'Bid ở P so với Ask ở P + 1 tick: 90 / 14 ≈ 6.4 lần.' },
    { level: 2, q: 'Imbalance đơn lẻ giữa vùng đi ngang hẹp có giá trị giao dịch không?',
      chart: FP(115, [ K(100.00, 100.50, 99.75, 100.25, { d: 0.05 }), K(100.25, 100.50, 99.75, 100.00, { d: -0.05 }), K(100.00, 100.50, 99.75, 100.25, { rows: [[12, 20], [10, 36], [30, 14], [18, 10]], mark: 'I' }) ], [ CELL('I', 100.25, undefined, '?', 'navy', 'above') ]),
      options: ['Có, mua ngay', 'Hầu như không: không có chuỗi, không có bối cảnh', 'Có, bán ngay', 'Chỉ khi khối lượng bằng 0'], answer: 1,
      explain: 'Imbalance chỉ có giá trị khi thành chuỗi và tại vùng giá quan trọng.' },
    { level: 2, q: 'Mua tại vùng stacked ask imbalance 100.50 – 101.00. SL đặt ở đâu hợp lý?',
      options: ['100.75 (giữa vùng)', '100.25 (dưới vùng 1 tick)', '101.25', 'Không cần SL'], answer: 1,
      explain: 'SL ngoài vùng. Đóng cửa dưới vùng nghĩa là vùng thất bại.' },
    { level: 3, q: 'Stacked imbalance trong footprint tương ứng với khái niệm nào ở khóa ICT?',
      options: ['Equal Highs', 'Displacement và Fair Value Gap', 'Asian Range', 'Breaker Block'], answer: 1,
      explain: 'Giá đi nhanh một chiều vì bên kia không kịp đối ứng, để lại vùng mất cân bằng.' },
    { level: 3, q: 'Vùng stacked ask imbalance đã bị giá kiểm tra 3 lần. Lần thứ 4 nên đánh giá thế nào?',
      options: ['Mạnh hơn mỗi lần', 'Yếu dần: lệnh của người mua ở vùng đã được dùng hết qua các lần kiểm tra', 'Như lần đầu', 'Chắc chắn giữ'], answer: 1,
      explain: 'Lần kiểm tra đầu thường mạnh nhất. Mỗi lần chạm, lệnh bảo vệ vùng bị tiêu thụ thêm.' },
    { level: 3, q: 'Đếm số ask imbalance liên tiếp trong nến được khoanh (tỉ lệ 300%).',
      chart: FP(116, [ STACK_UP[1] ], [ COL(0, '?', 'navy') ]),
      options: ['2', '3', '4', '5'], answer: 2,
      explain: '100.50 (66 vs 22), 100.75 (84 vs 8), 101.00 (96 vs 10), 101.25 (52 vs 12). 101.50: 20 vs 14 không đạt.' },
    { level: 3, q: 'Lệnh mua tại vùng imbalance: entry 100.75, SL 100.25, TP 102.25. R:R?',
      options: ['1:2', '1:3', '1:4', '1:1.5'], answer: 1,
      explain: 'Rủi ro 0.50, lợi nhuận 1.50.' }
  ]
},

/* ======================================================
   BÀI 5 — HẤP THỤ & CẠN KIỆT
   ====================================================== */
{
  id: 'l5',
  level: 2,
  duration: '30 phút',
  title: 'Hấp thụ (Absorption) & Cạn kiệt (Exhaustion)',
  summary: 'Hai cách một nhịp giá dừng lại: bị chặn bởi bên bị động lớn, hoặc tự hết người tham gia.',
  goals: 'Nhận diện hấp thụ và cạn kiệt trên footprint, phân biệt hai hiện tượng, biết vị trí vào lệnh và SL.',
  theory: `
    <h2>1. Hấp thụ (Absorption)</h2>
    <p>Hấp thụ là khi bên chủ động khớp <b>khối lượng rất lớn</b> tại một vùng giá nhưng giá <b>không đi tiếp</b>. Lệnh chủ động bị một bên bị động (lệnh giới hạn lớn) "nuốt" trọn.</p>
    <ul>
      <li><b>Hấp thụ ở đáy</b>: Bid rất lớn ở các mức thấp nhất (bán chủ động mạnh), nhưng giá không giảm thêm. Người mua bị động lớn đang tích lũy.</li>
      <li><b>Hấp thụ ở đỉnh</b>: Ask rất lớn ở các mức cao nhất (mua chủ động mạnh), nhưng giá không tăng thêm. Người bán bị động lớn đang phân phối.</li>
    </ul>
    <p>Dấu hiệu nhận biết: khối lượng tại cực trị nến lớn bất thường, nhiều nến liền nhau không tạo được đáy (đỉnh) mới, delta mạnh nhưng giá đứng yên.</p>

    <h2>2. Cạn kiệt (Exhaustion)</h2>
    <p>Cạn kiệt là khi một nhịp giá <b>hết người tham gia</b>. Ở cực trị nến, khối lượng giảm dần về rất nhỏ (ví dụ 2 × 3, 4 × 1). Không còn ai muốn mua ở giá cao hơn (hoặc bán ở giá thấp hơn).</p>

    <div class="table-wrap"><table>
      <tr><th></th><th>Hấp thụ</th><th>Cạn kiệt</th></tr>
      <tr><td>Khối lượng tại cực trị</td><td>Rất lớn</td><td>Rất nhỏ</td></tr>
      <tr><td>Nguyên nhân dừng</td><td>Bị bên bị động chặn</td><td>Bên chủ động hết lực</td></tr>
      <tr><td>Ví von</td><td>Đâm vào bức tường</td><td>Hết xăng</td></tr>
      <tr><td>Xác nhận</td><td>Giá không phá được vùng, đảo chiều</td><td>Nến sau đảo chiều</td></tr>
    </table></div>

    <div class="callout">
      <b class="c-title">Liên hệ VSA và Wyckoff</b>
      <p>Hấp thụ ở đáy tương ứng <b>Stopping Volume</b> và <b>Selling Climax</b>. Cạn kiệt tương ứng <b>No Supply</b> và <b>No Demand</b>. Footprint cho thấy chính xác mức giá nơi các hiện tượng này xảy ra.</p>
    </div>

    <h2>3. Bẫy: hấp thụ thất bại</h2>
    <p>Nếu bên bị động rút lệnh hoặc bị ăn hết, giá phá qua vùng hấp thụ rất mạnh. Vì vậy luôn cần <b>xác nhận</b>: nến sau đảo chiều, hoặc xuất hiện imbalance theo hướng ngược lại.</p>
  `,
  practice: `
    <h2>Giao dịch hấp thụ tại vùng giá</h2>
    <ol class="steps">
      <li>Chỉ tìm hấp thụ tại vùng giá quan trọng (đáy/đỉnh cũ, VAL/VAH, vùng khung lớn).</li>
      <li>Nhận diện khối lượng lớn bất thường tại cực trị nến mà giá không đi tiếp.</li>
      <li>Chờ xác nhận: nến đảo chiều, hoặc imbalance theo hướng mới.</li>
      <li>Entry sau xác nhận. SL ngoài cực trị vùng hấp thụ 1–2 tick.</li>
      <li>TP tại POC hoặc vùng giá đối diện gần nhất.</li>
    </ol>
    <h3>Giao dịch cạn kiệt</h3>
    <ol class="steps">
      <li>Nhịp giá kéo dài tới vùng giá quan trọng.</li>
      <li>Cực trị nến có khối lượng rất nhỏ (một chữ số).</li>
      <li>Nến sau đảo chiều: vào lệnh, SL ngoài cực trị.</li>
    </ol>
    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Có vùng giá quan trọng.</li>
      <li>Phân biệt rõ hấp thụ (khối lượng lớn) và cạn kiệt (khối lượng nhỏ).</li>
      <li>Đã có nến xác nhận.</li>
      <li>SL ngoài cực trị.</li>
    </ul>
  `,
  examples: [
    {
      title: 'Hấp thụ ở đáy: bán chủ động lớn, giá không giảm',
      desc: 'Hai nến liền nhau với Bid khổng lồ ở 100.00 mà không tạo đáy mới.',
      chart: FP(121, ABSORB_LOW, [ CELL('A', 100.00, undefined, 'Bid 260', 'green', 'below'), CELL('A2', 100.00, undefined, 'Bid 230', 'green', 'below'), LN(100.00, 'Đáy giữ', 'green', { edge: 'bottom' }) ]),
      legend: [['green', 'Người mua bị động hấp thụ']],
      steps: [
        'Giá giảm về 100.00. Nến A: Bid 260 ở mức thấp nhất, gấp nhiều lần phần còn lại.',
        'Nến A2: Bid 230 tiếp tục ở 100.00, nhưng giá vẫn không thủng 100.00.',
        'Gần 500 hợp đồng bán chủ động bị nuốt tại một mức giá: có người mua bị động rất lớn.',
        'Nến sau tăng mạnh. Người bán chủ động bị kẹt dưới đáy.'
      ]
    },
    {
      title: 'Hấp thụ ở đỉnh: mua chủ động lớn, giá không tăng',
      desc: 'Người bán bị động phân phối vào lực mua.',
      chart: FP(122, ABSORB_HIGH, [ CELL('A', 101.50, undefined, 'Ask 280', 'red', 'above'), CELL('A2', 101.50, undefined, 'Ask 240', 'red', 'above'), LN(101.50, 'Đỉnh giữ', 'red', { edge: 'top' }) ]),
      legend: [['red', 'Người bán bị động hấp thụ']],
      steps: [
        'Giá tăng lên 101.50. Ask 280 và 240 ở mức cao nhất của hai nến liên tiếp.',
        'Giá không vượt 101.50 dù mua chủ động rất mạnh.',
        'Nến sau giảm mạnh: người mua ở đỉnh bị kẹt.'
      ]
    },
    {
      title: 'Cạn kiệt ở đỉnh: không còn ai muốn mua cao hơn',
      desc: 'Khối lượng ở đỉnh nến nhỏ dần còn 2 × 3.',
      chart: FP(123, EXHAUST_TOP, [ CELL('E', 101.75, 101.50, 'Khối lượng cạn', 'orange', 'above') ]),
      legend: [['orange', 'Cạn kiệt']],
      steps: [
        'Nến E tăng lên 101.75, nhưng hai mức cao nhất chỉ có 10 × 12 và 2 × 3.',
        'Càng lên cao, càng ít người tham gia.',
        'Nến sau đảo chiều giảm: nhịp tăng hết nhiên liệu.'
      ]
    },
    {
      title: 'Cạn kiệt ở đáy',
      desc: 'Không còn ai muốn bán thấp hơn.',
      chart: FP(124, EXHAUST_LOW, [ CELL('E', 100.50, 100.25, 'Khối lượng cạn', 'orange', 'below') ]),
      legend: [['orange', 'Cạn kiệt']],
      steps: [
        'Nến E giảm xuống 100.25. Hai mức thấp nhất chỉ có 14 × 9 và 4 × 1.',
        'Người bán chủ động biến mất ở giá thấp.',
        'Nến sau tăng: đáy được xác nhận.'
      ]
    },
    {
      title: 'Hấp thụ thất bại: bức tường bị phá',
      desc: 'Không có xác nhận thì không vào lệnh.',
      chart: FP(125, ABSORB_LOW.slice(0, 4).concat([ K(100.25, 100.25, 99.25, 99.50, { rows: [[20, 10], [60, 14], [120, 30], [160, 28], [90, 20]], mark: 'X' }), K(99.50, 99.75, 99.00, 99.25, { d: -0.3 }) ]),
        [ LN(100.00, 'Vùng hấp thụ', 'green', { edge: 'bottom', x2: 'A2' }), COL('X', 'Phá vỡ', 'red', true) ]),
      legend: [['red', 'Bên bị động rút lui']],
      steps: [
        'Hai nến hấp thụ ở 100.00 giống ví dụ đầu.',
        'Nhưng không có nến xác nhận tăng. Nến X giảm mạnh, xuyên thủng 100.00 với bid imbalance.',
        'Người mua bị động đã rút lệnh hoặc bị ăn hết.',
        'Ai mua sớm trước xác nhận sẽ phải cắt lỗ.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Hấp thụ ở đáy biểu hiện thế nào trên footprint?',
      options: ['Bid rất lớn ở mức thấp nhất nhưng giá không giảm thêm', 'Khối lượng rất nhỏ ở đáy', 'Ask lớn ở đỉnh', 'Delta bằng 0'], answer: 0,
      explain: 'Bán chủ động lớn bị bên mua bị động nuốt trọn.' },
    { level: 1, q: 'Cạn kiệt ở đỉnh biểu hiện thế nào?',
      options: ['Ask rất lớn ở đỉnh', 'Khối lượng ở các mức cao nhất rất nhỏ', 'Bid lớn ở đáy', 'Stacked imbalance'], answer: 1,
      explain: 'Không còn ai muốn mua ở giá cao hơn.' },
    { level: 1, q: 'Hiện tượng được khoanh là gì?',
      chart: FP(131, ABSORB_LOW.slice(0, 4), [ CELL('A', 100.00, undefined, '', 'navy'), CELL('A2', 100.00, undefined, '', 'navy') ]),
      options: ['Hấp thụ ở đáy', 'Cạn kiệt ở đáy', 'Stacked ask imbalance', 'Đấu giá hoàn tất'], answer: 0,
      explain: 'Bid rất lớn ở 100.00 của hai nến mà giá không giảm thêm.' },
    { level: 1, q: 'Hiện tượng được khoanh là gì?',
      chart: FP(132, EXHAUST_TOP.slice(0, 3), [ CELL('E', 101.75, 101.50, '', 'navy') ]),
      options: ['Hấp thụ ở đỉnh', 'Cạn kiệt ở đỉnh', 'Bid imbalance', 'POC'], answer: 1,
      explain: 'Khối lượng 10 × 12 và 2 × 3: rất nhỏ ở đỉnh.' },
    { level: 1, q: 'Ví von nào đúng?',
      options: ['Hấp thụ = hết xăng; cạn kiệt = đâm vào tường', 'Hấp thụ = đâm vào tường; cạn kiệt = hết xăng', 'Cả hai đều là hết xăng', 'Cả hai đều là đâm vào tường'], answer: 1, fixed: true,
      explain: 'Hấp thụ: bị bên bị động chặn. Cạn kiệt: bên chủ động hết lực.' },
    { level: 2, q: 'Hiện tượng được khoanh là gì và phe nào có lợi?',
      chart: FP(133, ABSORB_HIGH.slice(0, 4), [ CELL('A', 101.50, undefined, '', 'navy'), CELL('A2', 101.50, undefined, '', 'navy') ]),
      options: ['Hấp thụ ở đỉnh, phe bán có lợi', 'Cạn kiệt ở đỉnh, phe mua có lợi', 'Hấp thụ ở đáy, phe mua có lợi', 'Không có gì'], answer: 0,
      explain: 'Ask rất lớn ở 101.50 mà giá không vượt: người bán bị động đang phân phối.' },
    { level: 2, q: 'Footprint hiện hấp thụ ở đáy. Nên vào lệnh mua khi nào?',
      options: ['Ngay khi thấy Bid lớn', 'Sau nến xác nhận tăng hoặc ask imbalance mới', 'Khi giá thủng đáy', 'Không bao giờ'], answer: 1,
      explain: 'Hấp thụ có thể thất bại nếu bên bị động rút lệnh. Chờ xác nhận.' },
    { level: 2, q: 'Mua sau hấp thụ ở đáy 100.00. SL đặt ở đâu?',
      options: ['100.25', '99.75 (dưới cực trị 1 tick)', '101.00', 'Không cần SL'], answer: 1,
      explain: 'Hấp thụ sai khi giá thủng vùng. SL ngay ngoài cực trị.' },
    { level: 2, q: 'Nến X sau hai nến hấp thụ cho thấy điều gì?',
      chart: FP(134, ABSORB_LOW.slice(0, 4).concat([ K(100.25, 100.25, 99.25, 99.50, { rows: [[20, 10], [60, 14], [120, 30], [160, 28], [90, 20]], mark: 'X' }) ]), [ COL('X', 'X', 'navy', true) ]),
      options: ['Hấp thụ thành công', 'Hấp thụ thất bại: bên mua bị động đã rút hoặc bị ăn hết', 'Cạn kiệt', 'Không có ý nghĩa'], answer: 1,
      explain: 'Giá xuyên thủng vùng với bid imbalance mạnh.' },
    { level: 2, q: 'Hấp thụ ở đáy tương ứng với khái niệm nào trong VSA?',
      options: ['No Demand', 'Stopping Volume', 'Upthrust', 'No Supply'], answer: 1,
      explain: 'Khối lượng lớn ở đáy, giá ngừng giảm: Stopping Volume.' },
    { level: 2, q: 'Cạn kiệt ở đáy tương ứng với khái niệm nào trong VSA?',
      options: ['Stopping Volume', 'No Supply', 'Buying Climax', 'Upthrust'], answer: 1,
      explain: 'Không còn người bán ở giá thấp: No Supply.' },
    { level: 2, q: 'Hiện tượng được khoanh là gì?',
      chart: FP(135, EXHAUST_LOW.slice(0, 3), [ CELL('E', 100.50, 100.25, '', 'navy') ]),
      options: ['Hấp thụ ở đáy', 'Cạn kiệt ở đáy', 'Bid imbalance', 'Đấu giá dang dở'], answer: 1,
      explain: '14 × 9 và 4 × 1 ở hai mức thấp nhất: không còn người bán.' },
    { level: 3, q: 'Hấp thụ ở đáy xuất hiện giữa vùng giá, không có hỗ trợ nào. Đánh giá?',
      options: ['Tín hiệu mạnh như ở hỗ trợ', 'Kém tin cậy hơn; ưu tiên hấp thụ tại vùng giá quan trọng', 'Bán ngay', 'Luôn bỏ qua'], answer: 1,
      explain: 'Bối cảnh quyết định giá trị tín hiệu.' },
    { level: 3, q: 'Mua sau hấp thụ: entry 100.50, SL 99.75, TP 102.00 (POC phiên trước). R:R?',
      options: ['1:1', '1:2', '1:3', '1:1.5'], answer: 1,
      explain: 'Rủi ro 0.75, lợi nhuận 1.50.' },
    { level: 3, q: 'Vì sao khối lượng lớn tại đỉnh mà giá không tăng lại là tín hiệu giảm?',
      options: ['Vì khối lượng lớn luôn là xấu', 'Vì rất nhiều người mua chủ động đã vào ở đỉnh và sẽ bị kẹt khi giá giảm', 'Vì sàn đóng cửa', 'Không phải tín hiệu giảm'], answer: 1,
      explain: 'Khi họ cắt lỗ, lệnh bán của họ đẩy giá giảm thêm.' }
  ]
},

/* ======================================================
   BÀI 6 — ĐẤU GIÁ: HOÀN TẤT, DANG DỞ & BẪY
   ====================================================== */
{
  id: 'l6',
  level: 2,
  duration: '30 phút',
  title: 'Đấu giá hoàn tất, dang dở & bẫy trader',
  summary: 'Đọc hai đầu cây nến để biết giá có khả năng quay lại hay không, và nhận diện người mua/bán bị kẹt.',
  goals: 'Phân biệt finished và unfinished auction, nhận diện delta lớn bị đảo ngược (trapped traders), biết cách giao dịch các hiện tượng này.',
  theory: `
    <h2>1. Thị trường đấu giá hai chiều</h2>
    <p>Giá đi lên để <b>tìm người bán</b>, đi xuống để <b>tìm người mua</b>. Một nhịp tăng kết thúc khi không còn người mua sẵn sàng trả giá cao hơn. Khi đó đấu giá ở đỉnh được coi là <b>hoàn tất</b>.</p>

    <h2>2. Đấu giá hoàn tất (Finished auction)</h2>
    <div class="def">
      <div>Ở đỉnh</div>
      <div>Mức cao nhất của nến có <b>Ask = 0</b> (ví dụ 16 × 0). Không còn ai mua chủ động ở giá đó: người mua đã dừng hẳn.</div>
      <div>Ở đáy</div>
      <div>Mức thấp nhất của nến có <b>Bid = 0</b> (ví dụ 0 × 22). Không còn ai bán chủ động ở giá đó.</div>
    </div>

    <h2>3. Đấu giá dang dở (Unfinished auction)</h2>
    <p>Mức cực trị của nến có khối lượng <b>ở cả hai phía</b> (ví dụ 14 × 18 ở đỉnh). Người mua vẫn còn đang mua thì giá quay đầu. Đấu giá chưa kết thúc, nên giá <b>có xu hướng quay lại</b> để hoàn tất đấu giá ở mức đó.</p>
    <div class="callout tip">
      <b class="c-title">Ứng dụng</b>
      <p>Đỉnh/đáy dang dở là <b>mục tiêu chốt lời</b> tốt. Đỉnh/đáy hoàn tất là mức <b>đặt SL</b> tương đối an toàn, vì giá ít có lý do quay lại.</p>
    </div>

    <h2>4. Bẫy trader (Trapped traders)</h2>
    <p>Khi một nến có <b>delta lớn</b> theo một chiều (ví dụ mua chủ động mạnh khi phá đỉnh), nhưng nến sau <b>đảo ngược hoàn toàn</b>, những người vừa mua đang bị kẹt ở giá xấu. Lệnh cắt lỗ của họ sẽ là nhiên liệu cho chiều ngược lại.</p>
    <ul>
      <li>Nến phá đỉnh, ask imbalance và delta dương lớn.</li>
      <li>Nến sau đóng cửa dưới giá mở của nến phá.</li>
      <li>Những người mua phá vỡ giờ lỗ, phải bán ra.</li>
    </ul>
    <p>Đây là phiên bản footprint của <b>Upthrust</b> (VSA), <b>UTAD</b> (Wyckoff) và <b>Liquidity Sweep</b> (ICT).</p>

    <h2>5. Delta flip</h2>
    <p><b>Delta flip</b> là khi delta chuyển mạnh từ dương sang âm (hoặc ngược lại) giữa hai nến liên tiếp tại vùng giá quan trọng, kèm giá đảo chiều. Đây là dấu hiệu bên chủ động đổi phe.</p>
  `,
  practice: `
    <h2>Dùng đấu giá trong quản lý lệnh</h2>
    <ol class="steps">
      <li>Đánh dấu đỉnh/đáy dang dở gần nhất: đó là mục tiêu giá có khả năng quay lại.</li>
      <li>Khi đặt SL, ưu tiên đặt ngoài đỉnh/đáy hoàn tất.</li>
      <li>Không đặt SL ngay ngoài đỉnh/đáy dang dở: giá dễ quay lại quét.</li>
    </ol>
    <h2>Giao dịch bẫy phá vỡ</h2>
    <ol class="steps">
      <li>Giá phá đỉnh/đáy quan trọng với delta lớn theo chiều phá.</li>
      <li>Nến sau đảo chiều, đóng cửa lại trong vùng cũ.</li>
      <li>Vào lệnh ngược chiều phá. SL ngoài cực trị nến phá.</li>
      <li>TP tại phía đối diện của vùng đi ngang hoặc đáy/đỉnh dang dở.</li>
    </ol>
    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Kiểm tra cả hai đầu của nến cực trị.</li>
      <li>Delta nến phá lớn rõ rệt.</li>
      <li>Nến xác nhận đóng cửa lại trong vùng.</li>
    </ul>
  `,
  examples: [
    {
      title: 'Đỉnh dang dở: giá quay lại hoàn tất đấu giá',
      desc: 'Đỉnh nến có khối lượng ở cả hai phía.',
      chart: FP(141, UNF_HIGH, [ CELL('U', 101.25, undefined, '14 × 18: dang dở', 'orange', 'above'), LN(101.25, '', 'orange', { x1: 'U', x2: 'R' }), COL('R', 'Quay lại', 'green', true) ]),
      legend: [['orange', 'Đỉnh dang dở']],
      steps: [
        'Nến U có đỉnh 101.25 với 14 × 18: vẫn còn người mua chủ động khi giá quay đầu.',
        'Đấu giá ở đỉnh chưa hoàn tất.',
        'Sau nhịp điều chỉnh, giá quay lên vượt 101.25.',
        'Đỉnh dang dở là mục tiêu chốt lời hợp lý cho lệnh mua.'
      ]
    },
    {
      title: 'Đỉnh hoàn tất: Ask = 0 ở đỉnh',
      desc: 'Người mua đã dừng hẳn.',
      chart: FP(142, FIN_HIGH, [ CELL('F', 101.25, undefined, '16 × 0: hoàn tất', 'red', 'above') ]),
      legend: [['red', 'Đỉnh hoàn tất']],
      steps: [
        'Nến F có mức cao nhất 101.25 với 16 × 0.',
        'Không ai mua chủ động ở 101.25. Đấu giá ở đỉnh đã xong.',
        'Giá giảm và không có lý do quay lại 101.25 sớm.',
        'Với lệnh bán, đặt SL trên đỉnh hoàn tất là lựa chọn hợp lý.'
      ]
    },
    {
      title: 'Đáy hoàn tất: Bid = 0 ở đáy',
      desc: 'Người bán đã dừng hẳn.',
      chart: FP(143, FIN_LOW, [ CELL('F', 100.25, undefined, '0 × 22: hoàn tất', 'green', 'below') ]),
      legend: [['green', 'Đáy hoàn tất']],
      steps: [
        'Nến F có mức thấp nhất 100.25 với 0 × 22.',
        'Không ai bán chủ động ở đáy.',
        'Giá đảo chiều tăng. Lệnh mua đặt SL dưới đáy hoàn tất.'
      ]
    },
    {
      title: 'Bẫy phá đỉnh: người mua phá vỡ bị kẹt',
      desc: 'Delta dương lớn khi phá, nến sau đảo ngược.',
      chart: FP(144, TRAP_UP, [ LN(100.75, 'Đỉnh vùng', 'gray', { edge: 'top', x2: 'T' }), COL('T', 'Phá với delta lớn', 'orange'), COL('X', 'Đảo ngược', 'red', true) ]),
      legend: [['orange', 'Người mua phá vỡ'], ['red', 'Bị kẹt']],
      steps: [
        'Giá đi ngang dưới 100.75.',
        'Nến T phá lên 101.50 với ask imbalance và delta dương lớn.',
        'Nến X đóng cửa ở 100.25, dưới giá mở của nến T.',
        'Người mua ở nến T đang lỗ. Lệnh cắt lỗ của họ đẩy giá giảm tiếp.'
      ]
    },
    {
      title: 'Đáy dang dở bị quét lại',
      desc: 'Không đặt SL ngay dưới đáy dang dở.',
      chart: FP(145, UNF_LOW, [ CELL('U', 100.25, undefined, '24 × 18: dang dở', 'orange', 'below'), LN(100.25, '', 'orange', { x1: 'U', x2: 'R', edge: 'bottom' }), COL('R', 'Quét đáy', 'red', true) ]),
      legend: [['orange', 'Đáy dang dở']],
      steps: [
        'Nến U có đáy 100.25 với 24 × 18: vẫn còn người bán chủ động.',
        'Giá hồi lên, nhiều người mua đặt SL ngay dưới 100.25.',
        'Giá quay lại xuyên 100.25 để hoàn tất đấu giá, quét SL.',
        'Bài học: SL nên đặt ngoài đáy hoàn tất, không phải đáy dang dở.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Mức cao nhất của nến có 14 × 18. Đây là gì?',
      options: ['Đỉnh hoàn tất', 'Đỉnh dang dở', 'Ask imbalance', 'Hấp thụ'], answer: 1,
      explain: 'Khối lượng ở cả hai phía tại đỉnh: đấu giá chưa hoàn tất.' },
    { level: 1, q: 'Mức cao nhất của nến có 16 × 0. Đây là gì?',
      options: ['Đỉnh hoàn tất', 'Đỉnh dang dở', 'Bid imbalance', 'Cạn kiệt ở đáy'], answer: 0,
      explain: 'Ask = 0 ở đỉnh: không còn người mua chủ động.' },
    { level: 1, q: 'Mức thấp nhất của nến có 0 × 22. Đây là gì?',
      options: ['Đáy dang dở', 'Đáy hoàn tất', 'Hấp thụ', 'Stacked imbalance'], answer: 1,
      explain: 'Bid = 0 ở đáy: không còn người bán chủ động.' },
    { level: 1, q: 'Đỉnh nến được khoanh là loại gì?',
      chart: FP(151, UNF_HIGH.slice(0, 3), [ CELL('U', 101.25, undefined, '?', 'navy', 'above') ]),
      options: ['Hoàn tất', 'Dang dở', 'Không xác định', 'Hấp thụ'], answer: 1,
      explain: '14 × 18: cả hai phía đều có khối lượng.' },
    { level: 1, q: 'Đáy nến được khoanh là loại gì?',
      chart: FP(152, FIN_LOW.slice(0, 3), [ CELL('F', 100.25, undefined, '?', 'navy', 'below') ]),
      options: ['Hoàn tất', 'Dang dở', 'Không xác định', 'Cạn kiệt ở đỉnh'], answer: 0,
      explain: '0 × 22: Bid = 0 ở đáy.' },
    { level: 2, q: 'Đỉnh dang dở thường được dùng làm gì?',
      options: ['Mức đặt SL cho lệnh bán', 'Mục tiêu chốt lời vì giá có xu hướng quay lại', 'Điểm vào lệnh bán ngay', 'Không dùng'], answer: 1,
      explain: 'Đấu giá chưa xong, giá thường quay lại để hoàn tất.' },
    { level: 2, q: 'Đang giữ lệnh mua. Đáy gần nhất là đáy dang dở. Đặt SL ngay dưới đáy đó có ổn không?',
      chart: FP(153, UNF_LOW.slice(0, 4), [ CELL('U', 100.25, undefined, 'Đáy', 'navy', 'below') ]),
      options: ['Rất an toàn', 'Rủi ro: giá dễ quay lại quét để hoàn tất đấu giá', 'Không ảnh hưởng', 'Nên đặt SL trên đỉnh'], answer: 1,
      explain: 'Đáy dang dở là nam châm. Đặt SL ngoài đáy hoàn tất hoặc xa hơn.' },
    { level: 2, q: 'Nến T phá đỉnh vùng với delta dương lớn, nến X đóng cửa dưới giá mở của T. Ai bị kẹt?',
      chart: FP(154, TRAP_UP.slice(0, 5), [ COL('T', 'T', 'navy'), COL('X', 'X', 'navy', true) ]),
      options: ['Người bán khống ở đáy', 'Người mua phá vỡ ở nến T', 'Không ai', 'Người mua ở đáy vùng'], answer: 1,
      explain: 'Họ mua ở giá cao, giá quay xuống dưới điểm vào.' },
    { level: 2, q: 'Hiện tượng trong câu trên tương ứng với khái niệm nào ở các khóa trước?',
      options: ['Spring', 'Upthrust / UTAD / quét thanh khoản bên mua', 'No Supply', 'Fair Value Gap'], answer: 1,
      explain: 'Phá đỉnh giả, người mua phá vỡ bị kẹt.' },
    { level: 2, q: 'Bán sau bẫy phá đỉnh. SL đặt ở đâu?',
      chart: FP(155, TRAP_UP.slice(0, 5), [ CELL('T', 101.50, undefined, 'A', 'navy', 'above'), CELL('X', 100.00, undefined, 'B', 'navy', 'below'), CELL('T', 100.75, undefined, 'C', 'navy', 'right') ]),
      options: ['A: trên đỉnh nến phá 101.50', 'B: dưới đáy nến X', 'C: giữa nến T', 'Không cần SL'], answer: 0,
      explain: 'Nếu giá vượt đỉnh nến phá, bẫy không còn đúng.' },
    { level: 2, q: 'Delta flip là gì?',
      options: ['Delta bằng 0', 'Delta đổi chiều mạnh giữa hai nến liên tiếp kèm giá đảo chiều', 'Delta tăng dần', 'CVD đi ngang'], answer: 1,
      explain: 'Bên chủ động đổi phe tại vùng giá.' },
    { level: 3, q: 'Đỉnh gần nhất là đỉnh dang dở ở 101.25. Đang giữ lệnh mua từ 100.25. Mục tiêu hợp lý đầu tiên?',
      options: ['100.50', '101.25: giá có khả năng quay lại hoàn tất đấu giá', '99.75', 'Không đặt mục tiêu'], answer: 1,
      explain: 'Đỉnh dang dở là nam châm hút giá.' },
    { level: 3, q: 'Vì sao đáy hoàn tất (Bid = 0) phù hợp để đặt SL bên dưới?',
      options: ['Vì giá luôn tăng sau đó', 'Vì người bán đã dừng hẳn ở đó, giá ít có lý do quay lại', 'Vì khối lượng lớn', 'Vì là POC'], answer: 1,
      explain: 'Đấu giá đã kết thúc ở mức đó.' },
    { level: 3, q: 'Bán sau bẫy: entry 100.50, SL 101.75, TP 98.00. R:R?',
      options: ['1:1', '1:2', '1:3', '1:1.5'], answer: 1,
      explain: 'Rủi ro 1.25, lợi nhuận 2.50.' },
    { level: 3, q: 'Nến phá đỉnh có delta dương lớn, nến sau tiếp tục tăng và đóng cửa trên đỉnh nến phá. Kết luận?',
      options: ['Bẫy phá đỉnh, bán ngay', 'Phá vỡ thật: người mua chủ động được xác nhận, không có ai bị kẹt', 'Đỉnh dang dở', 'Hấp thụ ở đỉnh'], answer: 1,
      explain: 'Bẫy chỉ hình thành khi nến sau đảo ngược. Ở đây người mua đang có lãi.' }
  ]
}
  ]);
})();
