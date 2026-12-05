/* ==========================================================
   KHÓA HỌC PHƯƠNG PHÁP WYCKOFF  |  Phần 2: Bài 5 – 8
   (dùng WY_ACC, WY_DIST, wyChart từ wyckoff-1.js)
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
window.TT_LESSONS['wyckoff'] = (window.TT_LESSONS['wyckoff'] || []).concat([

/* ======================================================
   BÀI 5 — SPRING, SHAKEOUT & TEST
   ====================================================== */
{
  id: 'l5',
  level: 2,
  duration: '40 phút',
  title: 'Spring, Shakeout & Test',
  summary: 'Ba loại Spring, Terminal Shakeout, cách đánh giá Test, phân biệt Spring với phá vỡ thật và cách vào lệnh giai đoạn C.',
  goals: 'Nhận diện chính xác cú rũ bỏ cuối cùng của tích lũy và vào lệnh mua với stop loss ngắn ngay tại giai đoạn C.',
  theory: `
    <h2>1. Spring là gì và vì sao xảy ra?</h2>
    <p><b>Spring</b> là cú phá xuống dưới hỗ trợ của vùng tích lũy rồi <b>nhanh chóng quay lại</b> trong vùng. Composite Man tạo ra Spring để:</p>
    <ul>
      <li><b>Quét stop loss</b> của người mua đặt dưới hỗ trợ, lấy lượng hàng đó với giá rẻ.</li>
      <li><b>Dụ người bán khống</b> theo breakout, sau đó họ bị kẹt và phải mua lại (thêm nhiên liệu cho đợt tăng).</li>
      <li><b>Kiểm tra</b> xem còn nguồn cung đáng kể ở giá thấp không.</li>
    </ul>

    <h2>2. Ba loại Spring (theo Wyckoff)</h2>
    <div class="table-wrap"><table>
      <tr><th>Loại</th><th>Mức xuyên thủng</th><th>Volume</th><th>Ý nghĩa & hành động</th></tr>
      <tr><td><b>Spring #1</b> (Terminal Shakeout)</td><td>Sâu, mạnh</td><td>Rất cao</td><td>Còn nhiều cung bị rũ ra. <b>Cần Test</b> thành công trước khi mua.</td></tr>
      <tr><td><b>Spring #2</b></td><td>Vừa phải</td><td>Trung bình</td><td>Còn một ít cung. Nên chờ Test volume thấp.</td></tr>
      <tr><td><b>Spring #3</b></td><td>Nhẹ</td><td>Thấp</td><td>Cung đã cạn. <b>Có thể mua ngay</b> khi giá quay lại trong vùng.</td></tr>
    </table></div>

    <h2>3. Test sau Spring</h2>
    <ul class="checklist">
      <li>Giá quay xuống gần vùng Spring (không nhất thiết chạm đáy Spring).</li>
      <li><b>Volume thấp hơn rõ rệt</b> so với Spring.</li>
      <li>Biên độ hẹp, đóng cửa ở nửa trên.</li>
      <li>Đáy Test thường <b>cao hơn</b> đáy Spring.</li>
    </ul>

    <h2>4. Spring hay phá vỡ thật?</h2>
    <div class="table-wrap"><table>
      <tr><th></th><th>Spring</th><th>Phá vỡ thật (Breakdown)</th></tr>
      <tr><td>Đóng cửa</td><td>Quay lại trên hỗ trợ trong 1–3 nến</td><td>Giữ dưới hỗ trợ</td></tr>
      <tr><td>Nhịp hồi sau đó</td><td>Mạnh, volume tăng</td><td>Yếu, volume thấp, bị chặn tại hỗ trợ cũ</td></tr>
      <tr><td>Bối cảnh</td><td>Sau SC, AR, ST rõ ràng; volume giảm dần trong giai đoạn B</td><td>Volume giảm tăng dần ở nhịp giảm; có thể là tái phân phối</td></tr>
    </table></div>

    <div class="callout">
      <b class="c-title">Shakeout trong giai đoạn D</b>
      <p>Ngoài Spring ở giai đoạn C, đôi khi có một cú Shakeout ngắn trong xu hướng tăng hoặc giai đoạn D (đạp mạnh rồi hồi nhanh). Ý nghĩa tương tự: rũ bỏ người nắm giữ yếu trước khi tăng tiếp.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Spring: xuyên hỗ trợ rồi quay lại; quét stop, dụ bán khống, kiểm tra cung.</li>
        <li>Spring #3 (vol thấp) có thể mua ngay; Spring #1 (vol cao) cần Test.</li>
        <li>Không quay lại được trên hỗ trợ = phá vỡ thật, không phải Spring.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Vào lệnh tại giai đoạn C</h2>
    <h3>Setup 1: Spring #3 (vào ngay)</h3>
    <ol class="steps">
      <li>Cấu trúc tích lũy rõ ràng (SC, AR, ST), volume giảm dần trong giai đoạn B.</li>
      <li>Giá xuyên nhẹ dưới hỗ trợ với <b>volume thấp</b>, đóng cửa quay lại trong vùng.</li>
      <li>Entry: khi nến tiếp theo vượt đỉnh nến Spring. SL: dưới đáy Spring.</li>
      <li>TP1: biên trên vùng (đỉnh AR). TP2: theo đếm Nhân – Quả (bài 7).</li>
    </ol>

    <h3>Setup 2: Spring #1/#2 + Test</h3>
    <ol class="steps">
      <li>Spring có volume cao: <b>không mua ngay</b>.</li>
      <li>Chờ giá hồi lên rồi quay xuống <b>Test</b> với volume thấp, đáy cao hơn đáy Spring.</li>
      <li>Entry khi giá vượt đỉnh nến Test. SL dưới đáy Test (hoặc dưới đáy Spring để an toàn).</li>
    </ol>

    <h3>Quản lý rủi ro</h3>
    <ul>
      <li>Giai đoạn C là điểm vào sớm nhất: <b>R:R tốt nhất</b> nhưng xác suất thấp hơn giai đoạn D. Có thể vào 50% khối lượng ở C, 50% còn lại ở LPS (giai đoạn D).</li>
      <li>Nếu giá đóng cửa lại dưới đáy Spring: thoát ngay, cấu trúc có thể không phải tích lũy.</li>
    </ul>
  `,
  examples: [
    {
      title: 'Spring #3: xuyên nhẹ, volume thấp',
      desc: 'Nguồn cung đã cạn, có thể vào lệnh ngay khi giá quay lại vùng.',
      chart: {
        seed: 71, start: 104, height: 410, volume: true, volAvg: true,
        seq: [ { to: 108, n: 3, vol: 1 }, { to: 100.6, n: 4, vol: 1.1 }, { to: 107.6, n: 4, vol: 0.9 }, { to: 100.9, n: 4, vol: 0.8 }, { to: 107, n: 3, vol: 0.8 }, { to: 101, n: 3, vol: 0.7 },
          { c: [101, 101.2, 99.9, 100.9], vol: 0.45, mark: 'SP' }, { to: 103, n: 2, vol: 1.1 }, { c: [103, 103.1, 101.4, 102.9], vol: 0.35, mark: 'TS' }, { to: 111, n: 6, vol: 1.6 } ],
        ann: [
          { type: 'line', x1: 0, x2: 'end', y: 100.5, color: 'green', label: 'Hỗ trợ vùng tích lũy', labelPos: 'left', below: true },
          { type: 'line', x1: 0, x2: 'end', y: 108.2, color: 'red', label: 'Kháng cự', labelPos: 'left' },
          { type: 'box', x1: 'SP', label: 'Spring #3', color: 'orange', below: true },
          { type: 'vnote', x: 'SP', text: 'Thấp', color: 'orange' },
          { type: 'trade', x1: 'SP+1', x2: 'end', entry: 102.9, sl: 99.6, tp: 110.5 }
        ]
      },
      legend: [['orange', 'Spring volume thấp'], ['green', 'Lợi nhuận']],
      steps: [
        'Vùng tích lũy với volume giảm dần qua từng nhịp: cung đang cạn.',
        '<b>Spring #3</b>: giá chỉ xuyên nhẹ dưới hỗ trợ, <b>volume thấp</b>, đóng cửa quay lại trong vùng. Không ai muốn bán ở giá thấp.',
        'Entry khi giá vượt đỉnh nến Spring; SL dưới đáy Spring; TP vượt kháng cự. R:R ≈ 1:2.3. Nhịp Test sau đó với volume rất thấp càng củng cố.'
      ]
    },
    {
      title: 'Spring #1 (Terminal Shakeout) + Test',
      desc: 'Xuyên sâu với volume rất cao: cần chờ Test trước khi mua.',
      chart: {
        seed: 73, start: 104, height: 410, volume: true, volAvg: true,
        seq: [ { to: 108, n: 3, vol: 1 }, { to: 100.8, n: 4, vol: 1.1 }, { to: 107.4, n: 4, vol: 0.9 }, { to: 101, n: 4, vol: 0.9 },
          { c: [101, 101.3, 97.0, 100.8], vol: 2.9, mark: 'SP' }, { to: 103.6, n: 3, vol: 1.3 }, { to: 101.8, n: 2, vol: 0.7 }, { c: [101.8, 102.0, 100.6, 101.9], vol: 0.4, mark: 'TS' }, { to: 110, n: 6, vol: 1.5 } ],
        ann: [
          { type: 'line', x1: 0, x2: 'end', y: 100.5, color: 'green', label: 'Hỗ trợ', labelPos: 'left', below: true },
          { type: 'box', x1: 'SP', label: 'Spring #1', color: 'orange', below: true },
          { type: 'box', x1: 'TS', label: 'Test', color: 'green', below: true },
          { type: 'vnote', x: 'SP', text: 'Rất cao', color: 'orange' }, { type: 'vnote', x: 'TS', text: 'Thấp', color: 'green' },
          { type: 'trade', x1: 'TS+1', x2: 'end', entry: 102.2, sl: 100.3, tp: 108.5 }
        ]
      },
      legend: [['orange', 'Terminal Shakeout'], ['green', 'Test & lợi nhuận']],
      steps: [
        '<b>Spring #1</b>: giá đạp sâu dưới hỗ trợ với <b>volume rất cao</b>, rồi đóng cửa quay lại. Nhiều cung bị rũ ra, Composite Man hấp thụ.',
        'Volume cao nghĩa là vẫn còn cung đáng kể. <b>Chưa mua</b>.',
        '<b>Test</b>: giá quay xuống, đáy cao hơn Spring, <b>volume thấp</b>, đóng cửa cao. Cung đã cạn.',
        'Entry trên đỉnh nến Test; SL dưới đáy Test; TP kháng cự. R:R > 1:3.'
      ]
    },
    {
      title: 'Không phải Spring: phá vỡ thật',
      desc: 'Giá phá hỗ trợ và không quay lại được.',
      chart: {
        seed: 75, start: 104, height: 390, volume: true, volAvg: true,
        seq: [ { to: 107, n: 3, vol: 1 }, { to: 101, n: 4, vol: 1.2 }, { to: 105.5, n: 4, vol: 0.8 }, { to: 101.2, n: 4, vol: 1.3 },
          { c: [101.2, 101.4, 98.6, 98.9], vol: 2.4, mark: 'BRK' }, { to: 100.2, n: 3, vol: 0.6, mark: 'RT' }, { to: 94, n: 5, vol: 1.5 } ],
        ann: [
          { type: 'line', x1: 0, x2: 'end', y: 100.6, color: 'navy', label: 'Hỗ trợ cũ', labelPos: 'left' },
          { type: 'box', x1: 'BRK', label: 'Đóng cửa dưới hỗ trợ', color: 'red', below: true },
          { type: 'point', at: 'RT.h', text: 'Hồi yếu, bị chặn', color: 'red' },
          { type: 'vnote', x: 'RT-1', text: 'Thấp', color: 'red' }
        ]
      },
      steps: [
        'Nến phá hỗ trợ với volume cao nhưng <b>đóng cửa gần đáy</b>, dưới hỗ trợ.',
        'Nhịp hồi sau đó <b>yếu, volume thấp</b>, bị chặn ngay dưới hỗ trợ cũ (hỗ trợ đã thành kháng cự).',
        'Đây là <b>phá vỡ thật</b>, không phải Spring. Giá tiếp tục giảm. Người mua sớm cần thoát lệnh khi giá không quay lại được.'
      ],
      note: '<p>Spring chỉ được xác nhận khi giá <b>quay lại</b> trong vùng. Đừng mua chỉ vì giá vừa xuyên hỗ trợ.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'Spring là gì?',
      options: ['Nhịp tăng vượt kháng cự', 'Giá phá xuống dưới hỗ trợ vùng tích lũy rồi nhanh chóng quay lại trong vùng', 'Nến volume cao nhất', 'Đỉnh của vùng'], answer: 1,
      explain: 'Spring là cú rũ bỏ dưới hỗ trợ trong giai đoạn C.' },
    { level: 1, q: 'Spring xảy ra ở giai đoạn nào của tích lũy?',
      options: ['A', 'B', 'C', 'E'], answer: 2,
      explain: 'Giai đoạn C là giai đoạn kiểm tra cuối cùng: Spring và Test.' },
    { level: 1, q: 'Mục đích nào KHÔNG phải của Spring?',
      options: ['Quét stop loss của người mua', 'Dụ người bán khống theo breakout', 'Kiểm tra nguồn cung còn lại', 'Phân phối hàng ở giá cao'], answer: 3,
      explain: 'Phân phối ở giá cao là việc của giai đoạn phân phối, không phải Spring.' },
    { level: 2, q: 'Spring #3 có đặc điểm gì và nên hành động thế nào?',
      options: ['Xuyên sâu, vol rất cao – mua ngay', 'Xuyên nhẹ, vol thấp – cung đã cạn, có thể mua khi giá quay lại vùng', 'Không quay lại – bán khống', 'Vol bằng 0 – bỏ qua'], answer: 1,
      explain: 'Spring #3 cho thấy không còn cung đáng kể, có thể vào lệnh sớm.' },
    { level: 2, q: 'Sau một Spring có volume rất cao (Spring #1), nên làm gì?',
      options: ['Mua ngay toàn bộ', 'Chờ Test với volume thấp trước khi mua', 'Bán khống', 'Bỏ qua cấu trúc'], answer: 1,
      explain: 'Volume cao = còn nhiều cung. Test vol thấp xác nhận cung đã cạn.' },
    { level: 2, q: 'Quan sát nến X. Đánh giá theo Wyckoff?',
      chart: { seed: 71, start: 104, height: 330, volume: true, volAvg: true,
        seq: [ { to: 108, n: 3, vol: 1 }, { to: 100.6, n: 4, vol: 1.1 }, { to: 107.6, n: 4, vol: 0.9 }, { to: 100.9, n: 4, vol: 0.8 }, { to: 107, n: 3, vol: 0.8 }, { to: 101, n: 3, vol: 0.7 }, { c: [101, 101.2, 99.9, 100.9], vol: 0.45, mark: 'X' }, { to: 102.5, n: 2, vol: 1.1 } ],
        ann: [ { type: 'line', x1: 0, x2: 'end', y: 100.5, color: 'green', label: 'Hỗ trợ', labelPos: 'left', below: true }, { type: 'box', x1: 'X', label: 'X', color: 'navy', below: true }, { type: 'vnote', x: 'X', text: '?', color: 'navy' } ] },
      options: ['Phá vỡ thật – bán khống', 'Spring #3: xuyên nhẹ, vol thấp, đóng cửa quay lại – tín hiệu mua', 'Buying Climax', 'UTAD'], answer: 1,
      explain: 'Xuyên nhẹ dưới hỗ trợ, vol thấp nhất, đóng lại trong vùng: Spring #3.' },
    { level: 2, q: 'Test sau Spring thành công có đặc điểm nào?',
      options: ['Volume cao hơn Spring, đáy thấp hơn', 'Volume thấp hơn rõ rệt, đáy thường cao hơn đáy Spring, đóng cửa nửa trên', 'Nến giảm rộng đóng sát đáy', 'Không có nến'], answer: 1,
      explain: 'Test vol thấp với đáy cao hơn xác nhận cung đã cạn.' },
    { level: 3, q: 'Giá phá hỗ trợ, đóng cửa sát đáy, nhịp hồi sau đó volume thấp bị chặn dưới hỗ trợ cũ. Kết luận?',
      options: ['Spring – mua', 'Phá vỡ thật – không phải Spring; tránh mua, có thể là tái phân phối', 'Test thành công', 'SOS'], answer: 1,
      explain: 'Spring phải quay lại trong vùng; ở đây hỗ trợ đã thành kháng cự.' },
    { level: 3, q: 'Spring #3: đỉnh nến 101.2, đáy 99.9. Entry 101.3, SL 99.7, TP đỉnh AR 108.2. R:R xấp xỉ?',
      options: ['1:2', '1:3', '1:4.3', '1:6'], answer: 2,
      explain: 'Rủi ro 1.6; lợi nhuận 6.9 → ≈ 1:4.3.' },
    { level: 3, q: 'Chiến lược phân bổ vốn hợp lý giữa giai đoạn C và D?',
      options: ['Vào 100% ở giai đoạn A', 'Vào một phần (ví dụ 50%) tại Spring/Test ở giai đoạn C, phần còn lại tại LPS ở giai đoạn D', 'Không bao giờ vào giai đoạn C', 'Vào 200% bằng đòn bẩy'], answer: 1,
      explain: 'Giai đoạn C cho R:R tốt nhất, giai đoạn D cho xác suất cao hơn; chia vốn để cân bằng.' }
  ]
},

