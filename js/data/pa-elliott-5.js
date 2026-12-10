/* ==========================================================
   PA – ELLIOTT  |  Bài mới: Quản trị vốn, kế hoạch giao dịch & nhật ký (bài cuối khóa)
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  // Nhịp tăng – hồi – tăng dùng chung cho các ví dụ quản lý lệnh (điểm xoay đặt cố định)
  const UPTR = [ { to: 104, n: 5, mark: 'H1' }, { to: 102.2, n: 3 }, { c: [102.2, 102.5, 101.5, 102.3], mark: 'E' }, { to: 106, n: 4, mark: 'H2' },
    { to: 104.2, n: 2 }, { c: [104.2, 104.4, 103.6, 104.1], mark: 'L2' }, { to: 108.2, n: 4, mark: 'H3' }, { to: 106.6, n: 2 },
    { c: [106.6, 106.8, 105.9, 106.5], mark: 'L3' }, { to: 110.4, n: 4, mark: 'H4' }, { to: 105.3, n: 4, mark: 'X' } ];

  const lesson = {
    id: 'l11',
    level: 3,
    duration: '40 phút',
    title: 'Quản trị vốn, kế hoạch giao dịch & nhật ký',
    summary: 'Phần quyết định bạn sống sót hay cháy tài khoản: rủi ro mỗi lệnh, cách tính khối lượng, R:R và kỳ vọng, chốt lời từng phần, dời dừng lỗ theo cấu trúc, kế hoạch và nhật ký giao dịch.',
    goals: 'Tự tính được khối lượng lệnh theo % rủi ro, đánh giá một hệ thống qua kỳ vọng toán học, quản lý lệnh sau khi vào và viết được một kế hoạch giao dịch PA – Elliott hoàn chỉnh.',
    theory: `
      <h2>1. Vì sao quản trị vốn quan trọng hơn điểm vào?</h2>
      <p>Không phương pháp nào thắng mọi lệnh. Một chuỗi 6 – 8 lệnh thua liên tiếp là chuyện bình thường kể cả với hệ thống tốt. Quản trị vốn đảm bảo chuỗi thua đó <b>không xóa sổ tài khoản</b>.</p>
      <div class="table-wrap"><table>
        <tr><th>Rủi ro mỗi lệnh</th><th>Sau 10 lệnh thua liên tiếp còn lại</th><th>Cần lãi bao nhiêu % để hòa vốn</th></tr>
        <tr><td>1%</td><td>≈ 90.4%</td><td>≈ 10.6%</td></tr>
        <tr><td>2%</td><td>≈ 81.7%</td><td>≈ 22.4%</td></tr>
        <tr><td>5%</td><td>≈ 59.9%</td><td>≈ 67%</td></tr>
        <tr><td>10%</td><td>≈ 34.9%</td><td>≈ 187%</td></tr>
      </table></div>

      <h2>2. Công thức khối lượng lệnh</h2>
      <div class="callout">
        <b class="c-title">Khối lượng = (Vốn × % rủi ro) ÷ (Khoảng SL × Giá trị 1 điểm/pip)</b>
        <p>Ví dụ: vốn 10.000 USD, rủi ro 1% = 100 USD. EURUSD, SL 50 pip, 1 lot chuẩn = 10 USD/pip → Khối lượng = 100 ÷ (50 × 10) = <b>0.2 lot</b>.</p>
      </div>
      <p>Điểm mấu chốt: <b>SL đặt theo cấu trúc thị trường trước</b>, sau đó mới tính khối lượng. Không bao giờ thu hẹp SL cho "vừa" khối lượng mong muốn.</p>

      <h2>3. R:R, tỉ lệ thắng và kỳ vọng</h2>
      <p><b>Kỳ vọng (Expectancy)</b> = Tỉ lệ thắng × Lãi trung bình − Tỉ lệ thua × Lỗ trung bình (tính theo R).</p>
      <div class="table-wrap"><table>
        <tr><th>Tỉ lệ thắng</th><th>R:R trung bình</th><th>Kỳ vọng mỗi lệnh</th></tr>
        <tr><td>60%</td><td>1 : 1</td><td>0.6 × 1 − 0.4 × 1 = <b>+0.2R</b></td></tr>
        <tr><td>40%</td><td>1 : 2.5</td><td>0.4 × 2.5 − 0.6 × 1 = <b>+0.4R</b></td></tr>
        <tr><td>70%</td><td>1 : 0.3</td><td>0.7 × 0.3 − 0.3 × 1 = <b>−0.09R</b></td></tr>
      </table></div>
      <p>Tỉ lệ thắng cao chưa chắc có lãi. Hệ thống thắng 40% vẫn sinh lời tốt nếu R:R đủ lớn.</p>

      <h2>4. Quản lý lệnh sau khi vào</h2>
      <div class="def">
        <div>Dời SL về hòa vốn</div><div>Khi giá đi được khoảng 1R hoặc phá đỉnh/đáy cấu trúc gần nhất.</div>
        <div>Chốt lời từng phần</div><div>Chốt 1/2 tại mục tiêu 1 (thường 1.5R – 2R), phần còn lại để chạy theo xu hướng.</div>
        <div>Dời SL theo cấu trúc</div><div>Mỗi khi uptrend tạo đáy cao hơn mới và phá đỉnh, dời SL xuống dưới đáy cao hơn đó.</div>
      </div>

      <h2>5. Kế hoạch & nhật ký giao dịch</h2>
      <p>Kế hoạch viết <b>trước</b> khi thị trường chạy: thị trường, khung thời gian, điều kiện vào, SL, TP, khối lượng, khi nào hủy kế hoạch. Nhật ký ghi <b>sau</b> mỗi lệnh: ảnh chụp, lý do vào, kết quả theo R, cảm xúc, bài học.</p>

      <div class="callout danger">
        <b class="c-title">Ba lỗi đốt tài khoản phổ biến nhất</b>
        <p>Dời SL xa hơn khi giá đi ngược · Gấp đôi khối lượng để gỡ lỗ · Vào lệnh không có SL "vì chắc chắn".</p>
      </div>

      <div class="summary-box">
        <h4>Tóm tắt bài học</h4>
        <ul>
          <li>Rủi ro 0.5 – 2% vốn mỗi lệnh. SL theo cấu trúc, khối lượng tính từ SL.</li>
          <li>Đánh giá hệ thống bằng kỳ vọng (R), không chỉ tỉ lệ thắng.</li>
          <li>Quản lý lệnh: hòa vốn ở 1R, chốt từng phần, dời SL theo đáy/đỉnh cấu trúc.</li>
          <li>Có kế hoạch trước khi vào, nhật ký sau khi ra.</li>
        </ul>
      </div>
    `,
    practice: `
      <h2>Mẫu kế hoạch giao dịch PA – Elliott</h2>
      <ol class="steps">
        <li><b>Bối cảnh (D1/H4)</b>: xu hướng gì? Đang ở sóng nào? Có vùng cung/cầu lớn gần đó không?</li>
        <li><b>Kịch bản chính</b>: ví dụ "Mua cuối sóng 2/sóng 4 trong vùng Fibonacci 50 – 61.8% trùng hỗ trợ cũ".</li>
        <li><b>Tín hiệu vào (H1)</b>: nến pin bar / nhấn chìm tăng tại vùng, hoặc phá cấu trúc giảm nhỏ.</li>
        <li><b>SL</b>: dưới điểm vô hiệu hóa của cách đếm (dưới đầu sóng 1 với sóng 2; dưới đỉnh sóng 1 với sóng 4).</li>
        <li><b>TP</b>: TP1 tại đỉnh gần nhất / 1.5R – 2R; TP2 tại phép chiếu Fibonacci (1.618 sóng 1 cho sóng 3).</li>
        <li><b>Khối lượng</b>: tính theo công thức với rủi ro cố định (ví dụ 1%).</li>
        <li><b>Điều kiện hủy</b>: giá đóng cửa vượt điểm vô hiệu hóa trước khi khớp lệnh, hoặc có tin lớn.</li>
      </ol>

      <h3>Mẫu nhật ký mỗi lệnh</h3>
      <div class="table-wrap"><table>
        <tr><th>Mục</th><th>Ví dụ</th></tr>
        <tr><td>Ngày / Thị trường / Khung</td><td>12/03 · EURUSD · H1</td></tr>
        <tr><td>Kịch bản</td><td>Mua cuối sóng 4, Fibo 38.2% trùng hỗ trợ</td></tr>
        <tr><td>Entry / SL / TP / Lot</td><td>1.0850 / 1.0820 / 1.0920 / 0.33</td></tr>
        <tr><td>Kết quả (R)</td><td>+2.3R</td></tr>
        <tr><td>Làm đúng kế hoạch?</td><td>Có. Chốt 1/2 tại 1.5R, dời SL hòa vốn.</td></tr>
        <tr><td>Cảm xúc / Bài học</td><td>Hơi vội ở nến tín hiệu đầu tiên, lần sau chờ đóng cửa.</td></tr>
      </table></div>

      <ul class="checklist">
        <li>Cuối tuần xem lại toàn bộ nhật ký: lỗi nào lặp lại nhiều nhất?</li>
        <li>Thống kê tỉ lệ thắng và R trung bình theo từng kịch bản để giữ lại kịch bản tốt nhất.</li>
        <li>Sau 3 lệnh thua liên tiếp trong ngày: dừng giao dịch hôm đó.</li>
      </ul>
    `,
    examples: [
      {
        title: 'Đặt SL theo cấu trúc rồi mới tính khối lượng',
        desc: 'Mua cuối nhịp hồi, SL dưới đáy cấu trúc.',
        chart: { seed: 11, start: 100, height: 360, seq: UPTR.slice(0, 5).concat([ { to: 105.4, n: 2 } ]),
          ann: [
            { type: 'point', at: 'H1.h', text: 'Đỉnh cũ', color: 'gray' },
            { type: 'point', at: 'E.l', text: 'Đáy cấu trúc 101.5', color: 'red' },
            { type: 'trade', x1: 'E+1', entry: 102.5, sl: 101.2, tp: 105.1 }
          ] },
        legend: [['red', 'Điểm vô hiệu hóa (đáy cấu trúc)']],
        steps: [
          'Kịch bản: mua nhịp hồi trong xu hướng tăng. Điểm vô hiệu hóa là đáy cấu trúc 101.5.',
          'SL đặt dưới đáy một khoảng đệm: 101.2. Khoảng SL = 102.5 − 101.2 = 1.3 điểm.',
          'Vốn 10.000 USD, rủi ro 1% = 100 USD. Giả sử 1 lot = 100 USD cho mỗi 1 điểm giá → Khối lượng = 100 ÷ (1.3 × 100) ≈ <b>0.77 lot</b>.',
          'TP 105.1 (trên đỉnh cũ): R:R = 2.6 ÷ 1.3 = <b>1 : 2</b>.'
        ],
        note: '<p>Thứ tự luôn là: cấu trúc → SL → khối lượng. Không làm ngược lại.</p>'
      },
      {
        title: 'Chốt lời từng phần và dời SL về hòa vốn',
        desc: 'TP1 tại 1.5R, phần còn lại chạy tới TP2.',
        chart: { seed: 11, start: 100, height: 360, seq: UPTR.slice(0, 6),
          ann: [
            { type: 'trade', x1: 'E+1', entry: 102.5, sl: 101.2, tp: 106.4, tpLabel: 'TP2' },
            { type: 'line', x1: 'E+1', y: 104.45, color: 'green', label: 'TP1 = 1.5R (chốt 1/2)', labelPos: 'left' },
            { type: 'line', x1: 'H2-1', y: 102.35, color: 'navy', width: 2.2, label: 'SL dời về hòa vốn', labelPos: 'mid', below: true }
          ] },
        legend: [['green', 'Mục tiêu'], ['navy', 'Dời dừng lỗ']],
        steps: [
          'Lệnh mua 102.5, SL 101.2 (1R = 1.3).',
          'Giá chạm 104.45 (1.5R): chốt một nửa vị thế, khóa lãi 0.75R cho toàn bộ lệnh.',
          'Cùng lúc dời SL phần còn lại về giá vào 102.5: lệnh này giờ "không thể lỗ".',
          'Phần còn lại hướng tới TP2 106.4 (3R).'
        ]
      },
      {
        title: 'Dời SL theo cấu trúc (trailing stop)',
        desc: 'Mỗi đáy cao hơn mới được xác nhận, dời SL xuống dưới đáy đó.',
        chart: { seed: 11, start: 100, height: 380, seq: UPTR,
          ann: [
            { type: 'line', x1: 'E+1', x2: 'H2', y: 101.2, color: 'red', dash: false, width: 2, label: 'SL 1', labelPos: 'left', below: true },
            { type: 'line', x1: 'H2', x2: 'H3', y: 103.4, color: 'red', dash: false, width: 2, label: 'SL 2', labelPos: 'left', below: true },
            { type: 'line', x1: 'H3', x2: 'H4', y: 105.7, color: 'red', dash: false, width: 2, label: 'SL 3', labelPos: 'left', below: true },
            { type: 'line', x1: 'H4', x2: 'end', y: 105.7, color: 'red', dash: true, width: 2 },
            { type: 'point', at: 'L2.l', text: 'HL', color: 'green' }, { type: 'point', at: 'L3.l', text: 'HL', color: 'green' },
            { type: 'point', at: 'E.l', text: 'Vào lệnh', color: 'navy' }
          ] },
        legend: [['red', 'Dừng lỗ bậc thang'], ['green', 'Đáy cao hơn (HL)']],
        steps: [
          'Vào lệnh sau đáy E, SL 1 dưới đáy E.',
          'Giá phá đỉnh H1 rồi tạo đáy cao hơn L2 → dời SL lên dưới L2 (SL 2).',
          'Giá phá đỉnh H2, tạo đáy cao hơn L3 → dời SL lên dưới L3 (SL 3).',
          'Khi nhịp giảm cuối phá thủng đáy L3, lệnh tự đóng với phần lớn lợi nhuận được giữ lại.'
        ],
        note: '<p>Dời SL theo cấu trúc giúp bạn ở lại với xu hướng lâu nhất có thể, mà không bị văng ra bởi các nhịp hồi bình thường.</p>'
      },
      {
        title: 'Setup đẹp nhưng R:R xấu: bỏ qua',
        desc: 'Kháng cự quá gần điểm vào làm lợi nhuận tiềm năng quá nhỏ.',
        chart: { seed: 23, start: 100, height: 340,
          seq: [ { to: 106, n: 5, mark: 'R' }, { to: 103.6, n: 3 }, { to: 105.6, n: 3 }, { to: 104.6, n: 2 }, { c: [104.6, 105.0, 103.9, 104.9], mark: 'S' }, { to: 105.8, n: 2 } ],
          ann: [
            { type: 'zone', x1: 'R', x2: 'end', y1: 105.7, y2: 106.3, color: 'red', opacity: 0.14, label: 'Kháng cự', labelPos: 'left' },
            { type: 'box', x1: 'S', label: 'Pin bar', color: 'green', below: true },
            { type: 'trade', x1: 'S+1', entry: 104.9, sl: 103.6, tp: 105.6 }
          ] },
        legend: [['red', 'Cản ngay phía trên']],
        steps: [
          'Có pin bar tăng đẹp: tín hiệu vào lệnh trông hấp dẫn.',
          'SL hợp lý dưới râu: 103.6 (rủi ro 1.3).',
          'Nhưng kháng cự 105.7 – 106.3 ngay phía trên. TP thực tế chỉ khoảng 105.6 → lợi nhuận 0.7.',
          'R:R ≈ 1 : 0.5. Kỳ vọng âm nếu tỉ lệ thắng dưới 67%. <b>Bỏ qua lệnh</b>.'
        ],
        note: '<p>Không vào lệnh cũng là một quyết định giao dịch. Lọc bỏ lệnh R:R xấu là cách nhanh nhất để cải thiện kỳ vọng.</p>'
      },
      {
        title: 'Kế hoạch hoàn chỉnh: mua cuối sóng 2',
        desc: 'Kết hợp Elliott, Fibonacci, nến tín hiệu và quản trị vốn.',
        chart: { seed: 37, start: 100, height: 380,
          seq: [ { to: 104, n: 5, mark: 'W1' }, { to: 102.4, n: 3 }, { c: [102.4, 102.6, 101.4, 102.3], mark: 'W2' }, { to: 103.2, n: 2 }, { to: 107.6, n: 5, mark: 'W3' } ],
          ann: [
            { type: 'fib', from: '0.o', to: 'W1.h', x1: 'W1', x2: 'W2+2', levels: [0, 0.382, 0.5, 0.618, 1] },
            { type: 'point', at: 'W1.h', text: '(1)', color: 'blue' }, { type: 'point', at: 'W2.l', text: '(2) pin bar', color: 'blue' },
            { type: 'trade', x1: 'W2+1', entry: 102.3, sl: 99.6, tp: 108.4, tpLabel: 'TP = 1.618 × sóng 1' }
          ] },
        legend: [['blue', 'Đếm sóng Elliott']],
        steps: [
          '<b>Bối cảnh</b>: sóng 1 tăng 5 nhịp rõ ràng từ 100 lên 104.',
          '<b>Vùng vào</b>: sóng 2 thoái lui vào vùng 50 – 61.8%, xuất hiện pin bar tăng.',
          '<b>SL</b>: dưới điểm bắt đầu sóng 1 (99.6). Thủng điểm này cách đếm sai (quy tắc 1).',
          '<b>TP</b>: sóng 3 = 1.618 × sóng 1 (4 điểm) tính từ đáy sóng 2 → 101.4 + 6.5 ≈ 107.9 – 108.4.',
          '<b>R:R</b> ≈ 6.1 ÷ 2.7 ≈ 1 : 2.3. Khối lượng tính theo rủi ro 1%.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Mức rủi ro mỗi lệnh được khuyến nghị cho đa số trader là bao nhiêu % tài khoản?',
        options: ['10 – 20%', '0.5 – 2%', '5 – 10%', 'Tùy cảm giác'], answer: 1,
        explain: 'Rủi ro nhỏ giúp tài khoản chịu được chuỗi thua dài mà không bị tổn thương nặng.' },
      { level: 1, q: 'Thứ tự đúng khi lên một lệnh là gì?',
        options: ['Chọn khối lượng → đặt SL cho vừa', 'Xác định cấu trúc → đặt SL tại điểm vô hiệu hóa → tính khối lượng từ SL', 'Vào lệnh → sau đó mới nghĩ SL', 'Đặt TP trước, SL sau tùy ý'], answer: 1,
        explain: 'SL đặt theo cấu trúc, khối lượng là biến số điều chỉnh để rủi ro cố định.' },
      { level: 1, q: 'Trên biểu đồ, SL của lệnh mua này nên đặt ở đâu?',
        chart: { seed: 11, start: 100, height: 300, seq: UPTR.slice(0, 4),
          ann: [ { type: 'point', at: 'E.l', text: 'Đáy E', color: 'navy' }, { type: 'point', at: 'H1.h', text: 'Đỉnh H1', color: 'gray' }, { type: 'label', x: 'end', y: 103.6, text: 'Mua ở đây?', color: 'navy', anchor: 'end' } ] },
        options: ['Ngay dưới giá vào 0.1 điểm', 'Dưới đáy E một khoảng đệm nhỏ', 'Trên đỉnh H1', 'Không cần SL'], answer: 1,
        explain: 'Đáy E là điểm vô hiệu hóa của nhịp tăng: thủng E nghĩa là cấu trúc tăng bị phá.' },
      { level: 1, q: '"1R" trong quản trị vốn nghĩa là gì?',
        options: ['1% lợi nhuận', 'Số tiền rủi ro của một lệnh (khoảng cách từ entry tới SL)', '1 lot', '1 lệnh thắng'], answer: 1,
        explain: 'R là đơn vị rủi ro. Lãi 2R = lãi gấp đôi số tiền đã chấp nhận rủi ro.' },

      { level: 2, q: 'Vốn 5.000 USD, rủi ro 2%. SL 25 pip, 1 lot = 10 USD/pip. Khối lượng phù hợp?',
        options: ['0.2 lot', '0.4 lot', '1 lot', '2 lot'], answer: 1,
        explain: 'Rủi ro = 100 USD. Khối lượng = 100 ÷ (25 × 10) = 0.4 lot.' },
      { level: 2, q: 'Lệnh mua: Entry 102.5, SL 101.2. Giá đã lên 104.45. Đây là bao nhiêu R và hành động hợp lý?',
        chart: { seed: 11, start: 100, height: 300, seq: UPTR.slice(0, 6),
          ann: [ { type: 'trade', x1: 'E+1', entry: 102.5, sl: 101.2, tp: 106.4 }, { type: 'line', x1: 'E+1', y: 104.45, color: 'green', label: '104.45', labelPos: 'left' } ] },
        options: ['0.5R, đóng hết lệnh', '1.5R: chốt một phần và dời SL về hòa vốn', '3R, mua thêm gấp đôi', 'Chưa đủ thông tin'], answer: 1,
        explain: 'Lãi = 1.95, R = 1.3 → 1.5R. Chốt một phần, dời SL hòa vốn là cách quản lý chuẩn.' },
      { level: 2, q: 'Hệ thống A: thắng 40%, R:R trung bình 1 : 2.5. Kỳ vọng mỗi lệnh là bao nhiêu?',
        options: ['−0.2R', '+0.4R', '+1.0R', '+2.5R'], answer: 1,
        explain: 'E = 0.4 × 2.5 − 0.6 × 1 = 1.0 − 0.6 = +0.4R mỗi lệnh.' },
      { level: 2, q: 'Uptrend vừa tạo đáy cao hơn L3 và phá đỉnh H3 (hình). Theo cách dời SL theo cấu trúc, SL mới nên ở đâu?',
        chart: { seed: 11, start: 100, height: 310, seq: UPTR.slice(0, 10),
          ann: [ { type: 'point', at: 'L2.l', text: 'L2', color: 'gray' }, { type: 'point', at: 'L3.l', text: 'L3', color: 'green' }, { type: 'point', at: 'H3.h', text: 'H3', color: 'gray' }, { type: 'line', x1: 'H2', x2: 'H3', y: 103.4, color: 'red', dash: false, label: 'SL hiện tại', labelPos: 'left', below: true } ] },
        options: ['Giữ nguyên dưới L2', 'Dời lên dưới đáy L3', 'Dời lên ngay dưới giá hiện tại', 'Dời xuống dưới điểm vào'], answer: 1,
        explain: 'Đáy cao hơn mới nhất (L3) được xác nhận khi giá phá đỉnh H3: SL dời xuống dưới L3.' },
      { level: 2, q: 'Pin bar tăng xuất hiện nhưng ngay trên là kháng cự (hình). Entry 104.9, SL 103.6, TP thực tế 105.6. Quyết định?',
        chart: { seed: 23, start: 100, height: 300,
          seq: [ { to: 106, n: 5, mark: 'R' }, { to: 103.6, n: 3 }, { to: 105.6, n: 3 }, { to: 104.6, n: 2 }, { c: [104.6, 105.0, 103.9, 104.9], mark: 'S' } ],
          ann: [ { type: 'zone', x1: 'R', x2: 'end', y1: 105.7, y2: 106.3, color: 'red', opacity: 0.14, label: 'Kháng cự', labelPos: 'left' }, { type: 'box', x1: 'S', label: 'Pin bar', color: 'green', below: true } ] },
        options: ['Vào lệnh vì tín hiệu đẹp', 'Bỏ qua: R:R chỉ khoảng 1 : 0.5', 'Vào lệnh với SL nhỏ hơn cho đẹp R:R', 'Vào gấp đôi khối lượng'], answer: 1,
        explain: 'Lợi nhuận 0.7 so với rủi ro 1.3: kỳ vọng xấu. Thu hẹp SL không theo cấu trúc cũng là sai.' },
      { level: 2, q: 'Vì sao rủi ro 10% mỗi lệnh là nguy hiểm dù hệ thống có kỳ vọng dương?',
        options: ['Vì sàn cấm', 'Vì 10 lệnh thua liên tiếp làm mất khoảng 65% vốn và cần lãi gần 190% mới hòa vốn', 'Vì lệnh sẽ không khớp', 'Không nguy hiểm'], answer: 1,
        explain: 'Chuỗi thua là không tránh khỏi. Rủi ro lớn khiến tài khoản bị tổn thương không thể phục hồi.' },

      { level: 3, q: 'Kế hoạch mua cuối sóng 2 (hình). SL hợp lý theo quy tắc Elliott là ở đâu?',
        chart: { seed: 37, start: 100, height: 310,
          seq: [ { to: 104, n: 5, mark: 'W1' }, { to: 102.4, n: 3 }, { c: [102.4, 102.6, 101.4, 102.3], mark: 'W2' } ],
          ann: [ { type: 'point', at: '0.o', text: 'Đầu sóng 1: 100', color: 'navy', pos: 'below' }, { type: 'point', at: 'W1.h', text: '(1)', color: 'blue' }, { type: 'point', at: 'W2.l', text: '(2)?', color: 'blue' } ] },
        options: ['Dưới đáy pin bar 0.1 điểm', 'Dưới điểm bắt đầu sóng 1 (100) một khoảng đệm', 'Trên đỉnh sóng 1', 'Ở mức 50% sóng 1'], answer: 1,
        explain: 'Sóng 2 không được thủng điểm bắt đầu sóng 1. Đó là điểm vô hiệu hóa chắc chắn nhất của cách đếm.' },
      { level: 3, q: 'Hệ thống B thắng 70% nhưng R:R trung bình chỉ 1 : 0.3. Nhận định?',
        options: ['Rất tốt vì thắng nhiều', 'Kỳ vọng âm (≈ −0.09R): thắng nhiều nhưng vẫn lỗ dài hạn', 'Kỳ vọng bằng 0', 'Không tính được'], answer: 1,
        explain: 'E = 0.7 × 0.3 − 0.3 × 1 = 0.21 − 0.30 = −0.09R.' },
      { level: 3, q: 'Giá đi ngược, sắp chạm SL. Bạn rất tin vào phân tích của mình. Hành động đúng kỷ luật?',
        chart: { seed: 47, start: 104, height: 300,
          seq: [ { to: 102.6, n: 3 }, { c: [102.6, 103.4, 102.4, 103.2], mark: 'E' }, { to: 102.0, n: 4 } ],
          ann: [ { type: 'trade', x1: 'E', entry: 103.2, sl: 101.8, tp: 106 } ] },
        options: ['Dời SL xa hơn để "cho thêm thời gian"', 'Giữ nguyên SL; nếu bị chạm thì chấp nhận 1R và xem lại kịch bản', 'Mua thêm để hạ giá vốn', 'Xóa SL'], answer: 1,
        explain: 'SL đặt tại điểm vô hiệu hóa. Dời SL hay bình quân giá xuống biến lỗ nhỏ thành lỗ lớn.' },
      { level: 3, q: 'Vốn 20.000 USD, rủi ro 1%. Lệnh mua vàng: Entry 2350, SL 2335. Giá trị 1 oz = 1 USD/điểm (1 lot = 100 oz). Khối lượng là bao nhiêu lot?',
        options: ['0.13 lot', '1.33 lot', '13.3 lot', '0.013 lot'], answer: 0,
        explain: 'Rủi ro = 200 USD. SL = 15 USD/oz. Số oz = 200 ÷ 15 ≈ 13.3 oz = 0.133 lot.' },
      { level: 3, q: 'Mục nào KHÔNG cần thiết trong nhật ký giao dịch?',
        options: ['Ảnh chụp biểu đồ lúc vào lệnh', 'Kết quả tính theo R', 'Cảm xúc và việc có làm đúng kế hoạch không', 'Dự đoán giá của người khác trên mạng xã hội'], answer: 3,
        explain: 'Nhật ký ghi quyết định và hành vi của chính bạn để cải thiện, không phải ý kiến bên ngoài.' }
    ]
  };
  (window.TT_EXTRA['price-action-elliott'] = window.TT_EXTRA['price-action-elliott'] || { lessons: [], add: {} }).lessons.push(lesson);
})();
