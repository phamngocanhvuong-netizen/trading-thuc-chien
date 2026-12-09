/* ==========================================================
   KHÓA HỌC PHƯƠNG PHÁP WYCKOFF  |  Phần 3 (Chuyên sâu): Bài 9 – 10
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
window.TT_LESSONS['wyckoff'] = (window.TT_LESSONS['wyckoff'] || []).concat([

/* ======================================================
   BÀI 9 — BIẾN THỂ CẤU TRÚC & CẤU TRÚC THẤT BẠI
   ====================================================== */
{
  id: 'l9',
  level: 4,
  duration: '55 phút',
  title: 'Biến thể cấu trúc: không có Spring, cấu trúc dốc & cấu trúc thất bại',
  summary: 'Thị trường thật hiếm khi giống sơ đồ mẫu. Bài này phân tích tích lũy không có Spring, tích lũy/phân phối dốc lên hoặc dốc xuống, và cách nhận ra một cấu trúc tích lũy thất bại biến thành phân phối.',
  goals: 'Áp dụng Wyckoff linh hoạt trên biểu đồ thực, không chờ đợi một Spring không bao giờ đến, và kịp thời thoát lệnh khi cấu trúc thất bại.',
  theory: `
    <h2>1. Sơ đồ mẫu chỉ là bản đồ</h2>
    <p>Sơ đồ Tích lũy #1 (có Spring) và Phân phối #1 (có UTAD) là phiên bản "lý tưởng". Trên thực tế, có ít nhất ba biến thể bạn sẽ gặp thường xuyên.</p>

    <h2>2. Tích lũy không có Spring (Accumulation Schematic #2)</h2>
    <p>Khi cầu đủ mạnh, Composite Man không cần rũ bỏ dưới hỗ trợ. Thay vào đó, giai đoạn C là một <b>LPS</b> (đáy cao hơn) với volume thấp, nằm <b>trên</b> đáy SC/ST.</p>
    <ul class="checklist">
      <li>Các đáy trong giai đoạn B, C nâng dần lên.</li>
      <li>Volume ở các đáy giảm dần, đặc biệt ở đáy giai đoạn C.</li>
      <li>Thường gặp ở cổ phiếu có sức mạnh tương đối cao so với thị trường.</li>
    </ul>

    <h2>3. Cấu trúc dốc (Ascending / Descending)</h2>
    <div class="table-wrap"><table>
      <tr><th>Biến thể</th><th>Hình dạng</th><th>Ý nghĩa</th></tr>
      <tr><td>Tích lũy dốc lên</td><td>Đáy và đỉnh vùng nâng dần</td><td>Cầu rất mạnh, nôn nóng; breakout thường sớm</td></tr>
      <tr><td>Tích lũy dốc xuống</td><td>Đáy và đỉnh hạ dần, Spring sâu</td><td>Cung còn đáng kể; cần Spring + test rõ ràng</td></tr>
      <tr><td>Phân phối dốc lên</td><td>Đỉnh nâng dần, UTAD cao</td><td>Dễ bị nhầm là tái tích lũy; chú ý volume ở nhịp tăng</td></tr>
      <tr><td>Phân phối dốc xuống</td><td>Đỉnh hạ dần</td><td>Cung áp đảo sớm, SOW mạnh</td></tr>
    </table></div>

    <h2>4. Cấu trúc thất bại</h2>
    <div class="def"><b>Tích lũy thất bại</b>: sau Spring hoặc LPS, giá không tạo được SOS; thay vào đó xuất hiện <b>nhịp giảm rộng, volume cao phá đáy Spring</b>. Vùng được cho là tích lũy thực chất là phân phối (hoặc tái phân phối).</div>
    <p>Dấu hiệu cảnh báo sớm:</p>
    <ul>
      <li>Nhịp tăng từ Spring có volume thấp, biên độ hẹp (không có cầu).</li>
      <li>Nhịp giảm trong vùng có volume <b>tăng dần</b>.</li>
      <li>Thị trường chung đang yếu hoặc ngành đang bị bán ra.</li>
    </ul>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Không phải tích lũy nào cũng có Spring: LPS đáy cao hơn có thể thay thế.</li>
        <li>Cấu trúc dốc lên cho thấy cầu mạnh; dốc xuống cho thấy còn nhiều cung.</li>
        <li>Spring phải được theo sau bởi cầu thật (SOS). Không có → cấu trúc có thể thất bại.</li>
        <li>Mức vô hiệu của tích lũy: đáy Spring. Phá bằng nến rộng volume cao → thoát lệnh.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Quy trình xử lý khi không có Spring</h2>
    <ol class="steps">
      <li>Đánh dấu SC, AR, ST. Theo dõi các đáy trong giai đoạn B.</li>
      <li>Nếu đáy nâng dần và volume ở đáy giảm dần → chuẩn bị kịch bản "không Spring".</li>
      <li>Điểm vào: LPS volume thấp ở giai đoạn C/D (đáy cao hơn), sau đó là JAC/SOS.</li>
      <li>SL: dưới đáy LPS (không phải dưới SC, quá xa).</li>
      <li>Nếu sau đó giá vẫn xuống tạo Spring thật: SL bị chạm, chuẩn bị vào lại ở test sau Spring.</li>
    </ol>

    <h2>Quy trình thoát khi cấu trúc thất bại</h2>
    <div class="table-wrap"><table>
      <tr><th>Dấu hiệu</th><th>Mức độ</th><th>Hành động</th></tr>
      <tr><td>Nhịp tăng sau Spring volume thấp, không tới giữa vùng</td><td>Cảnh báo</td><td>Không thêm vị thế</td></tr>
      <tr><td>Nhịp giảm tiếp theo volume tăng, về gần đáy Spring</td><td>Nghiêm trọng</td><td>Giảm 50% vị thế</td></tr>
      <tr><td>Nến rộng, volume cao đóng dưới đáy Spring</td><td>Thất bại</td><td>Thoát toàn bộ, cân nhắc kịch bản phân phối</td></tr>
    </table></div>

    <div class="callout warn"><b class="c-title">Đừng "đổi tên" để giữ lệnh</b><p>Khi đáy Spring bị phá, đừng tự nhủ "à, đây là Spring thứ hai sâu hơn". Một cú phá với volume cao và đóng cửa gần đáy là cung thật. Tôn trọng mức vô hiệu.</p></div>
  `,
  examples: [
    {
      title: 'Tích lũy không có Spring: LPS đáy cao hơn',
      desc: 'Các đáy trong vùng nâng dần, volume ở đáy giảm dần, giá bứt phá không cần rũ bỏ.',
      chart: {
        seed: 951, start: 116, height: 440, volume: true, volAvg: true,
        seq: [ { to: 106, n: 5, vol: 1.2 }, { c: [106, 106.3, 101.6, 103.4], vol: 3.0, mark: 'SC' }, { to: 109, n: 4, vol: 1.4, mark: 'AR' }, { to: 102.4, n: 4, vol: 1.0, mark: 'ST' },
          { to: 108.4, n: 3, vol: 0.9 }, { to: 103.6, n: 3, vol: 0.7, mark: 'B2' }, { to: 108.6, n: 3, vol: 0.8 }, { to: 104.8, n: 3, vol: 0.45, mark: 'LPS' }, { to: 111.5, n: 4, vol: 1.9, mark: 'SOS' }, { to: 109.6, n: 2, vol: 0.6 }, { to: 115, n: 4, vol: 1.3 } ],
        ann: [
          { type: 'point', at: 'SC.l', text: 'SC', color: 'red' }, { type: 'point', at: 'AR.h', text: 'AR', color: 'blue' }, { type: 'point', at: 'ST.l', text: 'ST', color: 'orange' },
          { type: 'point', at: 'B2.l', text: 'Đáy cao hơn', color: 'teal' }, { type: 'point', at: 'LPS.l', text: 'LPS', color: 'green' }, { type: 'point', at: 'SOS.h', text: 'SOS', color: 'green' },
          { type: 'seg', x1: 'ST', y1: 'ST.l', x2: 'LPS', y2: 'LPS.l', color: 'green', dash: true },
          { type: 'line', x1: 'AR', x2: 'SOS', y: 'AR.h', color: 'navy', label: 'Kháng cự (AR)', labelPos: 'right' }
        ]
      },
      legend: [['green', 'Đáy nâng dần'], ['navy', 'Đỉnh vùng']],
      steps: [
        'Giai đoạn A bình thường: SC, AR, ST.',
        'Giai đoạn B, C: các đáy nâng dần (ST → đáy cao hơn → LPS), volume ở đáy giảm dần.',
        'Không có Spring. LPS volume rất thấp là điểm vào; SOS phá kháng cự xác nhận.'
      ]
    },
    {
      title: 'Tích lũy thất bại: Spring không có cầu theo sau',
      desc: 'Nhịp tăng sau Spring yếu, nhịp giảm volume tăng phá đáy Spring.',
      chart: {
        seed: 952, start: 114, height: 440, volume: true, volAvg: true,
        seq: [ { to: 106, n: 5, vol: 1.2 }, { c: [106, 106.2, 102, 103.6], vol: 2.6, mark: 'SC' }, { to: 108.6, n: 4, vol: 1.2, mark: 'AR' }, { to: 103, n: 4, vol: 1.0 },
          { to: 107.6, n: 3, vol: 0.9 }, { to: 102.6, n: 3, vol: 1.0 }, { c: [102.6, 103.0, 101.2, 102.6], vol: 1.2, mark: 'SP' }, { to: 104.8, n: 3, vol: 0.55, mark: 'WK' },
          { to: 102.2, n: 2, vol: 1.4 }, { c: [102.2, 102.3, 99.4, 99.7], vol: 2.6, mark: 'FAIL' }, { to: 96.5, n: 4, vol: 1.5 } ],
        ann: [
          { type: 'point', at: 'SP.l', text: 'Spring?', color: 'orange' },
          { type: 'box', x1: 'WK-2', x2: 'WK', label: 'Nhịp tăng vol thấp', color: 'orange' },
          { type: 'line', x1: 'SP', x2: 'end', y: 'SP.l', color: 'red', label: 'Mức vô hiệu', labelPos: 'right', below: true },
          { type: 'box', x1: 'FAIL', label: 'Thất bại', color: 'red', below: true },
          { type: 'vnote', x: 'FAIL', text: 'Cao', color: 'red' }
        ]
      },
      legend: [['orange', 'Cảnh báo'], ['red', 'Xác nhận thất bại']],
      steps: [
        'Có SC, AR và một "Spring" xuyên nhẹ đáy vùng.',
        'Nhịp tăng sau Spring volume thấp, không tới được giữa vùng: không có cầu.',
        'Nhịp giảm tiếp volume tăng; nến FAIL rộng, volume cao, đóng dưới đáy Spring: cấu trúc thất bại.'
      ],
      note: '<p>Người tôn trọng mức vô hiệu chỉ lỗ nhỏ. Người "đổi tên" thành Spring thứ hai sẽ chịu nhịp giảm sâu phía sau.</p>'
    },
    {
      title: 'Tích lũy dốc lên: cầu nôn nóng',
      desc: 'Đáy và đỉnh vùng nâng dần, breakout đến sớm.',
      chart: {
        seed: 953, start: 112, height: 420, volume: true, volAvg: true,
        seq: [ { to: 104, n: 5, vol: 1.2 }, { c: [104, 104.2, 100.8, 102.6], vol: 2.8, mark: 'SC' }, { to: 106, n: 3, vol: 1.3, mark: 'AR' }, { to: 102.2, n: 3, vol: 0.9, mark: 'ST' },
          { to: 107, n: 3, vol: 1.0 }, { to: 103.6, n: 3, vol: 0.6 }, { to: 108, n: 3, vol: 1.0 }, { to: 105, n: 3, vol: 0.5, mark: 'L3' }, { to: 112, n: 4, vol: 1.8 } ],
        ann: [
          { type: 'seg', x1: 'ST', y1: 'ST.l', x2: 'L3', y2: 'L3.l', extendTo: 'end', color: 'green', dash: true },
          { type: 'seg', x1: 'AR', y1: 'AR.h', x2: 'L3-3', y2: 108.1, extendTo: 'end', color: 'navy', dash: true },
          { type: 'point', at: 'SC.l', text: 'SC', color: 'red' }, { type: 'point', at: 'L3.l', text: 'LPS', color: 'green' }
        ]
      },
      legend: [['green', 'Đáy vùng nâng dần'], ['navy', 'Đỉnh vùng nâng dần']],
      steps: [
        'Sau SC và AR, mỗi nhịp hồi dừng ở mức cao hơn: người mua không chờ giá rẻ.',
        'Volume ở các đáy giảm dần, volume ở nhịp tăng ổn định.',
        'Cấu trúc kết thúc sớm bằng breakout mạnh. Mua ở LPS, không chờ Spring.'
      ]
    }
  ],
  exercises: TT_MIX([
    { level: 2, q: 'Trong tích lũy không có Spring, sự kiện nào thay thế vai trò của Spring ở giai đoạn C?',
      options: ['UTAD', 'LPS với đáy cao hơn, volume thấp', 'Buying Climax', 'SOW'],
      answer: 1, explain: 'Khi cầu đủ mạnh, giai đoạn C là một LPS nằm trên đáy cũ.' },
    { level: 2, q: 'Tích lũy dốc lên (đáy và đỉnh vùng nâng dần) cho thấy điều gì?',
      options: ['Cung áp đảo', 'Cầu mạnh, nôn nóng, breakout thường đến sớm', 'Sắp phân phối', 'Không có ý nghĩa'],
      answer: 1, explain: 'Người mua chấp nhận giá cao hơn ở mỗi nhịp hồi.' },
    { level: 2, q: 'Mức vô hiệu của kịch bản tích lũy có Spring là gì?',
      options: ['Đỉnh AR', 'Đáy Spring', 'Giữa vùng', 'Đỉnh SOS'],
      answer: 1, explain: 'Giá phá đáy Spring bằng nến rộng, volume cao → tích lũy thất bại.' },
    { level: 2, q: 'Dấu hiệu nào cảnh báo sớm một tích lũy có thể thất bại?',
      options: ['Nhịp tăng sau Spring volume cao, biên độ rộng', 'Nhịp tăng sau Spring volume thấp, không tới giữa vùng; nhịp giảm volume tăng dần', 'Volume ở đáy giảm dần', 'Đáy nâng dần'],
      answer: 1, explain: 'Thiếu cầu sau Spring và cung tăng dần là dấu hiệu xấu.' },
    { level: 3, q: 'Đáy giai đoạn B: ST 102.4 (vol 1.0x), đáy 2 103.6 (vol 0.7x), đáy 3 104.8 (vol 0.45x). Kịch bản và điểm vào?',
      options: ['Chờ Spring dưới 102.4', 'Tích lũy không Spring; vào ở LPS 104.8, SL dưới 104.8', 'Phân phối, bán', 'Đứng ngoài vĩnh viễn'],
      answer: 1, explain: 'Đáy nâng dần, volume giảm dần → cầu mạnh, không cần Spring.' },
    { level: 3, q: 'Vào lệnh ở LPS 104.8 (không Spring), SL 104.2. Sau đó giá giảm xuống tạo Spring thật ở 101.5 rồi test volume thấp. Hành động?',
      options: ['Bỏ cổ phiếu này', 'Chấp nhận lỗ nhỏ, vào lại ở test sau Spring với SL dưới đáy Spring', 'Mua gấp ba ngay khi giá thủng', 'Không làm gì'],
      answer: 1, explain: 'SL ngắn giúp lỗ nhỏ; kịch bản Spring vẫn còn hiệu lực và cho điểm vào mới.' },
    { level: 3, q: 'Quan sát biểu đồ. Diễn biến sau điểm "Spring?" cho thấy điều gì?',
      chart: {
        seed: 954, start: 112, height: 320, volume: true, volAvg: true,
        seq: [ { to: 105, n: 4, vol: 1.2 }, { c: [105, 105.2, 101.6, 103.2], vol: 2.6 }, { to: 108, n: 4, vol: 1.2 }, { to: 102.4, n: 4, vol: 1 }, { c: [102.4, 102.8, 101.0, 102.4], vol: 1.2, mark: 'SP' }, { to: 104.2, n: 3, vol: 0.5 }, { to: 101.6, n: 2, vol: 1.4 }, { c: [101.6, 101.7, 98.8, 99.1], vol: 2.5, mark: 'F' }, { to: 96, n: 3, vol: 1.4 } ],
        ann: [ { type: 'point', at: 'SP.l', text: 'Spring?', color: 'orange' }, { type: 'line', x1: 'SP', x2: 'end', y: 'SP.l', color: 'gray' } ]
      },
      options: ['Spring thành công, xu hướng tăng bắt đầu', 'Tích lũy thất bại: nhịp tăng yếu, rồi nến rộng volume cao phá đáy Spring', 'Re-accumulation', 'UTAD'],
      answer: 1, explain: 'Không có cầu sau Spring, sau đó cung mạnh phá mức vô hiệu.' },
    { level: 3, q: 'Phân phối dốc lên (đỉnh vùng nâng dần) dễ bị nhầm với gì?',
      options: ['Tái tích lũy', 'Selling Climax', 'Spring', 'Không nhầm với gì'],
      answer: 0, explain: 'Đỉnh nâng dần trông như xu hướng tăng tiếp diễn; cần đọc volume ở nhịp tăng (thấp dần) để phân biệt.' },
    { level: 4, q: 'Đang giữ vị thế từ Spring. Nhịp tăng volume thấp chỉ tới 40% vùng. Nhịp giảm sau đó volume 1.4x về sát đáy Spring. Hành động theo bảng xử lý?',
      options: ['Mua thêm vì giá rẻ', 'Mức "nghiêm trọng": giảm 50% vị thế, giữ SL dưới đáy Spring', 'Không làm gì', 'Dời SL xuống xa hơn'],
      answer: 1, explain: 'Cảnh báo + nhịp giảm volume tăng về sát đáy → giảm rủi ro trước khi có xác nhận thất bại.' },
    { level: 4, q: 'Đáy Spring bị phá bởi nến rộng, volume 2.5x, đóng gần đáy. Một đồng nghiệp nói: "Đây là Spring thứ hai, sâu hơn, mua thêm". Phản hồi đúng?',
      options: ['Đồng ý, mua thêm', 'Không: phá mức vô hiệu bằng cung mạnh là dấu hiệu thất bại; thoát lệnh và cân nhắc kịch bản phân phối', 'Chờ 1 tháng rồi tính', 'Bỏ SL'],
      answer: 1, explain: 'Spring thật có volume vừa phải và đóng cửa hồi lại. Nến rộng volume cao đóng gần đáy là cung thật.' },
    { level: 4, q: 'VN-Index đang ở giai đoạn phân phối. Cổ phiếu X có cấu trúc tích lũy với Spring đẹp. Chiến lược hợp lý?',
      options: ['Mua toàn bộ vốn vào X', 'Giảm quy mô vị thế (ví dụ 50%), yêu cầu xác nhận SOS rõ ràng trước khi thêm; thị trường chung yếu làm tăng xác suất thất bại', 'Không bao giờ mua khi thị trường yếu', 'Bán khống X'],
      answer: 1, explain: 'Thị trường chung ảnh hưởng tới phần lớn cổ phiếu. Giảm quy mô và đòi hỏi xác nhận mạnh hơn.' },
    { level: 4, q: 'Tích lũy dốc xuống (đáy và đỉnh vùng hạ dần), Spring sâu 6% dưới đáy vùng với volume 2x, đóng gần đỉnh nến. Test sau đó volume 0.5x. Đánh giá?',
      options: ['Không thể là tích lũy', 'Spring #1 (rũ bỏ mạnh) phù hợp với cấu trúc dốc xuống; test volume thấp cho điểm vào, SL dưới đáy Spring', 'Phân phối chắc chắn', 'Bỏ qua vì Spring quá sâu'],
      answer: 1, explain: 'Cấu trúc dốc xuống thường cần một cú rũ bỏ mạnh; test volume thấp xác nhận cung đã cạn.' }
  ])
},