/* ======================================================
   BÀI 6 — UTAD, SOW & LPSY
   ====================================================== */
{
  id: 'l6',
  level: 3,
  duration: '40 phút',
  title: 'UTAD, SOW & LPSY: giao dịch phân phối',
  summary: 'Upthrust và UTAD, Sign of Weakness, Last Point of Supply: cách nhận diện và vào lệnh bán, bảo vệ lệnh mua.',
  goals: 'Biết chính xác thời điểm Composite Man hoàn tất phân phối để thoát lệnh mua và vào lệnh bán có R:R tốt.',
  theory: `
    <h2>1. Upthrust (UT) và UTAD</h2>
    <div class="def">
      <div>UT – Upthrust</div><div>Giá vượt nhẹ lên trên kháng cự (đỉnh BC) rồi quay lại trong <b>giai đoạn B</b>. Kiểm tra cầu ở giá cao.</div>
      <div>UTAD</div><div><b>Upthrust After Distribution</b>: cú vượt đỉnh <b>cuối cùng</b> ở <b>giai đoạn C</b>. Thường mạnh hơn UT, kèm tin tốt, dụ người mua breakout và kích hoạt stop loss của người bán khống, sau đó giá sụp xuống.</div>
    </div>
    <p>UTAD đối xứng với Spring. Không phải cấu trúc phân phối nào cũng có UTAD.</p>

    <h3>Dấu hiệu UTAD thất bại (tín hiệu bán)</h3>
    <ul class="checklist">
      <li>Giá vượt kháng cự nhưng <b>không giữ được</b>, đóng cửa quay lại trong vùng trong 1–3 nến.</li>
      <li>Volume tăng khi vượt đỉnh nhưng giá không tiến xa (phân kỳ nỗ lực – kết quả).</li>
      <li>Các nến sau đó giảm với volume tăng.</li>
    </ul>

    <h2>2. SOW – Sign of Weakness</h2>
    <ul>
      <li>Nhịp giảm <b>mạnh, nến rộng, volume lớn</b>.</li>
      <li>Xuống tới hoặc <b>xuyên qua biên dưới</b> (đáy AR) hoặc vùng giữa cấu trúc.</li>
      <li>Xác nhận cung đã chiếm quyền kiểm soát (giai đoạn D).</li>
    </ul>

    <h2>3. LPSY – Last Point of Supply</h2>
    <ul>
      <li>Nhịp hồi lên <b>yếu</b> sau SOW, biên độ hẹp, <b>volume thấp</b>.</li>
      <li>Tạo <b>đỉnh thấp hơn</b>, thường bị chặn ở vùng giữa cấu trúc hoặc ngay dưới biên dưới vừa bị phá (hỗ trợ cũ thành kháng cự).</li>
      <li>Là điểm bán khống có xác suất cao nhất. Có thể có nhiều LPSY.</li>
    </ul>

    <div class="table-wrap"><table>
      <tr><th>Tích lũy</th><th>↔</th><th>Phân phối</th></tr>
      <tr><td>Spring</td><td>↔</td><td>UTAD</td></tr>
      <tr><td>SOS</td><td>↔</td><td>SOW</td></tr>
      <tr><td>LPS</td><td>↔</td><td>LPSY</td></tr>
      <tr><td>BU (kiểm tra lại kháng cự đã phá)</td><td>↔</td><td>Hồi kiểm tra hỗ trợ đã phá</td></tr>
    </table></div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>UTAD: cú vượt đỉnh cuối cùng (giai đoạn C) rồi thất bại.</li>
        <li>SOW: giảm mạnh vol lớn qua biên dưới/vùng giữa → cung thắng thế.</li>
        <li>LPSY: hồi yếu vol thấp sau SOW → điểm bán tốt nhất.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Kế hoạch giao dịch phân phối</h2>
    <h3>Setup bán 1: UTAD thất bại</h3>
    <ol class="steps">
      <li>Cấu trúc phân phối rõ (BC, AR, ST); giá vượt đỉnh BC (UTAD).</li>
      <li>Chờ giá <b>đóng cửa quay lại dưới kháng cự</b>.</li>
      <li>Entry: Sell khi nến xác nhận đóng cửa dưới kháng cự. SL: trên đỉnh UTAD.</li>
      <li>TP1: biên dưới (đáy AR). TP2: đếm Nhân – Quả.</li>
    </ol>

    <h3>Setup bán 2: LPSY sau SOW (xác suất cao nhất)</h3>
    <ol class="steps">
      <li>Xuất hiện SOW với volume lớn.</li>
      <li>Chờ nhịp hồi volume thấp, biên độ hẹp (LPSY), bị chặn tại kháng cự (vùng giữa hoặc hỗ trợ cũ).</li>
      <li>Entry: khi nến tiếp theo phá đáy nến hồi. SL: trên đỉnh LPSY.</li>
    </ol>

    <h3>Bảo vệ lệnh mua khi nhận diện phân phối</h3>
    <div class="table-wrap"><table>
      <tr><th>Sự kiện</th><th>Hành động với lệnh mua</th></tr>
      <tr><td>Buying Climax</td><td>Chốt 30–50%</td></tr>
      <tr><td>AR giảm sâu</td><td>Dời SL xuống dưới đáy AR</td></tr>
      <tr><td>UTAD thất bại</td><td>Chốt thêm phần lớn</td></tr>
      <tr><td>SOW</td><td>Thoát toàn bộ</td></tr>
    </table></div>
  `,
  examples: [
    {
      title: 'UTAD thất bại → lệnh bán',
      desc: 'Giá vượt đỉnh vùng rồi quay lại ngay, kế hoạch bán với SL trên đỉnh UTAD.',
      chart: {
        seed: 77, start: 96, height: 410, volume: true, volAvg: true,
        seq: [ { to: 106, n: 5, vol: 1.3 }, { c: [106, 107.4, 105.6, 106.8], vol: 2.6, mark: 'BC' }, { to: 101, n: 4, vol: 1.3, mark: 'AR' }, { to: 106.4, n: 4, vol: 0.9 }, { to: 101.6, n: 3, vol: 1 }, { to: 106.6, n: 3, vol: 0.9 },
          { c: [106.6, 109.4, 106.4, 107.0], vol: 2.1, mark: 'UT' }, { c: [107.0, 107.2, 105.9, 106.2], vol: 1.3, mark: 'E' }, { to: 99, n: 6, vol: 1.6 } ],
        ann: [
          { type: 'line', x1: 'BC', x2: 'end', y: 'BC.h', color: 'red', label: 'Kháng cự (đỉnh BC)', labelPos: 'left' },
          { type: 'line', x1: 'AR', x2: 'end', y: 'AR.l', color: 'green', label: 'Biên dưới (đáy AR)', labelPos: 'left', below: true },
          { type: 'box', x1: 'UT', label: 'UTAD', color: 'orange' },
          { type: 'vnote', x: 'UT', text: 'Cao', color: 'orange' },
          { type: 'trade', x1: 'E+1', x2: 'end', entry: 106.2, sl: 109.8, tp: 99.4 }
        ]
      },
      legend: [['orange', 'UTAD'], ['green', 'Lợi nhuận']],
      steps: [
        'Cấu trúc phân phối: BC tạo đỉnh, AR tạo đáy, giá dao động trong vùng (giai đoạn B).',
        '<b>UTAD</b>: giá vượt mạnh lên trên đỉnh BC với volume cao, nhưng đóng cửa ngay dưới vùng đỉnh. Nến sau đóng cửa giảm thêm: UTAD thất bại.',
        'Entry bán khi xác nhận; SL trên đỉnh UTAD; TP tại biên dưới và xa hơn. R:R ≈ 1:1.9 đến biên dưới, tốt hơn nhiều nếu giữ đến khi phá vùng.'
      ]
    },
    {
      title: 'SOW và LPSY → lệnh bán xác suất cao',
      desc: 'Nhịp giảm mạnh qua biên dưới, nhịp hồi yếu volume thấp là điểm bán.',
      chart: wyChart(window.WY_DIST, [
        { type: 'line', x1: 'BC', x2: 'end', y: 'BC.h', color: 'red', label: 'Kháng cự', labelPos: 'left' },
        { type: 'line', x1: 'AR', x2: 'end', y: 'AR.l', color: 'green', label: 'Biên dưới', labelPos: 'left', below: true },
        { type: 'point', at: 'UTAD.h', text: 'UTAD', color: 'orange' },
        { type: 'point', at: 'SOW.l', text: 'SOW', color: 'red' },
        { type: 'vnote', x: 'SOW-1', text: 'Vol lớn', color: 'red' }, { type: 'vnote', x: 'LPSY', text: 'Thấp', color: 'red' },
        { type: 'trade', x1: 'LPSY+1', x2: 'end', entry: 101.6, sl: 103.6, tp: 95 }
      ]),
      legend: [['red', 'SOW / LPSY'], ['green', 'Lợi nhuận']],
      steps: [
        'Sau UTAD, <b>SOW</b>: giá giảm mạnh với volume lớn, xuyên qua biên dưới. Cung đã chiếm quyền kiểm soát.',
        '<b>LPSY</b>: nhịp hồi yếu, biên độ hẹp, <b>volume thấp</b>, không vượt nổi vùng giữa.',
        'Entry bán khi giá phá đáy nến hồi; SL trên đỉnh LPSY; TP theo đếm nguyên nhân. R:R > 1:3.'
      ],
      note: '<p>LPSY sau SOW là điểm bán an toàn nhất vì phân phối đã được xác nhận bằng hành động giá và volume.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'UTAD là viết tắt của gì?',
      options: ['Up Trend And Down', 'Upthrust After Distribution', 'Under The Average Distribution', 'Up To A Demand'], answer: 1,
      explain: 'UTAD: Upthrust sau phân phối, cú vượt đỉnh cuối cùng.' },
    { level: 1, q: 'UTAD thường xảy ra ở giai đoạn nào?',
      options: ['A', 'B', 'C', 'E'], answer: 2,
      explain: 'UTAD là bài kiểm tra cuối cùng ở giai đoạn C, đối xứng với Spring.' },
    { level: 1, q: 'LPSY có đặc điểm gì?',
      options: ['Nhịp tăng mạnh volume lớn', 'Nhịp hồi yếu sau SOW, volume thấp, tạo đỉnh thấp hơn', 'Đỉnh cao nhất vùng', 'Cao trào bán'], answer: 1,
      explain: 'LPSY là điểm cung cuối cùng trước khi giá giảm mạnh.' },
    { level: 2, q: 'Dấu hiệu nào cho thấy UTAD đã thất bại (tín hiệu bán)?',
      options: ['Giá giữ được trên kháng cự nhiều nến với vol tăng', 'Giá vượt kháng cự nhưng nhanh chóng đóng cửa quay lại trong vùng, các nến sau giảm với volume tăng', 'Volume bằng 0', 'Giá đi ngang'], answer: 1,
      explain: 'Không giữ được breakout là dấu hiệu cầu đã cạn ở vùng giá cao.' },
    { level: 2, q: 'Stop loss cho lệnh bán sau UTAD đặt ở đâu?',
      options: ['Dưới đáy AR', 'Trên đỉnh UTAD', 'Tại giá vào lệnh', 'Không cần'], answer: 1,
      explain: 'Nếu giá vượt lại đỉnh UTAD, kịch bản phân phối bị vô hiệu.' },
    { level: 2, q: 'Quan sát biểu đồ. Điểm "?" là sự kiện gì?',
      chart: wyChart(window.WY_DIST, [ { type: 'line', x1: 'BC', x2: 'end', y: 'BC.h', color: 'red' }, { type: 'line', x1: 'AR', x2: 'end', y: 'AR.l', color: 'green', below: true }, { type: 'point', at: 'SOW.l', text: '?', color: 'navy' } ], { height: 340 }),
      options: ['Spring', 'SOW: nhịp giảm mạnh, volume lớn, xuyên biên dưới', 'LPS', 'AR'], answer: 1,
      explain: 'Sau UTAD, nhịp giảm mạnh qua biên dưới với vol lớn là Sign of Weakness.' },
    { level: 2, q: 'Đang giữ lệnh mua, xuất hiện Buying Climax với volume cực lớn. Hành động hợp lý?',
      options: ['Mua thêm gấp đôi', 'Chốt lời một phần (30–50%), theo dõi các sự kiện phân phối tiếp theo', 'Bỏ SL', 'Không làm gì'], answer: 1,
      explain: 'BC là dấu hiệu đầu tiên của khả năng phân phối.' },
    { level: 3, q: 'Vì sao LPSY được xem là điểm bán an toàn hơn UTAD?',
      options: ['Vì LPSY luôn ở giá cao hơn', 'Vì tại LPSY, phân phối đã được xác nhận bằng SOW; xác suất cao hơn dù giá vào thấp hơn', 'Vì UTAD không tồn tại', 'Không có khác biệt'], answer: 1,
      explain: 'Đánh đổi R:R lấy xác suất: SOW đã xác nhận cung chiếm ưu thế.' },
    { level: 3, q: 'LPSY: entry 101.6, SL 103.6, TP 95. R:R?',
      options: ['1:1.5', '1:2.3', '1:3.3', '1:5'], answer: 2,
      explain: 'Rủi ro 2.0; lợi nhuận 6.6 → 1:3.3.' },
    { level: 3, q: 'Giá vượt đỉnh BC với volume lớn và giữ được trên kháng cự nhiều nến, các nhịp hồi vol thấp. Kết luận?',
      options: ['UTAD, bán ngay', 'Không phải UTAD; có thể là tái tích lũy và xu hướng tăng tiếp diễn. Tránh bán khống', 'SOW', 'Phân phối chắc chắn'], answer: 1,
      explain: 'UTAD phải thất bại. Giữ được breakout với nhịp hồi vol thấp là dấu hiệu sức mạnh.' }
  ]
},

