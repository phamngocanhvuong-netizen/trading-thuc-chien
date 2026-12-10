/* ==========================================================
   KHÓA HỌC ORDER FLOW – FOOTPRINT CHART  |  Phần D: Bài 9 – 10
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
(function () {
  const FP = (seed, bars, ann, o) => Object.assign({ kind: 'footprint', seed, tick: 0.25, bars, ann: ann || [] }, o || {});
  const K = (o, h, l, c, x) => Object.assign({ o, h, l, c }, x || {});
  const CELL = (x, y, y2, label, color, labelPos) => ({ type: 'cell', x, y, y2, label, color: color || 'navy', labelPos });
  const COL = (x, label, color, below, x2) => ({ type: 'col', x, x2, label, color: color || 'navy', below });
  const LN = (y, label, color, o) => Object.assign({ type: 'line', y, label, color: color || 'navy' }, o || {});
  const ZN = (x1, x2, y1, y2, label, color, labelPos) => ({ type: 'zone', x1, x2, y1, y2, label, color: color || 'blue', labelPos });
  const C = (seed, start, seq, ann, o) => Object.assign({ seed, start, height: 340, seq, ann: ann || [] }, o || {});
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const L = (x1, x2, y, label, color, labelPos, below, dash) => ({ type: 'line', x1, x2, y, label, color: color || 'navy', labelPos: labelPos || 'right', below, dash });
  const VB = (x1, x2, label, color) => ({ type: 'vband', x1, x2, label, color: color || 'gray' });
  const TR = (x1, entry, sl, tp, x2) => ({ type: 'trade', x1, x2, entry, sl, tp });

  /* ---------- Setup 1: hấp thụ đảo chiều tại VAL ---------- */
  const S1 = [
    K(101.50, 101.75, 100.75, 101.00, { d: -0.3 }),
    K(101.00, 101.25, 100.25, 100.50, { d: -0.3 }),
    K(100.50, 100.75, 99.75, 100.00, { rows: [[12, 10], [30, 20], [60, 28], [150, 45], [210, 60]], mark: 'A' }),
    K(100.00, 100.75, 99.75, 100.50, { rows: [[10, 30], [12, 56], [14, 64], [18, 50], [40, 20]], mark: 'CF' }),
    K(100.50, 101.25, 100.25, 101.00, { d: 0.35 }),
    K(101.00, 101.75, 100.75, 101.50, { d: 0.3, mark: 'T' })
  ];
  /* ---------- Setup 2: hồi về stacked imbalance thuận xu hướng ---------- */
  const S2 = [
    K(100.00, 100.50, 99.75, 100.25, { d: 0.1 }),
    K(100.25, 101.50, 100.00, 101.25, { rows: [[6, 20], [14, 52], [12, 96], [10, 84], [8, 66], [22, 30], [18, 12]], mark: 'S' }),
    K(101.25, 102.00, 101.00, 101.75, { d: 0.3 }),
    K(101.75, 102.00, 101.25, 101.50, { d: -0.15 }),
    K(101.50, 101.75, 100.75, 101.00, { rows: [[8, 10], [10, 14], [24, 30], [30, 44], [26, 52]], mark: 'R' }),
    K(101.00, 102.25, 100.75, 102.00, { d: 0.35 }),
    K(102.00, 102.75, 101.75, 102.50, { d: 0.3 })
  ];
  /* ---------- Setup 3: bẫy phá đáy ---------- */
  const S3 = [
    K(100.75, 101.25, 100.50, 101.00, { d: 0.05 }),
    K(101.00, 101.25, 100.50, 100.75, { d: -0.05 }),
    K(100.75, 101.00, 100.50, 100.75, { d: 0.02 }),
    K(100.75, 101.00, 99.50, 99.75, { rows: [[10, 8], [14, 10], [30, 12], [70, 18], [96, 22], [40, 10], [16, 6]], mark: 'T' }),
    K(99.75, 101.00, 99.50, 100.75, { rows: [[8, 30], [10, 52], [12, 60], [16, 44], [20, 18], [12, 10], [6, 8]], mark: 'X' }),
    K(100.75, 101.50, 100.50, 101.25, { d: 0.3 })
  ];

  /* ---------- Bài 10: case study ---------- */
  const DAY = [ { to: 100.6, n: 2, mark: 'OPEN' }, { to: 100.1, n: 3 }, { to: 99.8, n: 2, mark: 'LOW', vol: 1.8 }, { to: 100.6, n: 3, mark: 'MSS', vol: 1.4 },
    { to: 100.3, n: 2, mark: 'PB', vol: 0.7 }, { to: 101.4, n: 4, vol: 1.3 }, { to: 101.1, n: 2, mark: 'PB2', vol: 0.7 }, { to: 102.5, n: 4, mark: 'TGT', vol: 1.2 } ];
  const MAP = (x2) => [ L(0, x2, 102, 'VAH hôm qua', 'blue', 'left', false, true), L(0, x2, 100, 'VAL hôm qua', 'blue', 'left', true, true), L(0, x2, 102.5, 'Naked POC', 'orange', 'mid', false, true) ];

  window.TT_LESSONS['order-flow'] = (window.TT_LESSONS['order-flow'] || []).concat([

/* ======================================================
   BÀI 9 — CÁC MÔ HÌNH VÀO LỆNH ORDER FLOW
   ====================================================== */
{
  id: 'l9',
  level: 3,
  duration: '40 phút',
  title: 'Bốn mô hình vào lệnh Order Flow',
  summary: 'Hấp thụ đảo chiều, hồi về stacked imbalance, bẫy phá vỡ và phân kỳ – cạn kiệt: điều kiện, entry, SL, TP cho từng mô hình.',
  goals: 'Nắm điều kiện và cách thực hiện bốn mô hình, biết khi nào KHÔNG vào lệnh, tính được R:R cho từng mô hình.',
  theory: `
    <h2>Nguyên tắc chung</h2>
    <p>Mọi mô hình đều theo cấu trúc: <b>Vùng giá</b> (ở đâu) → <b>Tín hiệu footprint</b> (ai thắng) → <b>Xác nhận</b> (giá đồng ý) → <b>Vào lệnh</b> với SL ở nơi tín hiệu bị phủ định.</p>

    <h2>Mô hình 1: Hấp thụ đảo chiều</h2>
    <ul>
      <li><b>Vùng</b>: VAL/VAH hôm trước, hỗ trợ/kháng cự khung lớn, naked POC.</li>
      <li><b>Tín hiệu</b>: khối lượng chủ động rất lớn tại cực trị nến, giá không đi tiếp.</li>
      <li><b>Xác nhận</b>: nến sau đảo chiều, xuất hiện imbalance theo hướng mới.</li>
      <li><b>Entry</b>: khi nến xác nhận đóng cửa hoặc hồi nhẹ về vùng hấp thụ.</li>
      <li><b>SL</b>: ngoài cực trị vùng hấp thụ 1–2 tick.</li>
      <li><b>TP</b>: POC phiên, biên VA đối diện.</li>
    </ul>

    <h2>Mô hình 2: Hồi về stacked imbalance thuận xu hướng</h2>
    <ul>
      <li><b>Vùng</b>: stacked imbalance trong nến khởi động nhịp xu hướng.</li>
      <li><b>Tín hiệu</b>: nhịp hồi về vùng có khối lượng thấp, delta yếu, không có imbalance ngược chiều.</li>
      <li><b>Xác nhận</b>: người mua quay lại trong vùng (Ask tăng), nến đóng cửa trên vùng.</li>
      <li><b>SL</b>: ngoài vùng imbalance.</li>
      <li><b>TP</b>: đỉnh gần nhất, sau đó dời SL theo các stacked imbalance mới.</li>
    </ul>

    <h2>Mô hình 3: Bẫy phá vỡ</h2>
    <ul>
      <li><b>Vùng</b>: đỉnh/đáy biên đi ngang, đỉnh/đáy hôm trước.</li>
      <li><b>Tín hiệu</b>: nến phá với delta lớn theo chiều phá, imbalance theo chiều phá.</li>
      <li><b>Xác nhận</b>: nến sau đóng cửa lại trong vùng, đảo ngược phần lớn nến phá.</li>
      <li><b>SL</b>: ngoài cực trị nến phá.</li>
      <li><b>TP</b>: biên đối diện của vùng đi ngang.</li>
    </ul>

    <h2>Mô hình 4: Phân kỳ delta + cạn kiệt</h2>
    <ul>
      <li><b>Vùng</b>: cuối một nhịp kéo dài, tại vùng giá quan trọng.</li>
      <li><b>Tín hiệu</b>: giá tạo cực trị mới nhưng CVD không xác nhận; cực trị nến có khối lượng rất nhỏ.</li>
      <li><b>Xác nhận</b>: phá cấu trúc nhỏ theo hướng đảo chiều (MSS).</li>
      <li><b>SL</b>: ngoài cực trị mới.</li>
      <li><b>TP</b>: POC của nhịp vừa rồi hoặc vùng giá trị gần nhất.</li>
    </ul>

    <div class="callout warn">
      <b class="c-title">Khi nào không vào lệnh</b>
      <p>Không có vùng giá. Tín hiệu mâu thuẫn (hấp thụ ở đáy nhưng bid imbalance liên tục). Ngay trước/sau tin tức lớn. Thanh khoản mỏng (giờ nghỉ, ngày lễ). R:R dưới 1:1.5.</p>
    </div>
  `,
  practice: `
    <h2>Mẫu kế hoạch lệnh</h2>
    <div class="table-wrap"><table>
      <tr><th>Mục</th><th>Nội dung cần ghi</th></tr>
      <tr><td>Vùng</td><td>VAL hôm qua 100.00, trùng hỗ trợ H1</td></tr>
      <tr><td>Mô hình</td><td>Hấp thụ đảo chiều</td></tr>
      <tr><td>Tín hiệu</td><td>Bid 210 ở 100.00, giá không thủng</td></tr>
      <tr><td>Xác nhận</td><td>Nến tăng sau đó, ask imbalance 100.25 – 100.50</td></tr>
      <tr><td>Entry / SL / TP</td><td>100.50 / 99.50 / 101.50 (POC)</td></tr>
      <tr><td>R:R</td><td>1:1</td></tr>
    </table></div>
    <h3>Checklist trước khi bấm lệnh</h3>
    <ul class="checklist">
      <li>Vùng giá có trước, tín hiệu đến sau.</li>
      <li>Đã có xác nhận, không đoán trước.</li>
      <li>SL đặt tại nơi tín hiệu bị phủ định.</li>
      <li>R:R tối thiểu 1:1.5; nếu thấp hơn, tìm mục tiêu xa hơn có cơ sở hoặc bỏ lệnh.</li>
      <li>Không có tin tức lớn trong 15 phút tới.</li>
    </ul>
  `,
  examples: [
    {
      title: 'Mô hình 1: hấp thụ đảo chiều tại VAL',
      desc: 'Bán chủ động bị nuốt tại vùng giá trị.',
      chart: FP(901, S1, [ LN(100.00, 'VAL hôm qua', 'blue', { edge: 'bottom' }), CELL('A', 99.75, 100.00, 'Hấp thụ', 'green', 'below'), COL('CF', 'Xác nhận', 'green') ]),
      legend: [['blue', 'Vùng giá'], ['green', 'Tín hiệu & xác nhận']],
      steps: [
        '<b>Vùng</b>: giá giảm về VAL hôm qua 100.00.',
        '<b>Tín hiệu</b>: nến A có Bid 150 và 210 ở hai mức thấp nhất, giá không đi tiếp.',
        '<b>Xác nhận</b>: nến CF tăng, ask imbalance xuất hiện ở 100.25 – 100.50.',
        '<b>Lệnh</b>: mua 100.50, SL 99.50, TP 101.50. Giá đạt mục tiêu ở nến T.'
      ]
    },
    {
      title: 'Mô hình 2: hồi về stacked imbalance',
      desc: 'Mua theo xu hướng tại vùng người mua quyết liệt.',
      chart: FP(902, S2, [ ZN('S', 'end', 100.50, 101.25, 'Stacked ask imbalance', 'green', 'left'), COL('R', 'Hồi về, khối lượng thấp', 'navy', true) ]),
      legend: [['green', 'Vùng imbalance']],
      steps: [
        'Nến S khởi động nhịp tăng với stacked ask imbalance 100.50 – 101.25.',
        'Nhịp hồi về vùng ở nến R: khối lượng thấp, không có bid imbalance, Ask vẫn lớn hơn Bid.',
        'Mua 101.00, SL 100.25 (dưới vùng), TP 102.50.',
        'Nến sau tăng mạnh: vùng giữ hiệu lực.'
      ]
    },
    {
      title: 'Mô hình 3: bẫy phá đáy vùng đi ngang',
      desc: 'Người bán phá vỡ bị kẹt.',
      chart: FP(903, S3, [ LN(100.50, 'Đáy vùng', 'gray', { edge: 'bottom', x2: 'X' }), COL('T', 'Phá với delta âm lớn', 'red', true), COL('X', 'Đảo ngược', 'green') ]),
      legend: [['red', 'Người bán phá vỡ'], ['green', 'Bị kẹt, giá đảo chiều']],
      steps: [
        'Giá đi ngang 100.50 – 101.25.',
        'Nến T phá xuống 99.50 với bid imbalance và delta âm lớn.',
        'Nến X tăng mạnh, đóng cửa lại trong vùng ở 100.75, ask imbalance liên tiếp 100.50 – 101.00.',
        'Mua 100.75, SL 99.25 (dưới đáy nến phá), TP 101.25 – đỉnh vùng, sau đó mở rộng.'
      ]
    },
    {
      title: 'Mô hình 4: phân kỳ delta và cạn kiệt ở đỉnh',
      desc: 'Giá đỉnh mới, người mua không theo.',
      chart: C(904, 100, [ { to: 102.5, n: 5, d: 0.35 }, { to: 103.4, n: 2, d: 0.3, mark: 'H1' }, { to: 102.4, n: 3, d: -0.3, mark: 'L' }, { to: 103.8, n: 3, d: [0.1, 0.04, -0.03], mark: 'H2' },
        { to: 102.2, n: 3, d: -0.35, mark: 'MSS' }, { to: 102.7, n: 2, d: 0.1, mark: 'E' }, { to: 101, n: 4, d: -0.3 } ],
        [ { type: 'seg', x1: 'H1', y1: 'H1.h', x2: 'H2', y2: 'H2.h', color: 'red', label: 'Đỉnh cao hơn' }, { type: 'cseg', x1: 'H1', x2: 'H2', color: 'red', label: 'CVD thấp hơn' },
          L('L', 'MSS', 102.4, 'MSS', 'navy', 'right', true), TR('E', 102.6, 104.0, 100.0) ], { panel: 'cvd', height: 400 }),
      legend: [['red', 'Phân kỳ'], ['navy', 'Xác nhận cấu trúc']],
      steps: [
        'Nhịp tăng kéo dài, đỉnh H2 cao hơn H1.',
        'CVD tại H2 thấp hơn H1: người mua chủ động yếu đi. Trên footprint, đỉnh H2 chỉ có vài hợp đồng.',
        'Giá phá đáy L: MSS xác nhận.',
        'Bán ở nhịp hồi 102.6, SL 104.0 trên H2, TP 100.0. R:R ≈ 1:1.9.'
      ]
    },
    {
      title: 'Không vào lệnh: tín hiệu mâu thuẫn',
      desc: 'Hấp thụ nhưng bên bán vẫn áp đảo.',
      chart: FP(905, [ K(101.50, 101.75, 100.75, 101.00, { d: -0.3 }), K(101.00, 101.25, 100.25, 100.50, { d: -0.3 }),
        K(100.50, 100.75, 99.75, 100.00, { rows: [[10, 8], [30, 20], [80, 18], [150, 30], [210, 50]], mark: 'A' }), K(100.00, 100.25, 99.50, 99.75, { rows: [[20, 12], [70, 16], [90, 20], [60, 18]], mark: 'N' }) ],
        [ LN(100.00, 'VAL', 'blue', { edge: 'bottom', x2: 'A' }), COL('N', 'Bid imbalance tiếp diễn', 'red', true) ]),
      legend: [['red', 'Không có xác nhận']],
      steps: [
        'Nến A trông như hấp thụ tại VAL.',
        'Nhưng nến N tiếp tục giảm với bid imbalance liên tiếp, thủng VAL.',
        'Không có xác nhận tăng: không mua.',
        'Đứng ngoài cũng là một quyết định giao dịch.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Cấu trúc chung của mọi mô hình Order Flow trong bài theo thứ tự nào?',
      options: ['Vùng giá → tín hiệu footprint → xác nhận → vào lệnh', 'Tín hiệu → vào lệnh → tìm vùng', 'Vào lệnh → chờ tín hiệu', 'Xác nhận → vùng → tín hiệu'], answer: 0, fixed: true,
      explain: 'Vùng giá có trước, tín hiệu và xác nhận đến sau.' },
    { level: 1, q: 'Mô hình nào phù hợp với biểu đồ dưới?',
      chart: FP(911, S1.slice(0, 4), [ LN(100.00, 'VAL', 'blue', { edge: 'bottom' }) ]),
      options: ['Hấp thụ đảo chiều', 'Hồi về stacked imbalance', 'Bẫy phá vỡ', 'Phân kỳ delta'], answer: 0,
      explain: 'Bid rất lớn ở đáy tại VAL, nến sau đảo chiều tăng.' },
    { level: 1, q: 'Mô hình nào phù hợp với biểu đồ dưới?',
      chart: FP(912, S3.slice(0, 5), [ LN(100.50, 'Đáy vùng', 'gray', { edge: 'bottom' }) ]),
      options: ['Hấp thụ đảo chiều', 'Hồi về stacked imbalance', 'Bẫy phá đáy', 'Cạn kiệt ở đỉnh'], answer: 2,
      explain: 'Nến phá đáy với delta âm lớn, nến sau đảo ngược vào trong vùng.' },
    { level: 1, q: 'Mô hình nào phù hợp với biểu đồ dưới?',
      chart: FP(913, S2.slice(0, 5), [ ZN('S', 'end', 100.50, 101.25, 'Vùng', 'green', 'left') ]),
      options: ['Hấp thụ đảo chiều', 'Hồi về stacked imbalance thuận xu hướng', 'Bẫy phá đỉnh', 'Phân kỳ delta'], answer: 1,
      explain: 'Giá hồi về vùng stacked ask imbalance của nến khởi động.' },
    { level: 2, q: 'Mô hình 1 (hấp thụ đảo chiều tại VAL 100.00, đáy nến 99.75). SL đặt ở đâu?',
      options: ['100.25', '99.50 (dưới cực trị 1 tick)', '101.00', 'Không cần SL'], answer: 1,
      explain: 'Hấp thụ bị phủ định khi giá thủng vùng.' },
    { level: 2, q: 'Mô hình 1: entry 100.50, SL 99.50, TP 101.50. R:R?',
      options: ['1:1', '1:2', '1:1.5', '1:3'], answer: 0,
      explain: 'Rủi ro 1.00, lợi nhuận 1.00. Dưới chuẩn 1:1.5: cần mục tiêu xa hơn có cơ sở hoặc entry tốt hơn.' },
    { level: 2, q: 'Mô hình 2: entry 101.00, SL 100.25, TP 102.50. R:R?',
      options: ['1:1', '1:2', '1:3', '1:1.5'], answer: 1,
      explain: 'Rủi ro 0.75, lợi nhuận 1.50.' },
    { level: 2, q: 'Mô hình 3 (bẫy phá đáy, đáy nến phá 99.50). SL đặt ở đâu?',
      chart: FP(914, S3.slice(0, 5), [ CELL('T', 99.50, undefined, 'A', 'navy', 'below'), CELL('X', 100.75, undefined, 'B', 'navy', 'right'), CELL('T', 100.50, undefined, 'C', 'navy', 'left') ]),
      options: ['A: dưới đáy nến phá', 'B: dưới giá đóng cửa nến X', 'C: dưới đáy vùng cũ', 'Không cần SL'], answer: 0,
      explain: 'Nếu giá xuống dưới đáy nến phá, bẫy không còn đúng.' },
    { level: 2, q: 'Nến N sau "hấp thụ" vẫn giảm với bid imbalance liên tiếp. Làm gì?',
      chart: FP(915, [ K(101.00, 101.25, 100.25, 100.50, { d: -0.3 }),
        K(100.50, 100.75, 99.75, 100.00, { rows: [[10, 8], [30, 20], [80, 18], [150, 30], [210, 50]], mark: 'A' }), K(100.00, 100.25, 99.50, 99.75, { rows: [[20, 12], [70, 16], [90, 20], [60, 18]], mark: 'N' }) ], [ COL('N', 'N', 'navy', true) ]),
      options: ['Mua vì đã có hấp thụ', 'Không vào lệnh: không có xác nhận, bên bán vẫn áp đảo', 'Mua gấp đôi', 'Dời SL xuống'], answer: 1,
      explain: 'Tín hiệu mâu thuẫn. Không có xác nhận thì không giao dịch.' },
    { level: 2, q: 'Mô hình 4 cần xác nhận gì trước khi vào lệnh?',
      options: ['Chỉ cần phân kỳ', 'Phá cấu trúc nhỏ theo hướng đảo chiều (MSS)', 'Delta bằng 0', 'Tin tức'], answer: 1,
      explain: 'Phân kỳ là cảnh báo. MSS mới là xác nhận.' },
    { level: 2, q: 'Tình huống nào nên đứng ngoài?',
      options: ['Hấp thụ tại VAL có xác nhận', '5 phút trước tin CPI', 'Hồi về stacked imbalance với khối lượng thấp', 'Bẫy phá đáy tại đáy ngày hôm trước'], answer: 1,
      explain: 'Quanh tin lớn, thanh khoản biến động bất thường và trượt giá cao.' },
    { level: 3, q: 'Mô hình 4: entry 102.6, SL 104.0, TP 100.0. R:R xấp xỉ?',
      chart: C(916, 100, [ { to: 102.5, n: 5, d: 0.35 }, { to: 103.4, n: 2, d: 0.3, mark: 'H1' }, { to: 102.4, n: 3, d: -0.3 }, { to: 103.8, n: 3, d: [0.1, 0.04, -0.03], mark: 'H2' },
        { to: 102.2, n: 3, d: -0.35 }, { to: 102.7, n: 2, d: 0.1, mark: 'E' } ], [ TR('E', 102.6, 104.0, 100.0) ], { panel: 'cvd' }),
      options: ['1:1', '1:1.9', '1:3', '1:0.5'], answer: 1,
      explain: 'Rủi ro 1.4, lợi nhuận 2.6. 2.6 / 1.4 ≈ 1.86.' },
    { level: 3, q: 'Đang chờ mô hình 2 nhưng nhịp hồi về vùng imbalance có khối lượng lớn và bid imbalance. Đánh giá?',
      options: ['Càng tốt, mua mạnh', 'Nhịp hồi có bên bán chủ động mạnh: vùng có thể thất bại, chờ thêm hoặc bỏ', 'Không ảnh hưởng', 'Dời SL vào giữa vùng'], answer: 1,
      explain: 'Mô hình 2 cần nhịp hồi yếu. Hồi mạnh là dấu hiệu bên bán đang quay lại.' },
    { level: 3, q: 'Mô hình 1 có R:R chỉ 1:1 tới POC. Lựa chọn hợp lý?',
      options: ['Dời SL gần hơn để tăng R:R', 'Tìm mục tiêu xa hơn có cơ sở (VAH, naked POC) hoặc bỏ lệnh', 'Tăng khối lượng gấp đôi', 'Không cần quan tâm R:R'], answer: 1,
      explain: 'Không dời SL vào chỗ vô nghĩa chỉ để đẹp R:R. Mục tiêu phải có cơ sở.' },
    { level: 3, q: 'Vì sao "đứng ngoài" là một phần của mô hình?',
      options: ['Vì giao dịch ít thì đỡ phí', 'Vì phần lớn thời gian không có đủ vùng giá + tín hiệu + xác nhận; giao dịch thiếu điều kiện làm giảm kỳ vọng', 'Vì thị trường luôn sai', 'Không đúng'], answer: 1,
      explain: 'Lợi thế chỉ tồn tại khi đủ điều kiện.' }
  ]
},

/* ======================================================
   BÀI 10 — CASE STUDY TRỌN PHIÊN & QUẢN TRỊ RỦI RO
   ====================================================== */
{
  id: 'l10',
  level: 3,
  duration: '40 phút',
  title: 'Case study trọn phiên & quản trị lệnh',
  summary: 'Đi qua một phiên giao dịch từ bản đồ trước phiên tới chốt lời, cùng quy tắc quản lý lệnh, giới hạn rủi ro và các sai lầm thường gặp.',
  goals: 'Lập bản đồ trước phiên, chọn mô hình phù hợp, quản lý lệnh bằng dữ liệu order flow, áp dụng giới hạn rủi ro và tránh sai lầm phổ biến.',
  theory: `
    <h2>1. Quản lý lệnh bằng Order Flow</h2>
    <div class="def">
      <div>Dời SL theo stacked imbalance</div>
      <div>Khi giá tạo stacked imbalance mới theo hướng lệnh, dời SL xuống dưới (lệnh mua) vùng imbalance đó. Vùng mới là nơi người mua đang bảo vệ.</div>
      <div>Chốt một phần tại HVN/POC</div>
      <div>HVN và POC làm giá chậm lại. Chốt một phần để giảm rủi ro, giữ phần còn lại tới mục tiêu chính.</div>
      <div>Thoát sớm khi tín hiệu ngược</div>
      <div>Hấp thụ hoặc stacked imbalance ngược chiều xuất hiện ngay trên đường đi: thoát hoặc thu hẹp SL, không chờ chạm SL gốc.</div>
    </div>

    <h2>2. Giới hạn rủi ro</h2>
    <ul>
      <li>Rủi ro mỗi lệnh: 0.5–1% tài khoản.</li>
      <li>Giới hạn lỗ ngày: 2–3R. Chạm giới hạn: dừng giao dịch trong ngày.</li>
      <li>Khối lượng = Số tiền rủi ro / (Khoảng SL × Giá trị mỗi điểm).</li>
      <li>Với hợp đồng tương lai, nhớ giá trị mỗi tick: ví dụ ES 12.5 USD/tick (0.25 điểm), tức 50 USD/điểm.</li>
    </ul>

    <h2>3. Sai lầm thường gặp</h2>
    <div class="table-wrap"><table>
      <tr><th>Sai lầm</th><th>Hậu quả</th><th>Cách sửa</th></tr>
      <tr><td>Đọc footprint không có vùng giá</td><td>Vào lệnh theo nhiễu</td><td>Luôn vẽ bản đồ trước phiên</td></tr>
      <tr><td>Đuổi theo delta lớn</td><td>Mua đúng đỉnh cao trào</td><td>Delta cực trị không có kết quả là cảnh báo, không phải tín hiệu mua</td></tr>
      <tr><td>Vào trước xác nhận</td><td>Bắt dao rơi khi hấp thụ thất bại</td><td>Chờ nến xác nhận</td></tr>
      <tr><td>SL ngay dưới đáy dang dở</td><td>Bị quét</td><td>SL ngoài đáy hoàn tất hoặc vùng tín hiệu</td></tr>
      <tr><td>Giao dịch quá nhiều</td><td>Phí và cảm xúc ăn mòn lợi thế</td><td>Giới hạn số lệnh, chỉ giao dịch đủ điều kiện</td></tr>
    </table></div>

    <h2>4. Nhật ký giao dịch</h2>
    <p>Mỗi lệnh ghi: vùng giá, mô hình, ảnh chụp footprint lúc vào, entry/SL/TP, kết quả theo R, và một dòng "tôi đã làm đúng kế hoạch chưa". Sau 30–50 lệnh, thống kê mô hình nào có kỳ vọng dương để tập trung.</p>
  `,
  practice: `
    <h2>Quy trình một phiên</h2>
    <ol class="steps">
      <li><b>Trước phiên</b>: vẽ VAH, VAL, POC hôm trước, naked POC, LVN. Viết hai kịch bản: nếu giá giữ trên/dưới vùng X thì làm gì.</li>
      <li><b>Mở cửa</b>: ghi nhận vị trí mở cửa so với VA. Quan sát chấp nhận/từ chối.</li>
      <li><b>Tại vùng</b>: chờ mô hình đủ điều kiện. Tính R:R trước khi vào.</li>
      <li><b>Trong lệnh</b>: dời SL theo stacked imbalance, chốt một phần tại HVN/POC.</li>
      <li><b>Sau phiên</b>: ghi nhật ký, chụp ảnh, chấm điểm kỷ luật.</li>
    </ol>
    <h3>Checklist cuối ngày</h3>
    <ul class="checklist">
      <li>Không vượt giới hạn lỗ ngày.</li>
      <li>Mọi lệnh đều có vùng giá và xác nhận.</li>
      <li>Nhật ký đã ghi đủ.</li>
    </ul>
  `,
  examples: [
    {
      title: 'Bước 1: bản đồ trước phiên',
      desc: 'Biết trước mình sẽ làm gì ở đâu.',
      chart: C(1001, 100.6, DAY.slice(0, 1), MAP('end').concat([ P('OPEN.c', 'Mở cửa trong VA', 'navy') ]), { height: 320 }),
      legend: [['blue', 'Value Area hôm qua'], ['orange', 'Naked POC']],
      steps: [
        'VAH hôm qua 102.0, VAL 100.0. Naked POC 102.5 từ hai ngày trước.',
        'Giá mở cửa 100.6, trong Value Area.',
        'Kịch bản A: giá về VAL và có hấp thụ → mua, mục tiêu VAH rồi naked POC.',
        'Kịch bản B: giá thủng VAL và được chấp nhận dưới VAL → không mua, chờ bán ở lần kiểm tra lại.'
      ]
    },
    {
      title: 'Bước 2: diễn biến đầu phiên',
      desc: 'Giá về VAL, quét nhẹ và quay lên.',
      chart: C(1002, 100.6, DAY.slice(0, 4), MAP('end').concat([ P('LOW.l', 'Quét VAL', 'orange', 'below'), B('MSS', 'Quay lên', 'green', true) ]), { height: 340, volume: true }),
      legend: [['orange', 'Quét nhẹ dưới VAL']],
      steps: [
        'Giá giảm về VAL, xuyên nhẹ xuống 99.8 với khối lượng tăng.',
        'Giá không được chấp nhận dưới VAL: quay lên ngay.',
        'Kịch bản A đang hình thành. Chuyển sang footprint để tìm tín hiệu.'
      ]
    },
    {
      title: 'Bước 3: tín hiệu footprint và vào lệnh',
      desc: 'Hấp thụ dưới VAL, xác nhận bằng ask imbalance.',
      chart: FP(1003, [ K(100.50, 100.50, 99.75, 100.00, { d: -0.3 }), K(100.00, 100.25, 99.75, 100.00, { rows: [[60, 30], [170, 50], [240, 70]], mark: 'A' }),
        K(100.00, 100.75, 99.75, 100.50, { rows: [[10, 30], [12, 50], [14, 60], [16, 48], [70, 30]], mark: 'CF' }), K(100.50, 100.75, 100.25, 100.50, { d: 0.05 }) ],
        [ LN(100.00, 'VAL', 'blue', { edge: 'bottom' }), CELL('A', 99.75, undefined, 'Bid 240', 'green', 'below'), COL('CF', 'Xác nhận', 'green') ]),
      legend: [['green', 'Hấp thụ & xác nhận']],
      steps: [
        'Nến A: Bid 240 ở 99.75, giá không giảm thêm: hấp thụ.',
        'Nến CF tăng với ask imbalance 100.25 – 100.50.',
        'Mua 100.40. SL 99.40 (dưới vùng hấp thụ). Mục tiêu 1: VAH 102.0. Mục tiêu 2: naked POC 102.5.',
        'Vốn 20,000 USD, rủi ro 0.5% = 100 USD. SL 1 điểm × 50 USD/điểm = 50 USD/hợp đồng → 2 hợp đồng.'
      ]
    },
    {
      title: 'Bước 4: quản lý lệnh bằng stacked imbalance',
      desc: 'Dời SL theo dấu vết người mua.',
      chart: C(1004, 100.6, DAY.slice(0, 7), MAP('end').concat([ L('MSS', 'end', 99.4, 'SL gốc', 'red', 'right', true), L('PB', 'end', 100.2, 'SL dời lần 1', 'orange', 'right', true), L('PB2', 'end', 100.9, 'SL dời lần 2', 'green', 'right', true) ]), { height: 380 }),
      legend: [['red', 'SL ban đầu'], ['orange', 'Sau stacked imbalance thứ nhất'], ['green', 'Sau stacked imbalance thứ hai']],
      steps: [
        'Nhịp tăng đầu tạo stacked ask imbalance quanh 100.3 – 100.6: dời SL lên 100.2.',
        'Nhịp tăng thứ hai tạo stacked ask imbalance quanh 101.0 – 101.3: dời SL lên 100.9.',
        'Lệnh đã không còn rủi ro (SL trên entry 100.40).'
      ]
    },
    {
      title: 'Bước 5: chốt lời và tổng kết',
      desc: 'Chốt một phần ở VAH, phần còn lại ở naked POC.',
      chart: C(1005, 100.6, DAY, MAP('end').concat([ P('LOW.l', 'Entry vùng', 'navy', 'below'), P('TGT.h', 'Naked POC', 'orange') ]), { height: 380 }),
      legend: [['orange', 'Mục tiêu cuối']],
      steps: [
        'Hợp đồng 1 chốt tại VAH 102.0: +1.6 điểm = +1.6R.',
        'Hợp đồng 2 chốt tại naked POC 102.5: +2.1 điểm = +2.1R.',
        'Tổng: +3.7R trên rủi ro 2R ban đầu (1R mỗi hợp đồng) → +1.85R cho cả vị thế.',
        'Nhật ký: đúng kịch bản A, đủ vùng – tín hiệu – xác nhận, quản lý lệnh theo kế hoạch.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Việc đầu tiên trước khi phiên mở cửa là gì?',
      options: ['Mở footprint và chờ con số lớn', 'Vẽ bản đồ: VAH, VAL, POC hôm trước, naked POC, LVN và viết kịch bản', 'Đặt lệnh chờ ngẫu nhiên', 'Xem tin tức mạng xã hội'], answer: 1,
      explain: 'Vùng giá có trước, tín hiệu đến sau.' },
    { level: 1, q: 'Giới hạn lỗ ngày thường được đặt ở mức nào?',
      options: ['Không cần', '2–3R', '10R', '50% tài khoản'], answer: 1,
      explain: 'Chạm giới hạn là dừng, bảo vệ tài khoản và tâm lý.' },
    { level: 1, q: 'Giá ES 12.5 USD mỗi tick (0.25 điểm). Mỗi điểm trị giá bao nhiêu?',
      options: ['12.5 USD', '25 USD', '50 USD', '100 USD'], answer: 2,
      explain: '1 điểm = 4 tick × 12.5 = 50 USD.' },
    { level: 2, q: 'Vốn 20,000 USD, rủi ro 0.5%, SL 1 điểm, 50 USD/điểm. Số hợp đồng?',
      options: ['1', '2', '4', '10'], answer: 1,
      explain: 'Rủi ro 100 USD. Mỗi hợp đồng rủi ro 50 USD. 100 / 50 = 2.' },
    { level: 2, q: 'Đang giữ lệnh mua, giá tạo stacked ask imbalance mới phía trên entry. Quản lý SL thế nào?',
      chart: C(1011, 100.6, DAY.slice(0, 6), MAP('end').concat([ P('LOW.l', 'Entry', 'navy', 'below'), L('PB', 'end', 100.5, 'Stacked imbalance mới', 'green', 'right', true) ])),
      options: ['Giữ nguyên SL gốc', 'Dời SL xuống dưới vùng stacked imbalance mới', 'Bỏ SL', 'Dời SL lên sát giá hiện tại'], answer: 1,
      explain: 'Vùng mới là nơi người mua đang bảo vệ.' },
    { level: 2, q: 'Trên đường tới mục tiêu, xuất hiện hấp thụ lớn ở đỉnh nến (Ask rất lớn, giá không tăng). Làm gì?',
      options: ['Mua thêm', 'Thoát một phần hoặc thu hẹp SL, không chờ chạm SL gốc', 'Không làm gì', 'Đảo lệnh bán gấp đôi'], answer: 1,
      explain: 'Tín hiệu ngược chiều trên đường đi là lý do để giảm rủi ro.' },
    { level: 2, q: 'Vì sao nên chốt một phần tại HVN/POC?',
      options: ['Vì giá luôn đảo chiều ở đó', 'Vì giá thường chậm lại ở vùng chấp nhận; chốt một phần giảm rủi ro', 'Vì phí rẻ hơn', 'Không nên chốt'], answer: 1,
      explain: 'Giữ phần còn lại cho mục tiêu chính.' },
    { level: 2, q: 'Giá mở cửa trong VA, về VAL và bị từ chối nhanh dưới VAL. Kịch bản nào đang diễn ra?',
      chart: C(1012, 100.6, DAY.slice(0, 4), MAP('end')),
      options: ['Kịch bản B: chấp nhận dưới VAL, tìm bán', 'Kịch bản A: tìm tín hiệu mua tại VAL', 'Không có kịch bản', 'Ngày gap'], answer: 1,
      explain: 'Giá không được chấp nhận dưới VAL, quay lên: kịch bản A.' },
    { level: 2, q: 'Sai lầm nào dẫn tới "mua đúng đỉnh cao trào"?',
      options: ['Vẽ bản đồ trước phiên', 'Đuổi theo nến có delta dương cực lớn mà không xem kết quả', 'Chờ xác nhận', 'Ghi nhật ký'], answer: 1,
      explain: 'Delta cực trị không có kết quả là cảnh báo cạn kiệt.' },
    { level: 2, q: 'Nhật ký giao dịch nên có những gì?',
      options: ['Chỉ lãi/lỗ', 'Vùng giá, mô hình, ảnh footprint, entry/SL/TP, kết quả theo R, đánh giá kỷ luật', 'Chỉ ảnh chụp', 'Không cần'], answer: 1,
      explain: 'Đủ dữ liệu để thống kê mô hình nào hiệu quả.' },
    { level: 3, q: 'Hai hợp đồng, rủi ro 1R mỗi hợp đồng. Hợp đồng 1 chốt +1.6R, hợp đồng 2 chốt +2.1R. Kết quả cho cả vị thế (tính trên tổng rủi ro 2R)?',
      options: ['+3.7R', '+1.85R', '+1.6R', '+2.1R'], answer: 1,
      explain: 'Tổng lợi nhuận 3.7 đơn vị rủi ro chia tổng rủi ro 2 đơn vị = +1.85R.' },
    { level: 3, q: 'Đã thua 3R trong ngày (đúng giới hạn). Một mô hình hấp thụ rất đẹp xuất hiện ở VAL. Làm gì?',
      options: ['Vào lệnh, vì mô hình đẹp', 'Dừng giao dịch theo quy tắc, ghi nhận mô hình vào nhật ký', 'Vào với khối lượng gấp đôi để gỡ', 'Vào không đặt SL'], answer: 1,
      explain: 'Giới hạn lỗ ngày không có ngoại lệ.' },
    { level: 3, q: 'Lệnh mua: entry 100.40, SL gốc 99.40. Đã dời SL lên 100.90. Nếu giá quay xuống chạm SL, kết quả là gì?',
      options: ['−1R', 'Hòa vốn', '+0.5R', '−0.5R'], answer: 2,
      explain: '(100.90 − 100.40) / (100.40 − 99.40) = 0.5 / 1.0 = +0.5R.' },
    { level: 3, q: 'Sau 40 lệnh: mô hình 1 kỳ vọng +0.4R/lệnh, mô hình 3 kỳ vọng −0.2R/lệnh. Quyết định hợp lý?',
      options: ['Giao dịch cả hai như cũ', 'Tập trung mô hình 1, xem lại hoặc tạm dừng mô hình 3', 'Bỏ cả hai', 'Tăng khối lượng mô hình 3 để gỡ'], answer: 1,
      explain: 'Nhật ký giúp phân bổ thời gian vào mô hình có lợi thế.' },
    { level: 3, q: 'Câu nào tóm tắt đúng nhất tinh thần của khóa học?',
      options: ['Footprint cho tín hiệu chắc chắn đúng', 'Vùng giá cho biết ở đâu, footprint cho biết ai đang thắng, quản trị rủi ro quyết định kết quả dài hạn', 'Chỉ cần đọc delta', 'Càng giao dịch nhiều càng tốt'], answer: 1, fixed: true,
      explain: 'Order Flow là công cụ chọn thời điểm trong một kế hoạch có bối cảnh và kỷ luật.' }
  ]
}
  ]);
})();
