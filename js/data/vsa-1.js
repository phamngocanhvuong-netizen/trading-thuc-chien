/* ==========================================================
   KHÓA HỌC VSA – VOLUME SPREAD ANALYSIS  |  Phần 1: Bài 1 – 4
   Biểu đồ có khung khối lượng (volume: true)
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
window.TT_LESSONS['vsa'] = (window.TT_LESSONS['vsa'] || []).concat([

/* ======================================================
   BÀI 1 — NỀN TẢNG VSA
   ====================================================== */
{
  id: 'l1',
  level: 1,
  duration: '30 phút',
  title: 'Nền tảng VSA: Volume – Spread – Close',
  summary: 'Ba yếu tố cốt lõi của VSA, cách đánh giá khối lượng tương đối, biên độ nến và vị trí đóng cửa để đọc dấu chân dòng tiền lớn.',
  goals: 'Đọc được một thanh nến theo VSA: khối lượng cao hay thấp, biên độ rộng hay hẹp, đóng cửa ở đâu, và ý nghĩa của tổ hợp đó.',
  theory: `
    <h2>1. VSA là gì?</h2>
    <p><b>VSA (Volume Spread Analysis)</b> là phương pháp phân tích mối quan hệ giữa <b>khối lượng giao dịch</b> và <b>hành động giá</b> để nhận ra hoạt động của dòng tiền chuyên nghiệp (Smart Money). VSA được Tom Williams phát triển dựa trên nền tảng của Richard Wyckoff.</p>
    <p>Ý tưởng cốt lõi: <b>dòng tiền lớn không thể giấu khối lượng</b>. Khi họ mua hoặc bán số lượng lớn, dấu vết hiện ra trên cột volume và hình dạng nến.</p>

    <h2>2. Ba yếu tố của mỗi thanh nến</h2>
    <div class="def">
      <div>Volume (Khối lượng)</div><div>Số lượng hợp đồng/cổ phiếu được giao dịch. Thể hiện <b>mức độ quan tâm và hoạt động</b> của thị trường, tức "nỗ lực".</div>
      <div>Spread (Biên độ)</div><div>Khoảng cách từ High đến Low của nến. Thể hiện <b>kết quả</b> của nỗ lực đó.</div>
      <div>Close (Vị trí đóng cửa)</div><div>Giá đóng cửa nằm ở phần trên, giữa hay dưới của biên độ. Cho biết <b>ai thắng cuối phiên</b>.</div>
    </div>

    <h2>3. Khối lượng là TƯƠNG ĐỐI</h2>
    <p>Không có con số volume nào "cao" hay "thấp" tuyệt đối. Luôn so sánh với các nến xung quanh (thường là 20–30 nến gần nhất):</p>
    <div class="table-wrap"><table>
      <tr><th>Mức khối lượng</th><th>So với trung bình</th></tr>
      <tr><td>Cực cao (Ultra High)</td><td>&gt; 200% trung bình</td></tr>
      <tr><td>Cao</td><td>130% – 200%</td></tr>
      <tr><td>Trung bình</td><td>khoảng 80% – 130%</td></tr>
      <tr><td>Thấp</td><td>&lt; 80%, đặc biệt thấp hơn 2 nến trước đó</td></tr>
    </table></div>

    <h2>4. Biên độ và vị trí đóng cửa</h2>
    <ul>
      <li><b>Biên độ rộng (Wide spread)</b>: lớn hơn rõ rệt so với các nến gần đây.</li>
      <li><b>Biên độ hẹp (Narrow spread)</b>: nhỏ hơn rõ rệt.</li>
      <li><b>Đóng cửa cao</b>: phần 1/3 trên; <b>giữa</b>: 1/3 giữa; <b>thấp</b>: 1/3 dưới.</li>
    </ul>

    <h2>5. Đọc tổ hợp ba yếu tố</h2>
    <div class="table-wrap"><table>
      <tr><th>Tổ hợp</th><th>Ý nghĩa</th></tr>
      <tr><td>Nến tăng, biên độ rộng, vol cao, đóng cao</td><td>Cầu thật sự mạnh (nếu xảy ra sớm trong xu hướng)</td></tr>
      <tr><td>Nến tăng, vol rất cao, nhưng <b>đóng thấp/giữa</b></td><td>Có cung ẩn: dòng tiền lớn đang bán vào lực mua</td></tr>
      <tr><td>Nến tăng, biên độ hẹp, vol thấp</td><td>Không có cầu (No Demand): dòng tiền lớn không tham gia đẩy giá</td></tr>
      <tr><td>Nến giảm, vol rất cao, nhưng <b>đóng cao</b></td><td>Có cầu hấp thụ: dòng tiền lớn đang mua vào lực bán</td></tr>
      <tr><td>Nến giảm, biên độ hẹp, vol thấp</td><td>Không có cung (No Supply): áp lực bán đã cạn</td></tr>
    </table></div>

    <div class="callout warn">
      <b class="c-title">Lưu ý về khối lượng trong Forex</b>
      <p>Forex không có sàn tập trung nên volume trên MT4/MT5 là <b>tick volume</b> (số lần giá thay đổi). Nghiên cứu cho thấy tick volume tương quan khá tốt với volume thật, nên VSA vẫn áp dụng được. Với cổ phiếu và hợp đồng tương lai, volume thật đáng tin cậy hơn.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>VSA đọc ba yếu tố: Volume (nỗ lực), Spread (kết quả), Close (ai thắng).</li>
        <li>Volume luôn được đánh giá tương đối so với các nến xung quanh.</li>
        <li>Vol cao + đóng cửa ngược chiều nến = dấu hiệu dòng tiền lớn hoạt động ngược chiều.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Thiết lập và đọc biểu đồ VSA</h2>
    <h3>1. Thiết lập biểu đồ</h3>
    <ul class="checklist">
      <li>Biểu đồ nến (hoặc bar) sạch, thêm chỉ báo <b>Volume</b> ở khung dưới.</li>
      <li>Thêm đường trung bình 20 kỳ trên volume để so sánh nhanh cao/thấp.</li>
      <li>Ưu tiên khung <b>H1, H4, D1</b>. Khung quá nhỏ volume nhiễu nhiều.</li>
      <li>Thị trường có volume tốt: cổ phiếu, chỉ số, hợp đồng tương lai, vàng, các cặp tiền chính.</li>
    </ul>

    <h3>2. Quy trình đọc một thanh nến (4 bước)</h3>
    <ol class="steps">
      <li><b>Volume</b>: cao, trung bình hay thấp so với 20 nến gần nhất? Thấp hơn hai nến trước đó không?</li>
      <li><b>Spread</b>: rộng hay hẹp so với các nến gần đây?</li>
      <li><b>Close</b>: đóng cửa ở 1/3 trên, giữa hay dưới?</li>
      <li><b>Kết luận</b>: nỗ lực (volume) và kết quả (spread + close) có tương xứng không? Ai đang thắng thật sự?</li>
    </ol>

    <h3>3. Nguyên tắc quan trọng nhất</h3>
    <div class="callout">
      <b class="c-title">Một thanh nến không bao giờ đứng một mình</b>
      <p>VSA luôn đọc thanh nến trong <b>bối cảnh</b>: xu hướng trước đó, vị trí (hỗ trợ/kháng cự), và các thanh nến xung quanh. Cùng một thanh nến có thể mang ý nghĩa ngược nhau ở hai vị trí khác nhau (học kỹ ở bài 2).</p>
    </div>
  `,
  examples: [
    {
      title: 'Đọc các tổ hợp Volume – Spread – Close',
      desc: 'Năm thanh nến điển hình và cách diễn giải.',
      chart: {
        seed: 1, start: 100, height: 380, volume: true, volAvg: true,
        seq: [
          { to: 101, n: 3, vol: 1 },
          { c: [101, 104.6, 100.8, 104.4], vol: 2.4, mark: 'A' },
          { c: [104.4, 105.0, 104.1, 104.7], vol: 0.45, mark: 'B' },
          { c: [104.7, 107.2, 104.5, 105.1], vol: 2.6, mark: 'C' },
          { to: 102.5, n: 3, vol: 1.1 },
          { c: [102.5, 102.8, 99.6, 102.4], vol: 2.6, mark: 'D' },
          { c: [102.4, 102.6, 101.9, 102.1], vol: 0.4, mark: 'E' },
          { to: 104, n: 3, vol: 1 }
        ],
        ann: [
          { type: 'box', x1: 'A', label: 'A', color: 'green' }, { type: 'box', x1: 'B', label: 'B', color: 'gray' },
          { type: 'box', x1: 'C', label: 'C', color: 'red' }, { type: 'box', x1: 'D', label: 'D', color: 'green', below: true },
          { type: 'box', x1: 'E', label: 'E', color: 'gray', below: true },
          { type: 'vnote', x: 'A', text: 'Cao', color: 'green' }, { type: 'vnote', x: 'B', text: 'Thấp', color: 'gray' },
          { type: 'vnote', x: 'C', text: 'Cao', color: 'red' }, { type: 'vnote', x: 'D', text: 'Cao', color: 'green' }, { type: 'vnote', x: 'E', text: 'Thấp', color: 'gray' }
        ]
      },
      legend: [['gray', 'Đường TB = trung bình khối lượng']],
      steps: [
        '<b>A</b>: nến tăng biên độ rộng, vol cao, đóng cửa sát đỉnh: cầu mạnh, nỗ lực và kết quả hài hòa.',
        '<b>B</b>: nến tăng biên độ hẹp, vol thấp: không có cầu, dòng tiền lớn không tham gia đẩy giá.',
        '<b>C</b>: nến tăng, vol cao, nhưng <b>đóng cửa gần đáy</b> với râu trên dài: cung ẩn xuất hiện, dòng tiền lớn bán vào lực mua.',
        '<b>D</b>: nến giảm sâu, vol cao, nhưng <b>đóng cửa cao</b>: cầu hấp thụ lực bán, dấu hiệu sức mạnh.',
        '<b>E</b>: nến giảm biên độ hẹp, vol thấp: không có cung, áp lực bán đã cạn.'
      ]
    },
    {
      title: 'Thanh nến "đáng ngờ" ở đỉnh xu hướng tăng',
      desc: 'Volume cực lớn nhưng giá đóng cửa gần đáy: dấu chân bán ra của dòng tiền lớn.',
      chart: {
        seed: 3, start: 100, height: 380, volume: true, volAvg: true,
        seq: [ { to: 110, n: 9, vol: 1 }, { c: [110, 112.6, 109.8, 110.4], vol: 2.9, mark: 'X' }, { to: 104, n: 7, vol: 1.1 } ],
        ann: [
          { type: 'box', x1: 'X', label: 'Biên độ rộng, đóng gần đáy', color: 'red' },
          { type: 'vnote', x: 'X', text: 'Vol cực cao', color: 'red' }
        ]
      },
      steps: [
        'Xu hướng tăng đều với khối lượng trung bình.',
        'Thanh X: biên độ rộng, <b>khối lượng cực cao</b>, giá vọt lên nhưng <b>đóng cửa gần đáy</b>. Lực mua lớn đã bị một lượng bán còn lớn hơn hấp thụ.',
        'Nỗ lực (volume) rất lớn nhưng kết quả (đóng cửa) xấu: dòng tiền lớn đang <b>phân phối</b> cho người mua đuổi. Giá giảm sau đó.'
      ],
      note: '<p>Volume cao ở đỉnh không phải lúc nào cũng là "mua mạnh". Hãy nhìn giá đóng cửa.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'Ba yếu tố cốt lõi của VSA là gì?',
      options: ['RSI, MACD, MA', 'Volume, Spread (biên độ), Close (vị trí đóng cửa)', 'Open, High, Low', 'Tin tức, lãi suất, GDP'], answer: 1,
      explain: 'VSA phân tích khối lượng, biên độ nến và vị trí đóng cửa.' },
    { level: 1, q: 'Trong VSA, khối lượng được đánh giá như thế nào?',
      options: ['Theo con số tuyệt đối', 'Tương đối, so với các nến xung quanh (khoảng 20–30 nến gần nhất)', 'Chỉ nhìn nến hiện tại', 'Không cần xem volume'], answer: 1,
      explain: 'Volume cao hay thấp chỉ có nghĩa khi so sánh với bối cảnh gần đó.' },
    { level: 1, q: '"Spread" trong VSA là gì?',
      options: ['Phí chênh lệch mua/bán của sàn', 'Biên độ nến: khoảng cách từ High đến Low', 'Khối lượng giao dịch', 'Giá mở cửa'], answer: 1,
      explain: 'Trong VSA, spread là biên độ của thanh nến, thể hiện kết quả của nỗ lực.' },
    { level: 2, q: 'Nến tăng có khối lượng cực cao nhưng đóng cửa gần đáy (râu trên dài) cho thấy điều gì?',
      options: ['Cầu cực mạnh, mua ngay', 'Có cung ẩn: dòng tiền lớn đang bán vào lực mua', 'Không có ý nghĩa', 'Thị trường đóng cửa'], answer: 1,
      explain: 'Nỗ lực lớn mà kết quả xấu (đóng thấp) nghĩa là lực bán đã hấp thụ lực mua.' },
    { level: 2, q: 'Nến giảm biên độ hẹp, khối lượng thấp hơn hai nến trước đó cho thấy điều gì?',
      options: ['Bán tháo mạnh', 'Không có cung: áp lực bán đã cạn', 'Cầu cực mạnh', 'Xu hướng giảm tăng tốc'], answer: 1,
      explain: 'Giá giảm nhẹ mà không ai bán nhiều: người bán chuyên nghiệp không tham gia.' },
    { level: 2, q: 'Quan sát thanh nến X. Kết luận nào đúng theo VSA?',
      chart: { seed: 7, start: 110, height: 320, volume: true, volAvg: true,
        seq: [ { to: 102, n: 8, vol: 1.1 }, { c: [102, 102.3, 98.8, 101.9], vol: 2.8, mark: 'X' }, { to: 104, n: 4, vol: 1 } ],
        ann: [ { type: 'box', x1: 'X', label: 'X', color: 'navy', below: true }, { type: 'vnote', x: 'X', text: '?', color: 'navy' } ] },
      options: ['Bán mạnh, xu hướng giảm tăng tốc', 'Nến giảm sâu với vol rất cao nhưng đóng cửa cao: cầu đang hấp thụ lực bán, dấu hiệu sức mạnh', 'Không có cầu', 'Vol thấp nên không có ý nghĩa'], answer: 1,
      explain: 'Giá bị đạp sâu nhưng đóng cửa gần đỉnh trên khối lượng lớn: dòng tiền lớn đang mua vào lực bán hoảng loạn.' },
    { level: 2, q: 'Volume trong thị trường Forex trên MT4/MT5 là loại gì?',
      options: ['Volume thật từ sàn tập trung', 'Tick volume: số lần giá thay đổi, tương quan khá tốt với volume thật', 'Không có volume', 'Volume của ngân hàng trung ương'], answer: 1,
      explain: 'Forex phi tập trung nên dùng tick volume; vẫn hữu ích cho VSA.' },
    { level: 3, q: 'Vì sao VSA nhấn mạnh "một thanh nến không bao giờ đứng một mình"?',
      options: ['Vì nến luôn đi theo cặp', 'Vì ý nghĩa của thanh nến phụ thuộc vào bối cảnh: xu hướng trước đó, vị trí và các nến xung quanh', 'Vì cần ít nhất 100 nến', 'Không có lý do'], answer: 1,
      explain: 'Cùng một tổ hợp volume–spread–close có thể là sức mạnh hoặc yếu kém tùy bối cảnh.' },
    { level: 3, q: 'Nỗ lực và kết quả "hài hòa" trong một nhịp tăng nghĩa là gì?',
      options: ['Volume cao, nến tăng biên độ rộng, đóng cửa cao', 'Volume cao, nến tăng biên độ hẹp, đóng thấp', 'Volume thấp, giá giảm mạnh', 'Volume bằng 0'], answer: 0,
      explain: 'Nỗ lực lớn (vol cao) tạo kết quả tương xứng (giá tăng mạnh, đóng cao): cầu thật sự.' }
  ]
},

