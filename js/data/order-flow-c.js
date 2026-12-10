/* ==========================================================
   KHÓA HỌC ORDER FLOW – FOOTPRINT CHART  |  Phần C: Bài 7 – 8
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
(function () {
  const FP = (seed, bars, ann, o) => Object.assign({ kind: 'footprint', seed, tick: 0.25, bars, ann: ann || [] }, o || {});
  const K = (o, h, l, c, x) => Object.assign({ o, h, l, c }, x || {});
  const CELL = (x, y, y2, label, color, labelPos) => ({ type: 'cell', x, y, y2, label, color: color || 'navy', labelPos });
  const COL = (x, label, color, below, x2) => ({ type: 'col', x, x2, label, color: color || 'navy', below });
  const LN = (y, label, color, o) => Object.assign({ type: 'line', y, label, color: color || 'navy' }, o || {});
  const C = (seed, start, seq, ann, o) => Object.assign({ seed, start, height: 340, seq, ann: ann || [] }, o || {});
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const L = (x1, x2, y, label, color, labelPos, below, dash) => ({ type: 'line', x1, x2, y, label, color: color || 'navy', labelPos: labelPos || 'right', below, dash });
  const Z = (x1, x2, y1, y2, label, color, labelPos) => ({ type: 'zone', x1, x2, y1, y2, label, color: color || 'blue', labelPos: labelPos || 'left' });
  const VB = (x1, x2, label, color) => ({ type: 'vband', x1, x2, label, color: color || 'gray' });

  /* ---------- Hình dạng profile ---------- */
  const SH_D = [ { to: 101.5, n: 3 }, { to: 100.2, n: 3 }, { to: 101.2, n: 3 }, { to: 100.5, n: 3 }, { to: 101.6, n: 3 }, { to: 100.8, n: 3 }, { to: 101, n: 2 } ];
  const SH_P = [ { to: 100.4, n: 2, vol: 0.6 }, { to: 103.2, n: 4, vol: 0.7 }, { to: 102.4, n: 3, vol: 1.6 }, { to: 103.4, n: 3, vol: 1.8 }, { to: 102.6, n: 3, vol: 1.8 }, { to: 103.1, n: 3, vol: 1.6 } ];
  const SH_B = [ { to: 103.6, n: 2, vol: 0.6 }, { to: 100.8, n: 4, vol: 0.7 }, { to: 101.6, n: 3, vol: 1.6 }, { to: 100.6, n: 3, vol: 1.8 }, { to: 101.4, n: 3, vol: 1.8 }, { to: 100.9, n: 3, vol: 1.6 } ];
  const SH_DD = [ { to: 100.9, n: 3, vol: 1.4 }, { to: 100.2, n: 3, vol: 1.4 }, { to: 100.8, n: 2, vol: 1.4 }, { to: 103.2, n: 3, vol: 0.5, mark: 'J' }, { to: 103.9, n: 3, vol: 1.4 }, { to: 103.1, n: 3, vol: 1.4 }, { to: 103.7, n: 2, vol: 1.4 } ];

  /* ---------- Bài 8: phiên hôm trước & hôm nay ---------- */
  // VAH 102, VAL 100, POC 101 (phiên trước, vẽ bằng đường)
  const PREV = (x2) => [ L(0, x2, 102, 'VAH hôm qua', 'blue', 'left', false, true), L(0, x2, 101, 'POC hôm qua', 'orange', 'left', false, true), L(0, x2, 100, 'VAL hôm qua', 'blue', 'left', true, true) ];
  const RULE80 = [ { to: 99.2, n: 3, mark: 'O' }, { to: 99.6, n: 2 }, { to: 100.4, n: 2, mark: 'IN' }, { to: 100.2, n: 2, mark: 'H1' }, { to: 101, n: 3 }, { to: 102, n: 4, mark: 'T' } ];
  const INIT_UP = [ { to: 101.6, n: 3 }, { to: 102.4, n: 3, mark: 'BO', vol: 1.8 }, { to: 102.1, n: 2, mark: 'RT', vol: 0.8 }, { to: 103.6, n: 4, vol: 1.6 } ];
  const RESP_DN = [ { to: 101.6, n: 3 }, { to: 102.3, n: 2, mark: 'UP', vol: 0.7 }, { to: 101.8, n: 2, mark: 'RJ', vol: 1.6 }, { to: 100.6, n: 5, vol: 1.3 } ];

  window.TT_LESSONS['order-flow'] = (window.TT_LESSONS['order-flow'] || []).concat([

/* ======================================================
   BÀI 7 — VOLUME PROFILE
   ====================================================== */
{
  id: 'l7',
  level: 2,
  duration: '35 phút',
  title: 'Volume Profile: POC, Value Area, HVN & LVN',
  summary: 'Khối lượng phân bố theo mức giá trong một phiên: giá "công bằng" ở đâu, vùng nào giá đi nhanh, hình dạng profile kể câu chuyện gì.',
  goals: 'Xác định POC, VAH, VAL; phân biệt HVN và LVN; đọc các hình dạng D, P, b, phân phối kép; dùng naked POC làm mục tiêu.',
  theory: `
    <h2>1. Volume Profile là gì?</h2>
    <p>Footprint cho biết khối lượng theo mức giá <b>trong một nến</b>. <b>Volume Profile</b> gộp khối lượng theo mức giá trong <b>một khoảng thời gian</b> (một phiên, một tuần, một nhịp giá) và vẽ thành biểu đồ ngang.</p>

    <h2>2. Các mức quan trọng</h2>
    <div class="def">
      <div>POC (Point of Control)</div>
      <div>Mức giá giao dịch nhiều nhất. Nơi hai bên đồng ý nhiều nhất về giá trị: "giá công bằng" của phiên.</div>
      <div>Value Area (VA)</div>
      <div>Vùng chứa khoảng <b>70%</b> khối lượng phiên, mở rộng dần từ POC. Biên trên là <b>VAH</b>, biên dưới là <b>VAL</b>.</div>
      <div>HVN (High Volume Node)</div>
      <div>Vùng khối lượng cao: thị trường chấp nhận, giá thường chậm lại, đi ngang.</div>
      <div>LVN (Low Volume Node)</div>
      <div>Vùng khối lượng thấp: thị trường từ chối, giá thường đi nhanh qua. LVN hay đóng vai trò hỗ trợ/kháng cự khi giá quay lại.</div>
    </div>

    <h2>3. Hình dạng profile</h2>
    <div class="table-wrap"><table>
      <tr><th>Hình dạng</th><th>Mô tả</th><th>Câu chuyện</th></tr>
      <tr><td><b>D</b></td><td>Phình ở giữa, cân đối</td><td>Thị trường cân bằng, hai bên đồng thuận. Biên VA là nơi giao dịch đảo chiều.</td></tr>
      <tr><td><b>P</b></td><td>Thân mảnh ở dưới, phình ở trên</td><td>Tăng nhanh rồi tích lũy ở giá cao. Thường do người bán khống mua lại (short covering) hoặc người mua mới chấp nhận giá cao.</td></tr>
      <tr><td><b>b</b></td><td>Thân mảnh ở trên, phình ở dưới</td><td>Giảm nhanh rồi tích lũy ở giá thấp. Thường do người mua thoát vị thế (long liquidation).</td></tr>
      <tr><td><b>Phân phối kép</b></td><td>Hai vùng phình, giữa là LVN</td><td>Giá chuyển từ vùng giá trị này sang vùng giá trị khác. LVN ở giữa là ranh giới.</td></tr>
    </table></div>

    <h2>4. Naked POC</h2>
    <p>POC của một phiên trước mà giá <b>chưa quay lại chạm</b> gọi là <b>naked POC</b> (hay virgin POC). Đây là vùng giá trị cũ chưa được kiểm tra, thường hút giá như một nam châm. Dùng làm mục tiêu chốt lời.</p>

    <div class="callout">
      <b class="c-title">Liên hệ với các khóa trước</b>
      <p>LVN tương tự vùng giá đi nhanh (FVG, displacement) trong ICT. HVN tương tự vùng đi ngang tích lũy/phân phối trong Wyckoff. Profile giúp định lượng những vùng đó bằng khối lượng thật.</p>
    </div>

    <h2>5. Các loại profile</h2>
    <ul>
      <li><b>Session profile</b>: theo từng phiên/ngày. Phổ biến nhất cho intraday.</li>
      <li><b>Composite profile</b>: gộp nhiều ngày/tuần, tìm vùng giá trị dài hạn.</li>
      <li><b>Range profile</b>: tự chọn một đoạn (ví dụ một nhịp tăng) để tìm POC của nhịp.</li>
    </ul>
  `,
  practice: `
    <h2>Chuẩn bị bản đồ trước phiên</h2>
    <ol class="steps">
      <li>Đánh dấu VAH, VAL, POC của phiên hôm trước.</li>
      <li>Đánh dấu các naked POC gần giá hiện tại.</li>
      <li>Đánh dấu LVN rõ rệt trên composite profile vài ngày gần nhất.</li>
      <li>Xác định hình dạng profile hôm trước để đoán tâm lý: cân bằng (D) hay một bên vừa thắng (P, b).</li>
    </ol>
    <h2>Quy tắc sử dụng</h2>
    <ul>
      <li>Trong ngày cân bằng: bán gần VAH, mua gần VAL, mục tiêu POC.</li>
      <li>Giá đi tới LVN: kỳ vọng giá đi nhanh qua hoặc bật mạnh, ít khi đi ngang lâu.</li>
      <li>Giá đi vào HVN: kỳ vọng chậm lại, chốt một phần lệnh.</li>
      <li>Naked POC là mục tiêu chốt lời ưu tiên.</li>
    </ul>
    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Đã có VAH, VAL, POC hôm trước trên biểu đồ.</li>
      <li>Đã đánh dấu naked POC và LVN.</li>
      <li>Biết hôm trước là ngày cân bằng hay ngày xu hướng.</li>
    </ul>
  `,
  examples: [
    {
      title: 'Giải phẫu một profile cân bằng (dạng D)',
      desc: 'POC ở giữa, Value Area chứa 70% khối lượng.',
      chart: C(701, 100, SH_D, [], { profile: {}, height: 360 }),
      legend: [['orange', 'POC'], ['blue', 'Value Area (70%)'], ['gray', 'Ngoài Value Area']],
      steps: [
        'Giá dao động qua lại trong biên 100.2 – 101.6.',
        'Khối lượng dồn ở giữa: POC ≈ 101.0.',
        'Value Area từ VAL ≈ 100.6 đến VAH ≈ 101.6.',
        'Ngày cân bằng: hai đầu VA là nơi giá thường đảo chiều.'
      ]
    },
    {
      title: 'Profile dạng P: tăng nhanh rồi tích lũy ở trên',
      desc: 'Phần dưới mảnh, phần trên phình.',
      chart: C(702, 100, SH_P, [ B(2, 'Tăng nhanh, ít khối lượng', 'green', true, 5) ], { profile: {}, height: 360 }),
      legend: [['orange', 'POC ở phần trên']],
      steps: [
        'Giá tăng rất nhanh từ 100.4 lên 103.2 với khối lượng thấp.',
        'Sau đó đi ngang ở 102.4 – 103.4 với khối lượng lớn.',
        'POC nằm ở phần trên: thị trường chấp nhận giá cao.',
        'Phần thân mảnh bên dưới là LVN: nếu giá quay lại, thường đi nhanh qua hoặc bật lên.'
      ]
    },
    {
      title: 'Profile dạng b: giảm nhanh rồi tích lũy ở dưới',
      desc: 'Thường là người mua thoát vị thế.',
      chart: C(703, 104, SH_B, [ B(2, 'Giảm nhanh', 'red', false, 5) ], { profile: {}, height: 360 }),
      legend: [['orange', 'POC ở phần dưới']],
      steps: [
        'Giá giảm nhanh từ 103.6 về 100.8.',
        'Đi ngang ở vùng thấp với khối lượng lớn: POC ≈ 101.2.',
        'Profile dạng b. Phần thân mảnh phía trên là LVN, kháng cự khi giá hồi lên.'
      ]
    },
    {
      title: 'Phân phối kép và LVN ở giữa',
      desc: 'Hai vùng giá trị, ranh giới là vùng khối lượng thấp.',
      chart: C(704, 100, SH_DD, [ Z(0, 'end', 101.2, 102.8, 'LVN', 'orange', 'left'), Z(0, 'end', 100.2, 100.9, 'HVN dưới', 'blue', 'left'), Z(0, 'end', 103.1, 103.9, 'HVN trên', 'blue', 'left') ], { profile: { lines: false }, height: 380 }),
      legend: [['blue', 'Vùng giá trị (HVN)'], ['orange', 'Vùng từ chối (LVN)']],
      steps: [
        'Nửa đầu phiên: giá cân bằng ở 100.2 – 100.9.',
        'Giá đi rất nhanh qua 101.2 – 102.8 với khối lượng thấp.',
        'Nửa sau phiên: cân bằng mới ở 103.1 – 103.9.',
        'LVN ở giữa là ranh giới. Nếu giá quay lại, LVN thường là hỗ trợ đầu tiên.'
      ]
    },
    {
      title: 'Naked POC hút giá',
      desc: 'POC phiên trước chưa được kiểm tra là mục tiêu.',
      chart: C(705, 100, SH_D.concat([ { to: 102.6, n: 4, mark: 'S2' }, { to: 103.4, n: 4 }, { to: 102.4, n: 3 }, { to: 101.1, n: 4, mark: 'HIT' } ]),
        [ VB(0, 19, 'Phiên trước'), VB(20, 'end', 'Phiên này', 'navy'), P('HIT.l', 'Chạm naked POC', 'orange', 'below') ], { profile: { x2: 19, labels: 'name' }, height: 380 }),
      legend: [['orange', 'POC phiên trước']],
      steps: [
        'Phiên trước cân bằng, POC ≈ 101.0.',
        'Phiên này mở cửa và tăng lên 103.4, không chạm POC cũ: đó là naked POC.',
        'Khi giá giảm, naked POC là mục tiêu tự nhiên.',
        'Giá giảm về đúng vùng POC cũ rồi chậm lại.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'POC của một phiên là gì?',
      options: ['Giá đóng cửa phiên', 'Mức giá có khối lượng giao dịch lớn nhất trong phiên', 'Giá cao nhất phiên', 'Mức giá có delta lớn nhất'], answer: 1,
      explain: 'POC là mức giá được giao dịch nhiều nhất.' },
    { level: 1, q: 'Value Area thường chứa bao nhiêu phần trăm khối lượng phiên?',
      options: ['50%', '70%', '90%', '100%'], answer: 1,
      explain: 'Theo quy ước, Value Area chứa khoảng 70% khối lượng.' },
    { level: 1, q: 'Profile dưới đây có hình dạng gì?',
      chart: C(711, 100, SH_P, [], { profile: { lines: false } }),
      options: ['D', 'P', 'b', 'Phân phối kép'], answer: 1,
      explain: 'Phần dưới mảnh, khối lượng dồn ở phần trên.' },
    { level: 1, q: 'Profile dưới đây có hình dạng gì?',
      chart: C(712, 104, SH_B, [], { profile: { lines: false } }),
      options: ['D', 'P', 'b', 'Phân phối kép'], answer: 2,
      explain: 'Phần trên mảnh, khối lượng dồn ở phần dưới.' },
    { level: 1, q: 'Profile dưới đây có hình dạng gì?',
      chart: C(713, 100, SH_D, [], { profile: { lines: false } }),
      options: ['D: cân bằng', 'P', 'b', 'Phân phối kép'], answer: 0,
      explain: 'Khối lượng phình ở giữa, cân đối.' },
    { level: 2, q: 'Vùng được đánh dấu có đặc điểm gì?',
      chart: C(714, 100, SH_DD, [ Z(0, 'end', 101.2, 102.8, '?', 'navy', 'left') ], { profile: { lines: false } }),
      options: ['HVN: giá thường đi ngang', 'LVN: giá thường đi nhanh qua, hay thành hỗ trợ/kháng cự', 'POC', 'Value Area'], answer: 1,
      explain: 'Khối lượng thấp: thị trường từ chối vùng giá này.' },
    { level: 2, q: 'Naked POC là gì?',
      options: ['POC của phiên hiện tại', 'POC phiên trước mà giá chưa quay lại chạm', 'POC có khối lượng bằng 0', 'POC của một nến'], answer: 1,
      explain: 'Vùng giá trị cũ chưa được kiểm tra, thường hút giá.' },
    { level: 2, q: 'Ngày cân bằng (profile dạng D). Chiến lược phù hợp?',
      options: ['Mua phá vỡ VAH', 'Bán gần VAH, mua gần VAL, mục tiêu POC', 'Chỉ giao dịch ở POC', 'Đứng ngoài'], answer: 1,
      explain: 'Ngày cân bằng: giá dao động giữa hai biên VA.' },
    { level: 2, q: 'Profile dạng P thường gợi ý điều gì?',
      options: ['Người mua thoát vị thế', 'Tăng nhanh do short covering hoặc người mua mới, rồi chấp nhận giá cao', 'Thị trường cân bằng hoàn toàn', 'Không có ý nghĩa'], answer: 1,
      explain: 'Phần mảnh là nhịp tăng nhanh, phần phình là tích lũy ở giá cao.' },
    { level: 2, q: 'Giá đi vào HVN. Kỳ vọng hợp lý?',
      options: ['Giá đi rất nhanh qua', 'Giá chậm lại, đi ngang; cân nhắc chốt một phần lệnh', 'Giá đảo chiều ngay lập tức', 'Khối lượng bằng 0'], answer: 1,
      explain: 'HVN là vùng chấp nhận, giá thường dừng lại lâu hơn.' },
    { level: 2, q: 'Đang giữ lệnh bán. Phía dưới có một naked POC. Dùng nó thế nào?',
      chart: C(715, 100, SH_D.concat([ { to: 102.6, n: 4 }, { to: 103.4, n: 4, mark: 'NOW' } ]), [ VB(0, 19, 'Phiên trước'), P('NOW.h', 'Bán ở đây', 'red') ], { profile: { x2: 19, labels: 'name' } }),
      options: ['Đặt SL tại đó', 'Làm mục tiêu chốt lời', 'Vào thêm lệnh bán tại đó', 'Bỏ qua'], answer: 1,
      explain: 'Naked POC hút giá, là mục tiêu tự nhiên.' },
    { level: 3, q: 'Với profile phân phối kép, giá quay lại từ vùng trên xuống LVN. Kịch bản nào hợp lý nhất?',
      chart: C(716, 100, SH_DD.concat([ { to: 102.6, n: 3, mark: 'BACK' } ]), [ Z(0, 'end', 101.2, 102.8, 'LVN', 'orange', 'left') ], { profile: { lines: false } }),
      options: ['Giá đi ngang rất lâu ở LVN', 'Giá bật lên từ LVN, hoặc nếu phá thì đi nhanh xuống HVN dưới', 'Giá đứng yên', 'Không thể đoán'], answer: 1,
      explain: 'LVN ít khi giữ giá lâu: hoặc từ chối mạnh, hoặc giá đi nhanh qua.' },
    { level: 3, q: 'Vì sao Value Area được mở rộng dần từ POC thay vì lấy 70% ở giữa biên phiên?',
      options: ['Để tính nhanh hơn', 'Vì giá trị tập trung quanh nơi giao dịch nhiều nhất, không nhất thiết ở giữa biên giá', 'Vì POC luôn ở giữa', 'Không có lý do'], answer: 1,
      explain: 'Profile P hay b có POC lệch về một phía. VA đi theo khối lượng, không theo biên giá.' },
    { level: 3, q: 'Profile hôm trước dạng b. Hôm nay giá mở cửa và hồi lên phần thân mảnh phía trên. Đánh giá?',
      options: ['Vùng hỗ trợ mạnh', 'Vùng LVN, thường là kháng cự cho nhịp hồi', 'POC mới', 'Không liên quan'], answer: 1,
      explain: 'Phần thân mảnh là nơi giá bị từ chối khi giảm nhanh, thường cản nhịp hồi.' },
    { level: 3, q: 'Composite profile khác session profile thế nào?',
      options: ['Composite gộp nhiều phiên để tìm vùng giá trị dài hạn', 'Composite chỉ dùng cho một nến', 'Hai loại giống nhau', 'Composite không có POC'], answer: 0,
      explain: 'Composite giúp tìm HVN/LVN quan trọng trên khung thời gian lớn hơn.' }
  ]
},

/* ======================================================
   BÀI 8 — BỐI CẢNH: VALUE AREA, INITIATIVE & RESPONSIVE
   ====================================================== */
{
  id: 'l8',
  level: 3,
  duration: '35 phút',
  title: 'Bối cảnh: Value Area, chấp nhận & từ chối, Initiative vs Responsive',
  summary: 'Đặt tín hiệu footprint vào bối cảnh: giá đang ở trong hay ngoài vùng giá trị, ai đang hành động và có được thị trường chấp nhận không.',
  goals: 'Áp dụng quy tắc 80%, phân biệt chấp nhận và từ chối, phân biệt hoạt động chủ động (initiative) và phản ứng (responsive), kết hợp footprint tại biên Value Area.',
  theory: `
    <h2>1. Mở cửa so với Value Area hôm trước</h2>
    <div class="table-wrap"><table>
      <tr><th>Vị trí mở cửa</th><th>Ý nghĩa</th><th>Kịch bản thường gặp</th></tr>
      <tr><td>Trong VA hôm trước</td><td>Thị trường vẫn đồng thuận với giá trị cũ</td><td>Ngày cân bằng, giao dịch giữa VAH và VAL</td></tr>
      <tr><td>Ngoài VA, trong biên hôm trước</td><td>Đang thử giá trị mới</td><td>Hoặc quay lại VA, hoặc tiếp tục rời đi</td></tr>
      <tr><td>Ngoài biên hôm trước (gap)</td><td>Mất cân bằng mạnh</td><td>Khả năng ngày xu hướng cao</td></tr>
    </table></div>

    <h2>2. Quy tắc 80%</h2>
    <p>Nếu giá <b>mở cửa ngoài</b> Value Area hôm trước, sau đó <b>quay vào trong</b> VA và <b>được chấp nhận</b> (giữ được trong VA khoảng hai nến 30 phút), thì có xác suất cao giá sẽ đi qua toàn bộ VA tới biên đối diện. Tên gọi "80%" mang tính truyền thống, không phải tỉ lệ chính xác.</p>

    <h2>3. Chấp nhận và từ chối</h2>
    <div class="def">
      <div>Chấp nhận (Acceptance)</div>
      <div>Giá ở lại một vùng mới đủ lâu và tạo khối lượng ở đó. Vùng mới đang trở thành giá trị.</div>
      <div>Từ chối (Rejection)</div>
      <div>Giá chạm vùng mới rồi rời đi nhanh, để lại râu nến dài và khối lượng thấp. Thị trường không đồng ý với mức giá đó.</div>
    </div>

    <h2>4. Initiative và Responsive</h2>
    <div class="def">
      <div>Initiative (chủ động khởi xướng)</div>
      <div>Mua <b>trên</b> VAH hoặc bán <b>dưới</b> VAL: hành động ngoài vùng giá trị, chấp nhận trả giá "đắt" (hoặc bán "rẻ") vì tin giá trị đang dịch chuyển. Là dấu hiệu của xu hướng.</div>
      <div>Responsive (phản ứng)</div>
      <div>Bán <b>trên</b> VAH hoặc mua <b>dưới</b> VAL: phản ứng lại giá lệch khỏi giá trị, kéo giá về vùng cân bằng. Là dấu hiệu của thị trường cân bằng.</div>
    </div>

    <div class="callout">
      <b class="c-title">Ghép với footprint</b>
      <p>Giá vượt VAH kèm <b>stacked ask imbalance</b> và giữ được trên VAH: initiative buying, có thể là ngày xu hướng. Giá vượt VAH nhưng gặp <b>hấp thụ</b> hoặc <b>bẫy phá vỡ</b>: responsive selling, giá dễ quay lại POC.</p>
    </div>

    <h2>5. Thứ bậc bối cảnh</h2>
    <ol class="steps">
      <li><b>Khung lớn</b>: xu hướng ngày/tuần, vùng cung cầu lớn.</li>
      <li><b>Bản đồ giá trị</b>: VAH, VAL, POC hôm trước, naked POC, LVN.</li>
      <li><b>Hành vi tại vùng</b>: chấp nhận hay từ chối, initiative hay responsive.</li>
      <li><b>Footprint</b>: tín hiệu cụ thể để vào lệnh (imbalance, hấp thụ, cạn kiệt, bẫy).</li>
    </ol>
  `,
  practice: `
    <h2>Quy trình trong phiên</h2>
    <ol class="steps">
      <li>Trước phiên: vẽ VAH, VAL, POC hôm trước. Ghi nhận giá mở cửa nằm ở đâu.</li>
      <li>Đầu phiên: quan sát giá chấp nhận hay từ chối vùng mở cửa.</li>
      <li>Tại biên VA: dùng footprint để phân biệt initiative (đi tiếp) và responsive (quay lại).</li>
      <li>Vào lệnh theo phe đang thắng tại biên. SL ngoài cực trị tín hiệu footprint.</li>
      <li>Mục tiêu: POC (lệnh responsive) hoặc biên VA đối diện, naked POC, LVN tiếp theo (lệnh initiative).</li>
    </ol>
    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Biết giá đang ở trong hay ngoài VA hôm trước.</li>
      <li>Đã xác định chấp nhận hay từ chối.</li>
      <li>Tín hiệu footprint đúng chiều với phe đang thắng.</li>
      <li>Mục tiêu phù hợp với loại giao dịch.</li>
    </ul>
  `,
  examples: [
    {
      title: 'Quy tắc 80%: mở ngoài VA, quay vào và được chấp nhận',
      desc: 'Giá đi qua toàn bộ Value Area.',
      chart: C(801, 99, RULE80, PREV('end').concat([ P('O.l', 'Mở dưới VAL', 'gray', 'below'), B('IN', 'Quay vào VA', 'green', true, 'H1'), P('T.h', 'Tới VAH', 'green') ]), { height: 380 }),
      legend: [['blue', 'Value Area hôm trước'], ['green', 'Chấp nhận trong VA']],
      steps: [
        'Giá mở cửa dưới VAL hôm trước (100.0).',
        'Giá quay lại trên VAL và giữ được trong VA qua nhiều nến.',
        'Chấp nhận trong VA: kỳ vọng giá đi qua POC tới VAH.',
        'Mua sau khi được chấp nhận, mục tiêu VAH 102.0.'
      ]
    },
    {
      title: 'Initiative buying: vượt VAH và được chấp nhận',
      desc: 'Người mua sẵn sàng trả giá cao hơn giá trị cũ.',
      chart: C(802, 100.6, INIT_UP, PREV('end').concat([ B('BO', 'Vượt VAH, vol lớn', 'green', false), P('RT.l', 'Giữ trên VAH', 'green', 'below') ]), { height: 380, volume: true }),
      legend: [['green', 'Initiative buying']],
      steps: [
        'Giá vượt VAH 102.0 với khối lượng tăng.',
        'Nhịp hồi về VAH có khối lượng thấp và giữ trên VAH.',
        'Giá trị đang dịch chuyển lên: không bán ngược.',
        'Mua tại lần kiểm tra VAH, mục tiêu naked POC hoặc LVN phía trên.'
      ]
    },
    {
      title: 'Responsive selling: vượt VAH bị từ chối',
      desc: 'Giá vượt VAH nhưng không được chấp nhận.',
      chart: C(803, 100.6, RESP_DN, PREV('end').concat([ P('UP.h', 'Vượt VAH, vol thấp', 'orange'), B('RJ', 'Từ chối', 'red', true), P('end.l', 'Về POC và hơn', 'red', 'below') ]), { height: 380, volume: true }),
      legend: [['red', 'Responsive selling']],
      steps: [
        'Giá vượt VAH với khối lượng thấp.',
        'Ngay sau đó, khối lượng bán tăng và giá quay lại dưới VAH.',
        'Thị trường từ chối mức giá cao: người bán phản ứng.',
        'Bán khi giá quay lại dưới VAH, mục tiêu POC 101.0.'
      ]
    },
    {
      title: 'Footprint tại VAH: hấp thụ báo hiệu responsive selling',
      desc: 'Tín hiệu cụ thể tại biên giá trị.',
      chart: FP(804, [ K(101.25, 101.75, 101.00, 101.50, { d: 0.3 }), K(101.50, 102.25, 101.25, 102.00, { d: 0.25 }),
        K(102.00, 102.50, 101.75, 102.25, { rows: [[60, 230], [40, 150], [30, 70], [20, 26]], mark: 'A' }), K(102.25, 102.25, 101.25, 101.50, { d: -0.4 }), K(101.50, 101.75, 100.75, 101.00, { d: -0.3 }) ],
        [ LN(102.00, 'VAH', 'blue', { edge: 'top' }), CELL('A', 102.50, undefined, 'Ask 230 ở đỉnh', 'red', 'above') ]),
      legend: [['blue', 'VAH hôm trước'], ['red', 'Hấp thụ ở đỉnh']],
      steps: [
        'Giá vượt VAH 102.00.',
        'Nến A: Ask 230 ở mức cao nhất 102.50, giá không đi tiếp.',
        'Người bán bị động hấp thụ lực mua ngoài vùng giá trị.',
        'Nến sau giảm mạnh về trong VA: responsive selling được xác nhận.'
      ]
    },
    {
      title: 'Footprint tại VAH: stacked imbalance báo hiệu initiative buying',
      desc: 'Phá vỡ có người mua chủ động thật.',
      chart: FP(805, [ K(101.25, 101.75, 101.00, 101.50, { d: 0.2 }), K(101.50, 102.00, 101.25, 101.75, { d: 0.1 }),
        K(101.75, 103.00, 101.50, 102.75, { rows: [[10, 24], [16, 60], [12, 88], [14, 76], [10, 54], [18, 36], [12, 10]], mark: 'S' }), K(102.75, 103.00, 102.25, 102.50, { d: -0.1 }), K(102.50, 103.50, 102.25, 103.25, { d: 0.35 }) ],
        [ LN(102.00, 'VAH', 'blue', { edge: 'top' }), CELL('S', 102.00, 102.75, 'Stacked ask imbalance', 'green', 'left') ]),
      legend: [['blue', 'VAH hôm trước'], ['green', 'Initiative buying']],
      steps: [
        'Nến S vượt VAH với chuỗi ask imbalance từ 102.00 đến 102.75.',
        'Nhịp hồi tiếp theo không xuyên vào vùng imbalance.',
        'Giá tiếp tục tăng: người mua chủ động khởi xướng xu hướng mới.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Mua trên VAH được gọi là hoạt động gì?',
      options: ['Responsive buying', 'Initiative buying', 'Hấp thụ', 'Long liquidation'], answer: 1,
      explain: 'Mua ngoài vùng giá trị, chấp nhận trả giá cao hơn: initiative.' },
    { level: 1, q: 'Mua dưới VAL được gọi là hoạt động gì?',
      options: ['Responsive buying', 'Initiative buying', 'Short covering', 'Cạn kiệt'], answer: 0,
      explain: 'Phản ứng lại giá rẻ hơn giá trị: responsive.' },
    { level: 1, q: 'Dấu hiệu nào cho thấy thị trường CHẤP NHẬN một vùng giá mới?',
      options: ['Râu nến dài, khối lượng thấp', 'Giá ở lại đủ lâu và tạo khối lượng ở vùng đó', 'Giá chạm rồi rời đi ngay', 'Delta bằng 0'], answer: 1,
      explain: 'Thời gian và khối lượng tại vùng mới là dấu hiệu chấp nhận.' },
    { level: 1, q: 'Giá mở cửa ở đâu trong biểu đồ dưới?',
      chart: C(811, 99, RULE80.slice(0, 1), PREV('end'), { height: 300 }),
      options: ['Trên VAH', 'Trong Value Area', 'Dưới VAL', 'Tại POC'], answer: 2,
      explain: 'Giá ở dưới VAL hôm trước (100.0).' },
    { level: 2, q: 'Giá mở dưới VAL, quay vào VA và giữ được trong VA. Theo quy tắc 80%, mục tiêu là đâu?',
      chart: C(812, 99, RULE80.slice(0, 4), PREV('end').concat([ B('IN', 'Giữ trong VA', 'green', true, 'H1') ]), { height: 340 }),
      options: ['VAL', 'VAH (biên đối diện)', 'Đáy mở cửa', 'Không có mục tiêu'], answer: 1,
      explain: 'Chấp nhận trong VA: giá có xu hướng đi qua toàn bộ VA.' },
    { level: 2, q: 'Giá vượt VAH với khối lượng lớn, nhịp hồi về VAH khối lượng thấp và giữ được. Kết luận?',
      chart: C(813, 100.6, INIT_UP, PREV('end'), { volume: true }),
      options: ['Responsive selling, bán ngay', 'Initiative buying, ưu tiên mua tại lần kiểm tra VAH', 'Ngày cân bằng', 'Không có tín hiệu'], answer: 1,
      explain: 'Giá trị đang dịch chuyển lên. Lần kiểm tra VAH là điểm mua.' },
    { level: 2, q: 'Giá vượt VAH với khối lượng thấp rồi quay xuống dưới VAH. Mục tiêu hợp lý cho lệnh bán?',
      chart: C(814, 100.6, RESP_DN.slice(0, 3), PREV('end'), { volume: true }),
      options: ['VAH', 'POC hôm trước 101.0', 'Đỉnh vừa tạo', 'Không đặt mục tiêu'], answer: 1,
      explain: 'Lệnh responsive thường nhắm về POC, vùng giá trị trung tâm.' },
    { level: 2, q: 'Nến A tại VAH có Ask 230 ở đỉnh, giá không đi tiếp. Đây là gì?',
      chart: FP(815, [ K(101.25, 101.75, 101.00, 101.50, { d: 0.3 }), K(101.50, 102.25, 101.25, 102.00, { d: 0.25 }),
        K(102.00, 102.50, 101.75, 102.25, { rows: [[60, 230], [40, 150], [30, 70], [20, 26]], mark: 'A' }) ], [ LN(102.00, 'VAH', 'blue', { edge: 'top' }), COL('A', 'A', 'navy', true) ]),
      options: ['Initiative buying', 'Hấp thụ ở đỉnh: dấu hiệu responsive selling', 'Cạn kiệt ở đáy', 'Đáy hoàn tất'], answer: 1,
      explain: 'Lực mua chủ động lớn bị chặn ngay ngoài vùng giá trị.' },
    { level: 2, q: 'Nến S vượt VAH với chuỗi ask imbalance. Đây là dấu hiệu gì?',
      chart: FP(816, [ K(101.25, 101.75, 101.00, 101.50, { d: 0.2 }), K(101.50, 102.00, 101.25, 101.75, { d: 0.1 }),
        K(101.75, 103.00, 101.50, 102.75, { rows: [[10, 24], [16, 60], [12, 88], [14, 76], [10, 54], [18, 36], [12, 10]], mark: 'S' }) ], [ LN(102.00, 'VAH', 'blue', { edge: 'top' }), COL('S', 'S', 'navy', true) ]),
      options: ['Responsive selling', 'Initiative buying', 'Hấp thụ', 'Đấu giá dang dở'], answer: 1,
      explain: 'Người mua chủ động áp đảo nhiều mức ngay trên VAH.' },
    { level: 2, q: 'Thứ tự đúng của thứ bậc bối cảnh?',
      options: ['Khung lớn → bản đồ giá trị → hành vi tại vùng → tín hiệu footprint', 'Footprint → khung lớn', 'Chỉ cần footprint', 'Bản đồ giá trị → footprint → khung lớn'], answer: 0, fixed: true,
      explain: 'Footprint là bước cuối để chọn thời điểm, không phải bước đầu.' },
    { level: 2, q: 'Giá mở cửa trong Value Area hôm trước. Kịch bản thường gặp?',
      options: ['Ngày xu hướng mạnh', 'Ngày cân bằng, giao dịch giữa VAH và VAL', 'Gap lớn', 'Không giao dịch được'], answer: 1,
      explain: 'Thị trường vẫn đồng thuận với giá trị cũ.' },
    { level: 3, q: 'Giá mở cửa gap lên trên đỉnh hôm trước và không quay lại. Ưu tiên gì?',
      options: ['Bán chờ giá về VA', 'Khả năng ngày xu hướng cao; tìm mua theo initiative, không bán ngược', 'Mua ở VAL hôm trước', 'Đứng ngoài cả ngày'], answer: 1,
      explain: 'Mất cân bằng mạnh và không quay lại: phe mua đang khởi xướng.' },
    { level: 3, q: 'Bán responsive sau hấp thụ ở VAH: entry 101.75, SL 102.75, TP POC 101.0. R:R?',
      options: ['1:0.75', '1:1.5', '1:2', '1:3'], answer: 0,
      explain: 'Rủi ro 1.00, lợi nhuận 0.75. R:R thấp: cân nhắc mục tiêu xa hơn (VAL) hoặc entry tốt hơn.' },
    { level: 3, q: 'Lệnh mua initiative khi giá vượt VAH và giữ. Mục tiêu nào hợp lý nhất?',
      options: ['POC hôm trước', 'Naked POC hoặc LVN phía trên', 'VAL hôm trước', 'Giá mở cửa'], answer: 1,
      explain: 'Lệnh initiative đi theo giá trị mới, mục tiêu là các mức phía trên.' },
    { level: 3, q: 'Tín hiệu hấp thụ ở đỉnh xuất hiện giữa Value Area, không gần biên nào. Đánh giá?',
      options: ['Mạnh như ở VAH', 'Yếu hơn: giữa VA là vùng cân bằng, tín hiệu thiếu bối cảnh', 'Phải bán gấp đôi', 'Không bao giờ có giá trị'], answer: 1,
      explain: 'Tín hiệu footprint có giá trị nhất tại biên giá trị và vùng khung lớn.' }
  ]
}
  ]);
})();
