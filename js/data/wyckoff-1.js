/* ==========================================================
   KHÓA HỌC PHƯƠNG PHÁP WYCKOFF  |  Phần 1: Bài 1 – 4
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};

/* Biểu đồ mẫu dùng chung: cấu trúc Tích lũy và Phân phối */
window.WY_ACC = {
  seed: 61, start: 120, height: 420, volume: true, volAvg: true,
  seq: [
    { to: 108, n: 6, vol: 1.2 },
    { c: [108, 108.4, 105.6, 107.2], vol: 2.0, mark: 'PS' },
    { to: 105, n: 2, vol: 1.3 },
    { c: [105, 105.3, 100.5, 102.4], vol: 3.2, mark: 'SC' },
    { to: 109, n: 4, vol: 1.4, mark: 'AR' },
    { to: 101.6, n: 4, vol: 0.9, mark: 'ST' },
    { to: 107.5, n: 3, vol: 0.9 }, { to: 102.5, n: 3, vol: 0.8 }, { to: 108.2, n: 3, vol: 0.8 }, { to: 102.6, n: 3, vol: 0.7, mark: 'BE' },
    { c: [102.6, 102.8, 99.4, 101.8], vol: 1.6, mark: 'SP' },
    { to: 103.5, n: 2, vol: 0.8 },
    { c: [103.5, 103.6, 101.4, 103.1], vol: 0.4, mark: 'TS' },
    { to: 110.8, n: 4, vol: 2.0, mark: 'SOS' },
    { to: 107.8, n: 3, vol: 0.6, mark: 'LPS' },
    { to: 116, n: 6, vol: 1.4 }
  ]
};
window.WY_DIST = {
  seed: 63, start: 90, height: 420, volume: true, volAvg: true,
  seq: [
    { to: 102, n: 6, vol: 1.2 },
    { c: [102, 104.4, 101.6, 102.8], vol: 2.0, mark: 'PSY' },
    { to: 105, n: 2, vol: 1.3 },
    { c: [105, 109.5, 104.7, 107.6], vol: 3.2, mark: 'BC' },
    { to: 101, n: 4, vol: 1.4, mark: 'AR' },
    { to: 108.4, n: 4, vol: 0.9, mark: 'ST' },
    { to: 102.5, n: 3, vol: 0.9 }, { to: 107.5, n: 3, vol: 0.8 }, { to: 101.8, n: 3, vol: 0.8 }, { to: 107.4, n: 3, vol: 0.7, mark: 'BE' },
    { c: [107.4, 110.6, 107.2, 108.2], vol: 1.8, mark: 'UTAD' },
    { to: 106.5, n: 2, vol: 0.9 },
    { to: 99.2, n: 4, vol: 2.0, mark: 'SOW' },
    { to: 102.2, n: 3, vol: 0.6, mark: 'LPSY' },
    { to: 94, n: 6, vol: 1.4 }
  ]
};
function wyChart(base, ann, extra) { return Object.assign({}, base, extra || {}, { ann: ann }); }

