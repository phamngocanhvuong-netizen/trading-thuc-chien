/* ==========================================================
   KHÓA HỌC ORDER FLOW – FOOTPRINT CHART  |  Phần A: Bài 1 – 3
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
(function () {
  // Footprint: K(o,h,l,c, { rows: [[bid, ask], ...từ đỉnh xuống đáy], set, d, v, poc, mark })
  const FP = (seed, bars, ann, o) => Object.assign({ kind: 'footprint', seed, tick: 0.25, bars, ann: ann || [] }, o || {});
  const K = (o, h, l, c, x) => Object.assign({ o, h, l, c }, x || {});
  const CELL = (x, y, y2, label, color, labelPos) => ({ type: 'cell', x, y, y2, label, color: color || 'navy', labelPos });
  const COL = (x, label, color, below, x2) => ({ type: 'col', x, x2, label, color: color || 'navy', below });
  const LN = (y, label, color, o) => Object.assign({ type: 'line', y, label, color: color || 'navy' }, o || {});
  // Nến thường
  const C = (seed, start, seq, ann, o) => Object.assign({ seed, start, height: 340, seq, ann: ann || [] }, o || {});
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const L = (x1, x2, y, label, color, labelPos, below) => ({ type: 'line', x1, x2, y, label, color: color || 'navy', labelPos: labelPos || 'right', below });
  const DN = (x, text, color, below) => ({ type: 'dnote', x, text, color: color || 'navy', below });

  /* ---------- Footprint dùng lại ---------- */
  const PUSH_UP = [
    K(100.00, 100.75, 99.75, 100.50, { rows: [[12, 38], [30, 85], [42, 96], [35, 40], [18, 10]], mark: 'A' }),
    K(100.50, 101.50, 100.25, 101.25, { rows: [[10, 30], [28, 92], [35, 110], [40, 88], [30, 45], [14, 12]], mark: 'B' }),
    K(101.25, 102.00, 101.00, 101.75, { rows: [[8, 22], [26, 74], [38, 90], [33, 51], [15, 14]], mark: 'C' })
  ];
  const PUSH_DN = [
    K(102.00, 102.25, 101.25, 101.50, { rows: [[10, 16], [52, 30], [95, 38], [80, 33], [36, 12]], mark: 'A' }),
    K(101.50, 101.75, 100.50, 100.75, { rows: [[14, 12], [60, 28], [102, 35], [88, 30], [45, 20], [12, 9]], mark: 'B' }),
    K(100.75, 101.00, 100.00, 100.25, { rows: [[11, 9], [70, 26], [84, 30], [40, 18], [9, 6]], mark: 'C' })
  ];
  // Nhiều khối lượng nhưng giá không đi
  const STUCK = [
    K(100.00, 100.75, 99.75, 100.50, { rows: [[15, 40], [36, 82], [40, 75], [30, 33], [12, 9]] }),
    K(100.50, 101.00, 100.25, 100.75, { rows: [[180, 210], [260, 290], [240, 255], [90, 80]], mark: 'S' }),
    K(100.75, 101.00, 100.25, 100.50, { rows: [[150, 165], [230, 214], [190, 170], [95, 70]], mark: 'S2' }),
    K(100.50, 100.75, 99.75, 100.00, { rows: [[20, 14], [44, 22], [48, 26], [30, 18], [12, 8]] })
  ];

  window.TT_LESSONS['order-flow'] = (window.TT_LESSONS['order-flow'] || []).concat([

/* ======================================================
   BÀI 1 — NỀN TẢNG ORDER FLOW
   ====================================================== */
{
  id: 'l1',
  level: 1,
  duration: '25 phút',
  title: 'Nền tảng Order Flow: thị trường là một phiên đấu giá',
  summary: 'Lệnh thị trường, lệnh giới hạn, Bid, Ask và lý do thật sự khiến giá di chuyển.',
  goals: 'Hiểu giá di chuyển do lệnh chủ động tiêu thụ lệnh chờ, phân biệt bên chủ động và bên bị động, biết Order Flow áp dụng được ở thị trường nào.',
  theory: `
    <h2>1. Order Flow là gì?</h2>
    <p><b>Order Flow (dòng lệnh)</b> là việc quan sát các lệnh <b>thực sự được khớp</b> trên thị trường: khớp ở giá nào, bao nhiêu, và bên nào chủ động. Biểu đồ nến chỉ cho biết giá mở, cao, thấp, đóng. Order Flow cho biết <b>điều gì đã xảy ra bên trong cây nến</b>.</p>

    <h2>2. Hai loại lệnh, hai vai trò</h2>
    <div class="def">
      <div>Lệnh giới hạn (Limit order)</div>
      <div><b>Bên bị động.</b> Đặt sẵn ở một mức giá và chờ. Lệnh mua giới hạn nằm ở phía <b>Bid</b>, lệnh bán giới hạn nằm ở phía <b>Ask</b>. Chúng tạo ra thanh khoản.</div>
      <div>Lệnh thị trường (Market order)</div>
      <div><b>Bên chủ động (aggressor).</b> Khớp ngay với lệnh đang chờ tốt nhất. Mua thị trường khớp vào Ask, bán thị trường khớp vào Bid. Chúng tiêu thụ thanh khoản.</div>
    </div>
    <div class="table-wrap"><table>
      <tr><th>Hành động</th><th>Khớp ở đâu</th><th>Được ghi là</th></tr>
      <tr><td>Mua thị trường</td><td>Giá Ask</td><td>Khối lượng <b>Ask</b> (mua chủ động)</td></tr>
      <tr><td>Bán thị trường</td><td>Giá Bid</td><td>Khối lượng <b>Bid</b> (bán chủ động)</td></tr>
    </table></div>

    <h2>3. Vì sao giá di chuyển?</h2>
    <p>Giá chỉ tăng khi người mua chủ động <b>ăn hết</b> toàn bộ lệnh bán đang chờ ở mức Ask hiện tại, buộc giao dịch phải diễn ra ở mức cao hơn. Ngược lại, giá giảm khi người bán chủ động ăn hết lệnh mua chờ ở Bid.</p>
    <div class="table-wrap"><table>
      <tr><th>Bid (chờ mua)</th><th>Giá</th><th>Ask (chờ bán)</th></tr>
      <tr><td></td><td>100.50</td><td>140</td></tr>
      <tr><td></td><td>100.25</td><td>60</td></tr>
      <tr><td>80</td><td>100.00</td><td></td></tr>
      <tr><td>120</td><td>99.75</td><td></td></tr>
    </table></div>
    <p>Ví dụ trên: muốn giá lên 100.50, người mua chủ động phải mua hết 60 hợp đồng đang chờ bán ở 100.25. Nếu chỉ có 30 hợp đồng mua thị trường, giá vẫn đứng ở 100.25.</p>

    <div class="callout">
      <b class="c-title">Ý tưởng cốt lõi</b>
      <p>Bên <b>chủ động</b> tạo ra chuyển động. Bên <b>bị động</b> (lệnh giới hạn lớn) có thể <b>chặn</b> chuyển động. Order Flow là đọc cuộc đấu giữa hai bên này.</p>
    </div>

    <h2>4. Nỗ lực và kết quả</h2>
    <p>Nhiều lệnh chủ động mà giá đi xa: thị trường thuận chiều, ít lệnh chặn. Nhiều lệnh chủ động mà giá <b>không đi</b>: có bên bị động lớn đang hấp thụ. Đây là ý tưởng giống VSA, nhưng Order Flow cho thấy chi tiết tới từng mức giá.</p>

    <h2>5. Công cụ của Order Flow</h2>
    <ul>
      <li><b>DOM (Depth of Market)</b>: sổ lệnh chờ hiện tại. Có thể bị đặt rồi hủy (spoofing), nên chỉ tham khảo.</li>
      <li><b>Time & Sales</b>: danh sách từng giao dịch đã khớp.</li>
      <li><b>Footprint Chart</b>: khối lượng Bid × Ask tại từng mức giá trong từng nến. Công cụ chính của khóa học.</li>
      <li><b>Delta, CVD</b>: chênh lệch mua chủ động và bán chủ động.</li>
      <li><b>Volume Profile</b>: khối lượng theo mức giá trong một khoảng thời gian.</li>
    </ul>

    <h2>6. Áp dụng được ở đâu?</h2>
    <p>Order Flow cần <b>dữ liệu khớp lệnh tập trung</b>: hợp đồng tương lai (ES, NQ, CL, GC…), cổ phiếu, crypto trên từng sàn. <b>Forex giao ngay</b> phi tập trung, chỉ có tick volume của từng nhà môi giới, nên footprint kém tin cậy. Trader Forex thường dùng dữ liệu hợp đồng tương lai tiền tệ (6E, 6B…) để tham chiếu.</p>
  `,
  practice: `
    <h2>Chuẩn bị trước khi dùng Order Flow</h2>
    <ol class="steps">
      <li>Chọn thị trường có dữ liệu khớp lệnh tập trung và thanh khoản tốt.</li>
      <li>Xác định bối cảnh trên biểu đồ nến trước: xu hướng, vùng hỗ trợ/kháng cự quan trọng.</li>
      <li>Chỉ dùng Order Flow để trả lời một câu hỏi: <b>tại vùng giá này, bên nào đang thắng?</b></li>
      <li>Quan sát nỗ lực (khối lượng chủ động) so với kết quả (giá đi được bao xa).</li>
    </ol>
    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Dữ liệu là volume thật, không phải tick volume.</li>
      <li>Đã có vùng giá cần theo dõi trước khi nhìn footprint.</li>
      <li>Phân biệt được bên chủ động và bên bị động.</li>
      <li>Không giao dịch chỉ vì một con số lớn trên footprint khi không có bối cảnh.</li>
    </ul>
    <div class="callout warn">
      <b class="c-title">Lưu ý</b>
      <p>Lệnh chờ trên DOM có thể bị hủy bất cứ lúc nào. Thứ đáng tin là lệnh <b>đã khớp</b>.</p>
    </div>
  `,
  examples: [
    {
      title: 'Giá tăng vì người mua chủ động ăn hết lệnh bán',
      desc: 'Ba nến tăng, cột Ask (bên phải) áp đảo cột Bid ở hầu hết mức giá.',
      chart: FP(1, PUSH_UP, [ COL('A', 'Ask > Bid', 'green', false, 'C') ]),
      legend: [['green', 'Mua chủ động chiếm ưu thế']],
      steps: [
        'Mỗi ô ghi <b>Bid × Ask</b>: bên trái là bán chủ động, bên phải là mua chủ động.',
        'Ở cả ba nến, số bên phải lớn hơn ở phần lớn các mức giá.',
        'Dòng Delta bên dưới dương ở cả ba nến: người mua chủ động thắng.',
        'Giá tăng đều vì lệnh bán chờ bị tiêu thụ liên tục.'
      ]
    },
    {
      title: 'Giá giảm vì người bán chủ động ăn hết lệnh mua',
      desc: 'Đối xứng với ví dụ trên.',
      chart: FP(2, PUSH_DN, [ COL('A', 'Bid > Ask', 'red', false, 'C') ]),
      legend: [['red', 'Bán chủ động chiếm ưu thế']],
      steps: [
        'Cột Bid (bên trái) lớn hơn ở hầu hết mức giá.',
        'Delta âm ở cả ba nến.',
        'Người bán chấp nhận khớp ở giá thấp hơn liên tục: giá giảm.'
      ]
    },
    {
      title: 'Nhiều khối lượng nhưng giá không đi',
      desc: 'Nỗ lực lớn, kết quả nhỏ: có bên bị động đang chặn.',
      chart: FP(3, STUCK, [ COL('S', 'Khối lượng lớn, biên độ hẹp', 'orange', false, 'S2') ]),
      legend: [['orange', 'Nỗ lực không có kết quả']],
      steps: [
        'Nến thứ 2 và 3 có khối lượng gấp nhiều lần nến trước, nhưng biên độ chỉ 3 mức giá.',
        'Người mua chủ động vẫn mua nhiều (cột Ask lớn) mà giá không vượt 101.00.',
        'Có lệnh bán giới hạn lớn ở phía trên đang hấp thụ lực mua.',
        'Kết quả: nến cuối giảm. Lực mua đã cạn mà không phá được.'
      ]
    },
    {
      title: 'Phá vỡ có người tham gia và phá vỡ thiếu người tham gia',
      desc: 'Khối lượng xác nhận nỗ lực của bên chủ động.',
      chart: C(4, 100, [ { to: 102, n: 4 }, { to: 100.6, n: 3 }, { to: 102.1, n: 3, mark: 'R' }, { big: 1.4, mark: 'BO1', vol: 2.6 }, { to: 104, n: 4, vol: 1.4 },
        { to: 102.6, n: 3, vol: 0.8 }, { to: 104.1, n: 2, vol: 0.8 }, { big: 0.8, mark: 'BO2', vol: 0.5 }, { to: 103.2, n: 3, vol: 1.2 } ],
        [ L('R', 'BO1', 102.2, 'Kháng cự', 'gray', 'left'), B('BO1', 'Phá vỡ thật', 'green'), B('BO2', 'Phá vỡ yếu', 'red'), { type: 'vnote', x: 'BO1', text: 'Vol lớn', color: 'green' }, { type: 'vnote', x: 'BO2', text: 'Vol nhỏ', color: 'red' } ],
        { volume: true, height: 380 }),
      legend: [['green', 'Có người mua chủ động'], ['red', 'Thiếu người tham gia']],
      steps: [
        'Lần phá vỡ đầu: nến lực đi kèm khối lượng lớn nhất vùng. Giá tiếp tục tăng.',
        'Lần phá vỡ sau: nến tăng nhưng khối lượng rất thấp, không có bên chủ động thật sự.',
        'Giá quay đầu ngay sau phá vỡ yếu.',
        'Order Flow giúp đo nỗ lực đằng sau mỗi cú phá vỡ.'
      ]
    },
    {
      title: 'Delta: ai là bên chủ động trong từng nến',
      desc: 'Cột Delta xanh là mua chủ động thắng, đỏ là bán chủ động thắng.',
      chart: C(5, 100, [ { to: 103, n: 6 }, { to: 101.4, n: 4 }, { to: 104, n: 5 } ], [ DN(2, 'Mua thắng', 'green'), DN(8, 'Bán thắng', 'red', true) ], { panel: 'delta' }),
      legend: [['green', 'Delta dương'], ['red', 'Delta âm']],
      steps: [
        'Delta = khối lượng Ask − khối lượng Bid trong nến.',
        'Nhịp tăng: delta dương liên tục.',
        'Nhịp điều chỉnh: delta âm.',
        'Bài 3 sẽ học cách dùng Delta và CVD để phát hiện bất thường.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Bạn bấm "Mua thị trường". Lệnh của bạn khớp ở đâu và được ghi vào cột nào?',
      options: ['Khớp ở giá Ask, ghi vào khối lượng Ask', 'Khớp ở giá Bid, ghi vào khối lượng Bid', 'Chờ ở Bid đến khi có người bán', 'Không được ghi lại'], answer: 0,
      explain: 'Mua thị trường là bên chủ động, khớp vào lệnh bán chờ tốt nhất ở Ask.' },
    { level: 1, q: 'Bạn đặt lệnh mua giới hạn dưới giá hiện tại. Bạn đóng vai trò gì?',
      options: ['Bên chủ động', 'Bên bị động, cung cấp thanh khoản ở phía Bid', 'Bên bị động ở phía Ask', 'Nhà tạo lập'], answer: 1,
      explain: 'Lệnh giới hạn nằm chờ trong sổ lệnh, cung cấp thanh khoản.' },
    { level: 1, q: 'Điều gì trực tiếp làm giá tăng một mức?',
      options: ['Có nhiều lệnh mua giới hạn đặt thêm', 'Người mua chủ động khớp hết lệnh bán chờ ở mức Ask hiện tại', 'Tin tức tốt', 'Nhiều người xem biểu đồ'], answer: 1,
      explain: 'Giá chỉ dịch chuyển khi thanh khoản ở mức hiện tại bị tiêu thụ hết.' },
    { level: 1, q: 'Trong ô footprint "35 × 110", số 110 nghĩa là gì?',
      chart: FP(11, PUSH_UP.slice(0, 2), [ CELL('B', 101.00, undefined, '35 × 110', 'navy', 'right') ]),
      options: ['110 hợp đồng bán chủ động', '110 hợp đồng mua chủ động (khớp ở Ask)', '110 lệnh chờ', 'Giá 110'], answer: 1,
      explain: 'Bên phải là khối lượng Ask: mua chủ động. Bên trái (35) là bán chủ động.' },
    { level: 1, q: 'Ba nến được khoanh do bên nào chiếm ưu thế?',
      chart: FP(12, PUSH_DN, [ COL('A', '?', 'navy', false, 'C') ]),
      options: ['Mua chủ động', 'Bán chủ động', 'Cân bằng', 'Không xác định được'], answer: 1,
      explain: 'Cột Bid lớn hơn ở hầu hết mức giá, delta âm cả ba nến.' },
    { level: 1, q: 'Thị trường nào kém phù hợp nhất để đọc footprint?',
      options: ['Hợp đồng tương lai ES', 'Vàng tương lai GC', 'Forex giao ngay qua một nhà môi giới', 'Cổ phiếu niêm yết'], answer: 2,
      explain: 'Forex giao ngay phi tập trung. Mỗi nhà môi giới chỉ có tick volume riêng.' },
    { level: 2, q: 'Mức 100.25 có 60 hợp đồng chờ bán. Chỉ có 30 hợp đồng mua thị trường đi vào. Giá thế nào?',
      options: ['Lên 100.50', 'Đứng ở 100.25, còn 30 hợp đồng chờ bán', 'Giảm', 'Lên 101'], answer: 1,
      explain: 'Thanh khoản ở 100.25 chưa bị ăn hết nên giá chưa thể lên mức kế tiếp.' },
    { level: 2, q: 'Nến được khoanh có khối lượng rất lớn nhưng biên độ hẹp. Điều đó gợi ý gì?',
      chart: FP(13, STUCK, [ COL('S', 'X', 'navy', false, 'S2') ]),
      options: ['Xu hướng tăng mạnh', 'Có bên bị động lớn đang hấp thụ lực chủ động', 'Thị trường không có người giao dịch', 'Chắc chắn sẽ phá lên'], answer: 1,
      explain: 'Nỗ lực lớn mà kết quả nhỏ: có lệnh giới hạn lớn chặn lại.' },
    { level: 2, q: 'Vì sao lệnh chờ trên DOM chỉ nên tham khảo?',
      options: ['Vì DOM luôn sai', 'Vì lệnh chờ có thể bị hủy trước khi khớp (spoofing)', 'Vì DOM chỉ hiện giá', 'Vì DOM chậm hơn biểu đồ'], answer: 1,
      explain: 'Lệnh đã khớp mới là dữ liệu chắc chắn. Lệnh chờ có thể chỉ để đánh lừa.' },
    { level: 2, q: 'Lần phá vỡ nào đáng tin hơn?',
      chart: C(14, 100, [ { to: 102, n: 4 }, { to: 100.6, n: 3 }, { to: 102.1, n: 3 }, { big: 1.4, mark: 'A', vol: 2.6 }, { to: 104, n: 4, vol: 1.4 },
        { to: 102.6, n: 3, vol: 0.8 }, { to: 104.1, n: 2, vol: 0.8 }, { big: 0.8, mark: 'B', vol: 0.5 } ], [ B('A', 'A', 'navy'), B('B', 'B', 'navy') ], { volume: true }),
      options: ['A: khối lượng lớn đi kèm', 'B: khối lượng thấp', 'Như nhau', 'Không lần nào'], answer: 0, fixed: true,
      explain: 'Phá vỡ có khối lượng lớn cho thấy bên chủ động thực sự tham gia.' },
    { level: 2, q: 'Nến có delta = +132. Điều này nghĩa là gì?',
      options: ['Khớp 132 hợp đồng', 'Mua chủ động nhiều hơn bán chủ động 132 hợp đồng', 'Giá tăng 132 điểm', 'Có 132 lệnh chờ mua'], answer: 1,
      explain: 'Delta = Ask − Bid trong nến.' },
    { level: 2, q: 'Bên nào có thể CHẶN một nhịp tăng?',
      options: ['Lệnh mua thị trường', 'Lệnh bán giới hạn khối lượng lớn ở phía trên', 'Lệnh mua giới hạn bên dưới', 'Không ai chặn được'], answer: 1,
      explain: 'Lệnh bán giới hạn lớn phải bị ăn hết thì giá mới lên được. Nếu đủ lớn, nó chặn nhịp tăng.' },
    { level: 3, q: 'Giá tăng 4 nến với delta dương nhỏ dần, khối lượng giảm dần. Đánh giá?',
      chart: C(15, 100, [ { to: 101.5, n: 2, vol: 1.6, d: 0.35 }, { to: 102.6, n: 2, vol: [1.2, 0.9], d: [0.25, 0.15] }, { to: 103.2, n: 2, vol: [0.7, 0.5], d: [0.08, 0.03], mark: 'T' } ], [ P('T.h', 'Đỉnh', 'orange') ], { panel: 'delta' }),
      options: ['Lực mua mạnh dần', 'Lực mua chủ động suy yếu, nhịp tăng thiếu nhiên liệu', 'Bán chủ động áp đảo', 'Không có thông tin'], answer: 1,
      explain: 'Giá vẫn lên nhưng nỗ lực mua giảm dần: cần thận trọng khi mua đuổi.' },
    { level: 3, q: 'Trader Forex giao ngay muốn dùng Order Flow cho EUR/USD. Cách hợp lý?',
      options: ['Dùng tick volume của nhà môi giới như volume thật', 'Tham chiếu footprint của hợp đồng tương lai 6E', 'Bỏ qua khối lượng', 'Dùng DOM của nhà môi giới'], answer: 1,
      explain: 'Hợp đồng tương lai tiền tệ có dữ liệu khớp lệnh tập trung, phản ánh dòng lệnh tốt hơn.' },
    { level: 3, q: 'Footprint cho thấy mua chủ động rất mạnh tại vùng kháng cự nhưng giá không vượt qua. Kết luận nào hợp lý nhất?',
      chart: FP(16, STUCK.slice(0, 3), [ LN(101.00, 'Kháng cự', 'red', { edge: 'top' }) ]),
      options: ['Mua ngay vì lực mua mạnh', 'Có người bán bị động lớn ở kháng cự; chờ xem người mua có cạn sức không', 'Kháng cự đã bị phá', 'Không liên quan'], answer: 1,
      explain: 'Lực chủ động bị hấp thụ. Nếu người mua cạn sức, giá thường quay đầu.' }
  ]
},

/* ======================================================
   BÀI 2 — GIẢI PHẪU FOOTPRINT CHART
   ====================================================== */
{
  id: 'l2',
  level: 1,
  duration: '25 phút',
  title: 'Giải phẫu Footprint Chart',
  summary: 'Cách đọc từng ô Bid × Ask, POC của nến, tổng khối lượng và các chế độ hiển thị.',
  goals: 'Đọc được footprint theo từng mức giá, xác định POC nến, tính delta và tổng khối lượng, hiểu ý nghĩa vị trí POC trong nến.',
  theory: `
    <h2>1. Một nến footprint gồm những gì?</h2>
    <p>Mỗi nến được chia theo <b>từng mức giá (tick)</b>. Mỗi mức có một ô ghi hai con số:</p>
    <div class="def">
      <div>Số bên trái (Bid)</div>
      <div>Khối lượng khớp ở giá Bid: <b>bán chủ động</b>.</div>
      <div>Số bên phải (Ask)</div>
      <div>Khối lượng khớp ở giá Ask: <b>mua chủ động</b>.</div>
      <div>POC của nến</div>
      <div>Mức giá có tổng khối lượng (Bid + Ask) lớn nhất trong nến. Trên biểu đồ của khóa học, POC được viền xanh navy.</div>
      <div>Dòng Delta, Vol</div>
      <div>Delta = tổng Ask − tổng Bid. Vol = tổng Ask + tổng Bid của cả nến.</div>
    </div>

    <h2>2. Đọc footprint theo đường chéo</h2>
    <p>Tại cùng một thời điểm, giá Bid luôn thấp hơn giá Ask một tick. Vì vậy khi so sánh lực mua và lực bán, ta so <b>Ask ở mức giá P</b> với <b>Bid ở mức giá ngay dưới (P − 1 tick)</b>. Đây là cách so sánh chéo, nền tảng của Imbalance (bài 4).</p>

    <h2>3. Ba chế độ hiển thị phổ biến</h2>
    <div class="table-wrap"><table>
      <tr><th>Chế độ</th><th>Hiển thị</th><th>Dùng để</th></tr>
      <tr><td>Bid × Ask</td><td>Hai số mỗi mức giá</td><td>Đọc chi tiết, tìm imbalance, hấp thụ</td></tr>
      <tr><td>Delta</td><td>Ask − Bid tại mỗi mức</td><td>Nhìn nhanh mức nào bên nào thắng</td></tr>
      <tr><td>Volume</td><td>Tổng khối lượng mỗi mức</td><td>Tìm POC, vùng giao dịch tập trung</td></tr>
    </table></div>

    <h2>4. Vị trí POC trong nến nói gì?</h2>
    <ul>
      <li><b>POC ở phần dưới nến tăng</b>: giao dịch nhiều ở giá thấp rồi đẩy lên. Người mua đã có vị thế ở giá tốt, thường là nến khỏe.</li>
      <li><b>POC ở phần trên nến tăng</b>: khối lượng lớn nhất ở đỉnh nhưng giá không đi tiếp. Có thể là người mua mua đuổi bị chặn.</li>
      <li><b>POC ở râu nến</b>: rất nhiều giao dịch ở mức bị từ chối. Thường là dấu hiệu hấp thụ hoặc bẫy.</li>
    </ul>

    <div class="callout tip">
      <b class="c-title">Mẹo đọc</b>
      <p>Đừng đọc từng con số. Hãy nhìn: <b>khối lượng tập trung ở đâu</b> (POC), <b>bên nào thắng</b> (delta), và <b>ở hai đầu nến có gì bất thường</b> (đỉnh và đáy).</p>
    </div>

    <h2>5. Thiết lập footprint</h2>
    <ul>
      <li><b>Khung thời gian hoặc loại nến</b>: M1–M5 cho intraday. Nhiều trader dùng nến theo số lượng giao dịch (tick bar) hoặc theo biên độ (range bar).</li>
      <li><b>Gộp mức giá (ticks per row)</b>: thị trường biến động mạnh thì gộp 2–4 tick một hàng để dễ đọc.</li>
      <li><b>Tỉ lệ imbalance</b>: thường 300% (gấp 3 lần).</li>
    </ul>
  `,
  practice: `
    <h2>Quy trình đọc một nến footprint</h2>
    <ol class="steps">
      <li>Nhìn màu nến và delta: phe nào thắng trong nến?</li>
      <li>Tìm POC: khối lượng tập trung ở phần trên, giữa hay dưới nến?</li>
      <li>Kiểm tra hai đầu nến: đỉnh và đáy có khối lượng bất thường không?</li>
      <li>So với nến trước: khối lượng tăng hay giảm, delta cùng chiều hay ngược chiều giá?</li>
    </ol>
    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Đọc đúng: trái là Bid (bán chủ động), phải là Ask (mua chủ động).</li>
      <li>Xác định POC của nến.</li>
      <li>Tính được delta và tổng khối lượng.</li>
      <li>Ghi nhận bất thường ở đỉnh, đáy nến.</li>
    </ul>
  `,
  examples: [
    {
      title: 'Đọc một nến footprint từ trên xuống',
      desc: 'Từng mức giá, POC, delta và tổng khối lượng.',
      chart: FP(21, [ K(100.00, 101.00, 99.75, 100.75, { rows: [[6, 18], [22, 64], [40, 120], [38, 70], [30, 34], [14, 9]], mark: 'A' }) ],
        [ CELL('A', 100.50, undefined, 'POC 40 × 120', 'navy', 'right'), CELL('A', 101.00, undefined, 'Đỉnh', 'gray', 'right'), CELL('A', 99.75, undefined, 'Đáy', 'gray', 'right') ]),
      legend: [['navy', 'POC: mức giá nhiều khối lượng nhất']],
      steps: [
        'Nến tăng từ 100.00 lên 100.75, có 6 mức giá từ 99.75 đến 101.00.',
        'POC ở 100.50: 40 + 120 = 160 hợp đồng, nhiều nhất nến.',
        'Tổng Bid = 150, tổng Ask = 315. Delta = +165.',
        'Đỉnh và đáy có khối lượng nhỏ: đấu giá đi qua bình thường.'
      ]
    },
    {
      title: 'POC ở đáy nến tăng: người mua có vị thế giá tốt',
      desc: 'Khối lượng lớn ở giá thấp rồi giá được đẩy lên.',
      chart: FP(22, [ K(100.00, 100.75, 99.75, 100.25), K(100.25, 101.50, 100.00, 101.25, { poc: 100.25, v: 520, d: 0.3, mark: 'A' }), K(101.25, 101.75, 101.00, 101.50) ],
        [ CELL('A', 'A.poc', undefined, 'POC thấp', 'green', 'right') ]),
      legend: [['green', 'POC ở phần dưới nến']],
      steps: [
        'Nến giữa có POC ở 100.25, phần dưới của thân.',
        'Người mua mua được nhiều ở giá thấp, sau đó giá tăng lên đóng cửa gần đỉnh.',
        'Đây là nến tăng khỏe: vị thế mua đang có lãi.'
      ]
    },
    {
      title: 'POC ở đỉnh nến tăng: người mua đuổi bị chặn',
      desc: 'Khối lượng lớn ở đỉnh nhưng giá không đi tiếp.',
      chart: FP(23, [ K(100.00, 100.75, 99.75, 100.50), K(100.50, 101.75, 100.25, 101.25, { poc: 101.50, v: 560, d: 0.05, mark: 'A' }), K(101.25, 101.50, 100.50, 100.75, { d: -0.3 }) ],
        [ CELL('A', 'A.poc', undefined, 'POC ở đỉnh', 'orange', 'right') ]),
      legend: [['orange', 'POC ở phần trên nến']],
      steps: [
        'POC nằm ở 101.50, gần đỉnh nến.',
        'Rất nhiều hợp đồng khớp ở giá cao nhưng nến đóng cửa thấp hơn.',
        'Người mua ở vùng đỉnh đang lỗ khi nến sau giảm.',
        'Khi họ cắt lỗ, áp lực bán tăng thêm.'
      ]
    },
    {
      title: 'Cùng nến xanh, hai câu chuyện khác nhau',
      desc: 'OHLC gần giống nhau nhưng footprint khác hẳn.',
      chart: FP(24, [ K(100.00, 101.00, 99.75, 100.75, { rows: [[8, 26], [25, 88], [34, 102], [30, 66], [22, 30], [10, 6]], mark: 'A' }),
        K(100.00, 101.00, 99.75, 100.75, { rows: [[4, 6], [9, 12], [12, 14], [11, 12], [8, 9], [5, 4]], mark: 'B' }) ],
        [ COL('A', 'Có người tham gia', 'green', true), COL('B', 'Thiếu người tham gia', 'red', true) ]),
      legend: [['green', 'Khối lượng và delta lớn'], ['red', 'Khối lượng rất nhỏ']],
      steps: [
        'Hai nến có cùng giá mở, cao, thấp, đóng. Trên biểu đồ nến thường chúng giống hệt nhau.',
        'Nến A: tổng khối lượng 447, delta +189. Người mua chủ động thực sự đẩy giá.',
        'Nến B: tổng khối lượng chỉ 106, delta +8. Giá trôi lên vì thiếu người bán, không vì lực mua.',
        'Nến B dễ bị đảo ngược khi người bán quay lại.'
      ]
    },
    {
      title: 'Dòng Delta và Vol dưới footprint',
      desc: 'Tóm tắt nhanh từng nến.',
      chart: FP(25, PUSH_UP.concat([ K(101.75, 102.00, 101.00, 101.25, { d: -0.25 }), K(101.25, 101.50, 100.75, 101.00, { d: -0.2 }) ])),
      legend: [['green', 'Delta dương'], ['red', 'Delta âm']],
      steps: [
        'Ba nến đầu: delta dương, tổng khối lượng lớn. Nhịp tăng có người mua chủ động.',
        'Hai nến sau: delta âm. Bên bán chủ động trở lại.',
        'Chỉ cần nhìn dòng Delta, ta biết nhịp nào do bên nào điều khiển.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Mức giá nào là POC của nến?',
      chart: FP(31, [ K(100.00, 101.00, 99.75, 100.75, { rows: [[6, 18], [22, 64], [40, 120], [38, 70], [30, 34], [14, 9]] }) ], [], { poc: false }),
      options: ['101.00', '100.50', '100.25', '99.75'], answer: 1,
      explain: '100.50 có 40 + 120 = 160 hợp đồng, lớn nhất nến.' },
    { level: 1, q: 'Delta của nến trong câu trên (tổng Bid 150, tổng Ask 315) là bao nhiêu?',
      options: ['+465', '+165', '−165', '+150'], answer: 1,
      explain: 'Delta = Ask − Bid = 315 − 150 = +165.' },
    { level: 1, q: 'Trong ô "52 × 30", bên nào chủ động hơn tại mức giá đó?',
      options: ['Mua chủ động', 'Bán chủ động', 'Như nhau', 'Không xác định'], answer: 1,
      explain: 'Bid 52 > Ask 30: bán chủ động nhiều hơn.' },
    { level: 1, q: 'POC của nến được định nghĩa là gì?',
      options: ['Giá đóng cửa', 'Mức giá có tổng Bid + Ask lớn nhất trong nến', 'Mức giá có Ask lớn nhất', 'Giá mở cửa'], answer: 1,
      explain: 'POC (Point of Control) là mức giao dịch nhiều nhất.' },
    { level: 1, q: 'Nến được khoanh có delta dương hay âm?',
      chart: FP(32, PUSH_DN.slice(0, 2), [ COL('B', '?', 'navy') ], { footer: false }),
      options: ['Dương', 'Âm', 'Bằng 0', 'Không tính được'], answer: 1,
      explain: 'Bid lớn hơn Ask ở hầu hết mức giá: delta âm.' },
    { level: 2, q: 'Vị trí POC của nến được khoanh gợi ý điều gì?',
      chart: FP(33, [ K(100.00, 100.75, 99.75, 100.25), K(100.25, 101.50, 100.00, 101.25, { poc: 100.25, v: 520, d: 0.3, mark: 'A' }), K(101.25, 101.75, 101.00, 101.50) ], [ COL('A', '?', 'navy', true) ]),
      options: ['Người mua mua đuổi ở đỉnh', 'Người mua có vị thế ở giá thấp rồi đẩy giá lên: nến khỏe', 'Người bán thắng', 'Không có ý nghĩa'], answer: 1,
      explain: 'POC thấp trong nến tăng: khối lượng lớn ở giá tốt và giá đã rời xa vùng đó.' },
    { level: 2, q: 'Nến tăng có POC ở sát đỉnh, nến sau giảm. Ai đang gặp bất lợi?',
      chart: FP(34, [ K(100.00, 100.75, 99.75, 100.50), K(100.50, 101.75, 100.25, 101.25, { poc: 101.50, v: 560, d: 0.05, mark: 'A' }), K(101.25, 101.50, 100.50, 100.75, { d: -0.3 }) ], [ CELL('A', 'A.poc', undefined, 'POC', 'navy', 'right') ]),
      options: ['Người bán ở đáy', 'Người mua ở vùng đỉnh (POC) đang lỗ', 'Không ai', 'Người mua ở đáy'], answer: 1,
      explain: 'Khối lượng lớn nhất khớp ở đỉnh. Giá giảm khiến số vị thế này bị lỗ.' },
    { level: 2, q: 'Hai nến A và B có OHLC giống nhau. Nến nào đáng tin hơn cho phe mua?',
      chart: FP(35, [ K(100.00, 101.00, 99.75, 100.75, { rows: [[8, 26], [25, 88], [34, 102], [30, 66], [22, 30], [10, 6]], mark: 'A' }),
        K(100.00, 101.00, 99.75, 100.75, { rows: [[4, 6], [9, 12], [12, 14], [11, 12], [8, 9], [5, 4]], mark: 'B' }) ], [ COL('A', 'A', 'navy', true), COL('B', 'B', 'navy', true) ]),
      options: ['A: khối lượng và delta lớn', 'B: khối lượng nhỏ', 'Như nhau', 'Không đủ dữ liệu'], answer: 0, fixed: true,
      explain: 'Nến A có người mua chủ động thực sự. Nến B tăng do thiếu người bán.' },
    { level: 2, q: 'Khi so sánh lực mua và bán trên footprint, ta so Ask ở giá P với gì?',
      options: ['Bid cùng giá P', 'Bid ở giá ngay dưới (P − 1 tick)', 'Ask ở giá dưới', 'Giá đóng cửa'], answer: 1,
      explain: 'Bid luôn thấp hơn Ask một tick tại cùng thời điểm, nên so sánh theo đường chéo.' },
    { level: 2, q: 'Thị trường biến động rất mạnh, footprint quá nhiều hàng khó đọc. Nên làm gì?',
      options: ['Bỏ footprint', 'Gộp nhiều tick vào một hàng (ticks per row)', 'Chuyển sang khung ngày', 'Chỉ xem DOM'], answer: 1,
      explain: 'Gộp mức giá giúp footprint gọn và dễ đọc hơn.' },
    { level: 2, q: 'Tổng khối lượng của nến có tổng Bid 137 và tổng Ask 269 là bao nhiêu?',
      options: ['132', '269', '406', '137'], answer: 2,
      explain: 'Vol = Bid + Ask = 137 + 269 = 406.' },
    { level: 2, q: 'Dòng Delta cho thấy điều gì về 5 nến này?',
      chart: FP(36, PUSH_UP.concat([ K(101.75, 102.00, 101.00, 101.25, { d: -0.25 }), K(101.25, 101.50, 100.75, 101.00, { d: -0.2 }) ])),
      options: ['Mua chủ động suốt 5 nến', 'Ba nến đầu mua chủ động thắng, hai nến sau bán chủ động thắng', 'Bán chủ động suốt 5 nến', 'Không có thông tin'], answer: 1,
      explain: 'Delta dương ở ba nến đầu, âm ở hai nến sau.' },
    { level: 3, q: 'Nến tăng có POC nằm ở râu dưới dài, delta dương. Cách hiểu hợp lý?',
      chart: FP(37, [ K(100.50, 100.75, 99.50, 100.50, { poc: 99.75, v: 600, d: 0.12, mark: 'A' }) ], [ CELL('A', 'A.poc', undefined, 'POC', 'navy', 'right') ]),
      options: ['Giá bị từ chối ở vùng thấp sau khi rất nhiều hợp đồng giao dịch ở đó', 'Người bán thắng hoàn toàn', 'Không có ý nghĩa', 'Chắc chắn đảo chiều giảm'], answer: 0,
      explain: 'POC ở râu: khối lượng lớn tại vùng giá sau đó bị từ chối. Cần xem thêm bối cảnh.' },
    { level: 3, q: 'Nến B có khối lượng nhỏ và delta gần 0 nhưng tăng. Nến sau xuất hiện bán chủ động mạnh. Kịch bản có khả năng nhất?',
      options: ['Giá tiếp tục tăng mạnh', 'Giá dễ bị đẩy ngược lại vì nhịp tăng trước đó không có người mua thật', 'Không đổi', 'Khối lượng sẽ bằng 0'], answer: 1,
      explain: 'Nhịp tăng thiếu người tham gia rất dễ bị đảo khi một bên chủ động xuất hiện.' },
    { level: 3, q: 'Quy trình đọc nhanh một nến footprint theo thứ tự hợp lý?',
      options: ['Delta và màu nến → POC → hai đầu nến → so với nến trước', 'Đọc từng con số từ trên xuống', 'Chỉ nhìn POC', 'Chỉ nhìn tổng khối lượng'], answer: 0, fixed: true,
      explain: 'Đọc từ tổng quan tới chi tiết giúp không bị ngợp số liệu.' }
  ]
},

/* ======================================================
   BÀI 3 — DELTA & CVD
   ====================================================== */
{
  id: 'l3',
  level: 1,
  duration: '30 phút',
  title: 'Delta & Cumulative Delta (CVD)',
  summary: 'Đo phe chủ động từng nến và cộng dồn theo thời gian, phát hiện phân kỳ giữa giá và dòng lệnh.',
  goals: 'Tính và đọc delta, hiểu CVD, nhận diện phân kỳ delta ở đỉnh/đáy và delta ngược chiều nến.',
  theory: `
    <h2>1. Delta</h2>
    <p><b>Delta = Khối lượng Ask − Khối lượng Bid</b>. Delta dương: mua chủ động nhiều hơn. Delta âm: bán chủ động nhiều hơn.</p>
    <p>Delta không cho biết ai thắng về giá. Nó cho biết <b>ai chủ động</b>. Bên chủ động có thể thua nếu gặp bên bị động đủ lớn.</p>

    <h2>2. Cumulative Delta (CVD)</h2>
    <p>CVD là tổng cộng dồn delta qua các nến. Đường CVD đi lên: mua chủ động chiếm ưu thế theo thời gian. Đi xuống: bán chủ động chiếm ưu thế.</p>
    <p>Bình thường giá và CVD đi cùng chiều. Điều đáng chú ý là khi chúng <b>đi khác nhau</b>.</p>

    <h2>3. Phân kỳ Delta</h2>
    <div class="def">
      <div>Phân kỳ giảm (ở đỉnh)</div>
      <div>Giá tạo đỉnh cao hơn nhưng CVD tạo đỉnh thấp hơn. Giá lên nhưng người mua chủ động ít hơn: lực tăng suy yếu, hoặc giá được đẩy lên bởi người bán cắt lỗ chứ không phải người mua mới.</div>
      <div>Phân kỳ tăng (ở đáy)</div>
      <div>Giá tạo đáy thấp hơn nhưng CVD tạo đáy cao hơn. Bán chủ động suy yếu tại đáy mới.</div>
    </div>

    <h2>4. Delta ngược chiều nến</h2>
    <ul>
      <li><b>Nến tăng, delta âm</b>: người bán chủ động bán nhiều nhưng giá vẫn lên. Có người mua bị động lớn đang hấp thụ. Thường là dấu hiệu tích cực cho phe mua tại vùng hỗ trợ.</li>
      <li><b>Nến giảm, delta dương</b>: người mua chủ động mua nhiều nhưng giá vẫn xuống. Người bán bị động lớn đang phân phối. Dấu hiệu tiêu cực tại kháng cự.</li>
    </ul>

    <h2>5. Delta cực trị</h2>
    <p>Một nến có delta lớn bất thường (gấp 2–3 lần trung bình) ở cuối một nhịp có thể là <b>cao trào</b>: mọi người cùng mua hoặc cùng bán một lúc. Nếu giá không đi tiếp sau đó, phe vừa hành động mạnh nhất đang bị kẹt.</p>

    <div class="callout warn">
      <b class="c-title">Giới hạn</b>
      <p>Phân kỳ CVD không phải tín hiệu vào lệnh độc lập. Trong xu hướng mạnh, phân kỳ có thể xuất hiện nhiều lần mà giá vẫn đi tiếp. Chỉ dùng tại vùng giá quan trọng và chờ cấu trúc xác nhận.</p>
    </div>
  `,
  practice: `
    <h2>Dùng Delta & CVD</h2>
    <ol class="steps">
      <li>Xác định vùng giá quan trọng (đỉnh/đáy cũ, kháng cự/hỗ trợ).</li>
      <li>Khi giá chạm vùng: so sánh đỉnh/đáy của giá với CVD.</li>
      <li>Tìm phân kỳ hoặc delta ngược chiều nến tại vùng.</li>
      <li>Chờ cấu trúc xác nhận: phá đáy/đỉnh nhỏ gần nhất theo hướng đảo chiều.</li>
      <li>SL ngoài đỉnh/đáy vừa tạo. TP tại vùng giá đối diện.</li>
    </ol>
    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Phân kỳ xuất hiện tại vùng giá có ý nghĩa.</li>
      <li>Không giao dịch phân kỳ ngược xu hướng mạnh khi chưa có xác nhận.</li>
      <li>Ghi nhận delta cực trị ở cuối nhịp.</li>
    </ul>
  `,
  examples: [
    {
      title: 'Phân kỳ giảm: giá đỉnh cao hơn, CVD đỉnh thấp hơn',
      desc: 'Lực mua chủ động suy yếu ở đỉnh mới.',
      chart: C(41, 100, [ { to: 103, n: 5, d: 0.35 }, { to: 104.2, n: 2, d: 0.3, mark: 'H1' }, { to: 102.6, n: 3, d: -0.3 }, { to: 104.8, n: 4, d: [0.12, 0.05, -0.02, -0.05], mark: 'H2' }, { to: 102, n: 4, d: -0.35 } ],
        [ { type: 'seg', x1: 'H1', y1: 'H1.h', x2: 'H2', y2: 'H2.h', color: 'red', label: 'Giá: đỉnh cao hơn' }, { type: 'cseg', x1: 'H1', x2: 'H2', color: 'red', label: 'CVD: đỉnh thấp hơn' } ], { panel: 'cvd', height: 380 }),
      legend: [['red', 'Phân kỳ giảm'], ['purple', 'Đường CVD']],
      steps: [
        'Đỉnh H1: giá và CVD cùng lên.',
        'Đỉnh H2: giá cao hơn H1, nhưng CVD thấp hơn.',
        'Người mua chủ động không còn mạnh như trước.',
        'Giá giảm mạnh sau đó.'
      ]
    },
    {
      title: 'Phân kỳ tăng: giá đáy thấp hơn, CVD đáy cao hơn',
      desc: 'Bán chủ động cạn dần.',
      chart: C(42, 105, [ { to: 102, n: 5, d: -0.35 }, { to: 101, n: 2, d: -0.3, mark: 'L1' }, { to: 102.6, n: 3, d: 0.3 }, { to: 100.4, n: 4, d: [-0.1, -0.05, 0.02, 0.05], mark: 'L2' }, { to: 103.2, n: 4, d: 0.35 } ],
        [ { type: 'seg', x1: 'L1', y1: 'L1.l', x2: 'L2', y2: 'L2.l', color: 'green', label: 'Giá: đáy thấp hơn', dy: 22 }, { type: 'cseg', x1: 'L1', x2: 'L2', color: 'green', label: 'CVD: đáy cao hơn', dy: 30 } ], { panel: 'cvd', height: 380 }),
      legend: [['green', 'Phân kỳ tăng']],
      steps: [
        'Đáy L1: giá và CVD cùng xuống.',
        'Đáy L2: giá thấp hơn, nhưng CVD cao hơn.',
        'Người bán chủ động yếu đi ở đáy mới.',
        'Giá đảo chiều tăng.'
      ]
    },
    {
      title: 'Nến tăng nhưng delta âm tại hỗ trợ: hấp thụ',
      desc: 'Bán chủ động nhiều, giá vẫn đóng cửa cao hơn.',
      chart: FP(43, [ K(101.00, 101.25, 100.25, 100.50, { d: -0.3 }), K(100.50, 100.75, 99.75, 100.00, { d: -0.35 }),
        K(100.00, 100.75, 99.75, 100.50, { rows: [[40, 25], [62, 44], [120, 60], [150, 70], [30, 30]], mark: 'A' }), K(100.50, 101.25, 100.25, 101.00, { d: 0.3 }) ],
        [ COL('A', 'Nến tăng, delta âm', 'green', true), LN(99.75, 'Hỗ trợ', 'gray', { edge: 'bottom' }) ]),
      legend: [['green', 'Người mua bị động hấp thụ']],
      steps: [
        'Nến được khoanh tăng từ 100.00 lên 100.50.',
        'Nhưng Bid (bán chủ động) lớn hơn Ask ở mọi mức. Delta = −173.',
        'Người bán chủ động bán rất nhiều mà giá vẫn lên: có người mua bị động lớn đỡ giá.',
        'Nến sau tăng tiếp, người bán chủ động bị kẹt.'
      ]
    },
    {
      title: 'Delta cực trị ở cuối nhịp tăng',
      desc: 'Mọi người cùng mua một lúc, rồi giá không đi tiếp.',
      chart: C(44, 100, [ { to: 102.5, n: 5, d: 0.3 }, { big: 1.4, mark: 'X', d: 0.75, vol: 3 }, { to: 103.7, n: 2, d: 0.05 }, { to: 101.6, n: 4, d: -0.35 } ],
        [ B('X', 'Delta cực trị', 'orange'), DN('X', 'Rất lớn', 'orange') ], { panel: 'delta' }),
      legend: [['orange', 'Cao trào mua']],
      steps: [
        'Nến X có delta lớn gấp nhiều lần các nến trước: mua chủ động dồn dập.',
        'Nến sau không tạo đỉnh mới đáng kể.',
        'Những người mua ở nến X bị kẹt khi giá giảm.',
        'Delta cực trị không theo sau bởi kết quả là dấu hiệu cạn kiệt.'
      ]
    },
    {
      title: 'CVD xác nhận xu hướng',
      desc: 'Giá và CVD cùng chiều: không có lý do chống xu hướng.',
      chart: C(45, 100, [ { to: 102, n: 4, d: 0.3 }, { to: 101.2, n: 2, d: -0.15 }, { to: 103.4, n: 4, d: 0.3 }, { to: 102.6, n: 2, d: -0.15 }, { to: 105, n: 4, d: 0.3 } ], [], { panel: 'cvd' }),
      legend: [['purple', 'CVD đi cùng giá']],
      steps: [
        'Giá tạo đỉnh cao hơn, đáy cao hơn.',
        'CVD cũng tạo đỉnh cao hơn, đáy cao hơn.',
        'Mỗi nhịp điều chỉnh, CVD giảm ít: người bán chủ động yếu.',
        'Ưu tiên mua theo xu hướng, không tìm bán.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Tổng Ask 420, tổng Bid 510. Delta của nến?',
      options: ['+90', '−90', '930', '+510'], answer: 1,
      explain: 'Delta = 420 − 510 = −90.' },
    { level: 1, q: 'Delta của 4 nến lần lượt: +50, +30, −20, +40. CVD sau nến thứ 4?',
      options: ['+40', '+100', '+140', '+80'], answer: 1,
      explain: '50 + 30 − 20 + 40 = 100.' },
    { level: 1, q: 'Biểu đồ dưới thể hiện hiện tượng gì?',
      chart: C(51, 100, [ { to: 103, n: 5, d: 0.35 }, { to: 104.2, n: 2, d: 0.3, mark: 'H1' }, { to: 102.6, n: 3, d: -0.3 }, { to: 104.8, n: 4, d: [0.12, 0.05, -0.02, -0.05], mark: 'H2' } ],
        [ P('H1.h', 'H1', 'navy'), P('H2.h', 'H2', 'navy') ], { panel: 'cvd' }),
      options: ['Phân kỳ giảm', 'Phân kỳ tăng', 'CVD xác nhận xu hướng', 'Delta cực trị'], answer: 0,
      explain: 'Giá H2 cao hơn H1 nhưng CVD tại H2 thấp hơn.' },
    { level: 1, q: 'Biểu đồ dưới thể hiện hiện tượng gì?',
      chart: C(52, 105, [ { to: 102, n: 5, d: -0.35 }, { to: 101, n: 2, d: -0.3, mark: 'L1' }, { to: 102.6, n: 3, d: 0.3 }, { to: 100.4, n: 4, d: [-0.1, -0.05, 0.02, 0.05], mark: 'L2' } ],
        [ P('L1.l', 'L1', 'navy'), P('L2.l', 'L2', 'navy') ], { panel: 'cvd' }),
      options: ['Phân kỳ giảm', 'Phân kỳ tăng', 'CVD xác nhận xu hướng giảm', 'Không có gì'], answer: 1,
      explain: 'Giá L2 thấp hơn L1 nhưng CVD tại L2 cao hơn.' },
    { level: 1, q: 'Delta dương có nghĩa giá chắc chắn tăng?',
      options: ['Đúng', 'Sai: delta cho biết bên chủ động, bên bị động lớn vẫn có thể chặn giá', 'Đúng nếu là nến xanh', 'Chỉ đúng ở khung ngày'], answer: 1,
      explain: 'Bên chủ động có thể thua nếu gặp lệnh giới hạn đủ lớn.' },
    { level: 2, q: 'Nến được khoanh tăng nhưng delta âm, tại hỗ trợ. Cách hiểu?',
      chart: FP(53, [ K(101.00, 101.25, 100.25, 100.50, { d: -0.3 }), K(100.50, 100.75, 99.75, 100.00, { d: -0.35 }),
        K(100.00, 100.75, 99.75, 100.50, { rows: [[40, 25], [62, 44], [120, 60], [150, 70], [30, 30]], mark: 'A' }) ], [ COL('A', '?', 'navy', true) ]),
      options: ['Người bán thắng', 'Người mua bị động lớn hấp thụ lực bán chủ động', 'Lỗi dữ liệu', 'Xu hướng giảm mạnh'], answer: 1,
      explain: 'Bán chủ động nhiều nhưng giá vẫn lên: có bên mua bị động đỡ giá.' },
    { level: 2, q: 'Delta của nến được khoanh trong câu trên?',
      options: ['+173', '−173', '−95', '+571'], answer: 1,
      explain: 'Bid = 40 + 62 + 120 + 150 + 30 = 402. Ask = 25 + 44 + 60 + 70 + 30 = 229. Delta = 229 − 402 = −173.' },
    { level: 2, q: 'Nến giảm tại kháng cự nhưng delta dương lớn. Dấu hiệu gì?',
      options: ['Phe mua mạnh, sắp phá kháng cự', 'Người bán bị động lớn đang phân phối vào lực mua chủ động', 'Không ý nghĩa', 'Phân kỳ tăng'], answer: 1,
      explain: 'Mua chủ động nhiều mà giá vẫn giảm: có người bán giới hạn lớn đứng sau.' },
    { level: 2, q: 'Nến X có delta lớn bất thường, nến sau không đi tiếp và giảm. Ai đang bị kẹt?',
      chart: C(54, 100, [ { to: 102.5, n: 5, d: 0.3 }, { big: 1.4, mark: 'X', d: 0.75, vol: 3 }, { to: 103.7, n: 2, d: 0.05 }, { to: 101.6, n: 4, d: -0.35 } ], [ B('X', 'X', 'navy') ], { panel: 'delta' }),
      options: ['Người bán ở nến X', 'Người mua chủ động ở nến X', 'Không ai', 'Người mua ở đáy nhịp'], answer: 1,
      explain: 'Rất nhiều người mua ở X. Giá giảm khiến họ lỗ và phải thoát lệnh.' },
    { level: 2, q: 'Giá và CVD cùng tạo đỉnh cao hơn, đáy cao hơn. Nên làm gì?',
      chart: C(55, 100, [ { to: 102, n: 4, d: 0.3 }, { to: 101.2, n: 2, d: -0.15 }, { to: 103.4, n: 4, d: 0.3 }, { to: 102.6, n: 2, d: -0.15 }, { to: 105, n: 4, d: 0.3 } ], [], { panel: 'cvd' }),
      options: ['Tìm bán vì giá đã cao', 'Ưu tiên mua theo xu hướng', 'Đứng ngoài', 'Bán khi CVD tăng'], answer: 1,
      explain: 'Dòng lệnh xác nhận xu hướng tăng, không có dấu hiệu suy yếu.' },
    { level: 2, q: 'Phân kỳ CVD xuất hiện giữa xu hướng tăng mạnh, không ở vùng giá quan trọng. Xử lý?',
      options: ['Bán ngay', 'Ghi nhận nhưng chưa hành động; chỉ dùng tại vùng giá quan trọng và có xác nhận', 'Mua gấp đôi', 'Bỏ CVD'], answer: 1,
      explain: 'Trong xu hướng mạnh, phân kỳ có thể xuất hiện nhiều lần mà giá vẫn đi tiếp.' },
    { level: 3, q: 'Giá tạo đỉnh mới nhưng CVD đi xuống. Một giải thích hợp lý cho việc giá vẫn lên?',
      options: ['Người mua mới rất mạnh', 'Giá được đẩy lên bởi người bán đang cắt lỗ hoặc thiếu người bán, không phải người mua mới', 'Lỗi dữ liệu', 'Ngân hàng trung ương can thiệp'], answer: 1,
      explain: 'Khi thiếu người bán bị động, giá trôi lên dễ dàng dù mua chủ động ít.' },
    { level: 3, q: 'Phân kỳ tăng tại hỗ trợ ngày. Bước tiếp theo hợp lý?',
      chart: C(56, 105, [ { to: 102, n: 5, d: -0.35 }, { to: 101, n: 2, d: -0.3, mark: 'L1' }, { to: 102.6, n: 3, d: 0.3, mark: 'H' }, { to: 100.4, n: 4, d: [-0.1, -0.05, 0.02, 0.05], mark: 'L2' } ],
        [ L('L1', 'end', 101, 'Hỗ trợ ngày', 'gray', 'left', true) ], { panel: 'cvd' }),
      options: ['Mua ngay toàn bộ', 'Chờ giá phá đỉnh nhỏ gần nhất để xác nhận rồi mua, SL dưới đáy L2', 'Bán theo xu hướng', 'Đặt SL trên đỉnh H'], answer: 1,
      explain: 'Phân kỳ là cảnh báo. Cấu trúc xác nhận giúp tránh bắt dao rơi.' },
    { level: 3, q: 'Lệnh mua sau phân kỳ tăng: entry 101.2, SL 100.2 (dưới đáy L2), TP 103.2. R:R?',
      options: ['1:1', '1:2', '1:3', '1:0.5'], answer: 1,
      explain: 'Rủi ro 1.0, lợi nhuận 2.0.' },
    { level: 3, q: 'Câu nào đúng về CVD?',
      options: ['CVD luôn dẫn trước giá', 'CVD cho biết bên chủ động chiếm ưu thế theo thời gian; giá trị nằm ở so sánh với giá', 'CVD thay thế hoàn toàn biểu đồ giá', 'CVD dương nghĩa là phải mua'], answer: 1,
      explain: 'CVD là công cụ so sánh, không phải tín hiệu độc lập.' }
  ]
}
  ]);
})();