/* ======================================================
   BÀI 7 — TÁI TÍCH LŨY & ĐẾM NHÂN – QUẢ
   ====================================================== */
{
  id: 'l7',
  level: 3,
  duration: '45 phút',
  title: 'Tái tích lũy, tái phân phối & đo mục tiêu Nhân – Quả',
  summary: 'Phân biệt tái tích lũy với phân phối, tái phân phối với tích lũy; dùng phương pháp đếm Point & Figure để ước tính mục tiêu giá.',
  goals: 'Đọc đúng bản chất vùng đi ngang giữa xu hướng và ước tính mục tiêu lợi nhuận dựa trên độ lớn nguyên nhân.',
  theory: `
    <h2>1. Tái tích lũy (Re-accumulation)</h2>
    <p>Vùng đi ngang <b>giữa một xu hướng tăng</b>, nơi Composite Man tạm dừng để hấp thụ lượng cung từ người chốt lời, rồi tiếp tục đẩy giá lên. Cấu trúc giống tích lũy: có thể có Spring/Shakeout, SOS, LPS.</p>

    <h2>2. Tái phân phối (Re-distribution)</h2>
    <p>Vùng đi ngang <b>giữa một xu hướng giảm</b>, nơi Composite Man bán thêm vào các nhịp hồi trước khi giá giảm tiếp. Cấu trúc giống phân phối: có UT, SOW, LPSY.</p>

    <h2>3. Phân biệt tái tích lũy và phân phối</h2>
    <div class="table-wrap"><table>
      <tr><th>Dấu hiệu</th><th>Tái tích lũy</th><th>Phân phối</th></tr>
      <tr><td>Nhịp giảm trong vùng</td><td>Volume thấp, biên độ hẹp</td><td>Volume lớn, biên độ rộng</td></tr>
      <tr><td>Nhịp tăng trong vùng</td><td>Volume lớn</td><td>Volume thấp, yếu</td></tr>
      <tr><td>Đáy trong vùng</td><td>Cao dần hoặc giữ ngang</td><td>Thấp dần (có SOW)</td></tr>
      <tr><td>Sự kiện giai đoạn C</td><td>Spring / Shakeout</td><td>UTAD</td></tr>
      <tr><td>Sức mạnh tương đối</td><td>Mạnh hơn thị trường chung</td><td>Yếu hơn thị trường chung</td></tr>
    </table></div>

    <h2>4. Đo mục tiêu bằng Point & Figure (P&F)</h2>
    <p>Wyckoff dùng biểu đồ <b>Point & Figure</b> (chỉ ghi nhận thay đổi giá, bỏ qua thời gian) để đo "nguyên nhân".</p>
    <ol class="steps">
      <li>Dựng biểu đồ P&F với kích thước ô (box size) và số ô đảo chiều (thường 3 ô).</li>
      <li>Trong vùng tích lũy, chọn <b>dòng đếm</b> (thường là mức giá của LPS hoặc vùng giữa) và <b>đếm số cột</b> từ phải sang trái đến điểm bắt đầu vùng (thường là SC hoặc PS).</li>
      <li><b>Mục tiêu = Số cột × Box size × Số ô đảo chiều</b>, cộng vào:
        <ul>
          <li>Đáy thấp nhất của vùng → mục tiêu <b>thận trọng</b> (tối thiểu).</li>
          <li>Dòng đếm (LPS) → mục tiêu <b>mở rộng</b>.</li>
        </ul>
      </li>
    </ol>

    <div class="callout warn">
      <b class="c-title">Ước tính gần đúng trên biểu đồ nến</b>
      <p>Nếu không dùng P&F, có thể ước tính thô: vùng đi ngang <b>càng dài</b> (nhiều tuần/tháng) thì mục tiêu càng xa, thường gấp 1–3 lần chiều cao vùng. Đây chỉ là gợi ý, nên kết hợp với kháng cự/hỗ trợ lớn phía trước.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Tái tích lũy: nghỉ giữa uptrend, có Spring/SOS; phân phối: có UTAD/SOW.</li>
        <li>Volume nhịp giảm và hướng của đáy là chìa khóa phân biệt.</li>
        <li>P&F: Mục tiêu = số cột × box × đảo chiều, cộng vào đáy vùng hoặc LPS.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Quy trình đánh giá vùng đi ngang giữa xu hướng</h2>
    <ol class="steps">
      <li>Xác định xu hướng trước vùng (tăng hay giảm) và độ dài của nó.</li>
      <li>So sánh volume nhịp tăng và nhịp giảm trong vùng.</li>
      <li>Theo dõi hướng của các đáy và đỉnh trong vùng.</li>
      <li>Chờ sự kiện giai đoạn C (Spring hay UTAD) và giai đoạn D (SOS hay SOW).</li>
      <li>Kết luận và lập kế hoạch: tái tích lũy → mua tại LPS/BU; phân phối → bán tại LPSY.</li>
      <li>Ước tính mục tiêu bằng đếm P&F; đối chiếu với vùng kháng cự lớn.</li>
    </ol>

    <h3>Ví dụ tính mục tiêu P&F</h3>
    <div class="table-wrap"><table>
      <tr><th>Thông số</th><th>Giá trị</th></tr>
      <tr><td>Box size</td><td>500đ</td></tr>
      <tr><td>Số ô đảo chiều</td><td>3</td></tr>
      <tr><td>Số cột đếm trên dòng LPS (46,500đ)</td><td>12 cột</td></tr>
      <tr><td>Độ lớn nguyên nhân</td><td>12 × 500 × 3 = <b>18,000đ</b></td></tr>
      <tr><td>Mục tiêu thận trọng (từ đáy Spring 39,000đ)</td><td>39,000 + 18,000 = <b>57,000đ</b></td></tr>
      <tr><td>Mục tiêu mở rộng (từ LPS 46,500đ)</td><td>46,500 + 18,000 = <b>64,500đ</b></td></tr>
    </table></div>
  `,
  examples: [
    {
      title: 'Tái tích lũy giữa xu hướng tăng',
      desc: 'Vùng đi ngang với nhịp giảm volume thấp, Shakeout, rồi SOS tiếp diễn xu hướng.',
      chart: {
        seed: 79, start: 90, height: 410, volume: true, volAvg: true,
        seq: [ { to: 105, n: 8, vol: 1.5 }, { to: 101.2, n: 3, vol: 1.0 }, { to: 104.6, n: 3, vol: 1.1 }, { to: 101.4, n: 3, vol: 0.6 }, { to: 104.4, n: 3, vol: 1.0 },
          { c: [104.4, 104.6, 100.4, 103.8], vol: 1.1, mark: 'SP' }, { to: 107, n: 3, vol: 1.8, mark: 'SOS' }, { to: 105.3, n: 2, vol: 0.5, mark: 'LPS' }, { to: 115, n: 6, vol: 1.5 } ],
        ann: [
          { type: 'zone', x1: 8, x2: 'SP', y1: 100.9, y2: 105.3, color: 'blue', opacity: 0.08, label: 'Tái tích lũy', labelPos: 'left' },
          { type: 'point', at: 'SP.l', text: 'Shakeout', color: 'orange' },
          { type: 'point', at: 'SOS.h', text: 'SOS', color: 'green' }, { type: 'point', at: 'LPS.l', text: 'LPS', color: 'green' },
          { type: 'vnote', x: 'LPS', text: 'Thấp', color: 'green' }
        ]
      },
      legend: [['blue', 'Vùng tái tích lũy'], ['green', 'Dấu hiệu sức mạnh']],
      steps: [
        'Xu hướng tăng mạnh, sau đó giá đi ngang: chốt lời hay phân phối?',
        'Trong vùng: nhịp giảm có <b>volume thấp</b>, nhịp tăng có volume cao hơn. Đáy vùng được giữ vững: dấu hiệu tái tích lũy.',
        '<b>Shakeout</b> rũ bỏ dưới đáy vùng rồi phục hồi; <b>SOS</b> vượt đỉnh vùng với volume lớn; <b>LPS</b> volume thấp là điểm mua. Xu hướng tăng tiếp diễn.'
      ]
    },
    {
      title: 'Tái phân phối giữa xu hướng giảm',
      desc: 'Vùng đi ngang với nhịp hồi yếu, Upthrust, rồi SOW tiếp diễn xu hướng giảm.',
      chart: {
        seed: 81, start: 120, height: 410, volume: true, volAvg: true,
        seq: [ { to: 105, n: 8, vol: 1.5 }, { to: 108.8, n: 3, vol: 1.0 }, { to: 105.4, n: 3, vol: 1.2 }, { to: 108.6, n: 3, vol: 0.6 }, { to: 105.6, n: 3, vol: 1.1 },
          { c: [105.6, 109.6, 105.4, 106.2], vol: 1.2, mark: 'UT' }, { to: 103, n: 3, vol: 1.8, mark: 'SOW' }, { to: 104.7, n: 2, vol: 0.5, mark: 'LPSY' }, { to: 95, n: 6, vol: 1.5 } ],
        ann: [
          { type: 'zone', x1: 8, x2: 'UT', y1: 104.7, y2: 109.1, color: 'red', opacity: 0.07, label: 'Tái phân phối', labelPos: 'left' },
          { type: 'point', at: 'UT.h', text: 'Upthrust', color: 'orange' },
          { type: 'point', at: 'SOW.l', text: 'SOW', color: 'red' }, { type: 'point', at: 'LPSY.h', text: 'LPSY', color: 'red' },
          { type: 'vnote', x: 'LPSY', text: 'Thấp', color: 'red' }
        ]
      },
      legend: [['red', 'Vùng tái phân phối & dấu hiệu yếu kém']],
      steps: [
        'Xu hướng giảm, sau đó giá đi ngang.',
        'Nhịp hồi trong vùng có volume thấp, nhịp giảm volume cao hơn: cung vẫn chiếm ưu thế.',
        '<b>Upthrust</b> vượt đỉnh vùng rồi thất bại; <b>SOW</b> phá đáy vùng; <b>LPSY</b> hồi yếu là điểm bán. Xu hướng giảm tiếp diễn.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Tái tích lũy (Re-accumulation) là gì?',
      options: ['Vùng đi ngang ở đáy sau xu hướng giảm', 'Vùng đi ngang giữa xu hướng tăng, Composite Man hấp thụ cung rồi tiếp tục đẩy giá lên', 'Vùng phân phối ở đỉnh', 'Cao trào bán'], answer: 1,
      explain: 'Tái tích lũy là nhịp nghỉ để tiếp diễn xu hướng tăng.' },
    { level: 1, q: 'Wyckoff dùng loại biểu đồ nào để đo "nguyên nhân" và ước tính mục tiêu?',
      options: ['Biểu đồ đường', 'Point & Figure', 'Biểu đồ tròn', 'Heikin Ashi'], answer: 1,
      explain: 'P&F bỏ qua thời gian, chỉ ghi nhận thay đổi giá, phù hợp để đếm nguyên nhân.' },
    { level: 1, q: 'Tái phân phối xảy ra ở đâu?',
      options: ['Giữa xu hướng giảm', 'Đáy thị trường', 'Giữa xu hướng tăng', 'Không tồn tại'], answer: 0,
      explain: 'Tái phân phối là nhịp nghỉ giữa xu hướng giảm trước khi giảm tiếp.' },
    { level: 2, q: 'Trong vùng đi ngang sau xu hướng tăng, nhịp giảm có volume thấp, nhịp tăng volume cao, đáy giữ vững. Kết luận?',
      options: ['Phân phối', 'Có khả năng tái tích lũy', 'Tái phân phối', 'Không kết luận được'], answer: 1,
      explain: 'Volume nghiêng về cầu và đáy giữ vững là đặc điểm tái tích lũy.' },
    { level: 2, q: 'Công thức mục tiêu P&F theo Wyckoff là gì?',
      options: ['Số nến × giá', 'Số cột × Box size × Số ô đảo chiều', 'Chiều cao vùng ÷ 2', 'Giá đóng cửa × 1.618'], answer: 1,
      explain: 'Độ lớn nguyên nhân = số cột đếm × box × reversal.' },
    { level: 2, q: 'Quan sát biểu đồ. Vùng đi ngang này có khả năng là gì?',
      chart: { seed: 79, start: 90, height: 330, volume: true, volAvg: true,
        seq: [ { to: 105, n: 8, vol: 1.5 }, { to: 101.2, n: 3, vol: 1.0 }, { to: 104.6, n: 3, vol: 1.1 }, { to: 101.4, n: 3, vol: 0.6 }, { to: 104.4, n: 3, vol: 1.0 }, { c: [104.4, 104.6, 100.4, 103.8], vol: 1.1, mark: 'SP' }, { to: 107, n: 3, vol: 1.8, mark: 'SOS' } ],
        ann: [ { type: 'zone', x1: 8, x2: 'SP', y1: 100.9, y2: 105.3, color: 'navy', opacity: 0.07, label: '?', labelPos: 'left' } ] },
      options: ['Phân phối – bán khống', 'Tái tích lũy: sau uptrend, có Shakeout và SOS vượt đỉnh vùng với volume lớn', 'Tái phân phối', 'Cao trào bán'], answer: 1,
      explain: 'Shakeout + SOS + bối cảnh xu hướng tăng = tái tích lũy.' },
    { level: 2, q: 'Box 1 USD, đảo chiều 3 ô, đếm được 10 cột. Độ lớn nguyên nhân là?',
      options: ['10 USD', '13 USD', '30 USD', '300 USD'], answer: 2,
      explain: '10 × 1 × 3 = 30 USD.' },
    { level: 3, q: 'Tiếp câu trên: đáy thấp nhất vùng là 120 USD, LPS tại 128 USD. Mục tiêu thận trọng và mở rộng?',
      options: ['150 và 158 USD', '130 và 138 USD', '120 và 128 USD', '90 và 98 USD'], answer: 0,
      explain: 'Thận trọng: 120 + 30 = 150. Mở rộng: 128 + 30 = 158.' },
    { level: 3, q: 'Dấu hiệu quan trọng nhất phân biệt phân phối với tái tích lũy là gì?',
      options: ['Màu nến', 'Volume ở nhịp giảm và hướng của đáy; sự kiện giai đoạn C/D (UTAD/SOW so với Spring/SOS)', 'Số lượng nến', 'Tin tức'], answer: 1,
      explain: 'Hành vi volume và sự kiện then chốt cho biết Composite Man đang mua hay bán.' },
    { level: 3, q: 'Vì sao cần đối chiếu mục tiêu P&F với kháng cự lớn phía trước?',
      options: ['Không cần đối chiếu', 'Vì mục tiêu P&F là ước tính; kháng cự lớn có thể chặn giá trước mục tiêu, cần quản lý chốt lời hợp lý', 'Vì P&F luôn sai', 'Vì kháng cự không tồn tại'], answer: 1,
      explain: 'Kết hợp nhiều công cụ giúp đặt mục tiêu thực tế.' }
  ]
},

/* ======================================================
   BÀI 8 — CHIẾN LƯỢC VÀO LỆNH WYCKOFF
   ====================================================== */
{
  id: 'l8',
  level: 3,
  duration: '45 phút',
  title: 'Chiến lược vào lệnh theo Wyckoff',
  summary: 'Các điểm vào lệnh mua/bán theo giai đoạn, đặt stop loss, mục tiêu, phân bổ vốn, checklist và kế hoạch giao dịch hoàn chỉnh.',
  goals: 'Biến kiến thức cấu trúc Wyckoff thành kế hoạch giao dịch cụ thể với quản trị rủi ro chặt chẽ.',
  theory: `
    <h2>1. Ba điểm vào lệnh MUA trong tích lũy</h2>
    <div class="table-wrap"><table>
      <tr><th>#</th><th>Điểm vào</th><th>Giai đoạn</th><th>Stop loss</th><th>Ưu / nhược</th></tr>
      <tr><td>①</td><td>Spring #3 hoặc Test sau Spring</td><td>C</td><td>Dưới đáy Spring/Test</td><td>R:R tốt nhất; xác suất trung bình</td></tr>
      <tr><td>②</td><td>LPS sau SOS</td><td>D</td><td>Dưới đáy LPS</td><td>Cân bằng R:R và xác suất</td></tr>
      <tr><td>③</td><td>BU – hồi kiểm tra kháng cự vừa phá</td><td>D/E</td><td>Dưới vùng kháng cự cũ</td><td>Xác suất cao nhất; giá vào cao hơn</td></tr>
    </table></div>

    <h2>2. Ba điểm vào lệnh BÁN trong phân phối</h2>
    <div class="table-wrap"><table>
      <tr><th>#</th><th>Điểm vào</th><th>Giai đoạn</th><th>Stop loss</th></tr>
      <tr><td>①</td><td>UTAD thất bại</td><td>C</td><td>Trên đỉnh UTAD</td></tr>
      <tr><td>②</td><td>LPSY sau SOW</td><td>D</td><td>Trên đỉnh LPSY</td></tr>
      <tr><td>③</td><td>Hồi kiểm tra hỗ trợ vừa phá</td><td>D/E</td><td>Trên vùng hỗ trợ cũ</td></tr>
    </table></div>

    <h2>3. Mục tiêu lợi nhuận</h2>
    <ul>
      <li><b>TP1</b>: biên đối diện của vùng (đỉnh AR trong tích lũy).</li>
      <li><b>TP2</b>: mục tiêu thận trọng theo đếm P&F.</li>
      <li><b>TP3</b>: mục tiêu mở rộng P&F hoặc kháng cự lớn tiếp theo.</li>
    </ul>

    <h2>4. Quản trị rủi ro & phân bổ vốn</h2>
    <ul class="checklist">
      <li>Tổng rủi ro cho một ý tưởng: tối đa 1% tài khoản.</li>
      <li>Chia vào lệnh: ví dụ 40% tại ①, 40% tại ②, 20% tại ③.</li>
      <li>Khi giá đạt TP1: dời SL toàn bộ vị thế về hòa vốn.</li>
      <li>Thoát toàn bộ khi xuất hiện dấu hiệu ngược (ví dụ đang mua mà gặp SOW).</li>
    </ul>

    <h2>5. Kết hợp thị trường chung</h2>
    <p>Wyckoff nhấn mạnh: chỉ mua khi <b>thị trường chung</b> đang tích lũy xong/tăng giá, và chọn tài sản <b>mạnh hơn</b> thị trường. Một cấu trúc tích lũy đẹp sẽ khó thành công nếu chỉ số đang bước vào Markdown.</p>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Mua: Spring/Test (C) → LPS (D) → BU (D/E). Bán: UTAD (C) → LPSY (D) → hồi kiểm tra (D/E).</li>
        <li>SL tại điểm vô hiệu của từng sự kiện; TP theo biên vùng và đếm P&F.</li>
        <li>Rủi ro ≤ 1% mỗi ý tưởng, chia nhỏ điểm vào, thuận thị trường chung.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Checklist giao dịch Wyckoff</h2>
    <ul class="checklist">
      <li>Thị trường chung đang ở giai đoạn phù hợp (tích lũy xong/markup cho lệnh mua)</li>
      <li>Tài sản có sức mạnh tương đối tốt hơn thị trường</li>
      <li>Xác định rõ cấu trúc: SC/BC, AR, ST đã hình thành</li>
      <li>Đang ở giai đoạn C hoặc D, có sự kiện xác nhận (Spring/Test, SOS/LPS hoặc UTAD, SOW/LPSY)</li>
      <li>Volume xác nhận đúng "chữ ký" của tích lũy/phân phối</li>
      <li>SL tại điểm vô hiệu; TP theo biên vùng và P&F; R:R ≥ 1:2</li>
      <li>Rủi ro tổng ≤ 1% tài khoản</li>
    </ul>

    <h3>Mẫu kế hoạch giao dịch</h3>
    <div class="table-wrap"><table>
      <tr><th>Mục</th><th>Nội dung</th></tr>
      <tr><td>Tài sản / khung</td><td>Cổ phiếu A / D1</td></tr>
      <tr><td>Thị trường chung</td><td>VN-Index vượt vùng tích lũy 5 tháng</td></tr>
      <tr><td>Cấu trúc</td><td>Tích lũy 6 tháng: SC 40,000; AR 46,000; Spring 39,000 (vol thấp)</td></tr>
      <tr><td>Giai đoạn hiện tại</td><td>D: SOS vượt 46,000 với vol gấp 2 trung bình</td></tr>
      <tr><td>Điểm vào</td><td>LPS 46,500 (vol thấp) – 60% vốn; BU nếu giá hồi về 46,000 – 40% vốn</td></tr>
      <tr><td>Stop loss</td><td>44,800 (dưới đáy LPS)</td></tr>
      <tr><td>Mục tiêu</td><td>TP1 52,000 · TP2 57,000 (P&F thận trọng) · TP3 64,500 (P&F mở rộng)</td></tr>
      <tr><td>R:R</td><td>≈ 1:3.2 (TP1) · 1:6 (TP2)</td></tr>
    </table></div>
  `,
  examples: [
    {
      title: 'Các điểm vào lệnh MUA trong cấu trúc tích lũy',
      desc: 'Hai điểm vào ① Test (giai đoạn C) và ② LPS (giai đoạn D), với điểm cắt lỗ tương ứng.',
      chart: wyChart(window.WY_ACC, [
        { type: 'line', x1: 'SC', x2: 'end', y: 'SC.l', color: 'green', label: 'Hỗ trợ', labelPos: 'left', below: true },
        { type: 'line', x1: 'AR', x2: 'end', y: 'AR.h', color: 'red', label: 'Kháng cự = TP1', labelPos: 'left' },
        { type: 'point', at: 'SP.l', text: 'Spring', color: 'orange' },
        { type: 'point', at: 'TS.l', text: '① Test', color: 'green', dx: -18 },
        { type: 'point', at: 'SOS.h', text: 'SOS', color: 'green' },
        { type: 'point', at: 'LPS.l', text: '② LPS', color: 'green' },
        { type: 'line', x1: 'TS', x2: 'SOS', y: 'TS.l', color: 'red', label: 'SL ①', labelPos: 'right', below: true },
        { type: 'line', x1: 'LPS-1', x2: 'end', y: 'LPS.l', color: 'red', label: 'SL ②', labelPos: 'right', below: true }
      ]),
      legend: [['green', 'Điểm vào lệnh'], ['red', 'Stop loss & kháng cự']],
      steps: [
        '<b>① Test sau Spring</b> (giai đoạn C): vào sớm nhất, SL dưới đáy Test, R:R rất tốt nhưng cấu trúc chưa được xác nhận hoàn toàn.',
        '<b>SOS</b>: giá vượt kháng cự với volume lớn, xác nhận tích lũy.',
        '<b>② LPS</b> (giai đoạn D): nhịp điều chỉnh volume thấp sau SOS. SL dưới đáy LPS. Xác suất cao hơn.',
        'TP1 tại vùng kháng cự cũ khi giá đã vượt (xác nhận), TP2–TP3 theo đếm P&F.'
      ]
    },
    {
      title: 'Các điểm vào lệnh BÁN trong cấu trúc phân phối',
      desc: 'Hai điểm vào ① sau UTAD thất bại và ② LPSY.',
      chart: wyChart(window.WY_DIST, [
        { type: 'line', x1: 'BC', x2: 'end', y: 'BC.h', color: 'red', label: 'Kháng cự', labelPos: 'left' },
        { type: 'line', x1: 'AR', x2: 'end', y: 'AR.l', color: 'green', label: 'Hỗ trợ = TP1', labelPos: 'left', below: true },
        { type: 'point', at: 'UTAD.h', text: '① sau UTAD', color: 'red' },
        { type: 'point', at: 'SOW.l', text: 'SOW', color: 'red' },
        { type: 'point', at: 'LPSY.h', text: '② LPSY', color: 'red' },
        { type: 'line', x1: 'UTAD', x2: 'SOW', y: 'UTAD.h', color: 'orange', label: 'SL ①', labelPos: 'right' },
        { type: 'line', x1: 'LPSY-1', x2: 'end', y: 'LPSY.h', color: 'orange', label: 'SL ②', labelPos: 'right' }
      ]),
      legend: [['red', 'Điểm vào lệnh bán'], ['orange', 'Stop loss']],
      steps: [
        '<b>① Sau UTAD</b>: khi giá đóng cửa quay lại dưới kháng cự. SL trên đỉnh UTAD.',
        '<b>SOW</b> xác nhận phân phối.',
        '<b>② LPSY</b>: nhịp hồi yếu volume thấp. SL trên đỉnh LPSY, xác suất cao nhất.',
        'TP1 tại biên dưới đã bị phá, TP2–TP3 theo đếm P&F.'
      ]
    },
    {
      title: 'Kế hoạch giao dịch hoàn chỉnh và quản lý vị thế',
      desc: 'Mô phỏng một giao dịch Wyckoff từ lúc vào đến lúc thoát.',
      html: `
        <div class="table-wrap"><table>
          <tr><th>Thời điểm</th><th>Sự kiện</th><th>Hành động</th></tr>
          <tr><td>Tuần 1</td><td>Spring #3 tại 39,000đ, vol thấp, đóng cửa lại trên 40,000đ</td><td>Mua 40% vốn kế hoạch tại 40,500đ, SL 38,700đ</td></tr>
          <tr><td>Tuần 3</td><td>SOS vượt 46,000đ, vol gấp 2 trung bình</td><td>Dời SL lần 1 lên 41,500đ</td></tr>
          <tr><td>Tuần 4</td><td>LPS tại 46,500đ, vol thấp</td><td>Mua thêm 60% vốn kế hoạch, SL chung 44,800đ</td></tr>
          <tr><td>Tuần 7</td><td>Giá đạt 52,000đ (TP1)</td><td>Chốt 30%, dời SL về 47,000đ</td></tr>
          <tr><td>Tuần 11</td><td>Giá đạt 57,000đ (P&F thận trọng)</td><td>Chốt thêm 40%, dời SL lên 52,000đ</td></tr>
          <tr><td>Tuần 14</td><td>Xuất hiện Buying Climax tại 61,000đ, vol cực lớn</td><td>Chốt toàn bộ phần còn lại</td></tr>
        </table></div>`,
      steps: [
        'Vào lệnh nhiều lần theo xác nhận của cấu trúc: Spring (C) rồi LPS (D).',
        'Dời SL theo từng sự kiện xác nhận; chốt lời từng phần tại các mục tiêu.',
        'Thoát hoàn toàn khi xuất hiện dấu hiệu phân phối đầu tiên (Buying Climax). Chu kỳ Wyckoff lặp lại.'
      ],
      note: '<p>Giao dịch Wyckoff là theo dõi "chiến dịch" của Composite Man từ đầu đến cuối, không phải một lệnh đơn lẻ.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'Điểm vào lệnh mua sớm nhất trong cấu trúc tích lũy là?',
      options: ['SC', 'Spring #3 hoặc Test sau Spring (giai đoạn C)', 'BC', 'Đỉnh AR'], answer: 1,
      explain: 'Giai đoạn C là thời điểm vào lệnh sớm nhất với R:R tốt nhất.' },
    { level: 1, q: 'SL cho lệnh mua tại LPS đặt ở đâu?',
      options: ['Trên đỉnh SOS', 'Dưới đáy LPS', 'Tại đỉnh AR', 'Không cần'], answer: 1,
      explain: 'Đáy LPS là điểm vô hiệu của setup.' },
    { level: 2, q: 'Trong 3 điểm vào lệnh mua (Test, LPS, BU), điểm nào có xác suất cao nhất?',
      options: ['Test sau Spring', 'LPS', 'BU – hồi kiểm tra kháng cự vừa phá', 'Tất cả như nhau'], answer: 2,
      explain: 'BU xảy ra khi cấu trúc đã được xác nhận gần như hoàn toàn, nhưng giá vào cao hơn.' },
    { level: 2, q: 'Mục tiêu TP1 hợp lý cho lệnh mua tại Test/Spring là?',
      options: ['Đáy SC', 'Biên trên vùng tích lũy (đỉnh AR)', 'Ngẫu nhiên', 'Không cần TP'], answer: 1,
      explain: 'Biên đối diện của vùng là mục tiêu đầu tiên.' },
    { level: 2, q: 'Quan sát biểu đồ. Điểm vào "?" thuộc giai đoạn nào và SL ở đâu?',
      chart: wyChart(window.WY_DIST, [ { type: 'line', x1: 'BC', x2: 'end', y: 'BC.h', color: 'red' }, { type: 'line', x1: 'AR', x2: 'end', y: 'AR.l', color: 'green', below: true }, { type: 'point', at: 'SOW.l', text: 'SOW', color: 'red' }, { type: 'point', at: 'LPSY.h', text: '?', color: 'navy' } ], { height: 340 }),
      options: ['Giai đoạn A, SL dưới đáy AR', 'Giai đoạn D (LPSY), lệnh bán với SL trên đỉnh LPSY', 'Giai đoạn C, lệnh mua', 'Giai đoạn E, không giao dịch'], answer: 1,
      explain: 'Sau SOW, nhịp hồi yếu là LPSY, giai đoạn D; bán với SL trên đỉnh.' },
    { level: 2, q: 'Vì sao Wyckoff nhấn mạnh xem thị trường chung trước khi mua một cổ phiếu?',
      options: ['Không quan trọng', 'Vì cấu trúc tích lũy đẹp cũng khó thành công nếu thị trường chung đang Markdown', 'Vì luật yêu cầu', 'Vì chỉ số luôn tăng'], answer: 1,
      explain: 'Phần lớn cổ phiếu đi theo thị trường chung.' },
    { level: 3, q: 'Kế hoạch: LPS 46,500, SL 44,800, TP2 57,000. R:R của TP2?',
      options: ['1:3', '1:4.5', 'Khoảng 1:6.2', '1:10'], answer: 2,
      explain: 'Rủi ro 1,700; lợi nhuận 10,500 → ≈ 1:6.2.' },
    { level: 3, q: 'Đang giữ lệnh mua từ tích lũy, giá tăng mạnh rồi xuất hiện Buying Climax với volume cực lớn. Hành động?',
      options: ['Mua thêm', 'Chốt phần lớn/toàn bộ: dấu hiệu đầu tiên của phân phối', 'Bỏ SL', 'Không làm gì'], answer: 1,
      explain: 'BC là tín hiệu cảnh báo chu kỳ chuyển sang phân phối.' },
    { level: 3, q: 'Cách phân bổ vốn hợp lý cho một ý tưởng tích lũy với tổng rủi ro 1%?',
      options: ['Dồn 100% vào giai đoạn A', 'Chia nhiều lần vào theo xác nhận (ví dụ 40% tại Spring/Test, 60% tại LPS), tổng rủi ro không vượt 1%', 'Dùng đòn bẩy tối đa', 'Không đặt SL'], answer: 1,
      explain: 'Chia nhỏ theo xác nhận giúp cân bằng R:R và xác suất.' },
    { level: 3, q: 'Tình huống nào ĐỦ điều kiện mua theo checklist Wyckoff?',
      options: ['Thị trường chung đang Markdown, cổ phiếu yếu hơn chỉ số, mua ở giai đoạn B', 'Thị trường chung vừa thoát tích lũy, cổ phiếu mạnh hơn chỉ số, đã có Spring + SOS, mua tại LPS vol thấp, SL dưới LPS, R:R 1:3, rủi ro 1%', 'Mua ngay tại SC vì giá rẻ', 'Mua tại UTAD vì giá vượt đỉnh'], answer: 1,
      explain: 'Đáp án B hội tụ đủ: thị trường chung, sức mạnh tương đối, cấu trúc xác nhận, điểm vào, rủi ro.' }
  ]
}

]);