window.TT_LESSONS['wyckoff'] = (window.TT_LESSONS['wyckoff'] || []).concat([

/* ======================================================
   BÀI 1 — BA QUY LUẬT WYCKOFF
   ====================================================== */
{
  id: 'l1',
  level: 1,
  duration: '30 phút',
  title: 'Ba quy luật cơ bản của Wyckoff',
  summary: 'Quy luật Cung – Cầu, Nhân – Quả và Nỗ lực – Kết quả: nền tảng để hiểu mọi cấu trúc Wyckoff.',
  goals: 'Hiểu và áp dụng 3 quy luật để xác định hướng đi của giá, độ lớn tiềm năng của xu hướng và dấu hiệu xu hướng sắp thay đổi.',
  theory: `
    <h2>1. Richard Wyckoff và phương pháp của ông</h2>
    <p><b>Richard D. Wyckoff</b> (1873–1934) là một trong những nhà giao dịch và nhà giáo dục thị trường vĩ đại nhất đầu thế kỷ 20. Ông quan sát hoạt động của các nhà đầu tư lớn và hệ thống hóa thành phương pháp đọc thị trường qua <b>giá, khối lượng và thời gian</b>. VSA, SMC/ICT hiện đại đều chịu ảnh hưởng sâu sắc từ Wyckoff.</p>

    <h2>2. Quy luật 1: Cung và Cầu (Supply & Demand)</h2>
    <div class="def">
      <div>Cầu &gt; Cung</div><div>Giá tăng</div>
      <div>Cung &gt; Cầu</div><div>Giá giảm</div>
      <div>Cung ≈ Cầu</div><div>Giá đi ngang (thường là giai đoạn tích lũy hoặc phân phối)</div>
    </div>
    <p>Wyckoff đánh giá cung cầu bằng cách so sánh <b>thanh giá và khối lượng</b> theo thời gian: nhịp tăng có volume lớn hơn nhịp giảm → cầu chiếm ưu thế, và ngược lại.</p>
    <p><b>Ứng dụng</b>: xác định <b>hướng</b> có khả năng của giá.</p>

    <h2>3. Quy luật 2: Nhân và Quả (Cause & Effect)</h2>
    <p>Để có một xu hướng (<b>kết quả</b>), thị trường cần một giai đoạn chuẩn bị (<b>nguyên nhân</b>). Nguyên nhân chính là giai đoạn <b>tích lũy</b> (trước xu hướng tăng) hoặc <b>phân phối</b> (trước xu hướng giảm).</p>
    <ul>
      <li>Vùng đi ngang <b>càng rộng và kéo dài</b> → nguyên nhân càng lớn → xu hướng sau đó càng mạnh và xa.</li>
      <li>Wyckoff dùng biểu đồ <b>Point & Figure</b> để đo nguyên nhân và ước tính mục tiêu giá (học ở bài 7).</li>
    </ul>
    <p><b>Ứng dụng</b>: ước tính <b>độ lớn</b> và <b>mục tiêu</b> của xu hướng.</p>

    <h2>4. Quy luật 3: Nỗ lực và Kết quả (Effort vs Result)</h2>
    <p><b>Nỗ lực</b> thể hiện qua <b>khối lượng</b>, <b>kết quả</b> thể hiện qua <b>chuyển động giá</b>.</p>
    <ul>
      <li><b>Hài hòa</b>: volume lớn đi kèm chuyển động giá lớn → xu hướng được xác nhận.</li>
      <li><b>Phân kỳ</b>: volume lớn nhưng giá di chuyển ít (hoặc ngược lại) → có lực cản, xu hướng có thể <b>thay đổi</b>.</li>
    </ul>
    <p><b>Ứng dụng</b>: cảnh báo sớm <b>sự thay đổi xu hướng</b>.</p>

    <div class="table-wrap"><table>
      <tr><th>Quy luật</th><th>Trả lời câu hỏi</th><th>Công cụ</th></tr>
      <tr><td>Cung – Cầu</td><td>Giá sẽ đi <b>hướng nào</b>?</td><td>So sánh thanh giá + volume</td></tr>
      <tr><td>Nhân – Quả</td><td>Giá sẽ đi <b>bao xa</b>?</td><td>Độ rộng vùng tích lũy/phân phối, Point & Figure</td></tr>
      <tr><td>Nỗ lực – Kết quả</td><td>Xu hướng có <b>sắp thay đổi</b> không?</td><td>So sánh volume với chuyển động giá</td></tr>
    </table></div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Cung – Cầu quyết định hướng đi của giá.</li>
        <li>Nhân – Quả: vùng tích lũy/phân phối càng lớn, xu hướng sau đó càng xa.</li>
        <li>Nỗ lực – Kết quả: phân kỳ volume và giá cảnh báo thay đổi xu hướng.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Áp dụng 3 quy luật khi nhìn biểu đồ</h2>
    <ol class="steps">
      <li><b>Cung – Cầu</b>: so sánh volume của các nhịp tăng và nhịp giảm gần đây. Bên nào có volume lớn hơn? Giá đang tăng hay giảm với volume đó?</li>
      <li><b>Nhân – Quả</b>: thị trường có đang đi ngang không? Đã đi ngang bao lâu, biên độ bao nhiêu? Đây là "nguyên nhân" cho xu hướng tiếp theo.</li>
      <li><b>Nỗ lực – Kết quả</b>: có thanh nến/nhịp nào volume rất lớn nhưng giá không đi được xa không? Đó là dấu hiệu lực cản.</li>
    </ol>

    <h3>Bảng tình huống</h3>
    <div class="table-wrap"><table>
      <tr><th>Quan sát</th><th>Kết luận</th></tr>
      <tr><td>Giá đi ngang 3 tháng sau xu hướng giảm dài, volume giảm dần</td><td>Có thể đang tích lũy (nguyên nhân lớn cho xu hướng tăng)</td></tr>
      <tr><td>Tại đỉnh vùng đi ngang, volume rất lớn nhưng giá không vượt được</td><td>Cung hấp thụ cầu: phân kỳ nỗ lực – kết quả</td></tr>
      <tr><td>Giá vượt vùng đi ngang với volume lớn, nến rộng</td><td>Nỗ lực và kết quả hài hòa: phá vỡ đáng tin cậy</td></tr>
    </table></div>

    <div class="callout tip">
      <b class="c-title">Lời khuyên</b>
      <p>Wyckoff phát triển phương pháp trên thị trường cổ phiếu Mỹ. Áp dụng tốt nhất cho <b>cổ phiếu, chỉ số, hàng hóa và vàng</b> trên khung <b>D1, H4</b>, nơi volume có ý nghĩa và cấu trúc rõ ràng.</p>
    </div>
  `,
  examples: [
    {
      title: 'Nhân – Quả: vùng tích lũy dài tạo xu hướng mạnh',
      desc: 'Giá đi ngang khoảng 20 nến (nguyên nhân) trước khi tăng mạnh (kết quả).',
      chart: {
        seed: 65, start: 100, height: 400, volume: true, volAvg: true,
        seq: [ { to: 104, n: 3, vol: 1 }, { to: 100.5, n: 3, vol: 0.9 }, { to: 104.2, n: 3, vol: 0.9 }, { to: 100.4, n: 3, vol: 0.8 }, { to: 104, n: 3, vol: 0.8 }, { to: 100.8, n: 3, vol: 0.7, mark: 'RE' }, { to: 105, n: 2, vol: 1.9, mark: 'BO' }, { to: 115, n: 8, vol: 1.4 } ],
        ann: [
          { type: 'zone', x1: 0, x2: 'RE', y1: 100, y2: 104.6, color: 'blue', label: 'NGUYÊN NHÂN: vùng tích lũy', labelPos: 'left' },
          { type: 'arrow', x1: 'BO', y1: 105, x2: 'end', y2: 115, color: 'green', label: 'KẾT QUẢ: xu hướng tăng', dy: -14, dx: 40 }
        ]
      },
      legend: [['blue', 'Nguyên nhân (Cause)'], ['green', 'Kết quả (Effect)']],
      steps: [
        'Giá đi ngang trong biên độ khoảng 4.5 điểm suốt gần 20 nến. Cung và cầu cân bằng; dòng tiền lớn âm thầm gom hàng.',
        'Volume giảm dần trong vùng: nguồn cung cạn dần.',
        'Giá bứt phá với volume tăng mạnh, xu hướng tăng (kết quả) đi xa gấp đôi biên độ vùng. Vùng tích lũy càng lâu, kết quả càng lớn.'
      ]
    },
    {
      title: 'Nỗ lực – Kết quả: phân kỳ tại đỉnh vùng',
      desc: 'Volume rất lớn nhưng giá không vượt được kháng cự.',
      chart: {
        seed: 67, start: 100, height: 400, volume: true, volAvg: true,
        seq: [ { to: 108, n: 6, vol: 1.2 }, { to: 105, n: 3, vol: 0.9 }, { c: [105, 108.6, 104.8, 107.3], vol: 2.6, mark: 'E1' }, { c: [107.3, 108.4, 106.8, 107.0], vol: 2.7, mark: 'E2' }, { c: [107.0, 108.2, 106.4, 106.6], vol: 2.4, mark: 'E3' }, { to: 100, n: 6, vol: 1.3 } ],
        ann: [
          { type: 'line', x1: 0, x2: 'end', y: 108.5, color: 'red', label: 'Kháng cự', labelPos: 'left' },
          { type: 'box', x1: 'E1', x2: 'E3', label: 'Nỗ lực lớn – kết quả nhỏ', color: 'red' },
          { type: 'vnote', x: 'E2', text: 'Vol rất cao', color: 'red' }
        ]
      },
      steps: [
        'Giá tiến lên vùng kháng cự.',
        'Ba thanh nến có <b>volume rất cao</b> (nỗ lực mua lớn) nhưng giá <b>không vượt được kháng cự</b>, đóng cửa thấp dần (kết quả kém).',
        'Cung đang hấp thụ toàn bộ cầu. Quy luật Nỗ lực – Kết quả cảnh báo xu hướng sắp đổi chiều: giá giảm mạnh sau đó.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Ba quy luật cơ bản của Wyckoff là gì?',
      options: ['Xu hướng, Hỗ trợ, Kháng cự', 'Cung – Cầu, Nhân – Quả, Nỗ lực – Kết quả', 'RSI, MACD, Volume', 'Mở, Đóng, Cao, Thấp'], answer: 1,
      explain: 'Ba quy luật nền tảng của phương pháp Wyckoff.' },
    { level: 1, q: 'Quy luật Cung – Cầu giúp xác định điều gì?',
      options: ['Giá sẽ đi bao xa', 'Hướng đi có khả năng của giá', 'Thời điểm tin tức', 'Phí giao dịch'], answer: 1,
      explain: 'Cầu > Cung thì tăng, Cung > Cầu thì giảm.' },
    { level: 1, q: 'Trong quy luật Nhân – Quả, "nguyên nhân" là gì?',
      options: ['Tin tức kinh tế', 'Giai đoạn tích lũy hoặc phân phối (vùng đi ngang)', 'Một nến lớn', 'Lãi suất'], answer: 1,
      explain: 'Vùng đi ngang là nơi dòng tiền lớn chuẩn bị cho xu hướng tiếp theo.' },
    { level: 2, q: 'Vùng tích lũy kéo dài 6 tháng so với vùng kéo dài 2 tuần, theo Nhân – Quả thì?',
      options: ['Vùng 2 tuần tạo xu hướng lớn hơn', 'Vùng 6 tháng có nguyên nhân lớn hơn, tiềm năng tạo xu hướng xa hơn', 'Như nhau', 'Không liên quan'], answer: 1,
      explain: 'Nguyên nhân càng lớn, kết quả càng lớn.' },
    { level: 2, q: 'Volume rất cao nhưng giá gần như không di chuyển là dấu hiệu gì?',
      options: ['Hài hòa nỗ lực – kết quả', 'Phân kỳ nỗ lực – kết quả: có lực cản, xu hướng có thể thay đổi', 'Thị trường ngủ đông', 'Không có ý nghĩa'], answer: 1,
      explain: 'Nỗ lực lớn mà kết quả nhỏ nghĩa là có bên đối diện hấp thụ.' },
    { level: 2, q: 'Quan sát biểu đồ. Ba thanh nến được khoanh thể hiện quy luật nào?',
      chart: { seed: 67, start: 100, height: 330, volume: true, volAvg: true,
        seq: [ { to: 108, n: 6, vol: 1.2 }, { to: 105, n: 3, vol: 0.9 }, { c: [105, 108.6, 104.8, 107.3], vol: 2.6, mark: 'E1' }, { c: [107.3, 108.4, 106.8, 107.0], vol: 2.7 }, { c: [107.0, 108.2, 106.4, 106.6], vol: 2.4, mark: 'E3' }, { to: 105, n: 2, vol: 1.2 } ],
        ann: [ { type: 'box', x1: 'E1', x2: 'E3', label: '?', color: 'navy' } ] },
      options: ['Nhân – Quả', 'Nỗ lực – Kết quả (phân kỳ: vol cao, giá không tiến lên)', 'Không có quy luật nào', 'Cung > Cầu tăng giá'], answer: 1,
      explain: 'Volume rất cao nhưng giá bị chặn: phân kỳ nỗ lực – kết quả.' },
    { level: 2, q: 'Giá vượt vùng đi ngang với volume lớn và nến rộng. Theo Nỗ lực – Kết quả?',
      options: ['Phân kỳ, phá vỡ giả', 'Hài hòa: nỗ lực lớn tạo kết quả lớn, phá vỡ đáng tin cậy hơn', 'Không có ý nghĩa', 'Cần bán ngay'], answer: 1,
      explain: 'Volume xác nhận chuyển động giá.' },
    { level: 3, q: 'Quy luật nào giúp ước tính MỤC TIÊU giá của xu hướng?',
      options: ['Cung – Cầu', 'Nhân – Quả', 'Nỗ lực – Kết quả', 'Không quy luật nào'], answer: 1,
      explain: 'Nhân – Quả đo độ lớn nguyên nhân (thường bằng Point & Figure) để ước tính kết quả.' },
    { level: 3, q: 'Sau xu hướng giảm dài, giá đi ngang 4 tháng, volume giảm dần, các nhịp tăng trong vùng có volume lớn hơn nhịp giảm. Kết luận tổng hợp?',
      options: ['Phân phối, chuẩn bị giảm tiếp', 'Có thể đang tích lũy: cầu dần chiếm ưu thế (Cung – Cầu), nguyên nhân lớn đang hình thành (Nhân – Quả)', 'Không thể kết luận gì', 'Bán khống ngay'], answer: 1,
      explain: 'Kết hợp các quy luật: vị trí sau downtrend + volume nghiêng về cầu + thời gian dài = tích lũy tiềm năng.' },
    { level: 3, q: 'Vì sao phương pháp Wyckoff hiệu quả nhất trên khung D1/H4 với cổ phiếu, chỉ số, vàng?',
      options: ['Vì khung nhỏ không có nến', 'Vì volume có ý nghĩa hơn và các cấu trúc tích lũy/phân phối rõ ràng hơn', 'Vì Wyckoff cấm khung nhỏ', 'Không có lý do'], answer: 1,
      explain: 'Volume thật và cấu trúc dài hạn giúp đọc hoạt động của dòng tiền lớn chính xác hơn.' }
  ]
},

/* ======================================================
   BÀI 2 — COMPOSITE MAN & CHU KỲ THỊ TRƯỜNG
   ====================================================== */
{
  id: 'l2',
  level: 1,
  duration: '30 phút',
  title: 'Composite Man & chu kỳ thị trường',
  summary: 'Khái niệm "Composite Man", bốn giai đoạn của chu kỳ giá và phương pháp tiếp cận thị trường 5 bước của Wyckoff.',
  goals: 'Nhìn thị trường qua góc nhìn của dòng tiền lớn và biết thị trường đang ở giai đoạn nào trong chu kỳ.',
  theory: `
    <h2>1. Composite Man (Người tổng hợp)</h2>
    <p>Wyckoff khuyên người học hãy tưởng tượng mọi biến động giá đều do <b>một thực thể duy nhất</b> điều khiển: <b>Composite Man</b>, đại diện cho toàn bộ dòng tiền lớn (tổ chức, quỹ, nhà tạo lập).</p>
    <div class="callout">
      <b class="c-title">Bốn điều về Composite Man</b>
      <ol>
        <li>Anh ta <b>lên kế hoạch</b> cẩn thận, thực hiện và kết thúc chiến dịch.</li>
        <li>Anh ta <b>thu hút công chúng</b> mua cổ phiếu mà anh ta đã gom sẵn ở giá thấp.</li>
        <li>Bạn phải nghiên cứu biểu đồ để <b>đánh giá hành vi</b> và ý định của anh ta.</li>
        <li>Với thực hành, bạn có thể <b>đi theo</b> anh ta và kiếm lợi nhuận.</li>
      </ol>
    </div>

    <h2>2. Bốn giai đoạn của chu kỳ thị trường</h2>
    <div class="table-wrap"><table>
      <tr><th>Giai đoạn</th><th>Composite Man làm gì</th><th>Công chúng</th><th>Hình dạng giá</th></tr>
      <tr><td><b>1. Tích lũy</b> (Accumulation)</td><td>Âm thầm mua vào ở giá thấp</td><td>Bi quan, bán ra</td><td>Đi ngang sau xu hướng giảm</td></tr>
      <tr><td><b>2. Tăng giá</b> (Markup)</td><td>Đẩy giá lên, giữ hàng</td><td>Dần tham gia, ngày càng lạc quan</td><td>Xu hướng tăng</td></tr>
      <tr><td><b>3. Phân phối</b> (Distribution)</td><td>Bán dần hàng cho công chúng ở giá cao</td><td>Hưng phấn, mua đuổi</td><td>Đi ngang sau xu hướng tăng</td></tr>
      <tr><td><b>4. Giảm giá</b> (Markdown)</td><td>Đã bán xong, có thể bán khống</td><td>Hoảng loạn, cắt lỗ</td><td>Xu hướng giảm</td></tr>
    </table></div>
    <p>Sau Markdown, chu kỳ lặp lại với một giai đoạn tích lũy mới.</p>

    <h2>3. Phương pháp tiếp cận 5 bước của Wyckoff</h2>
    <ol class="steps">
      <li><b>Xác định vị trí và xu hướng</b> hiện tại của thị trường chung (chỉ số). Thị trường đang ở giai đoạn nào?</li>
      <li><b>Chọn cổ phiếu/tài sản hòa hợp với xu hướng</b>: thị trường tăng thì chọn mã mạnh hơn chỉ số; thị trường giảm thì chọn mã yếu hơn.</li>
      <li><b>Chọn tài sản có "nguyên nhân" đủ lớn</b> (vùng tích lũy đủ rộng) để đạt mục tiêu lợi nhuận mong muốn.</li>
      <li><b>Xác định mức độ sẵn sàng</b> di chuyển: tài sản đã qua các bài kiểm tra (Spring, Test, SOS) chưa?</li>
      <li><b>Canh thời điểm</b> theo chỉ số chung: vào lệnh khi thị trường chung đồng thuận.</li>
    </ol>

    <h2>4. Sức mạnh tương đối</h2>
    <p>Wyckoff nhấn mạnh việc so sánh tài sản với chỉ số chung. Một cổ phiếu <b>không giảm</b> khi chỉ số giảm, hoặc <b>tăng mạnh hơn</b> khi chỉ số tăng, đang được dòng tiền lớn hỗ trợ.</p>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Composite Man đại diện dòng tiền lớn: tích lũy giá thấp, phân phối giá cao.</li>
        <li>Chu kỳ 4 giai đoạn: Tích lũy → Tăng giá → Phân phối → Giảm giá.</li>
        <li>Phương pháp 5 bước: từ thị trường chung đến tài sản cụ thể và thời điểm vào lệnh.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Xác định giai đoạn của thị trường</h2>
    <h3>Câu hỏi chẩn đoán</h3>
    <div class="table-wrap"><table>
      <tr><th>Câu hỏi</th><th>Nếu "Có"</th></tr>
      <tr><td>Giá đi ngang sau một xu hướng giảm dài, có volume cực lớn ở đáy?</td><td>Có thể là <b>Tích lũy</b> → chuẩn bị mua</td></tr>
      <tr><td>Giá tạo đỉnh cao hơn, đáy cao hơn, volume tăng ở nhịp tăng?</td><td><b>Markup</b> → mua ở nhịp hồi</td></tr>
      <tr><td>Giá đi ngang sau xu hướng tăng dài, có volume cực lớn ở đỉnh?</td><td>Có thể là <b>Phân phối</b> → bảo vệ lợi nhuận, chuẩn bị bán</td></tr>
      <tr><td>Giá tạo đỉnh thấp hơn, đáy thấp hơn, volume tăng ở nhịp giảm?</td><td><b>Markdown</b> → không mua, bán ở nhịp hồi</td></tr>
    </table></div>

    <h3>Tư duy như Composite Man</h3>
    <ul class="checklist">
      <li>Khi tin tức xấu tràn lan và mọi người bán tháo ở đáy: ai đang mua? (Composite Man đang tích lũy.)</li>
      <li>Khi tin tốt khắp nơi và ai cũng muốn mua ở đỉnh: ai đang bán? (Composite Man đang phân phối.)</li>
      <li>Giá phá hỗ trợ rồi quay lại ngay: Composite Man đang rũ bỏ để gom hàng giá rẻ.</li>
    </ul>

    <div class="callout warn">
      <b class="c-title">Lưu ý</b>
      <p>Phân biệt đi ngang <b>tích lũy</b> và <b>phân phối</b> ngay lúc đang diễn ra là rất khó. Bối cảnh (xu hướng trước đó) và các sự kiện bên trong vùng (Spring hay UTAD, SOS hay SOW) mới là chìa khóa. Các bài 3–7 sẽ học chi tiết.</p>
    </div>
  `,
  examples: [
    {
      title: 'Chu kỳ thị trường hoàn chỉnh',
      desc: 'Tích lũy → Tăng giá → Phân phối → Giảm giá.',
      chart: {
        seed: 69, start: 100, height: 400, volume: true,
        seq: [ { to: 103, n: 3, vol: 0.9 }, { to: 100, n: 3, vol: 1 }, { to: 103.2, n: 3, vol: 0.9 }, { to: 100.3, n: 3, vol: 0.8, mark: 'AE' },
          { to: 115, n: 8, vol: 1.5, mark: 'ME' }, { to: 112, n: 3, vol: 1.4 }, { to: 115.3, n: 3, vol: 1.6 }, { to: 112.2, n: 3, vol: 1.4 }, { to: 115, n: 3, vol: 1.2, mark: 'DE' }, { to: 101, n: 8, vol: 1.6 } ],
        ann: [
          { type: 'vband', x1: 0, x2: 'AE', color: 'green', opacity: 0.07, label: '1. Tích lũy' },
          { type: 'vband', x1: 'AE+1', x2: 'ME', color: 'blue', opacity: 0.05, label: '2. Tăng giá' },
          { type: 'vband', x1: 'ME+1', x2: 'DE', color: 'orange', opacity: 0.07, label: '3. Phân phối' },
          { type: 'vband', x1: 'DE+1', x2: 'end', color: 'red', opacity: 0.05, label: '4. Giảm giá' }
        ]
      },
      legend: [['green', 'Composite Man mua'], ['orange', 'Composite Man bán']],
      steps: [
        '<b>Tích lũy</b>: giá đi ngang ở vùng thấp, Composite Man gom hàng từ những người bi quan.',
        '<b>Tăng giá</b>: nguồn cung đã cạn, giá tăng mạnh. Công chúng dần chú ý.',
        '<b>Phân phối</b>: giá đi ngang ở vùng cao, volume vẫn lớn. Composite Man bán dần cho người mua đuổi.',
        '<b>Giảm giá</b>: cầu cạn, giá giảm mạnh. Công chúng giữ hàng giá cao và bán tháo trong hoảng loạn, chuẩn bị cho chu kỳ tích lũy mới.'
      ]
    },
    {
      title: 'Áp dụng phương pháp 5 bước cho cổ phiếu',
      desc: 'Ví dụ quy trình lựa chọn cổ phiếu theo Wyckoff.',
      html: `
        <div class="table-wrap"><table>
          <tr><th>Bước</th><th>Phân tích</th><th>Kết luận</th></tr>
          <tr><td>1. Thị trường chung</td><td>VN-Index vừa kết thúc 5 tháng đi ngang sau đợt giảm, vượt kháng cự với volume tăng</td><td>Thị trường có thể vào Markup → tìm cơ hội MUA</td></tr>
          <tr><td>2. Hòa hợp xu hướng</td><td>Cổ phiếu A không tạo đáy mới khi chỉ số tạo đáy, tăng mạnh hơn chỉ số trong 4 tuần</td><td>A mạnh hơn thị trường ✓</td></tr>
          <tr><td>3. Nguyên nhân đủ lớn</td><td>A tích lũy 6 tháng trong vùng 40,000 – 46,000đ</td><td>Nguyên nhân lớn, tiềm năng mục tiêu &gt; 60,000đ ✓</td></tr>
          <tr><td>4. Mức độ sẵn sàng</td><td>Đã có Spring tại 39,000đ (vol thấp), SOS vượt 46,000đ với vol lớn</td><td>Đã qua bài kiểm tra, sẵn sàng tăng ✓</td></tr>
          <tr><td>5. Thời điểm</td><td>A điều chỉnh về 46,500đ (LPS) vol thấp, chỉ số cũng đang hồi</td><td>Vào lệnh tại LPS, SL dưới 44,500đ</td></tr>
        </table></div>`,
      steps: [
        'Bắt đầu từ thị trường chung, không bắt đầu từ cổ phiếu riêng lẻ.',
        'Chọn cổ phiếu mạnh hơn thị trường và có nguyên nhân (vùng tích lũy) đủ lớn.',
        'Chỉ vào lệnh khi cổ phiếu đã qua các bài kiểm tra và thị trường chung đồng thuận.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: '"Composite Man" trong phương pháp Wyckoff đại diện cho ai?',
      options: ['Một nhà đầu tư nhỏ lẻ', 'Toàn bộ dòng tiền lớn (tổ chức, quỹ, nhà tạo lập) như một thực thể duy nhất', 'Ngân hàng trung ương', 'Sàn giao dịch'], answer: 1,
      explain: 'Composite Man là hình tượng giúp ta suy nghĩ như dòng tiền lớn.' },
    { level: 1, q: 'Bốn giai đoạn của chu kỳ thị trường theo Wyckoff theo thứ tự là?',
      options: ['Tăng – Giảm – Tăng – Giảm', 'Tích lũy – Tăng giá – Phân phối – Giảm giá', 'Phân phối – Tích lũy – Giảm – Tăng', 'Mở – Đóng – Cao – Thấp'], answer: 1,
      explain: 'Accumulation → Markup → Distribution → Markdown.' },
    { level: 1, q: 'Trong giai đoạn Tích lũy, Composite Man làm gì?',
      options: ['Bán ra ở giá cao', 'Âm thầm mua vào ở giá thấp', 'Không làm gì', 'Bán khống'], answer: 1,
      explain: 'Tích lũy là giai đoạn gom hàng giá rẻ từ công chúng bi quan.' },
    { level: 2, q: 'Tâm lý công chúng trong giai đoạn Phân phối thường là?',
      options: ['Hoảng loạn', 'Hưng phấn, mua đuổi', 'Bi quan cực độ', 'Thờ ơ hoàn toàn'], answer: 1,
      explain: 'Composite Man cần người mua hưng phấn để bán hàng ở giá cao.' },
    { level: 2, q: 'Bước đầu tiên trong phương pháp 5 bước của Wyckoff là gì?',
      options: ['Chọn cổ phiếu yêu thích', 'Xác định vị trí và xu hướng của thị trường chung', 'Đặt lệnh ngay', 'Đọc tin tức'], answer: 1,
      explain: 'Luôn bắt đầu từ bức tranh thị trường chung.' },
    { level: 2, q: 'Quan sát biểu đồ. Vùng X tương ứng giai đoạn nào?',
      chart: { seed: 69, start: 100, height: 330, volume: true,
        seq: [ { to: 103, n: 3, vol: 0.9 }, { to: 100, n: 3, vol: 1 }, { to: 103.2, n: 3, vol: 0.9 }, { to: 100.3, n: 3, vol: 0.8, mark: 'AE' }, { to: 115, n: 8, vol: 1.5, mark: 'ME' }, { to: 112, n: 3, vol: 1.4 }, { to: 115.3, n: 3, vol: 1.6 }, { to: 112.2, n: 3, vol: 1.4 }, { to: 115, n: 3, vol: 1.2, mark: 'DE' } ],
        ann: [ { type: 'vband', x1: 'ME+1', x2: 'DE', color: 'navy', opacity: 0.08, label: 'X' } ] },
      options: ['Tích lũy', 'Tăng giá', 'Phân phối: đi ngang ở vùng cao sau xu hướng tăng, volume lớn', 'Giảm giá'], answer: 2,
      explain: 'Đi ngang sau xu hướng tăng dài, volume vẫn cao: có khả năng phân phối.' },
    { level: 2, q: 'Theo bước 2, khi thị trường chung đang tăng, nên chọn cổ phiếu thế nào?',
      options: ['Cổ phiếu yếu hơn chỉ số', 'Cổ phiếu mạnh hơn chỉ số (sức mạnh tương đối cao)', 'Cổ phiếu ngẫu nhiên', 'Cổ phiếu đang giảm mạnh'], answer: 1,
      explain: 'Mã mạnh hơn thị trường đang được dòng tiền lớn hỗ trợ.' },
    { level: 3, q: 'Chỉ số giảm tạo đáy mới, nhưng cổ phiếu B không tạo đáy mới và volume giảm dần. Điều này gợi ý gì?',
      options: ['B yếu hơn thị trường', 'B có sức mạnh tương đối; có thể đang được tích lũy bởi dòng tiền lớn', 'B sắp bị hủy niêm yết', 'Không có ý nghĩa'], answer: 1,
      explain: 'Không giảm theo thị trường là dấu hiệu cầu đang hỗ trợ giá.' },
    { level: 3, q: 'Bước 3 "chọn tài sản có nguyên nhân đủ lớn" liên quan đến quy luật nào?',
      options: ['Cung – Cầu', 'Nhân – Quả', 'Nỗ lực – Kết quả', 'Không quy luật nào'], answer: 1,
      explain: 'Vùng tích lũy (nguyên nhân) quyết định tiềm năng mục tiêu (kết quả).' },
    { level: 3, q: 'Tin tức xấu tràn ngập, giá giảm sâu với volume cực lớn rồi đóng cửa xa đáy. Theo tư duy Composite Man, chuyện gì đang xảy ra?',
      options: ['Composite Man đang bán tháo', 'Công chúng hoảng loạn bán, Composite Man đang mua vào (bắt đầu tích lũy)', 'Thị trường sụp đổ hoàn toàn', 'Không ai giao dịch'], answer: 1,
      explain: 'Volume cực lớn + đóng cửa xa đáy = có người mua lớn hấp thụ (Selling Climax).' }
  ]
},

/* ======================================================
   BÀI 3 — CẤU TRÚC TÍCH LŨY
   ====================================================== */
{
  id: 'l3',
  level: 2,
  duration: '45 phút',
  title: 'Cấu trúc Tích lũy (Accumulation)',
  summary: 'Các sự kiện PS, SC, AR, ST, Spring, Test, SOS, LPS, BU và năm giai đoạn A – E của một cấu trúc tích lũy.',
  goals: 'Gọi tên chính xác từng sự kiện trong vùng tích lũy và biết thị trường đang ở giai đoạn nào để chuẩn bị điểm mua.',
  theory: `
    <h2>1. Các sự kiện trong cấu trúc tích lũy</h2>
    <div class="table-wrap"><table>
      <tr><th>Ký hiệu</th><th>Tên</th><th>Mô tả</th></tr>
      <tr><td><b>PS</b></td><td>Preliminary Support – Hỗ trợ sơ bộ</td><td>Lực mua đầu tiên xuất hiện sau xu hướng giảm dài; volume tăng, đà giảm chậm lại nhưng chưa dừng.</td></tr>
      <tr><td><b>SC</b></td><td>Selling Climax – Cao trào bán</td><td>Bán tháo hoảng loạn, nến rộng, <b>volume cực lớn</b>; Composite Man hấp thụ. Thường tạo đáy của vùng.</td></tr>
      <tr><td><b>AR</b></td><td>Automatic Rally – Phục hồi tự động</td><td>Giá bật lên mạnh vì lực bán cạn. Đỉnh AR xác định <b>biên trên</b> vùng tích lũy.</td></tr>
      <tr><td><b>ST</b></td><td>Secondary Test – Kiểm tra thứ cấp</td><td>Giá quay lại vùng SC với <b>volume thấp hơn</b>, xác nhận cung đã giảm.</td></tr>
      <tr><td><b>Spring</b></td><td>Cú lò xo / Rũ bỏ</td><td>Giá xuyên xuống dưới đáy vùng rồi nhanh chóng quay lại; quét stop loss, gom hàng cuối cùng.</td></tr>
      <tr><td><b>Test</b></td><td>Kiểm tra Spring</td><td>Giá quay lại gần vùng Spring với <b>volume thấp</b>, xác nhận không còn cung.</td></tr>
      <tr><td><b>SOS</b></td><td>Sign of Strength – Dấu hiệu sức mạnh</td><td>Nhịp tăng mạnh, nến rộng, <b>volume lớn</b>, vượt lên trên biên trên (hoặc vùng giữa) của cấu trúc.</td></tr>
      <tr><td><b>LPS</b></td><td>Last Point of Support – Điểm hỗ trợ cuối</td><td>Nhịp điều chỉnh sau SOS với <b>volume thấp</b>, tạo đáy cao hơn. Điểm mua quan trọng.</td></tr>
      <tr><td><b>BU</b></td><td>Back-Up – Quay lại kiểm tra</td><td>Sau khi phá biên trên, giá hồi về kiểm tra vùng kháng cự cũ (còn gọi là "nhảy qua con lạch – Jump Across the Creek").</td></tr>
    </table></div>

    <h2>2. Năm giai đoạn của tích lũy</h2>
    <div class="def">
      <div>Giai đoạn A</div><div><b>Dừng xu hướng giảm</b>: PS, SC, AR, ST. Cung bắt đầu cạn, biên độ vùng được xác lập.</div>
      <div>Giai đoạn B</div><div><b>Xây dựng nguyên nhân</b>: giá đi ngang kéo dài giữa SC và AR. Composite Man gom hàng; nhiều nhịp ST. Thường là giai đoạn dài nhất.</div>
      <div>Giai đoạn C</div><div><b>Kiểm tra cuối cùng</b>: Spring và Test. Composite Man kiểm tra xem còn cung không trước khi đẩy giá.</div>
      <div>Giai đoạn D</div><div><b>Cầu chiếm ưu thế</b>: SOS, LPS. Giá tiến dần lên biên trên với volume tăng ở nhịp tăng.</div>
      <div>Giai đoạn E</div><div><b>Rời vùng tích lũy</b>: giá phá lên khỏi vùng, BU, bắt đầu Markup.</div>
    </div>

    <h2>3. Hành vi volume trong tích lũy</h2>
    <ul>
      <li>Volume <b>cực lớn</b> tại SC (giai đoạn A).</li>
      <li>Volume <b>giảm dần</b> trong giai đoạn B, đặc biệt ở các nhịp giảm.</li>
      <li>Volume <b>thấp</b> ở Test (giai đoạn C).</li>
      <li>Volume <b>tăng</b> ở các nhịp tăng SOS, <b>giảm</b> ở các nhịp hồi LPS (giai đoạn D).</li>
    </ul>

    <div class="callout">
      <b class="c-title">Không phải cấu trúc nào cũng có Spring</b>
      <p>Có hai mô hình tích lũy chuẩn: <b>Mô hình 1</b> có Spring xuyên đáy SC; <b>Mô hình 2</b> không có Spring, thay vào đó là một LPS cao hơn đáy (Test không thủng đáy). Đừng chờ Spring mà bỏ lỡ cấu trúc.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Chuỗi sự kiện: PS → SC → AR → ST → (Spring → Test) → SOS → LPS → BU.</li>
        <li>Giai đoạn A dừng giảm; B xây nguyên nhân; C kiểm tra; D cầu thắng thế; E bắt đầu tăng.</li>
        <li>Volume: cực lớn ở SC, giảm dần trong B, thấp ở Test, tăng ở SOS.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Đánh dấu cấu trúc tích lũy trên biểu đồ</h2>
    <ol class="steps">
      <li>Tìm một vùng đi ngang <b>sau xu hướng giảm dài</b>.</li>
      <li>Đánh dấu <b>SC</b>: nến có volume lớn nhất ở cuối đợt giảm. Kẻ đường hỗ trợ tại đáy SC.</li>
      <li>Đánh dấu <b>AR</b>: đỉnh của nhịp bật lên sau SC. Kẻ đường kháng cự tại đỉnh AR.</li>
      <li>Theo dõi <b>ST</b>: các lần giá quay về vùng SC với volume thấp hơn.</li>
      <li>Chờ <b>giai đoạn C</b>: Spring (xuyên hỗ trợ rồi quay lại) hoặc một Test thành công.</li>
      <li>Xác nhận <b>giai đoạn D</b>: SOS vượt lên với volume lớn, sau đó LPS volume thấp.</li>
    </ol>

    <h3>Điểm mua theo giai đoạn</h3>
    <div class="table-wrap"><table>
      <tr><th>Giai đoạn</th><th>Điểm mua</th><th>Rủi ro</th><th>Xác suất</th></tr>
      <tr><td>C</td><td>Test sau Spring</td><td>Thấp (SL ngắn)</td><td>Trung bình (cấu trúc chưa xác nhận hoàn toàn)</td></tr>
      <tr><td>D</td><td>LPS sau SOS</td><td>Trung bình</td><td>Cao</td></tr>
      <tr><td>D/E</td><td>BU sau khi phá biên trên</td><td>Trung bình</td><td>Cao nhất (nhưng giá đã cao hơn)</td></tr>
    </table></div>

    <div class="callout warn">
      <b class="c-title">Đừng mua trong giai đoạn A và B</b>
      <p>Giai đoạn A và B chưa có bằng chứng cầu đã chiếm ưu thế. Giá có thể đi ngang rất lâu hoặc thậm chí giảm tiếp (vùng hóa ra là tái phân phối). Kiên nhẫn chờ giai đoạn C và D.</p>
    </div>
  `,
  examples: [
    {
      title: 'Các sự kiện trong cấu trúc Tích lũy',
      desc: 'Sơ đồ tích lũy Wyckoff đầy đủ với volume.',
      chart: wyChart(window.WY_ACC, [
        { type: 'line', x1: 'SC', x2: 'SOS', y: 'SC.l', color: 'green', label: 'Hỗ trợ (đáy SC)', labelPos: 'mid', below: true },
        { type: 'line', x1: 'AR', x2: 'end', y: 'AR.h', color: 'red', label: 'Kháng cự (đỉnh AR)', labelPos: 'right' },
        { type: 'point', at: 'PS.l', text: 'PS', color: 'navy' }, { type: 'point', at: 'SC.l', text: 'SC', color: 'green' },
        { type: 'point', at: 'AR.h', text: 'AR', color: 'navy' }, { type: 'point', at: 'ST.l', text: 'ST', color: 'navy' },
        { type: 'point', at: 'SP.l', text: 'Spring', color: 'orange' }, { type: 'point', at: 'TS.l', text: 'Test', color: 'green', dx: 8 },
        { type: 'point', at: 'SOS.h', text: 'SOS', color: 'green' }, { type: 'point', at: 'LPS.l', text: 'LPS', color: 'green' },
        { type: 'vnote', x: 'SC', text: 'Cực lớn', color: 'green' }, { type: 'vnote', x: 'TS', text: 'Thấp', color: 'green' }
      ]),
      legend: [['green', 'Hỗ trợ & dấu hiệu sức mạnh'], ['red', 'Kháng cự (biên trên)'], ['orange', 'Spring']],
      steps: [
        '<b>PS</b>: lực mua đầu tiên làm chậm đà giảm. <b>SC</b>: bán tháo với volume lớn nhất, Composite Man hấp thụ, tạo đáy vùng.',
        '<b>AR</b>: bật lên mạnh, xác định biên trên. <b>ST</b>: quay lại vùng SC với volume thấp hơn.',
        'Giai đoạn B: giá đi ngang nhiều nhịp giữa hỗ trợ và kháng cự, volume giảm dần.',
        '<b>Spring</b>: xuyên xuống dưới hỗ trợ rồi quay lại ngay. <b>Test</b>: volume rất thấp, đóng cửa cao. Cung đã cạn.',
        '<b>SOS</b>: tăng mạnh vượt kháng cự với volume lớn. <b>LPS</b>: điều chỉnh volume thấp, tạo đáy cao hơn, là điểm mua chất lượng cao.'
      ]
    },
    {
      title: 'Năm giai đoạn A – E',
      desc: 'Cùng cấu trúc, nhìn theo các giai đoạn.',
      chart: wyChart(window.WY_ACC, [
        { type: 'vband', x1: 'PS', x2: 'ST', color: 'navy', opacity: 0.06, label: 'A' },
        { type: 'vband', x1: 'ST+1', x2: 'BE', color: 'gray', opacity: 0.05, label: 'B – xây dựng nguyên nhân' },
        { type: 'vband', x1: 'SP', x2: 'TS', color: 'orange', opacity: 0.1, label: 'C' },
        { type: 'vband', x1: 'TS+1', x2: 'LPS', color: 'green', opacity: 0.07, label: 'D' },
        { type: 'vband', x1: 'LPS+1', x2: 'end', color: 'blue', opacity: 0.06, label: 'E' },
        { type: 'line', x1: 'SC', x2: 'end', y: 'SC.l', color: 'green', below: true },
        { type: 'line', x1: 'AR', x2: 'end', y: 'AR.h', color: 'red' }
      ]),
      steps: [
        '<b>A</b>: xu hướng giảm dừng lại (PS, SC, AR, ST).',
        '<b>B</b>: giai đoạn dài nhất, giá đi ngang, Composite Man gom hàng. Volume giảm dần.',
        '<b>C</b>: Spring và Test, bài kiểm tra cuối cùng.',
        '<b>D</b>: SOS vượt kháng cự, LPS. Cầu chiếm ưu thế rõ rệt.',
        '<b>E</b>: giá rời vùng tích lũy, bắt đầu xu hướng tăng (Markup).'
      ],
      note: '<p>Thời điểm vào lệnh tốt nhất nằm ở cuối giai đoạn C và trong giai đoạn D.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'SC (Selling Climax) trong cấu trúc tích lũy có đặc điểm gì?',
      options: ['Volume thấp, nến hẹp', 'Bán tháo hoảng loạn, nến rộng, volume cực lớn, thường tạo đáy vùng', 'Nhịp tăng mạnh', 'Giá đi ngang'], answer: 1,
      explain: 'SC là cao trào bán, Composite Man hấp thụ lực bán.' },
    { level: 1, q: 'Đỉnh của AR (Automatic Rally) dùng để làm gì?',
      options: ['Đặt SL', 'Xác định biên trên (kháng cự) của vùng tích lũy', 'Không có tác dụng', 'Xác định đáy'], answer: 1,
      explain: 'SC xác định biên dưới, AR xác định biên trên.' },
    { level: 1, q: 'Giai đoạn nào thường kéo dài nhất trong tích lũy?',
      options: ['Giai đoạn A', 'Giai đoạn B', 'Giai đoạn C', 'Giai đoạn E'], answer: 1,
      explain: 'Giai đoạn B là lúc xây dựng nguyên nhân, thường dài nhất.' },
    { level: 2, q: 'Spring là gì?',
      options: ['Nhịp tăng mạnh vượt kháng cự', 'Giá xuyên xuống dưới đáy vùng rồi nhanh chóng quay lại, quét stop loss và gom hàng cuối cùng', 'Nến volume thấp nhất', 'Đỉnh của vùng'], answer: 1,
      explain: 'Spring là cú rũ bỏ cuối cùng trong giai đoạn C.' },
    { level: 2, q: 'SOS (Sign of Strength) có đặc điểm gì?',
      options: ['Nhịp giảm vol thấp', 'Nhịp tăng mạnh, nến rộng, volume lớn, vượt biên trên hoặc vùng giữa cấu trúc', 'Nến Doji', 'Giá đi ngang'], answer: 1,
      explain: 'SOS cho thấy cầu đã chiếm ưu thế.' },
    { level: 2, q: 'Quan sát biểu đồ. Điểm "?" là sự kiện gì?',
      chart: wyChart(window.WY_ACC, [ { type: 'line', x1: 'SC', x2: 'end', y: 'SC.l', color: 'green', below: true }, { type: 'line', x1: 'AR', x2: 'end', y: 'AR.h', color: 'red' }, { type: 'point', at: 'SP.l', text: '?', color: 'navy' } ], { height: 340 }),
      options: ['SC', 'Spring: xuyên xuống dưới hỗ trợ rồi quay lại ngay', 'SOS', 'AR'], answer: 1,
      explain: 'Ở cuối giai đoạn B, giá xuyên đáy vùng rồi phục hồi nhanh: Spring.' },
    { level: 2, q: 'Hành vi volume nào là ĐÚNG trong tích lũy?',
      options: ['Volume tăng dần trong giai đoạn B', 'Volume cực lớn ở SC, giảm dần trong giai đoạn B, thấp ở Test, tăng ở SOS', 'Volume luôn bằng nhau', 'Volume thấp nhất ở SC'], answer: 1,
      explain: 'Đây là "chữ ký" volume điển hình của tích lũy.' },
    { level: 3, q: 'Vì sao không nên mua trong giai đoạn A và B?',
      options: ['Vì giá quá cao', 'Vì chưa có bằng chứng cầu chiếm ưu thế; giá có thể đi ngang lâu hoặc giảm tiếp', 'Vì bị cấm', 'Vì volume quá lớn'], answer: 1,
      explain: 'Chờ giai đoạn C/D để có xác nhận từ Spring/Test và SOS.' },
    { level: 3, q: 'Quan sát biểu đồ. Điểm mua chất lượng cao "?" là sự kiện gì?',
      chart: wyChart(window.WY_ACC, [ { type: 'line', x1: 'SC', x2: 'end', y: 'SC.l', color: 'green', below: true }, { type: 'line', x1: 'AR', x2: 'end', y: 'AR.h', color: 'red' }, { type: 'point', at: 'SOS.h', text: 'SOS', color: 'green' }, { type: 'point', at: 'LPS.l', text: '?', color: 'navy' } ], { height: 340 }),
      options: ['ST', 'PS', 'LPS: nhịp điều chỉnh volume thấp sau SOS, tạo đáy cao hơn', 'SC'], answer: 2,
      explain: 'Sau SOS, nhịp hồi vol thấp là Last Point of Support, điểm mua giai đoạn D.' },
    { level: 3, q: 'Một vùng tích lũy không có Spring (Test không thủng đáy SC). Kết luận?',
      options: ['Không phải tích lũy', 'Vẫn có thể là tích lũy (Mô hình 2), với LPS cao hơn đáy thay cho Spring', 'Chắc chắn là phân phối', 'Phải chờ Spring mới mua'], answer: 1,
      explain: 'Có hai mô hình tích lũy chuẩn; không phải lúc nào cũng có Spring.' }
  ]
},

/* ======================================================
   BÀI 4 — CẤU TRÚC PHÂN PHỐI
   ====================================================== */
{
  id: 'l4',
  level: 2,
  duration: '45 phút',
  title: 'Cấu trúc Phân phối (Distribution)',
  summary: 'Các sự kiện PSY, BC, AR, ST, UT, UTAD, SOW, LPSY và năm giai đoạn A – E của một cấu trúc phân phối.',
  goals: 'Nhận diện dòng tiền lớn đang bán ra ở vùng giá cao để bảo vệ lợi nhuận và tìm điểm bán khống.',
  theory: `
    <h2>1. Phân phối: hình ảnh đối xứng của tích lũy</h2>
    <p>Phân phối xảy ra <b>sau xu hướng tăng dài</b>. Composite Man bán dần số hàng đã gom cho công chúng đang hưng phấn. Cấu trúc gần như đối xứng với tích lũy.</p>

    <h2>2. Các sự kiện trong cấu trúc phân phối</h2>
    <div class="table-wrap"><table>
      <tr><th>Ký hiệu</th><th>Tên</th><th>Mô tả</th></tr>
      <tr><td><b>PSY</b></td><td>Preliminary Supply – Cung sơ bộ</td><td>Lực bán lớn đầu tiên sau xu hướng tăng dài, volume tăng; đà tăng chậm lại.</td></tr>
      <tr><td><b>BC</b></td><td>Buying Climax – Cao trào mua</td><td>Mua đuổi hưng phấn, nến rộng, <b>volume cực lớn</b>, thường kèm tin tốt. Composite Man bán mạnh. Tạo đỉnh vùng.</td></tr>
      <tr><td><b>AR</b></td><td>Automatic Reaction – Phản ứng tự động</td><td>Giá giảm mạnh vì cầu cạn. Đáy AR xác định <b>biên dưới</b>.</td></tr>
      <tr><td><b>ST</b></td><td>Secondary Test</td><td>Giá quay lên vùng BC với <b>volume thấp hơn</b>; cầu yếu dần.</td></tr>
      <tr><td><b>UT</b></td><td>Upthrust</td><td>Giá vượt nhẹ lên trên kháng cự rồi quay lại (trong giai đoạn B).</td></tr>
      <tr><td><b>UTAD</b></td><td>Upthrust After Distribution</td><td>Cú vượt đỉnh <b>cuối cùng</b> (giai đoạn C), đối xứng với Spring: dụ người mua breakout rồi đảo chiều.</td></tr>
      <tr><td><b>SOW</b></td><td>Sign of Weakness – Dấu hiệu yếu kém</td><td>Nhịp giảm mạnh, volume lớn, xuống gần/xuyên biên dưới.</td></tr>
      <tr><td><b>LPSY</b></td><td>Last Point of Supply – Điểm cung cuối</td><td>Nhịp hồi yếu sau SOW với <b>volume thấp</b>, tạo đỉnh thấp hơn. Điểm bán quan trọng.</td></tr>
    </table></div>

    <h2>3. Năm giai đoạn của phân phối</h2>
    <div class="def">
      <div>Giai đoạn A</div><div><b>Dừng xu hướng tăng</b>: PSY, BC, AR, ST.</div>
      <div>Giai đoạn B</div><div><b>Xây dựng nguyên nhân</b> cho xu hướng giảm: Composite Man bán dần; có thể có UT. Volume thường lớn và biến động.</div>
      <div>Giai đoạn C</div><div><b>Kiểm tra cuối cùng</b>: UTAD (không phải lúc nào cũng có).</div>
      <div>Giai đoạn D</div><div><b>Cung chiếm ưu thế</b>: SOW, LPSY. Giá giảm dần về biên dưới với volume tăng ở nhịp giảm.</div>
      <div>Giai đoạn E</div><div><b>Rời vùng phân phối</b>: phá biên dưới, bắt đầu Markdown.</div>
    </div>

    <h2>4. Phân biệt tích lũy và phân phối</h2>
    <div class="table-wrap"><table>
      <tr><th>Yếu tố</th><th>Tích lũy</th><th>Phân phối</th></tr>
      <tr><td>Xu hướng trước</td><td>Giảm dài</td><td>Tăng dài</td></tr>
      <tr><td>Cao trào</td><td>Selling Climax ở đáy</td><td>Buying Climax ở đỉnh</td></tr>
      <tr><td>Cú rũ bỏ giai đoạn C</td><td>Spring (xuyên đáy)</td><td>UTAD (vượt đỉnh)</td></tr>
      <tr><td>Giai đoạn D</td><td>SOS, LPS (đáy cao dần)</td><td>SOW, LPSY (đỉnh thấp dần)</td></tr>
      <tr><td>Volume nhịp tăng / giảm</td><td>Tăng lớn hơn giảm</td><td>Giảm lớn hơn tăng</td></tr>
    </table></div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Chuỗi: PSY → BC → AR → ST → (UT/UTAD) → SOW → LPSY → phá biên dưới.</li>
        <li>UTAD đối xứng với Spring; SOW/LPSY đối xứng với SOS/LPS.</li>
        <li>Điểm bán tốt nhất: sau UTAD thất bại và tại LPSY.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Giao dịch với cấu trúc phân phối</h2>
    <h3>1. Nếu đang giữ lệnh mua</h3>
    <ul class="checklist">
      <li>Xuất hiện BC với volume cực lớn sau xu hướng tăng dài: <b>chốt lời một phần</b>.</li>
      <li>AR giảm sâu, ST volume thấp: <b>dời SL</b> lên dưới đáy AR.</li>
      <li>Xuất hiện SOW (phá vùng giữa/biên dưới với volume lớn): <b>thoát toàn bộ</b>.</li>
    </ul>

    <h3>2. Điểm bán khống theo giai đoạn</h3>
    <div class="table-wrap"><table>
      <tr><th>Giai đoạn</th><th>Điểm bán</th><th>Stop loss</th></tr>
      <tr><td>C</td><td>Sau UTAD, khi giá quay lại dưới kháng cự</td><td>Trên đỉnh UTAD</td></tr>
      <tr><td>D</td><td>LPSY sau SOW (nhịp hồi vol thấp)</td><td>Trên đỉnh LPSY</td></tr>
      <tr><td>E</td><td>Nhịp hồi kiểm tra lại biên dưới đã bị phá</td><td>Trên biên dưới cũ</td></tr>
    </table></div>

    <div class="callout warn">
      <b class="c-title">Cẩn thận với tái tích lũy</b>
      <p>Một vùng đi ngang sau xu hướng tăng <b>không phải lúc nào cũng là phân phối</b>; có thể là tái tích lũy (nghỉ giữa xu hướng tăng). Chỉ kết luận phân phối khi thấy <b>SOW</b> và các đỉnh thấp dần (học ở bài 7).</p>
    </div>
  `,
  examples: [
    {
      title: 'Các sự kiện trong cấu trúc Phân phối',
      desc: 'Sơ đồ phân phối Wyckoff đầy đủ với volume.',
      chart: wyChart(window.WY_DIST, [
        { type: 'line', x1: 'BC', x2: 'end', y: 'BC.h', color: 'red', label: 'Kháng cự (đỉnh BC)', labelPos: 'right' },
        { type: 'line', x1: 'AR', x2: 'SOW', y: 'AR.l', color: 'green', label: 'Hỗ trợ (đáy AR)', labelPos: 'mid', below: true },
        { type: 'point', at: 'PSY.h', text: 'PSY', color: 'navy' }, { type: 'point', at: 'BC.h', text: 'BC', color: 'red' },
        { type: 'point', at: 'AR.l', text: 'AR', color: 'navy' }, { type: 'point', at: 'ST.h', text: 'ST', color: 'navy' },
        { type: 'point', at: 'UTAD.h', text: 'UTAD', color: 'orange' }, { type: 'point', at: 'SOW.l', text: 'SOW', color: 'red' },
        { type: 'point', at: 'LPSY.h', text: 'LPSY', color: 'red' },
        { type: 'vnote', x: 'BC', text: 'Cực lớn', color: 'red' }, { type: 'vnote', x: 'LPSY', text: 'Thấp', color: 'red' }
      ]),
      legend: [['red', 'Kháng cự & dấu hiệu yếu kém'], ['green', 'Hỗ trợ (biên dưới)'], ['orange', 'UTAD']],
      steps: [
        '<b>PSY</b>: lực bán đầu tiên. <b>BC</b>: cao trào mua với volume lớn nhất, Composite Man bán mạnh, tạo đỉnh vùng.',
        '<b>AR</b>: giảm mạnh, xác định biên dưới. <b>ST</b>: quay lên vùng BC với volume thấp hơn.',
        'Giai đoạn B: dao động giữa hai biên, Composite Man tiếp tục phân phối.',
        '<b>UTAD</b>: vượt lên trên đỉnh BC (dụ người mua breakout) rồi quay xuống.',
        '<b>SOW</b>: giảm mạnh với volume lớn, phá biên dưới. <b>LPSY</b>: hồi lên yếu, volume thấp, là điểm bán chất lượng cao.'
      ]
    },
    {
      title: 'Năm giai đoạn A – E của phân phối',
      desc: 'Cùng cấu trúc, nhìn theo các giai đoạn.',
      chart: wyChart(window.WY_DIST, [
        { type: 'vband', x1: 'PSY', x2: 'ST', color: 'navy', opacity: 0.06, label: 'A' },
        { type: 'vband', x1: 'ST+1', x2: 'BE', color: 'gray', opacity: 0.05, label: 'B – xây dựng nguyên nhân' },
        { type: 'vband', x1: 'UTAD', x2: 'UTAD+2', color: 'orange', opacity: 0.1, label: 'C' },
        { type: 'vband', x1: 'UTAD+3', x2: 'LPSY', color: 'red', opacity: 0.06, label: 'D' },
        { type: 'vband', x1: 'LPSY+1', x2: 'end', color: 'red', opacity: 0.1, label: 'E' },
        { type: 'line', x1: 'BC', x2: 'end', y: 'BC.h', color: 'red' },
        { type: 'line', x1: 'AR', x2: 'end', y: 'AR.l', color: 'green', below: true }
      ]),
      steps: [
        '<b>A</b>: xu hướng tăng dừng lại (PSY, BC, AR, ST).',
        '<b>B</b>: Composite Man bán dần trong vùng đi ngang.',
        '<b>C</b>: UTAD, cú lừa cuối cùng ở vùng giá cao.',
        '<b>D</b>: SOW và LPSY, cung chiếm ưu thế rõ ràng.',
        '<b>E</b>: giá rời vùng, bắt đầu Markdown.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Cấu trúc phân phối xuất hiện ở đâu?',
      options: ['Sau xu hướng giảm dài', 'Sau xu hướng tăng dài', 'Bất kỳ đâu', 'Chỉ ở đáy'], answer: 1,
      explain: 'Phân phối là nơi Composite Man bán hàng ở vùng giá cao.' },
    { level: 1, q: 'BC (Buying Climax) có đặc điểm gì?',
      options: ['Volume thấp', 'Mua đuổi hưng phấn, nến rộng, volume cực lớn, tạo đỉnh vùng', 'Nhịp giảm mạnh', 'Nến hẹp'], answer: 1,
      explain: 'BC là cao trào mua, Composite Man bán vào lực mua đó.' },
    { level: 1, q: 'UTAD tương ứng (đối xứng) với sự kiện nào trong tích lũy?',
      options: ['SC', 'Spring', 'SOS', 'AR'], answer: 1,
      explain: 'Spring xuyên đáy rồi quay lại; UTAD vượt đỉnh rồi quay lại.' },
    { level: 2, q: 'LPSY (Last Point of Supply) là gì?',
      options: ['Nhịp tăng mạnh vol lớn', 'Nhịp hồi yếu sau SOW với volume thấp, tạo đỉnh thấp hơn: điểm bán', 'Đáy của vùng', 'Cao trào bán'], answer: 1,
      explain: 'LPSY đối xứng với LPS, là điểm bán giai đoạn D.' },
    { level: 2, q: 'SOW (Sign of Weakness) là gì?',
      options: ['Nhịp tăng vol thấp', 'Nhịp giảm mạnh, volume lớn, xuống gần/xuyên biên dưới', 'Nến Doji', 'Đỉnh vùng'], answer: 1,
      explain: 'SOW cho thấy cung đã chiếm ưu thế.' },
    { level: 2, q: 'Quan sát biểu đồ. Điểm "?" là sự kiện gì?',
      chart: wyChart(window.WY_DIST, [ { type: 'line', x1: 'BC', x2: 'end', y: 'BC.h', color: 'red' }, { type: 'line', x1: 'AR', x2: 'end', y: 'AR.l', color: 'green', below: true }, { type: 'point', at: 'UTAD.h', text: '?', color: 'navy' } ], { height: 340 }),
      options: ['BC', 'UTAD: vượt lên trên đỉnh vùng rồi quay lại, ở cuối giai đoạn B', 'SOW', 'PSY'], answer: 1,
      explain: 'Cú vượt đỉnh cuối cùng trước SOW là UTAD (giai đoạn C).' },
    { level: 2, q: 'Đang giữ lệnh mua, xuất hiện SOW phá biên dưới với volume lớn. Hành động?',
      options: ['Mua thêm', 'Thoát toàn bộ lệnh mua', 'Bỏ SL', 'Không làm gì'], answer: 1,
      explain: 'SOW xác nhận cung chiếm ưu thế, xu hướng tăng đã kết thúc.' },
    { level: 3, q: 'Điểm khác biệt chính giữa tích lũy và phân phối về giai đoạn D?',
      options: ['Không có khác biệt', 'Tích lũy: SOS và LPS với đáy cao dần; Phân phối: SOW và LPSY với đỉnh thấp dần', 'Phân phối không có giai đoạn D', 'Tích lũy có volume thấp hơn'], answer: 1,
      explain: 'Hướng của chuỗi đỉnh/đáy trong giai đoạn D cho biết bên nào thắng.' },
    { level: 3, q: 'Quan sát biểu đồ. Điểm bán chất lượng cao "?" là sự kiện gì?',
      chart: wyChart(window.WY_DIST, [ { type: 'line', x1: 'BC', x2: 'end', y: 'BC.h', color: 'red' }, { type: 'line', x1: 'AR', x2: 'end', y: 'AR.l', color: 'green', below: true }, { type: 'point', at: 'SOW.l', text: 'SOW', color: 'red' }, { type: 'point', at: 'LPSY.h', text: '?', color: 'navy' } ], { height: 340 }),
      options: ['ST', 'BC', 'LPSY: nhịp hồi vol thấp sau SOW', 'AR'], answer: 2,
      explain: 'Sau SOW, nhịp hồi yếu volume thấp là LPSY, điểm bán giai đoạn D.' },
    { level: 3, q: 'Vùng đi ngang sau xu hướng tăng, chưa có SOW, các đáy vẫn cao dần. Kết luận an toàn nhất?',
      options: ['Chắc chắn là phân phối, bán khống ngay', 'Chưa đủ bằng chứng phân phối; có thể là tái tích lũy. Chờ SOW hoặc SOS để xác định', 'Mua toàn bộ vốn', 'Bỏ qua khung D1'], answer: 1,
      explain: 'SOW là bằng chứng quan trọng để kết luận phân phối.' }
  ]
}

]);