/* ======================================================
   BÀI 2 — CUNG CẦU, NỖ LỰC – KẾT QUẢ & BỐI CẢNH
   ====================================================== */
{
  id: 'l2',
  level: 1,
  duration: '35 phút',
  title: 'Cung – Cầu, Nỗ lực – Kết quả & Bối cảnh',
  summary: 'Quy luật cung cầu, quy luật nỗ lực – kết quả (hài hòa và phân kỳ), khái niệm "bối cảnh nền" (background) trong VSA.',
  goals: 'Nhận ra khi nào khối lượng xác nhận chuyển động giá và khi nào khối lượng cảnh báo chuyển động đó sắp thất bại.',
  theory: `
    <h2>1. Quy luật Cung – Cầu</h2>
    <ul>
      <li><b>Cầu &gt; Cung</b> → giá tăng.</li>
      <li><b>Cung &gt; Cầu</b> → giá giảm.</li>
      <li><b>Cung ≈ Cầu</b> → giá đi ngang.</li>
    </ul>
    <p>VSA không đoán cung cầu qua tin tức, mà <b>đo</b> chúng qua volume và hành động giá. Volume cho biết <b>lượng</b> tham gia; spread và close cho biết <b>bên nào thắng</b>.</p>

    <h2>2. Quy luật Nỗ lực – Kết quả (Effort vs Result)</h2>
    <p><b>Nỗ lực</b> = Volume. <b>Kết quả</b> = Chuyển động giá (spread, close, khoảng cách di chuyển).</p>
    <div class="def">
      <div>Hài hòa</div><div>Nỗ lực lớn → kết quả lớn; nỗ lực nhỏ → kết quả nhỏ. Chuyển động giá <b>được xác nhận</b>, xu hướng khỏe.</div>
      <div>Phân kỳ</div><div>Nỗ lực lớn → kết quả nhỏ (hoặc ngược lại). <b>Có lực cản ẩn</b>: báo hiệu chuyển động sắp dừng hoặc đảo chiều.</div>
    </div>

    <h3>Các dạng phân kỳ quan trọng</h3>
    <div class="table-wrap"><table>
      <tr><th>Hiện tượng</th><th>Ý nghĩa</th></tr>
      <tr><td>Volume rất lớn ở nhịp giảm nhưng giá <b>không giảm thêm</b> được</td><td>Cầu đang hấp thụ cung → chuẩn bị tăng</td></tr>
      <tr><td>Volume rất lớn ở nhịp tăng nhưng giá <b>không tăng thêm</b> được</td><td>Cung đang hấp thụ cầu → chuẩn bị giảm</td></tr>
      <tr><td>Giá tạo đỉnh mới nhưng volume <b>thấp hơn</b> đỉnh trước</td><td>Cầu suy yếu, đỉnh mới không được xác nhận</td></tr>
      <tr><td>Giá tạo đáy mới nhưng volume <b>thấp hơn</b> đáy trước</td><td>Cung suy yếu, đáy mới không được xác nhận</td></tr>
    </table></div>

    <h2>3. Xu hướng khỏe trông như thế nào?</h2>
    <ul>
      <li><b>Xu hướng tăng khỏe</b>: volume tăng khi giá tăng, volume giảm khi giá điều chỉnh.</li>
      <li><b>Xu hướng giảm khỏe</b>: volume tăng khi giá giảm, volume giảm khi giá hồi lên.</li>
    </ul>

    <h2>4. Bối cảnh nền (Background)</h2>
    <p>Đây là khái niệm then chốt của VSA. <b>Bối cảnh nền</b> là "câu chuyện" mà các thanh nến trước đó đã kể: đã có dấu hiệu sức mạnh (strength) hay yếu kém (weakness) chưa?</p>
    <div class="callout">
      <b class="c-title">Quy tắc bối cảnh</b>
      <ul>
        <li>Sau khi xuất hiện dấu hiệu <b>sức mạnh</b> (vol cực lớn ở đáy, đóng cao), các tín hiệu mua tiếp theo có xác suất cao hơn.</li>
        <li>Sau khi xuất hiện dấu hiệu <b>yếu kém</b> (vol cực lớn ở đỉnh, đóng thấp), các tín hiệu bán tiếp theo có xác suất cao hơn.</li>
        <li>Tín hiệu đi <b>ngược bối cảnh nền</b> thường thất bại hoặc chỉ tạo nhịp ngắn.</li>
      </ul>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Nỗ lực (volume) phải tương xứng kết quả (giá). Phân kỳ = cảnh báo.</li>
        <li>Xu hướng khỏe: volume thuận chiều xu hướng lớn, ngược chiều nhỏ.</li>
        <li>Luôn xác định bối cảnh nền trước khi đánh giá một tín hiệu.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Dùng Nỗ lực – Kết quả để ra quyết định</h2>
    <h3>1. Kiểm tra sức khỏe xu hướng</h3>
    <ol class="steps">
      <li>So sánh volume của các <b>nhịp đẩy</b> với volume của các <b>nhịp hồi</b>.</li>
      <li>Nhịp đẩy volume cao, nhịp hồi volume thấp: xu hướng khỏe, tiếp tục giao dịch thuận chiều.</li>
      <li>Nhịp hồi bắt đầu có volume cao hơn nhịp đẩy: xu hướng yếu đi, thận trọng.</li>
    </ol>

    <h3>2. Phát hiện điểm đảo chiều tiềm năng</h3>
    <div class="table-wrap"><table>
      <tr><th>Bạn thấy</th><th>Hành động</th></tr>
      <tr><td>Vol cực lớn tại hỗ trợ, giá không giảm thêm</td><td>Đánh dấu vùng; chờ tín hiệu xác nhận (Test, No Supply) để mua</td></tr>
      <tr><td>Vol cực lớn tại kháng cự, giá không tăng thêm</td><td>Đánh dấu vùng; chờ tín hiệu xác nhận (No Demand, Upthrust) để bán</td></tr>
      <tr><td>Đỉnh mới với vol thấp hơn đỉnh trước</td><td>Ngừng mua mới, bảo vệ lợi nhuận</td></tr>
    </table></div>

    <div class="callout tip">
      <b class="c-title">Bài tập quan sát</b>
      <p>Mở biểu đồ D1 của một cổ phiếu lớn hoặc vàng. Tìm 3 lần giá tạo đỉnh/đáy quan trọng trong 1 năm qua. Quan sát volume tại đó: có vol cực lớn kèm phân kỳ nỗ lực – kết quả không?</p>
    </div>
  `,
  examples: [
    {
      title: 'Nỗ lực lớn – Kết quả nhỏ tại đáy (hấp thụ)',
      desc: 'Ba thanh nến volume rất lớn nhưng giá không giảm thêm: cầu đang hấp thụ cung.',
      chart: {
        seed: 5, start: 110, height: 390, volume: true, volAvg: true,
        seq: [ { to: 103, n: 7, vol: 1.1 }, { c: [103, 103.3, 101.6, 102.4], vol: 2.6, mark: 'A1' }, { c: [102.4, 102.8, 101.5, 102.3], vol: 2.8, mark: 'A2' }, { c: [102.3, 102.9, 101.6, 102.6], vol: 2.4, mark: 'A3' }, { to: 109, n: 6, vol: 1.3 } ],
        ann: [
          { type: 'box', x1: 'A1', x2: 'A3', label: 'Giá không giảm thêm', color: 'green', below: true },
          { type: 'vnote', x: 'A2', text: 'Nỗ lực rất lớn', color: 'green' }
        ]
      },
      steps: [
        'Xu hướng giảm đưa giá xuống vùng thấp.',
        'Ba thanh nến liên tiếp có <b>volume rất lớn</b> (nỗ lực bán lớn) nhưng <b>biên độ hẹp, giá không tạo đáy thấp hơn</b> (kết quả nhỏ).',
        'Lượng bán khổng lồ đã bị một lực mua lớn tương đương <b>hấp thụ</b>. Khi nguồn cung cạn, giá tăng mạnh.'
      ],
      note: '<p>Phân kỳ nỗ lực – kết quả ở đáy là một trong những dấu hiệu sức mạnh rõ nhất của VSA.</p>'
    },
    {
      title: 'Xu hướng tăng khỏe: nỗ lực và kết quả hài hòa',
      desc: 'Volume tăng khi giá tăng, giảm khi giá điều chỉnh.',
      chart: {
        seed: 8, start: 100, height: 380, volume: true, volAvg: true,
        seq: [ { to: 105, n: 4, vol: 1.6, mark: 'U1' }, { to: 103, n: 3, vol: 0.6, mark: 'D1' }, { to: 109, n: 4, vol: 1.7 }, { to: 107, n: 3, vol: 0.6, mark: 'D2' }, { to: 113, n: 4, vol: 1.8, mark: 'U3' } ],
        ann: [
          { type: 'vnote', x: 'U1-1', text: 'Vol cao khi tăng', color: 'green' },
          { type: 'vnote', x: 'D1-1', text: 'Vol thấp khi hồi', color: 'gray' },
          { type: 'vnote', x: 'D2-1', text: 'Thấp', color: 'gray' }
        ]
      },
      steps: [
        'Các nhịp tăng có volume cao hơn trung bình: dòng tiền tích cực tham gia đẩy giá.',
        'Các nhịp điều chỉnh có volume thấp: không có áp lực bán đáng kể, chỉ là chốt lời nhỏ.',
        'Đây là xu hướng tăng khỏe. Các nhịp hồi volume thấp là cơ hội mua thuận xu hướng.'
      ]
    },
    {
      title: 'Phân kỳ ở đỉnh: đỉnh mới, volume thấp hơn',
      desc: 'Giá vượt đỉnh nhưng lực mua yếu dần.',
      chart: {
        seed: 10, start: 100, height: 380, volume: true, volAvg: true,
        seq: [ { to: 106, n: 4, vol: 2, mark: 'H1' }, { to: 103, n: 3, vol: 1 }, { to: 108, n: 4, vol: 1.5, mark: 'H2' }, { to: 105, n: 3, vol: 1 }, { to: 109, n: 4, vol: 0.7, mark: 'H3' }, { to: 103, n: 5, vol: 1.3 } ],
        ann: [
          { type: 'point', at: 'H1.h', text: 'Đỉnh 1', color: 'navy' }, { type: 'point', at: 'H2.h', text: 'Đỉnh 2', color: 'navy' }, { type: 'point', at: 'H3.h', text: 'Đỉnh 3', color: 'red' },
          { type: 'vnote', x: 'H1-1', text: 'Cao', color: 'navy' }, { type: 'vnote', x: 'H2-1', text: 'Giảm', color: 'navy' }, { type: 'vnote', x: 'H3-1', text: 'Thấp', color: 'red' }
        ]
      },
      steps: [
        'Giá tạo ba đỉnh cao dần, nhìn bề ngoài vẫn là xu hướng tăng.',
        'Nhưng volume của các nhịp tăng <b>giảm dần</b>: nỗ lực mua ngày càng yếu.',
        'Đỉnh 3 không được xác nhận bởi volume: cầu đã cạn. Giá giảm mạnh sau đó.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Trong quy luật Nỗ lực – Kết quả, "nỗ lực" được đo bằng gì?',
      options: ['Biên độ nến', 'Khối lượng (Volume)', 'Giá đóng cửa', 'Số nến'], answer: 1,
      explain: 'Volume là nỗ lực; chuyển động giá là kết quả.' },
    { level: 1, q: 'Xu hướng tăng khỏe theo VSA có đặc điểm gì?',
      options: ['Volume tăng khi giá tăng, volume giảm khi giá điều chỉnh', 'Volume giảm khi giá tăng', 'Volume luôn bằng nhau', 'Không có volume'], answer: 0,
      explain: 'Dòng tiền tham gia mạnh ở nhịp đẩy, rút lui ở nhịp hồi.' },
    { level: 1, q: 'Khi cung lớn hơn cầu, giá có xu hướng thế nào?',
      options: ['Tăng', 'Giảm', 'Đi ngang', 'Không đổi'], answer: 1,
      explain: 'Cung > Cầu → giá giảm.' },
    { level: 2, q: 'Volume rất lớn ở nhịp giảm nhưng giá không giảm thêm được. Đây là dấu hiệu gì?',
      options: ['Bán tháo tiếp diễn', 'Cầu đang hấp thụ cung: dấu hiệu sức mạnh tiềm năng', 'Không có ý nghĩa', 'Thị trường nghỉ lễ'], answer: 1,
      explain: 'Nỗ lực bán lớn không tạo kết quả: có người mua lớn đứng phía sau.' },
    { level: 2, q: 'Giá tạo đỉnh mới nhưng volume thấp hơn đỉnh trước. Ý nghĩa?',
      options: ['Xu hướng tăng mạnh hơn', 'Cầu suy yếu; đỉnh mới không được xác nhận, cần thận trọng', 'Phải mua thêm', 'Volume không quan trọng'], answer: 1,
      explain: 'Phân kỳ nỗ lực – kết quả ở đỉnh: lực mua cạn dần.' },
    { level: 2, q: 'Quan sát biểu đồ. Nhịp hồi được đánh dấu có ý nghĩa gì?',
      chart: { seed: 8, start: 100, height: 320, volume: true, volAvg: true,
        seq: [ { to: 105, n: 4, vol: 1.6 }, { to: 103, n: 3, vol: 0.6, mark: 'D1' }, { to: 109, n: 4, vol: 1.7 }, { to: 107, n: 3, vol: 0.55, mark: 'D2' }, { to: 108, n: 2, vol: 1.2 } ],
        ann: [ { type: 'box', x1: 'D2-2', x2: 'D2', label: '?', color: 'navy', below: true } ] },
      options: ['Áp lực bán mạnh, xu hướng đảo chiều', 'Nhịp hồi volume thấp trong xu hướng tăng: không có cung đáng kể, cơ hội mua thuận xu hướng', 'Bán khống ngay', 'Thị trường đóng cửa'], answer: 1,
      explain: 'Nhịp hồi với volume thấp thể hiện người bán không tham gia mạnh, xu hướng tăng còn khỏe.' },
    { level: 2, q: '"Bối cảnh nền" (background) trong VSA là gì?',
      options: ['Màu nền biểu đồ', 'Câu chuyện các thanh nến trước đó đã kể: đã có dấu hiệu sức mạnh hay yếu kém chưa', 'Tin tức kinh tế', 'Khung thời gian'], answer: 1,
      explain: 'Background quyết định xác suất của tín hiệu tiếp theo.' },
    { level: 3, q: 'Bối cảnh nền đang yếu kém (vừa có vol cực lớn ở đỉnh, đóng thấp). Một tín hiệu mua nhỏ xuất hiện. Đánh giá?',
      options: ['Tín hiệu mua có xác suất rất cao', 'Tín hiệu mua đi ngược bối cảnh nền, xác suất thấp, dễ thất bại hoặc chỉ tạo nhịp hồi ngắn', 'Phải mua toàn bộ vốn', 'Bối cảnh không quan trọng'], answer: 1,
      explain: 'Tín hiệu ngược background thường thất bại. Ưu tiên tín hiệu thuận background.' },
    { level: 3, q: 'Trong xu hướng tăng, các nhịp điều chỉnh bắt đầu có volume CAO hơn các nhịp tăng. Điều này cảnh báo gì?',
      options: ['Xu hướng tăng mạnh hơn', 'Áp lực bán đang tăng, xu hướng tăng suy yếu', 'Không có ý nghĩa', 'Nên mua thêm'], answer: 1,
      explain: 'Khi lực bán ở nhịp hồi mạnh hơn lực mua ở nhịp đẩy, cung đang chiếm ưu thế dần.' },
    { level: 3, q: 'Tình huống nào là phân kỳ nỗ lực – kết quả theo hướng giảm (cảnh báo đỉnh)?',
      options: ['Vol thấp, giá giảm nhẹ', 'Vol rất cao ở nhịp tăng nhưng giá không tăng thêm, nến đóng cửa giữa/thấp', 'Vol cao, giá tăng mạnh đóng cao', 'Vol thấp, giá đi ngang'], answer: 1,
      explain: 'Nỗ lực mua lớn nhưng bị chặn lại: cung đang hấp thụ cầu ở vùng giá cao.' }
  ]
},

/* ======================================================
   BÀI 3 — NO DEMAND & NO SUPPLY
   ====================================================== */
{
  id: 'l3',
  level: 2,
  duration: '35 phút',
  title: 'No Demand & No Supply',
  summary: 'Hai tín hiệu cơ bản và phổ biến nhất của VSA: điều kiện nhận diện, bối cảnh hợp lệ và cách vào lệnh.',
  goals: 'Nhận diện chính xác No Demand và No Supply, chỉ giao dịch khi bối cảnh phù hợp và đặt entry/SL đúng quy tắc.',
  theory: `
    <h2>1. No Demand (Không có cầu)</h2>
    <p><b>No Demand</b> là thanh nến <b>tăng</b> cho thấy dòng tiền chuyên nghiệp <b>không quan tâm</b> đến việc đẩy giá lên.</p>
    <ul class="checklist">
      <li>Nến tăng (đóng cửa cao hơn nến trước).</li>
      <li><b>Biên độ hẹp</b>.</li>
      <li><b>Volume thấp hơn hai nến trước đó</b> (điều kiện bắt buộc).</li>
      <li>Đóng cửa ở giữa hoặc gần đáy càng tốt.</li>
    </ul>
    <p><b>Ý nghĩa</b>: giá tăng nhưng không có người mua lớn tham gia. Nếu bối cảnh nền yếu, giá có khả năng giảm.</p>

    <h2>2. No Supply (Không có cung)</h2>
    <p><b>No Supply</b> là thanh nến <b>giảm</b> cho thấy dòng tiền chuyên nghiệp <b>không bán</b> ở mức giá thấp hơn.</p>
    <ul class="checklist">
      <li>Nến giảm (đóng cửa thấp hơn nến trước).</li>
      <li><b>Biên độ hẹp</b>.</li>
      <li><b>Volume thấp hơn hai nến trước đó</b>.</li>
      <li>Đóng cửa ở giữa hoặc gần đỉnh càng tốt.</li>
    </ul>
    <p><b>Ý nghĩa</b>: áp lực bán đã cạn. Nếu bối cảnh nền mạnh, giá có khả năng tăng.</p>

    <h2>3. Bối cảnh hợp lệ</h2>
    <div class="table-wrap"><table>
      <tr><th></th><th>No Demand</th><th>No Supply</th></tr>
      <tr><td>Bối cảnh tốt nhất</td><td>Xu hướng giảm, hoặc sau dấu hiệu yếu kém (vol cực lớn ở đỉnh)</td><td>Xu hướng tăng, hoặc sau dấu hiệu sức mạnh (vol cực lớn ở đáy)</td></tr>
      <tr><td>Vị trí tốt nhất</td><td>Nhịp hồi lên chạm kháng cự / đường xu hướng giảm</td><td>Nhịp điều chỉnh về hỗ trợ / đường xu hướng tăng</td></tr>
      <tr><td>Xác nhận</td><td>Nến tiếp theo giảm, phá đáy nến No Demand</td><td>Nến tiếp theo tăng, vượt đỉnh nến No Supply</td></tr>
      <tr><td>Vô hiệu khi</td><td>Nến tiếp theo tăng mạnh trên volume cao</td><td>Nến tiếp theo giảm mạnh trên volume cao</td></tr>
    </table></div>

    <div class="callout warn">
      <b class="c-title">Sai lầm phổ biến</b>
      <p>Thấy No Demand trong <b>xu hướng tăng mạnh</b> rồi bán ngay. Trong xu hướng tăng khỏe, No Demand thường chỉ là nhịp nghỉ ngắn. No Demand có giá trị nhất khi bối cảnh nền đã yếu.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>No Demand: nến tăng, biên độ hẹp, vol thấp hơn 2 nến trước. Tín hiệu yếu.</li>
        <li>No Supply: nến giảm, biên độ hẹp, vol thấp hơn 2 nến trước. Tín hiệu mạnh.</li>
        <li>Chỉ giao dịch khi thuận bối cảnh nền và có nến xác nhận.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Giao dịch No Supply và No Demand</h2>
    <h3>1. Setup mua với No Supply</h3>
    <ol class="steps">
      <li><b>Bối cảnh</b>: xu hướng tăng, hoặc vừa có dấu hiệu sức mạnh (vol cực lớn ở đáy).</li>
      <li><b>Vị trí</b>: nhịp điều chỉnh về hỗ trợ hoặc trendline tăng, các nến điều chỉnh có volume giảm dần.</li>
      <li><b>Tín hiệu</b>: nến No Supply (giảm, hẹp, vol thấp hơn 2 nến trước).</li>
      <li><b>Entry</b>: lệnh Buy Stop trên đỉnh nến No Supply (chờ xác nhận).</li>
      <li><b>SL</b>: dưới đáy nến No Supply hoặc dưới hỗ trợ.</li>
      <li><b>TP</b>: đỉnh gần nhất / kháng cự tiếp theo.</li>
    </ol>

    <h3>2. Setup bán với No Demand</h3>
    <ol class="steps">
      <li><b>Bối cảnh</b>: xu hướng giảm, hoặc vừa có dấu hiệu yếu kém.</li>
      <li><b>Vị trí</b>: nhịp hồi lên kháng cự / trendline giảm.</li>
      <li><b>Tín hiệu</b>: nến No Demand.</li>
      <li><b>Entry</b>: lệnh Sell Stop dưới đáy nến No Demand. <b>SL</b>: trên đỉnh nến No Demand hoặc trên kháng cự.</li>
    </ol>

    <div class="callout tip">
      <b class="c-title">Mẹo nhận diện nhanh</b>
      <p>Đặt đường trung bình 20 kỳ trên volume. Nến tín hiệu có cột volume nằm <b>dưới đường trung bình</b> và <b>thấp hơn hai cột liền trước</b>.</p>
    </div>
  `,
  examples: [
    {
      title: 'No Demand trong nhịp hồi của xu hướng giảm',
      desc: 'Giá hồi lên với volume cạn dần, nến tăng hẹp volume thấp nhất xuất hiện.',
      chart: {
        seed: 12, start: 110, height: 390, volume: true, volAvg: true,
        seq: [ { to: 104, n: 6, vol: 1.4 }, { to: 106, n: 2, vol: 0.9 }, { c: [106, 106.5, 105.8, 106.3], vol: 0.35, mark: 'ND' }, { to: 99.5, n: 6, vol: 1.4 } ],
        ann: [
          { type: 'box', x1: 'ND', label: 'No Demand', color: 'red' },
          { type: 'vnote', x: 'ND', text: 'Thấp hơn 2 nến trước', color: 'red' },
          { type: 'trade', x1: 'ND+1', x2: 'end', entry: 105.7, sl: 106.9, tp: 100 }
        ]
      },
      legend: [['red', 'Tín hiệu No Demand & SL'], ['green', 'Lợi nhuận']],
      steps: [
        '<b>Bối cảnh</b>: xu hướng giảm với volume cao ở nhịp giảm (cung chiếm ưu thế).',
        'Giá hồi lên với volume giảm dần. Nến tăng <b>biên độ hẹp, volume thấp hơn hai nến trước</b>: No Demand. Không có người mua chuyên nghiệp.',
        'Entry Sell Stop dưới đáy nến No Demand; SL trên đỉnh; TP đáy cũ và xa hơn. R:R rất tốt vì SL ngắn.'
      ]
    },
    {
      title: 'No Supply trong nhịp điều chỉnh của xu hướng tăng',
      desc: 'Giá điều chỉnh với volume cạn, nến giảm hẹp volume thấp nhất: người bán đã rút lui.',
      chart: {
        seed: 14, start: 100, height: 390, volume: true, volAvg: true,
        seq: [ { to: 108, n: 6, vol: 1.4 }, { to: 106, n: 2, vol: 0.9 }, { c: [106, 106.2, 105.5, 105.8], vol: 0.35, mark: 'NS' }, { to: 113, n: 6, vol: 1.4 } ],
        ann: [
          { type: 'box', x1: 'NS', label: 'No Supply', color: 'green', below: true },
          { type: 'vnote', x: 'NS', text: 'Vol thấp nhất', color: 'green' },
          { type: 'trade', x1: 'NS+1', x2: 'end', entry: 106.3, sl: 105.2, tp: 112.5 }
        ]
      },
      legend: [['green', 'No Supply & lợi nhuận'], ['red', 'Stop loss']],
      steps: [
        '<b>Bối cảnh</b>: xu hướng tăng với volume cao ở nhịp tăng (cầu chiếm ưu thế).',
        'Nhịp điều chỉnh có volume giảm. Nến giảm <b>biên độ hẹp, volume thấp nhất</b>: No Supply.',
        'Entry Buy Stop trên đỉnh nến No Supply, SL dưới đáy nến, TP tại đỉnh mới. R:R lớn hơn 1:5 vì SL rất ngắn.'
      ],
      note: '<p>No Supply thuận xu hướng tăng là một trong những setup VSA đơn giản và hiệu quả nhất.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'Nến No Demand có đặc điểm gì?',
      options: ['Nến giảm, biên độ rộng, vol cao', 'Nến tăng, biên độ hẹp, volume thấp hơn hai nến trước đó', 'Nến tăng, vol cực cao', 'Nến Doji bất kỳ'], answer: 1,
      explain: 'No Demand: tăng + hẹp + vol thấp hơn 2 nến trước.' },
    { level: 1, q: 'Nến No Supply cho biết điều gì?',
      options: ['Áp lực bán đã cạn, người bán chuyên nghiệp không tham gia', 'Bán tháo mạnh', 'Cầu yếu', 'Không có ý nghĩa'], answer: 0,
      explain: 'Giá giảm nhẹ mà không có ai bán nhiều: nguồn cung đã cạn.' },
    { level: 1, q: 'Điều kiện bắt buộc về volume của No Demand/No Supply là gì?',
      options: ['Volume cao hơn trung bình', 'Volume thấp hơn hai nến trước đó', 'Volume bằng 0', 'Volume cao nhất 20 nến'], answer: 1,
      explain: 'Volume phải thấp hơn hai nến liền trước để thể hiện sự thiếu tham gia.' },
    { level: 2, q: 'No Supply có giá trị nhất trong bối cảnh nào?',
      options: ['Xu hướng giảm mạnh, không có dấu hiệu sức mạnh', 'Xu hướng tăng hoặc sau dấu hiệu sức mạnh, tại nhịp điều chỉnh về hỗ trợ', 'Giữa vùng đi ngang không có hỗ trợ', 'Ngay trước tin tức'], answer: 1,
      explain: 'Thuận bối cảnh nền mạnh + vị trí hỗ trợ cho xác suất cao nhất.' },
    { level: 2, q: 'Quan sát nến X. Đây là tín hiệu gì?',
      chart: { seed: 16, start: 110, height: 320, volume: true, volAvg: true,
        seq: [ { to: 103, n: 6, vol: 1.4 }, { to: 105, n: 2, vol: 1 }, { c: [105, 105.4, 104.8, 105.2], vol: 0.35, mark: 'X' }, { to: 102, n: 3, vol: 1.3 } ],
        ann: [ { type: 'box', x1: 'X', label: 'X', color: 'navy' }, { type: 'vnote', x: 'X', text: '?', color: 'navy' } ] },
      options: ['No Supply – tín hiệu mua', 'No Demand trong nhịp hồi của xu hướng giảm – tín hiệu bán', 'Selling Climax', 'Upthrust'], answer: 1,
      explain: 'Nến tăng, biên độ hẹp, vol thấp hơn 2 nến trước, trong nhịp hồi của downtrend: No Demand.' },
    { level: 2, q: 'Entry chuẩn cho tín hiệu No Supply là gì?',
      options: ['Bán ngay khi nến đóng cửa', 'Lệnh Buy Stop trên đỉnh nến No Supply để chờ xác nhận', 'Mua ở đáy nến không SL', 'Chờ 20 nến'], answer: 1,
      explain: 'Giá vượt đỉnh nến No Supply xác nhận cầu quay lại.' },
    { level: 2, q: 'Sau nến No Supply, nến tiếp theo giảm mạnh với volume cao. Kết luận?',
      options: ['Tín hiệu No Supply được xác nhận', 'Tín hiệu bị vô hiệu: cung đã quay lại', 'Mua thêm', 'Không thay đổi gì'], answer: 1,
      explain: 'Vol cao + giảm mạnh cho thấy người bán đang hoạt động, tín hiệu No Supply thất bại.' },
    { level: 3, q: 'Xu hướng tăng rất mạnh, bối cảnh nền mạnh. Xuất hiện một nến No Demand. Nên làm gì?',
      options: ['Bán mạnh ngay', 'Không bán; trong xu hướng tăng khỏe No Demand thường chỉ là nhịp nghỉ ngắn. Chờ dấu hiệu yếu kém thật sự', 'Bán toàn bộ vốn', 'Bỏ SL lệnh mua'], answer: 1,
      explain: 'No Demand ngược bối cảnh nền mạnh có xác suất thấp.' },
    { level: 3, q: 'No Supply: đỉnh nến 1.2050, đáy 1.2030. Entry Buy Stop 1.2052, SL 1.2027, TP kháng cự 1.2152. R:R?',
      options: ['1:2', '1:3', '1:4', '1:5'], answer: 2,
      explain: 'Rủi ro 25 pip, lợi nhuận 100 pip → 1:4.' },
    { level: 3, q: 'Tín hiệu nào có chất lượng cao nhất?',
      options: ['No Demand giữa xu hướng tăng mạnh', 'No Supply tại hỗ trợ + trendline tăng, sau khi đã có vol cực lớn ở đáy, nhịp điều chỉnh vol cạn dần', 'No Supply giữa xu hướng giảm mạnh', 'No Demand khi vol cao hơn trung bình'], answer: 1,
      explain: 'Hội tụ bối cảnh nền mạnh + vị trí tốt + vol cạn dần.' }
  ]
},

/* ======================================================
   BÀI 4 — CLIMAX & STOPPING VOLUME
   ====================================================== */
{
  id: 'l4',
  level: 2,
  duration: '40 phút',
  title: 'Climax & Stopping Volume',
  summary: 'Selling Climax, Buying Climax và Stopping Volume: dấu hiệu dòng tiền lớn chặn xu hướng, chuyển giao cổ phiếu giữa nhà đầu tư nghiệp dư và chuyên nghiệp.',
  goals: 'Nhận diện điểm cao trào kết thúc xu hướng, hiểu điều gì xảy ra sau đó và chờ tín hiệu xác nhận để vào lệnh.',
  theory: `
    <h2>1. Climax là gì?</h2>
    <p><b>Climax (cao trào)</b> là thời điểm cảm xúc thị trường lên đến đỉnh điểm: hoảng loạn bán tháo hoặc hưng phấn mua đuổi. Đây là lúc dòng tiền lớn <b>chuyển giao</b> vị thế với đám đông.</p>

    <h2>2. Selling Climax (Cao trào bán)</h2>
    <ul class="checklist">
      <li>Xảy ra sau một <b>xu hướng giảm kéo dài</b>, thường giảm tăng tốc.</li>
      <li>Nến giảm <b>biên độ rất rộng</b>, <b>volume cực cao</b> (cao nhất trong nhiều tháng).</li>
      <li>Giá đóng cửa <b>không ở đáy</b>, thường ở giữa hoặc gần đỉnh (râu dưới dài).</li>
    </ul>
    <p><b>Bản chất</b>: đám đông hoảng loạn bán ra; dòng tiền lớn <b>mua vào toàn bộ</b> lượng bán đó. Nguồn cung chuyển từ tay yếu sang tay mạnh.</p>

    <h2>3. Buying Climax (Cao trào mua)</h2>
    <ul class="checklist">
      <li>Xảy ra sau một <b>xu hướng tăng kéo dài</b>, thường tăng tốc kèm tin tốt.</li>
      <li>Nến tăng <b>biên độ rộng</b>, <b>volume cực cao</b>.</li>
      <li>Giá đóng cửa <b>ở giữa hoặc gần đáy</b> (râu trên dài).</li>
    </ul>
    <p><b>Bản chất</b>: đám đông hưng phấn mua đuổi; dòng tiền lớn <b>bán ra</b> cho họ.</p>

    <h2>4. Stopping Volume (Khối lượng chặn đứng)</h2>
    <p>Một hoặc <b>chuỗi</b> nến giảm volume rất cao, biên độ thu hẹp dần, đóng cửa ở giữa/cao, xuất hiện tại cuối xu hướng giảm. Giống như "phanh" xe: dòng tiền lớn hấp thụ lực bán, <b>chặn đà giảm</b>. Stopping Volume có thể kéo dài nhiều nến, trong khi Selling Climax thường là một sự kiện nổi bật.</p>

    <h2>5. Điều gì xảy ra sau Climax?</h2>
    <div class="table-wrap"><table>
      <tr><th>Sau Selling Climax / Stopping Volume</th><th>Sau Buying Climax</th></tr>
      <tr><td>Giá bật lên (Automatic Rally)</td><td>Giá giảm (Automatic Reaction)</td></tr>
      <tr><td>Giá quay lại kiểm tra vùng climax với <b>volume thấp</b> (Test)</td><td>Giá hồi lên kiểm tra vùng climax với <b>volume thấp</b> (No Demand)</td></tr>
      <tr><td>Thường đi ngang tích lũy một thời gian</td><td>Thường đi ngang phân phối một thời gian</td></tr>
    </table></div>

    <div class="callout danger">
      <b class="c-title">Không vào lệnh ngay tại Climax</b>
      <p>Climax báo hiệu xu hướng <b>có thể dừng</b>, không đảm bảo đảo chiều ngay. Giá thường biến động mạnh và có thể kiểm tra lại vùng climax. Hãy <b>chờ tín hiệu xác nhận</b>: Test thành công, No Supply (sau Selling Climax) hoặc No Demand, Upthrust (sau Buying Climax).</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Selling Climax: vol cực cao, biên độ rộng, đóng không ở đáy, sau downtrend dài.</li>
        <li>Buying Climax: vol cực cao, biên độ rộng, đóng không ở đỉnh, sau uptrend dài.</li>
        <li>Stopping Volume: chuỗi nến vol cao chặn đà giảm.</li>
        <li>Climax = cảnh báo; chờ xác nhận rồi mới vào lệnh.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Kế hoạch giao dịch sau Climax</h2>
    <h3>1. Sau Selling Climax / Stopping Volume</h3>
    <ol class="steps">
      <li>Đánh dấu <b>vùng climax</b> (biên độ các nến vol cực cao). Đây là vùng hỗ trợ quan trọng.</li>
      <li>Theo dõi nhịp bật lên (Automatic Rally): đánh dấu đỉnh của nhịp này làm kháng cự ngắn hạn.</li>
      <li>Chờ giá quay lại gần vùng climax. Quan sát: volume có <b>thấp hơn nhiều</b> so với lúc climax không?</li>
      <li>Nếu có nến Test/No Supply với vol thấp: vào lệnh mua, SL dưới đáy vùng climax.</li>
      <li>TP: đỉnh Automatic Rally, sau đó là kháng cự lớn hơn.</li>
    </ol>

    <h3>2. Sau Buying Climax</h3>
    <ol class="steps">
      <li>Đánh dấu vùng climax làm kháng cự.</li>
      <li>Chờ nhịp hồi lên vùng này với volume thấp (No Demand) hoặc Upthrust.</li>
      <li>Vào lệnh bán, SL trên đỉnh climax, TP đáy nhịp giảm tự động.</li>
    </ol>

    <div class="callout tip">
      <b class="c-title">Đo "cực cao" thế nào?</b>
      <p>Volume climax thường <b>cao nhất trong 50–100 nến</b> gần nhất, rõ ràng vượt trội so với tất cả cột volume xung quanh. Nếu phải nheo mắt mới thấy cao, đó chưa phải climax.</p>
    </div>
  `,
  examples: [
    {
      title: 'Selling Climax và Stopping Volume ở đáy',
      desc: 'Bán tháo hoảng loạn trên volume cực lớn, sau đó lực bán bị chặn đứng.',
      chart: {
        seed: 18, start: 115, height: 400, volume: true, volAvg: true,
        seq: [ { to: 106, n: 7, vol: 1.2 }, { big: -3.5, vol: 2.2 }, { c: [102.5, 102.9, 99.4, 101.8], vol: 3.3, mark: 'SC' }, { c: [101.8, 102.6, 100.6, 102.2], vol: 2.6, mark: 'SV' }, { to: 107.5, n: 5, vol: 1.2, mark: 'AR' }, { to: 103.5, n: 4, vol: 0.6 }, { to: 109, n: 4, vol: 1.2 } ],
        ann: [
          { type: 'zone', x1: 'SC', x2: 'end', y1: 99.4, y2: 102.4, color: 'green', label: 'Vùng climax (hỗ trợ)', labelPos: 'right', labelBelow: true },
          { type: 'box', x1: 'SC', label: 'Selling Climax', color: 'green', below: true },
          { type: 'vnote', x: 'SC', text: 'Cực cao', color: 'green', dx: -40 }, { type: 'vnote', x: 'SV', text: 'Stopping', color: 'teal', dx: 22 },
          { type: 'point', at: 'AR.h', text: 'Automatic Rally', color: 'navy' }
        ]
      },
      legend: [['green', 'Vùng cao trào bán']],
      steps: [
        'Xu hướng giảm kéo dài, tăng tốc bằng nến giảm lớn: đám đông hoảng loạn.',
        '<b>Selling Climax</b>: nến biên độ rộng, <b>volume cao nhất</b>, nhưng đóng cửa xa đáy (râu dưới dài). Dòng tiền lớn mua vào toàn bộ lượng bán tháo.',
        'Nến tiếp theo volume vẫn cao, giá không giảm thêm: <b>Stopping Volume</b>, đà giảm bị chặn.',
        'Giá bật lên (Automatic Rally) rồi quay lại kiểm tra vùng climax với <b>volume thấp</b>: nguồn cung đã cạn. Đây mới là điểm mua an toàn.'
      ]
    },
    {
      title: 'Buying Climax ở đỉnh',
      desc: 'Hưng phấn mua đuổi trên volume cực lớn, giá đóng cửa yếu.',
      chart: {
        seed: 20, start: 100, height: 400, volume: true, volAvg: true,
        seq: [ { to: 110, n: 7, vol: 1.2 }, { big: 3.5, vol: 2.4 }, { c: [113.5, 116.5, 113, 114], vol: 3.3, mark: 'BC' }, { to: 109, n: 4, vol: 1.3, mark: 'AR' }, { to: 112.5, n: 3, vol: 0.6, mark: 'ND' }, { to: 106, n: 4, vol: 1.3 } ],
        ann: [
          { type: 'zone', x1: 'BC', x2: 'end', y1: 113, y2: 116.5, color: 'red', label: 'Vùng climax (kháng cự)', labelPos: 'right' },
          { type: 'box', x1: 'BC', label: 'Buying Climax', color: 'red', dx: -10 },
          { type: 'vnote', x: 'BC', text: 'Cực cao', color: 'red' },
          { type: 'vnote', x: 'ND', text: 'Vol thấp', color: 'gray' },
          { type: 'point', at: 'ND.h', text: 'Hồi vol thấp – bán', color: 'red' }
        ]
      },
      legend: [['red', 'Vùng cao trào mua']],
      steps: [
        'Xu hướng tăng kéo dài, tăng tốc bằng nến tăng lớn: hưng phấn lan rộng.',
        '<b>Buying Climax</b>: biên độ rộng, <b>volume cực cao</b>, nhưng đóng cửa xa đỉnh (râu trên dài). Dòng tiền lớn bán ra cho đám đông.',
        'Giá giảm tự động, sau đó hồi lên vùng climax với <b>volume thấp</b>: không có cầu. Đây là điểm bán, SL trên đỉnh climax.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Selling Climax xuất hiện ở đâu?',
      options: ['Đỉnh xu hướng tăng', 'Cuối một xu hướng giảm kéo dài', 'Giữa vùng đi ngang', 'Bất kỳ đâu'], answer: 1,
      explain: 'Selling Climax là cao trào bán tháo ở cuối xu hướng giảm.' },
    { level: 1, q: 'Đặc điểm volume của một Climax là gì?',
      options: ['Rất thấp', 'Cực cao, thường cao nhất trong nhiều nến/nhiều tháng', 'Bằng trung bình', 'Không quan trọng'], answer: 1,
      explain: 'Climax luôn đi kèm khối lượng vượt trội.' },
    { level: 1, q: 'Trong Selling Climax, ai đang mua vào lượng bán tháo?',
      options: ['Nhà đầu tư nhỏ lẻ hoảng loạn', 'Dòng tiền chuyên nghiệp (Smart Money)', 'Không ai cả', 'Chính phủ'], answer: 1,
      explain: 'Đám đông bán trong hoảng loạn, Smart Money hấp thụ nguồn cung ở giá thấp.' },
    { level: 2, q: 'Buying Climax thường có vị trí đóng cửa thế nào?',
      options: ['Sát đỉnh nến', 'Ở giữa hoặc gần đáy, râu trên dài', 'Không có thân', 'Luôn bằng giá mở cửa'], answer: 1,
      explain: 'Đóng cửa yếu trên vol cực lớn cho thấy cung lớn đã chặn lực mua.' },
    { level: 2, q: 'Stopping Volume khác Selling Climax ở điểm nào?',
      options: ['Stopping Volume có thể là một chuỗi nhiều nến vol cao chặn đà giảm, còn Selling Climax thường là một sự kiện nổi bật', 'Stopping Volume xảy ra ở đỉnh', 'Không có khác biệt', 'Stopping Volume có vol thấp'], answer: 0,
      explain: 'Cả hai đều là hấp thụ cung; Stopping Volume thường kéo dài nhiều nến như một lực phanh.' },
    { level: 2, q: 'Quan sát thanh nến X. Đây là tín hiệu gì?',
      chart: { seed: 22, start: 100, height: 330, volume: true, volAvg: true,
        seq: [ { to: 110, n: 8, vol: 1.1 }, { big: 3, vol: 2.2 }, { c: [113, 116, 112.6, 113.4], vol: 3.2, mark: 'X' }, { to: 110, n: 3, vol: 1.2 } ],
        ann: [ { type: 'box', x1: 'X', label: 'X', color: 'navy' }, { type: 'vnote', x: 'X', text: '?', color: 'navy' } ] },
      options: ['Selling Climax – mua ngay', 'Buying Climax: sau uptrend dài, vol cực cao, đóng cửa yếu – cảnh báo đỉnh', 'No Supply', 'No Demand'], answer: 1,
      explain: 'Nến tăng rộng, vol vượt trội, râu trên dài sau xu hướng tăng dài: Buying Climax.' },
    { level: 2, q: 'Sau Selling Climax, giá thường làm gì?',
      options: ['Giảm tiếp mạnh ngay lập tức', 'Bật lên (Automatic Rally) rồi quay lại kiểm tra vùng climax với volume thấp', 'Đóng băng', 'Tăng mãi không điều chỉnh'], answer: 1,
      explain: 'Chuỗi điển hình: SC → AR → Test (vol thấp).' },
    { level: 3, q: 'Vì sao không nên mua ngay tại nến Selling Climax?',
      options: ['Vì Selling Climax không bao giờ là đáy', 'Vì climax chỉ báo hiệu xu hướng có thể dừng; giá thường biến động mạnh và kiểm tra lại vùng climax. Chờ Test/No Supply để xác nhận', 'Vì không được phép', 'Vì vol quá thấp'], answer: 1,
      explain: 'Chờ xác nhận giúp tránh mua quá sớm khi cung chưa thực sự cạn.' },
    { level: 3, q: 'Sau Selling Climax, giá quay lại vùng climax với volume CAO tương đương lúc climax. Ý nghĩa?',
      options: ['Test thành công, mua ngay', 'Cung vẫn còn nhiều; vùng đáy chưa chắc chắn, chưa nên mua', 'Không có ý nghĩa', 'Buying Climax'], answer: 1,
      explain: 'Test thành công cần vol thấp. Vol cao nghĩa là vẫn còn nhiều người bán.' },
    { level: 3, q: 'Kế hoạch bán sau Buying Climax hợp lý nhất?',
      options: ['Bán ngay tại nến climax không SL', 'Chờ giá hồi lên vùng climax với vol thấp (No Demand) hoặc Upthrust, bán với SL trên đỉnh climax', 'Mua đuổi vì xu hướng tăng mạnh', 'Đứng ngoài vĩnh viễn'], answer: 1,
      explain: 'Xác nhận cầu đã cạn tại vùng climax rồi mới bán, SL rõ ràng.' }
  ]
}

]);