/* ======================================================
   BÀI 10 — ĐA KHUNG, SỨC MẠNH TƯƠNG ĐỐI & CẤU TRÚC LỒNG NHAU
   ====================================================== */
{
  id: 'l10',
  level: 4,
  duration: '50 phút',
  title: 'Wyckoff đa khung, sức mạnh tương đối & cấu trúc lồng nhau',
  summary: 'Dùng Wyckoff như một hệ thống chọn cổ phiếu: đọc thị trường chung, đo sức mạnh tương đối (RS), tìm cấu trúc nhỏ bên trong cấu trúc lớn để vào lệnh với rủi ro thấp.',
  goals: 'Chọn đúng cổ phiếu dẫn dắt trong đúng giai đoạn thị trường, và căn điểm vào trên khung nhỏ trong khi vẫn bám theo cấu trúc khung lớn.',
  theory: `
    <h2>1. Ba tầng phân tích</h2>
    <div class="table-wrap"><table>
      <tr><th>Tầng</th><th>Câu hỏi</th><th>Công cụ</th></tr>
      <tr><td>Thị trường chung (VN-Index, S&P 500)</td><td>Đang ở giai đoạn nào của chu kỳ?</td><td>Cấu trúc Wyckoff khung tuần/ngày</td></tr>
      <tr><td>Ngành</td><td>Ngành nào dẫn dắt?</td><td>Sức mạnh tương đối ngành / chỉ số</td></tr>
      <tr><td>Cổ phiếu</td><td>Cổ phiếu nào mạnh nhất, cấu trúc nào sẵn sàng?</td><td>RS cổ phiếu / chỉ số, cấu trúc + điểm vào</td></tr>
    </table></div>

    <h2>2. Sức mạnh tương đối (Relative Strength)</h2>
    <div class="def"><b>RS line</b> = giá cổ phiếu / giá chỉ số. RS đi lên nghĩa là cổ phiếu mạnh hơn thị trường.</div>
    <ul class="checklist">
      <li>Khi thị trường tạo đáy mới mà cổ phiếu <b>không</b> tạo đáy mới (RS đi lên): dấu hiệu tích lũy, cổ phiếu dẫn dắt tiềm năng.</li>
      <li>Khi thị trường tạo đỉnh mới mà cổ phiếu không theo (RS đi xuống): cổ phiếu yếu, có thể đang phân phối.</li>
      <li>Ưu tiên mua cổ phiếu có RS tốt nhất khi thị trường kết thúc giai đoạn giảm.</li>
    </ul>

    <h2>3. Cấu trúc lồng nhau</h2>
    <p>Một giai đoạn trên khung lớn chứa cả một cấu trúc trên khung nhỏ. Ví dụ: <b>LPS trên khung tuần</b> có thể là một <b>tích lũy hoàn chỉnh trên khung ngày</b> (có SC, AR, Spring nhỏ…). Vào lệnh theo Spring/LPS khung ngày giúp SL ngắn hơn nhiều so với SL khung tuần.</p>
    <div class="callout"><b class="c-title">Khung lớn cho mục tiêu, khung nhỏ cho điểm vào</b><p>Mục tiêu giá (P&F count) tính trên khung lớn. Điểm vào và SL lấy từ cấu trúc khung nhỏ. Cách kết hợp này cho R:R rất cao.</p></div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Phân tích từ trên xuống: thị trường → ngành → cổ phiếu.</li>
        <li>RS = cổ phiếu / chỉ số. Không tạo đáy mới khi chỉ số tạo đáy mới là dấu hiệu sức mạnh.</li>
        <li>Một sự kiện khung lớn (LPS, test) có thể là cả một cấu trúc khung nhỏ.</li>
        <li>Mục tiêu từ khung lớn, điểm vào và SL từ khung nhỏ.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Quy trình chọn cổ phiếu theo Wyckoff</h2>
    <ol class="steps">
      <li><b>Thị trường</b>: VN-Index đã có SC, AR, ST và đang ở giai đoạn B/C của tích lũy khung tuần.</li>
      <li><b>Lọc ngành</b>: so RS các ngành; chọn 2–3 ngành có RS tăng trong giai đoạn thị trường giảm.</li>
      <li><b>Lọc cổ phiếu</b>: trong ngành mạnh, chọn cổ phiếu không thủng đáy khi chỉ số tạo SC/Spring, có cấu trúc tích lũy rõ.</li>
      <li><b>Điểm vào</b>: chuyển sang khung ngày/H4; tìm Spring/LPS nhỏ bên trong vùng LPS khung tuần.</li>
      <li><b>Mục tiêu</b>: P&F count khung tuần. <b>SL</b>: dưới cấu trúc khung ngày.</li>
    </ol>

    <h3>Bảng so sánh ứng viên</h3>
    <div class="table-wrap"><table>
      <tr><th>Cổ phiếu</th><th>Khi chỉ số tạo Spring</th><th>RS 3 tháng</th><th>Cấu trúc</th><th>Ưu tiên</th></tr>
      <tr><td>A</td><td>Giữ trên đáy cũ</td><td>+12%</td><td>LPS, sắp SOS</td><td>1</td></tr>
      <tr><td>B</td><td>Thủng đáy theo chỉ số</td><td>+1%</td><td>Đang giai đoạn B</td><td>3</td></tr>
      <tr><td>C</td><td>Thủng nhẹ rồi hồi nhanh</td><td>+6%</td><td>Spring + test</td><td>2</td></tr>
    </table></div>

    <div class="callout tip"><b class="c-title">Cổ phiếu dẫn dắt phá đỉnh trước</b><p>Khi thị trường bắt đầu tăng, cổ phiếu có RS tốt nhất thường là những mã phá kháng cự (SOS) đầu tiên. Đó là danh sách mua ưu tiên.</p></div>
  `,
  examples: [
    {
      title: 'Sức mạnh tương đối: cổ phiếu không tạo đáy mới cùng chỉ số',
      desc: 'Nến: cổ phiếu dẫn dắt. Đường tím: chỉ số thị trường (mô phỏng).',
      chart: {
        seed: 1051, start: 104, height: 420,
        seq: [ { to: 100, n: 4, mark: 'L1' }, { to: 104, n: 4 }, { to: 101.4, n: 4, mark: 'L2' }, { to: 106.5, n: 5, mark: 'SOS' }, { to: 105.2, n: 2 }, { to: 109, n: 3 } ],
        ann: [
          { type: 'path', points: [[0, 107], ['L1', 103.2], ['L1+4', 106], ['L2', 102.0], ['L2+3', 104.6], ['SOS', 106.6], ['end', 108.2]], color: 'purple', dash: true },
          { type: 'seg', x1: 'L1', y1: 'L1.l', x2: 'L2', y2: 'L2.l', color: 'green', label: 'Cổ phiếu: đáy cao hơn', dy: 22 },
          { type: 'seg', x1: 'L1', y1: 103.2, x2: 'L2', y2: 102.0, color: 'purple', label: 'Chỉ số: đáy thấp hơn', dy: -10 },
          { type: 'point', at: 'SOS.h', text: 'SOS trước chỉ số', color: 'green' }
        ]
      },
      legend: [['green', 'Cổ phiếu dẫn dắt'], ['purple', 'Chỉ số thị trường']],
      steps: [
        'Chỉ số tạo đáy thấp hơn (Spring/thủng đáy).',
        'Cổ phiếu tạo đáy cao hơn: dòng tiền lớn đang đỡ giá → RS tăng.',
        'Khi thị trường hồi phục, cổ phiếu phá kháng cự (SOS) trước chỉ số. Đây là mã ưu tiên mua.'
      ]
    },
    {
      title: 'Cấu trúc lồng nhau: tích lũy khung ngày bên trong LPS khung tuần',
      desc: 'Mô phỏng khung ngày trong vùng LPS tuần: SC nhỏ, AR, Spring nhỏ, SOS.',
      chart: {
        seed: 1052, start: 110, height: 440, volume: true, volAvg: true,
        seq: [ { to: 105, n: 4, vol: 1.1 }, { c: [105, 105.2, 102.6, 104.0], vol: 2.2, mark: 'sc' }, { to: 107, n: 3, vol: 1.1, mark: 'ar' }, { to: 103.6, n: 3, vol: 0.8 }, { to: 106.4, n: 3, vol: 0.7 },
          { c: [104.4, 104.6, 102.2, 104.1], vol: 1.0, mark: 'sp' }, { c: [104.1, 104.4, 103.3, 104.3], vol: 0.4, mark: 'ts' }, { to: 108.6, n: 4, vol: 1.7, mark: 'sos' }, { to: 111, n: 3, vol: 1.3 } ],
        ann: [
          { type: 'zone', x1: 0, x2: 'sos', y1: 102, y2: 107.2, color: 'blue', opacity: 0.06, label: 'Vùng LPS khung tuần', labelPos: 'left', labelBelow: true },
          { type: 'point', at: 'sc.l', text: 'sc', color: 'red' }, { type: 'point', at: 'ar.h', text: 'ar', color: 'blue' },
          { type: 'point', at: 'sp.l', text: 'spring', color: 'green' }, { type: 'point', at: 'sos.h', text: 'sos', color: 'green' },
          { type: 'trade', x1: 'ts+1', x2: 'end', entry: 104.8, sl: 101.9, tp: 110.5 }
        ]
      },
      legend: [['blue', 'Sự kiện khung tuần'], ['green', 'Sự kiện khung ngày']],
      steps: [
        'Trên khung tuần, vùng này chỉ là một nhịp LPS.',
        'Trên khung ngày, nó là một tích lũy hoàn chỉnh: sc, ar, spring, test, sos.',
        'Vào lệnh tại test khung ngày: SL dưới spring nhỏ (ngắn), mục tiêu theo P&F khung tuần (xa). R:R rất cao.'
      ]
    },
    {
      title: 'RS suy yếu khi thị trường tạo đỉnh mới',
      desc: 'Chỉ số (đường tím) tạo đỉnh mới, cổ phiếu (nến) không theo: dấu hiệu phân phối.',
      chart: {
        seed: 1053, start: 100, height: 400,
        seq: [ { to: 106, n: 5, mark: 'H1' }, { to: 103, n: 3 }, { to: 105.4, n: 4, mark: 'H2' }, { to: 99.5, n: 6 } ],
        ann: [
          { type: 'path', points: [[0, 101], ['H1', 105.2], ['H1+3', 103.2], ['H2', 106.6], ['end', 102.5]], color: 'purple', dash: true },
          { type: 'seg', x1: 'H1', y1: 'H1.h', x2: 'H2', y2: 'H2.h', color: 'red', label: 'Cổ phiếu: đỉnh thấp hơn', dy: -10 },
          { type: 'seg', x1: 'H1', y1: 105.2, x2: 'H2', y2: 106.6, color: 'purple', label: 'Chỉ số: đỉnh cao hơn', dy: 22 }
        ]
      },
      legend: [['red', 'Cổ phiếu yếu'], ['purple', 'Chỉ số']],
      steps: [
        'Chỉ số tạo đỉnh cao hơn, nhưng cổ phiếu chỉ tạo đỉnh thấp hơn.',
        'RS giảm: dòng tiền đang rời cổ phiếu này dù thị trường còn tăng.',
        'Khi thị trường điều chỉnh, cổ phiếu yếu thường giảm mạnh hơn. Ưu tiên chốt lời hoặc loại khỏi danh mục.'
      ]
    }
  ],
  exercises: TT_MIX([
    { level: 2, q: 'RS line được tính như thế nào?',
      options: ['Giá cổ phiếu × chỉ số', 'Giá cổ phiếu / giá chỉ số', 'Volume / giá', 'RSI 14 kỳ'],
      answer: 1, explain: 'RS = cổ phiếu chia chỉ số. RS tăng nghĩa là cổ phiếu mạnh hơn thị trường.' },
    { level: 2, q: 'Thứ tự phân tích từ trên xuống theo Wyckoff?',
      options: ['Cổ phiếu → ngành → thị trường', 'Thị trường → ngành → cổ phiếu', 'Ngành → thị trường → cổ phiếu', 'Chỉ cần cổ phiếu'],
      answer: 1, explain: 'Bối cảnh lớn quyết định xác suất thành công của từng cổ phiếu.' },
    { level: 2, q: 'Chỉ số tạo đáy thấp hơn, cổ phiếu tạo đáy cao hơn. Ý nghĩa?',
      options: ['Cổ phiếu yếu', 'Cổ phiếu có sức mạnh tương đối, dòng tiền đang đỡ giá', 'Không liên quan', 'Cổ phiếu đang phân phối'],
      answer: 1, explain: 'Không theo chỉ số xuống đáy mới là dấu hiệu tích lũy.' },
    { level: 2, q: 'Trong cấu trúc lồng nhau, khung nào dùng để tính mục tiêu và khung nào để vào lệnh?',
      options: ['Khung nhỏ cho mục tiêu, khung lớn cho điểm vào', 'Khung lớn cho mục tiêu, khung nhỏ cho điểm vào và SL', 'Chỉ dùng một khung', 'Không quan trọng'],
      answer: 1, explain: 'Mục tiêu xa từ khung lớn, SL ngắn từ khung nhỏ → R:R cao.' },
    { level: 3, q: 'Ba cổ phiếu: A giữ trên đáy khi chỉ số tạo Spring, RS +12%; B thủng đáy, RS +1%; C thủng nhẹ rồi hồi, RS +6%. Thứ tự ưu tiên?',
      options: ['B, C, A', 'A, C, B', 'C, B, A', 'Như nhau'],
      answer: 1, explain: 'RS và hành vi tại đáy thị trường xếp hạng A mạnh nhất, B yếu nhất.' },
    { level: 3, q: 'Chỉ số tạo đỉnh mới, cổ phiếu đang nắm giữ tạo đỉnh thấp hơn. Hành động hợp lý?',
      options: ['Mua thêm', 'Cân nhắc chốt lời/giảm tỉ trọng: RS suy yếu, có thể đang phân phối', 'Không làm gì', 'Bán khống chỉ số'],
      answer: 1, explain: 'RS giảm khi thị trường còn tăng là cảnh báo sớm.' },
    { level: 3, q: 'Vùng LPS khung tuần rộng 102 – 107. Trên khung ngày có Spring nhỏ tại 102.2 và test 103.3. Vào lệnh 104.8. SL hợp lý?',
      options: ['Dưới 95 (đáy SC khung tuần)', 'Dưới 101.9 (dưới spring khung ngày)', 'Trên 107', 'Không cần SL'],
      answer: 1, explain: 'SL theo cấu trúc khung ngày: ngắn và hợp lý.' },
    { level: 3, q: 'Thị trường chung đang giai đoạn phân phối (giai đoạn C, vừa có UTAD). Có nên mua cổ phiếu mới?',
      options: ['Có, mua mạnh', 'Hạn chế mua mới; tập trung bảo vệ lợi nhuận, chỉ giữ cổ phiếu RS rất mạnh', 'Mua mọi cổ phiếu giảm giá', 'Vay margin để mua'],
      answer: 1, explain: 'Phần lớn cổ phiếu đi theo thị trường; mua mới khi thị trường phân phối có xác suất thấp.' },
    { level: 4, q: 'Vào lệnh 104.8, SL 101.9. P&F count khung tuần cho mục tiêu 125. R:R?',
      options: ['1:2', '1:4', '1:7', '1:20'],
      answer: 2, explain: 'Rủi ro 2.9, lợi nhuận 20.2 → khoảng 1:7.' },
    { level: 4, q: 'Bạn có hai lựa chọn cho cùng một cổ phiếu: (1) mua ở LPS tuần với SL dưới đáy tuần (rủi ro 12%); (2) chờ spring khung ngày bên trong LPS với SL 3%. Vốn 1 tỷ, rủi ro tối đa 1%/lệnh. Giá trị vị thế mỗi phương án?',
      options: ['(1) ≈ 83 triệu; (2) ≈ 333 triệu', '(1) ≈ 333 triệu; (2) ≈ 83 triệu', 'Cả hai 1 tỷ', 'Cả hai 10 triệu'],
      answer: 0, explain: 'Rủi ro 10 triệu. (1) 10 / 12% ≈ 83 triệu; (2) 10 / 3% ≈ 333 triệu. SL ngắn cho phép vị thế lớn hơn với cùng rủi ro.' },
    { level: 4, q: 'Ngành ngân hàng có RS tăng 3 tháng, nhưng cổ phiếu X trong ngành có RS giảm so với ngành. Thị trường đang tích lũy. Đánh giá X?',
      options: ['Mua X vì ngành mạnh', 'X yếu nhất trong ngành mạnh; ưu tiên cổ phiếu dẫn dắt khác trong ngành', 'X chắc chắn sẽ tăng mạnh nhất', 'Không liên quan'],
      answer: 1, explain: 'Chọn cổ phiếu mạnh nhất trong ngành mạnh nhất, không phải cổ phiếu tụt hậu.' },
    { level: 4, q: 'Chỉ số vừa có SOS khung tuần. Cổ phiếu A (RS mạnh) đã tăng 25% từ LPS, cổ phiếu C (RS khá) vừa có LPS khung ngày volume thấp. Vốn mới nên vào đâu?',
      options: ['Mua A đuổi theo vì mạnh nhất', 'Ưu tiên C tại LPS (rủi ro thấp, điểm vào rõ); A chỉ mua nếu có back-up/LPS mới', 'Không mua gì', 'Bán khống A'],
      answer: 1, explain: 'Sức mạnh quan trọng, nhưng điểm vào cũng quan trọng. Không đuổi giá A; C cho R:R tốt hơn lúc này.' }
  ])
}

]);
