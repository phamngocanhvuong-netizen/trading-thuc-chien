/* ==========================================================
   KHÓA HỌC PRICE ACTION KẾT HỢP SÓNG ELLIOTT  |  Phần 1: Bài 1 – 4
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
window.TT_LESSONS['price-action-elliott'] = (window.TT_LESSONS['price-action-elliott'] || []).concat([

/* ======================================================
   BÀI 1 — NẾN NHẬT & TÂM LÝ HÀNH VI GIÁ
   ====================================================== */
{
  id: 'l1',
  level: 1,
  duration: '25 phút',
  title: 'Nến Nhật & tâm lý hành vi giá',
  summary: 'Cấu tạo cây nến, ý nghĩa thân và râu nến, các loại nến cơ bản và cách đọc ai đang kiểm soát thị trường.',
  goals: 'Nhìn một cây nến là biết phe mua hay phe bán đang thắng, lực mạnh hay yếu, có dấu hiệu từ chối giá hay không.',
  theory: `
    <h2>1. Price Action là gì?</h2>
    <p><b>Price Action (hành động giá)</b> là phương pháp phân tích dựa hoàn toàn vào <b>chuyển động của giá trên biểu đồ</b>, không cần chỉ báo. Mọi thông tin (tin tức, tâm lý, dòng tiền) cuối cùng đều được phản ánh vào giá. Người giao dịch Price Action đọc biểu đồ như đọc một câu chuyện giữa <b>phe mua</b> và <b>phe bán</b>.</p>

    <h2>2. Cấu tạo một cây nến</h2>
    <div class="def">
      <div>Giá mở cửa (Open)</div><div>Giá đầu tiên của phiên/khung thời gian.</div>
      <div>Giá đóng cửa (Close)</div><div>Giá cuối cùng, <b>quan trọng nhất</b> vì cho biết ai thắng khi kết thúc phiên.</div>
      <div>Giá cao nhất (High)</div><div>Mức giá cao nhất phe mua đẩy lên được.</div>
      <div>Giá thấp nhất (Low)</div><div>Mức giá thấp nhất phe bán đạp xuống được.</div>
      <div>Thân nến (Body)</div><div>Phần giữa Open và Close. Nến tăng (xanh): Close &gt; Open. Nến giảm (đỏ): Close &lt; Open.</div>
      <div>Râu nến (Wick/Shadow)</div><div>Phần từ thân đến High (râu trên) và đến Low (râu dưới), thể hiện vùng giá <b>bị từ chối</b>.</div>
    </div>

    <h2>3. Đọc tâm lý qua thân và râu</h2>
    <div class="table-wrap"><table>
      <tr><th>Đặc điểm</th><th>Ý nghĩa tâm lý</th></tr>
      <tr><td>Thân dài, râu ngắn</td><td>Một phe kiểm soát hoàn toàn, lực mạnh, quyết đoán</td></tr>
      <tr><td>Thân ngắn, râu hai đầu</td><td>Hai phe giằng co, thị trường do dự</td></tr>
      <tr><td>Râu dưới dài</td><td>Phe bán đạp xuống nhưng phe mua <b>đẩy ngược lên</b>: từ chối giá thấp</td></tr>
      <tr><td>Râu trên dài</td><td>Phe mua đẩy lên nhưng phe bán <b>đạp ngược xuống</b>: từ chối giá cao</td></tr>
      <tr><td>Đóng cửa gần High</td><td>Phe mua thắng đến cuối phiên</td></tr>
      <tr><td>Đóng cửa gần Low</td><td>Phe bán thắng đến cuối phiên</td></tr>
    </table></div>

    <h2>4. Các loại nến cơ bản cần thuộc lòng</h2>
    <ul>
      <li><b>Marubozu</b>: thân rất dài, gần như không có râu. Lực một chiều cực mạnh.</li>
      <li><b>Doji</b>: Open ≈ Close, thân gần như bằng 0. Cân bằng, do dự; quan trọng khi xuất hiện sau xu hướng dài.</li>
      <li><b>Pin bar tăng (Hammer)</b>: thân nhỏ ở phía trên, râu dưới dài ≥ 2 lần thân. Từ chối giá thấp.</li>
      <li><b>Pin bar giảm (Shooting Star)</b>: thân nhỏ ở phía dưới, râu trên dài ≥ 2 lần thân. Từ chối giá cao.</li>
      <li><b>Spinning Top (con quay)</b>: thân nhỏ ở giữa, hai râu tương đối dài. Giằng co.</li>
    </ul>

    <h2>5. Quy tắc vàng: Bối cảnh quan trọng hơn hình dạng</h2>
    <p>Một cây Pin bar tăng <b>giữa không trung</b> gần như vô nghĩa. Nhưng cùng cây nến đó xuất hiện <b>tại vùng hỗ trợ mạnh, sau một nhịp giảm</b> thì là tín hiệu đáng giá. Luôn hỏi: <i>Nến này xuất hiện ở đâu? Sau chuyển động nào?</i></p>

    <div class="callout">
      <b class="c-title">Đọc chuỗi nến, không đọc từng nến</b>
      <p>Khi các nến tăng có <b>thân ngắn dần</b> và <b>râu trên dài dần</b>, lực mua đang suy yếu dù giá vẫn tăng. Đây là "câu chuyện" quan trọng hơn bất kỳ cây nến đơn lẻ nào.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Giá đóng cửa cho biết ai thắng; râu nến cho biết vùng giá bị từ chối.</li>
        <li>Thân dài = lực mạnh; thân ngắn = do dự.</li>
        <li>Luôn đánh giá nến trong bối cảnh: vị trí + chuyển động trước đó.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Áp dụng đọc nến vào giao dịch</h2>
    <h3>1. Ba câu hỏi với mỗi cây nến quan trọng</h3>
    <ol class="steps">
      <li><b>Ai thắng?</b> Nhìn giá đóng cửa so với giá mở cửa và vị trí đóng cửa trong biên độ nến.</li>
      <li><b>Mạnh hay yếu?</b> So sánh thân nến với các nến trước đó: dài hơn = lực tăng, ngắn hơn = lực giảm.</li>
      <li><b>Có từ chối không?</b> Râu dài ở đâu? Râu dài tại vùng hỗ trợ/kháng cự là dấu hiệu rất có giá trị.</li>
    </ol>

    <h3>2. Cách dùng nến để vào lệnh</h3>
    <div class="table-wrap"><table>
      <tr><th>Tình huống</th><th>Hành động</th></tr>
      <tr><td>Pin bar tăng tại hỗ trợ sau nhịp giảm</td><td>Mua khi giá vượt đỉnh pin bar; SL dưới râu dưới</td></tr>
      <tr><td>Pin bar giảm tại kháng cự sau nhịp tăng</td><td>Bán khi giá phá đáy pin bar; SL trên râu trên</td></tr>
      <tr><td>Marubozu phá vỡ vùng giá quan trọng</td><td>Xác nhận phá vỡ; chờ giá hồi về để vào thuận chiều</td></tr>
      <tr><td>Doji sau xu hướng dài</td><td>Cảnh báo; không vào lệnh ngược ngay, chờ nến xác nhận tiếp theo</td></tr>
      <tr><td>Nến thân ngắn dần, râu ngược chiều dài dần</td><td>Lực xu hướng suy yếu; dời SL, chốt lời một phần, ngừng mở lệnh mới thuận chiều</td></tr>
    </table></div>

    <h3>3. Chọn khung thời gian</h3>
    <p>Nến trên khung lớn (H4, D1) <b>đáng tin hơn</b> nhiều so với nến M5, M15 vì phản ánh quyết định của khối lượng tiền lớn hơn. Người mới nên học đọc nến trên <b>H4 và D1</b> trước.</p>

    <div class="callout tip">
      <b class="c-title">Bài tập thói quen</b>
      <p>Mỗi ngày chọn 10 cây nến D1 gần nhất của một cặp tiền, viết 1 câu mô tả cho mỗi nến, ví dụ: <i>"Phe mua thắng, lực mạnh, không từ chối"</i>. Sau 2 tuần bạn sẽ đọc nến gần như phản xạ.</p>
    </div>
  `,
  examples: [
    {
      title: 'Các loại nến cơ bản',
      desc: 'Sáu cây nến tiêu biểu và ý nghĩa của từng loại.',
      chart: {
        seed: 1, start: 100, height: 330,
        seq: [
          { c: [96, 104.1, 95.9, 104], mark: 'A' }, { c: [104, 104.1, 95.9, 96], mark: 'B' }, { c: [100, 103, 97, 100.05], mark: 'C' },
          { c: [99.8, 100.4, 94.2, 100.2], mark: 'D' }, { c: [100.2, 106, 99.6, 99.8], mark: 'E' }, { c: [99, 102.5, 97.5, 100], mark: 'F' }
        ],
        ann: [
          { type: 'box', x1: 'A', label: 'Marubozu tăng', color: 'green' },
          { type: 'box', x1: 'B', label: 'Marubozu giảm', color: 'red', below: true },
          { type: 'box', x1: 'C', label: 'Doji', color: 'navy' },
          { type: 'box', x1: 'D', label: 'Pin bar tăng', color: 'green', below: true },
          { type: 'box', x1: 'E', label: 'Pin bar giảm', color: 'red' },
          { type: 'box', x1: 'F', label: 'Spinning Top', color: 'navy', below: true }
        ]
      },
      steps: [
        '<b>Marubozu tăng/giảm</b>: thân chiếm gần toàn bộ biên độ. Một phe áp đảo từ đầu đến cuối phiên.',
        '<b>Doji</b>: mở và đóng cửa gần như bằng nhau. Hai phe cân bằng, thị trường đang do dự.',
        '<b>Pin bar tăng</b>: râu dưới rất dài, giá thấp bị từ chối mạnh. <b>Pin bar giảm</b>: râu trên dài, giá cao bị từ chối.',
        '<b>Spinning Top</b>: thân nhỏ ở giữa, hai râu dài. Giằng co, chưa phe nào thắng.'
      ]
    },
    {
      title: 'Pin bar tăng tại vùng hỗ trợ',
      desc: 'Cùng một cây pin bar, nhưng xuất hiện đúng chỗ mới có giá trị.',
      chart: {
        seed: 5, start: 99.8, height: 340,
        seq: [ { to: 108, n: 6, mark: 'H' }, { to: 101, n: 6 }, { c: [101, 101.5, 97.6, 101.2], mark: 'P' }, { to: 109, n: 6 } ],
        ann: [
          { type: 'zone', x1: 0, x2: 'end', y1: 99.2, y2: 100.8, color: 'blue', label: 'Vùng hỗ trợ', labelPos: 'right', labelBelow: true },
          { type: 'box', x1: 'P', label: 'Pin bar tăng', color: 'green', below: true },
          { type: 'arrow', x1: 'P+1', y1: 'P.h', x2: 'end', y2: 'end.c', color: 'green', dash: true }
        ]
      },
      legend: [['blue', 'Hỗ trợ đã được kiểm chứng'], ['green', 'Tín hiệu từ chối giá']],
      steps: [
        'Vùng giá thấp ở đầu biểu đồ là nơi giá từng bật tăng mạnh: <b>vùng hỗ trợ</b>.',
        'Giá giảm trở lại vùng này. Một cây <b>Pin bar tăng</b> xuất hiện: phe bán đạp xuyên vùng nhưng phe mua đẩy giá đóng cửa trở lại phía trên.',
        'Đây là tín hiệu <b>từ chối giá thấp tại hỗ trợ</b>. Lệnh mua khi giá vượt đỉnh pin bar, SL dưới râu dưới.'
      ],
      note: '<p>Vị trí (hỗ trợ) + hình dạng (pin bar) + bối cảnh (sau nhịp giảm) = tín hiệu chất lượng.</p>'
    },
    {
      title: 'Đọc lực suy yếu qua chuỗi nến',
      desc: 'Giá vẫn tăng nhưng các cây nến kể một câu chuyện khác.',
      chart: {
        seed: 2, start: 100, height: 330,
        seq: [
          { c: [100, 102.5, 99.8, 102.3] }, { c: [102.3, 104.8, 102.1, 104.6] }, { c: [104.6, 106.5, 104.3, 106.2], mark: 'S' },
          { c: [106.2, 107.8, 105.9, 107.1] }, { c: [107.1, 108.8, 106.8, 107.4] }, { c: [107.4, 109.2, 107, 107.5], mark: 'W' },
          { c: [107.5, 108.2, 105.5, 105.8] }, { to: 101, n: 5 }
        ],
        ann: [
          { type: 'box', x1: 0, x2: 'S', label: 'Thân dài – mua mạnh', color: 'green', below: true },
          { type: 'box', x1: 'S+1', x2: 'W', label: 'Thân ngắn, râu trên dài – lực mua cạn', color: 'orange' }
        ]
      },
      steps: [
        'Ba nến đầu: thân dài, đóng cửa sát đỉnh. Phe mua kiểm soát hoàn toàn.',
        'Ba nến tiếp theo: giá vẫn lên đỉnh mới, nhưng <b>thân ngắn dần</b> và <b>râu trên dài dần</b>. Phe bán bắt đầu chặn giá ở trên cao.',
        'Nến giảm thân dài xuất hiện, xác nhận phe bán giành quyền kiểm soát. Giá giảm mạnh sau đó.'
      ],
      note: '<p>Không chờ giá giảm mới biết xu hướng yếu: chuỗi nến đã cảnh báo trước.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'Trong một cây nến, mức giá nào cho biết phe nào thắng khi kết thúc phiên?',
      options: ['Giá mở cửa', 'Giá đóng cửa', 'Giá cao nhất', 'Giá thấp nhất'], answer: 1,
      explain: 'Giá đóng cửa là kết quả cuối cùng của cuộc chiến giữa hai phe trong phiên.' },
    { level: 1, q: 'Râu dưới dài của một cây nến thể hiện điều gì?',
      options: ['Phe bán kiểm soát hoàn toàn', 'Giá thấp bị từ chối: phe bán đạp xuống nhưng phe mua đẩy ngược lên', 'Thị trường đóng cửa sớm', 'Khối lượng giao dịch thấp'], answer: 1,
      explain: 'Râu dưới dài nghĩa là giá đã xuống thấp nhưng không giữ được, phe mua đã đẩy giá ngược trở lên.' },
    { level: 1, q: 'Cây nến có giá mở cửa gần bằng giá đóng cửa, thân gần như bằng 0 gọi là gì?',
      options: ['Marubozu', 'Doji', 'Engulfing', 'Inside bar'], answer: 1,
      explain: 'Doji thể hiện sự cân bằng, do dự giữa hai phe.' },
    { level: 2, q: 'Đặc điểm chuẩn của một Pin bar tăng (Hammer) là gì?',
      options: ['Thân dài, không có râu', 'Thân nhỏ ở phía trên, râu dưới dài ít nhất gấp 2 lần thân', 'Thân nhỏ ở phía dưới, râu trên dài', 'Hai râu bằng nhau'], answer: 1,
      explain: 'Hammer có râu dưới dài (từ chối giá thấp), thân nhỏ nằm ở phần trên của biên độ nến.' },
    { level: 2, q: 'Quan sát cây nến được khoanh. Đây là loại nến gì và nó có ý nghĩa gì ở vị trí này?',
      chart: { seed: 8, start: 100, height: 280,
        seq: [ { to: 107, n: 7 }, { c: [107, 110.5, 106.7, 107.2], mark: 'X' }, { to: 105, n: 3 } ],
        ann: [ { type: 'box', x1: 'X', label: '?', color: 'navy' }, { type: 'line', x1: 0, x2: 'end', y: 109.2, color: 'red', label: 'Kháng cự', labelPos: 'left' } ] },
      options: ['Pin bar tăng – tín hiệu mua', 'Pin bar giảm (Shooting Star) tại kháng cự – giá cao bị từ chối, tín hiệu bán tiềm năng', 'Marubozu – xu hướng tăng tiếp diễn', 'Doji – không có ý nghĩa'], answer: 1,
      explain: 'Râu trên dài, thân nhỏ ở dưới, xuất hiện tại kháng cự sau nhịp tăng: phe bán từ chối mạnh giá cao.' },
    { level: 2, q: 'Một chuỗi nến tăng có thân ngắn dần và râu trên dài dần cho thấy điều gì?',
      options: ['Lực mua đang mạnh lên', 'Lực mua đang suy yếu, phe bán bắt đầu xuất hiện ở vùng giá cao', 'Thị trường sắp đóng cửa', 'Không có ý nghĩa'], answer: 1,
      explain: 'Thân ngắn = ít quyết đoán; râu trên dài = bị chặn ở trên. Xu hướng tăng đang mất động lượng.' },
    { level: 2, q: 'Vì sao một cây Pin bar tăng xuất hiện "giữa không trung" (không có hỗ trợ) thường ít giá trị?',
      options: ['Vì Pin bar không bao giờ có giá trị', 'Vì thiếu bối cảnh: không có vùng giá nào cho thấy phe mua có lý do bảo vệ', 'Vì Pin bar chỉ dùng trên khung M1', 'Vì râu nến quá dài'], answer: 1,
      explain: 'Tín hiệu nến cần vị trí. Tại hỗ trợ, sự từ chối giá có lý do; giữa không trung thì dễ là nhiễu.' },
    { level: 3, q: 'Bạn thấy Pin bar tăng tại hỗ trợ mạnh trên khung H4. Cách vào lệnh và đặt SL hợp lý nhất?',
      options: ['Bán ngay, SL trên thân nến', 'Mua khi giá vượt đỉnh pin bar, SL dưới râu dưới của pin bar', 'Mua ở đỉnh râu trên, không SL', 'Chờ thêm 10 nến'], answer: 1,
      explain: 'Vượt đỉnh pin bar xác nhận phe mua tiếp tục kiểm soát. Râu dưới là vùng giá bị từ chối, phá qua đó thì ý tưởng sai.' },
    { level: 3, q: 'Tín hiệu nến nào đáng tin cậy nhất?',
      options: ['Doji trên khung M1 giữa vùng đi ngang', 'Pin bar giảm trên khung D1 tại kháng cự lớn, sau một nhịp tăng dài', 'Marubozu trên M5 lúc thị trường vắng', 'Spinning top bất kỳ'], answer: 1,
      explain: 'Khung lớn + vị trí quan trọng + bối cảnh rõ ràng (sau nhịp tăng dài) cho độ tin cậy cao nhất.' }
  ]
},

/* ======================================================
   BÀI 2 — HỖ TRỢ, KHÁNG CỰ & VÙNG CUNG CẦU
   ====================================================== */
{
  id: 'l2',
  level: 1,
  duration: '30 phút',
  title: 'Hỗ trợ – Kháng cự & Vùng cung cầu',
  summary: 'Cách vẽ vùng hỗ trợ/kháng cự đúng, nguyên lý đổi vai trò, đánh giá độ mạnh và vùng cung cầu (RBR, DBR, RBD, DBD).',
  goals: 'Vẽ được các vùng giá quan trọng nhất trên biểu đồ và biết cách giao dịch khi giá chạm, phá vỡ hoặc kiểm tra lại các vùng đó.',
  theory: `
    <h2>1. Hỗ trợ và Kháng cự</h2>
    <div class="def">
      <div>Hỗ trợ (Support)</div><div>Vùng giá phía dưới nơi <b>lực mua đủ mạnh</b> để ngăn giá giảm tiếp. Giá thường bật lên khi chạm vùng này.</div>
      <div>Kháng cự (Resistance)</div><div>Vùng giá phía trên nơi <b>lực bán đủ mạnh</b> để ngăn giá tăng tiếp. Giá thường quay đầu khi chạm vùng này.</div>
    </div>
    <div class="callout warn">
      <b class="c-title">Vùng, không phải đường</b>
      <p>Hỗ trợ/kháng cự là một <b>vùng giá</b> có độ dày, không phải một đường mảnh chính xác đến từng pip. Vẽ vùng bao gồm cả thân nến và râu nến tại các điểm phản ứng.</p>
    </div>

    <h2>2. Vì sao hỗ trợ/kháng cự có tác dụng?</h2>
    <ul>
      <li><b>Trí nhớ thị trường</b>: người đã mua tại hỗ trợ và có lãi muốn mua thêm khi giá quay lại.</li>
      <li><b>Người lỡ cơ hội</b>: ai bỏ lỡ lần trước sẽ chờ giá quay lại vùng đó để vào.</li>
      <li><b>Người bị kẹt lệnh</b>: ai mua ở kháng cự và bị lỗ muốn thoát hòa vốn khi giá quay lại, tạo áp lực bán.</li>
    </ul>

    <h2>3. Nguyên lý đổi vai trò (Polarity)</h2>
    <p>Khi kháng cự bị phá vỡ rõ ràng, nó thường trở thành <b>hỗ trợ</b> và ngược lại. Lần quay lại kiểm tra vùng bị phá gọi là <b>Retest</b>, thường là điểm vào lệnh đẹp.</p>

    <h2>4. Đánh giá độ mạnh của một vùng</h2>
    <div class="table-wrap"><table>
      <tr><th>Yếu tố</th><th>Vùng mạnh hơn khi</th></tr>
      <tr><td>Khung thời gian</td><td>Xuất hiện trên khung lớn (W1, D1, H4)</td></tr>
      <tr><td>Phản ứng</td><td>Giá rời vùng mạnh mẽ, nhanh, nến thân dài</td></tr>
      <tr><td>Số lần chạm</td><td>2–3 lần chạm xác nhận vùng; nhưng chạm quá nhiều lần thì vùng <b>yếu dần</b> (lệnh bị tiêu thụ)</td></tr>
      <tr><td>Số tròn</td><td>Trùng các mức giá tâm lý: 1.1000, 2000, 50,000</td></tr>
      <tr><td>Thời gian</td><td>Vùng "mới", gần hiện tại có giá trị hơn vùng quá xa trong quá khứ</td></tr>
    </table></div>

    <h2>5. Vùng Cung – Cầu (Supply & Demand)</h2>
    <p>Vùng cung cầu là nơi có <b>lệnh tồn đọng lớn</b>, nhận diện bằng một <b>vùng nến đi ngang ngắn (base)</b> trước một cú bứt phá mạnh.</p>
    <div class="table-wrap"><table>
      <tr><th>Mô hình</th><th>Cấu trúc</th><th>Loại vùng</th></tr>
      <tr><td><b>DBR</b> – Drop Base Rally</td><td>Giảm → đi ngang → tăng mạnh</td><td>Vùng cầu (đảo chiều)</td></tr>
      <tr><td><b>RBR</b> – Rally Base Rally</td><td>Tăng → đi ngang → tăng mạnh</td><td>Vùng cầu (tiếp diễn)</td></tr>
      <tr><td><b>RBD</b> – Rally Base Drop</td><td>Tăng → đi ngang → giảm mạnh</td><td>Vùng cung (đảo chiều)</td></tr>
      <tr><td><b>DBD</b> – Drop Base Drop</td><td>Giảm → đi ngang → giảm mạnh</td><td>Vùng cung (tiếp diễn)</td></tr>
    </table></div>
    <p>Vùng cung cầu chất lượng: base ngắn (1–5 nến), cú bứt phá mạnh, và <b>giá chưa quay lại kiểm tra</b> (vùng "tươi").</p>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Hỗ trợ/kháng cự là vùng, không phải đường; vẽ trên khung lớn trước.</li>
        <li>Vùng bị phá vỡ đổi vai trò; retest là điểm vào đẹp.</li>
        <li>Vùng cung cầu = base ngắn trước cú bứt phá mạnh; ưu tiên vùng chưa bị kiểm tra.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Vẽ và giao dịch với vùng giá</h2>
    <h3>1. Quy trình vẽ vùng (từ lớn đến nhỏ)</h3>
    <ol class="steps">
      <li>Mở <b>D1</b>, thu nhỏ để thấy 6–12 tháng. Tìm các vùng giá đã đảo chiều rõ ràng ít nhất 2 lần.</li>
      <li>Vẽ hình chữ nhật bao phần thân và râu tại các điểm phản ứng. Giữ <b>tối đa 3–4 vùng</b> gần giá hiện tại.</li>
      <li>Chuyển xuống <b>H4</b>, thêm các vùng nhỏ hơn nằm giữa các vùng D1.</li>
      <li>Đánh dấu các vùng cung cầu (base trước cú bứt phá) chưa bị kiểm tra.</li>
    </ol>

    <h3>2. Ba cách giao dịch với vùng giá</h3>
    <div class="table-wrap"><table>
      <tr><th>Chiến lược</th><th>Điều kiện</th><th>Vào lệnh</th><th>Stop loss</th></tr>
      <tr><td><b>Bật lại (Bounce)</b></td><td>Giá chạm vùng thuận xu hướng lớn</td><td>Khi có nến xác nhận (pin bar, engulfing)</td><td>Ngoài vùng</td></tr>
      <tr><td><b>Phá vỡ – Retest</b></td><td>Giá đóng cửa xuyên vùng bằng nến mạnh</td><td>Khi giá quay lại kiểm tra vùng và bị từ chối</td><td>Phía bên kia vùng</td></tr>
      <tr><td><b>Vùng cung cầu</b></td><td>Vùng tươi, base ngắn, bứt phá mạnh</td><td>Lệnh chờ tại mép vùng</td><td>Ngoài mép xa của vùng</td></tr>
    </table></div>

    <h3>3. Đặt chốt lời</h3>
    <p>Mục tiêu hợp lý là <b>vùng giá đối diện gần nhất</b>: mua tại hỗ trợ thì chốt trước kháng cự kế tiếp. Nếu khoảng cách đến vùng đối diện nhỏ hơn 2 lần khoảng SL, <b>bỏ qua lệnh</b>.</p>

    <div class="callout danger">
      <b class="c-title">Sai lầm phổ biến</b>
      <ul>
        <li>Vẽ quá nhiều đường, biểu đồ rối, vùng nào cũng thấy "quan trọng".</li>
        <li>Mua ngay khi giá chạm hỗ trợ trong xu hướng giảm mạnh ("bắt dao rơi").</li>
        <li>Đặt SL sát mép vùng, dễ bị quét bởi râu nến.</li>
      </ul>
    </div>
  `,
  examples: [
    {
      title: 'Vùng hỗ trợ và kháng cự trong thị trường đi ngang',
      desc: 'Giá dao động giữa hai vùng, mỗi lần chạm đều có phản ứng.',
      chart: {
        seed: 3, start: 100, height: 340,
        seq: [ { to: 108, n: 5, mark: 'R1' }, { to: 100.3, n: 5, mark: 'S1' }, { to: 107.8, n: 5, mark: 'R2' }, { to: 100.5, n: 5, mark: 'S2' }, { to: 108.1, n: 4, mark: 'R3' }, { to: 103, n: 3 } ],
        ann: [
          { type: 'zone', x1: 0, x2: 'end', y1: 107.2, y2: 108.7, color: 'red', label: 'Kháng cự', labelPos: 'right' },
          { type: 'zone', x1: 0, x2: 'end', y1: 99.5, y2: 101, color: 'green', label: 'Hỗ trợ', labelPos: 'right', labelBelow: true },
          { type: 'point', at: 'R1.h', text: '1', color: 'red' }, { type: 'point', at: 'R2.h', text: '2', color: 'red' }, { type: 'point', at: 'R3.h', text: '3', color: 'red' },
          { type: 'point', at: 'S1.l', text: '1', color: 'green' }, { type: 'point', at: 'S2.l', text: '2', color: 'green' }
        ]
      },
      legend: [['red', 'Vùng kháng cự'], ['green', 'Vùng hỗ trợ']],
      steps: [
        'Giá tăng lên vùng trên và quay đầu: lần chạm đầu tiên tạo kháng cự tiềm năng.',
        'Lần chạm thứ 2 và 3 xác nhận vùng kháng cự. Tương tự, vùng dưới được xác nhận là hỗ trợ.',
        'Chiến lược: mua gần hỗ trợ, bán gần kháng cự khi có nến xác nhận; chốt lời trước vùng đối diện.'
      ],
      note: '<p>Vẽ vùng bao cả râu nến, không cố tìm một đường chính xác tuyệt đối.</p>'
    },
    {
      title: 'Đổi vai trò: kháng cự thành hỗ trợ',
      desc: 'Kháng cự bị phá vỡ, giá quay lại kiểm tra và bật lên.',
      chart: {
        seed: 9, start: 100, height: 340,
        seq: [ { to: 106, n: 5, mark: 'R1' }, { to: 102, n: 4 }, { to: 106.1, n: 4, mark: 'R2' }, { to: 104, n: 2 }, { to: 110, n: 4, mark: 'BO' }, { to: 106.4, n: 4, mark: 'RT' }, { to: 114, n: 6 } ],
        ann: [
          { type: 'zone', x1: 0, x2: 'end', y1: 105.4, y2: 106.7, color: 'purple', label: 'Kháng cự → Hỗ trợ', labelPos: 'right', labelBelow: true },
          { type: 'point', at: 'R1.h', text: 'Kháng cự', color: 'red' }, { type: 'point', at: 'R2.h', text: '', color: 'red' },
          { type: 'point', at: 'RT.l', text: 'Retest – mua', color: 'green' }
        ]
      },
      legend: [['purple', 'Vùng đổi vai trò']],
      steps: [
        'Giá hai lần bị chặn tại vùng 106: kháng cự rõ ràng.',
        'Nến tăng mạnh đóng cửa vượt vùng: phá vỡ thật. Người bán khống bị kẹt, người lỡ sóng chờ giá quay lại.',
        'Giá hồi về đúng vùng cũ (<b>retest</b>) và bật tăng. Vùng kháng cự giờ là hỗ trợ. Mua tại retest, SL dưới vùng.'
      ]
    },
    {
      title: 'Vùng cầu Drop – Base – Rally',
      desc: 'Giảm, đi ngang ngắn, rồi tăng bùng nổ: dấu chân lệnh mua lớn.',
      chart: {
        seed: 4, start: 108, height: 340,
        seq: [ { to: 102, n: 5 }, { c: [102, 102.6, 101.3, 101.8] }, { c: [101.8, 102.4, 101.2, 102.1] }, { c: [102.1, 102.5, 101.4, 101.7], mark: 'B' },
          { big: 4.5, mark: 'D' }, { to: 110, n: 4 }, { to: 102.7, n: 6, mark: 'RT' }, { to: 111, n: 5 } ],
        ann: [
          { type: 'zone', x1: 'B-2', x2: 'RT+2', y1: 101.2, y2: 102.6, color: 'green', label: 'Vùng cầu (DBR)', labelPos: 'left', labelBelow: true },
          { type: 'box', x1: 'B-2', x2: 'B', label: 'Base', color: 'navy' },
          { type: 'point', at: 'RT.l', text: 'Chạm vùng – mua', color: 'green' }
        ]
      },
      legend: [['green', 'Vùng cầu'], ['navy', 'Base (đi ngang)']],
      steps: [
        '<b>Drop</b>: giá giảm về vùng thấp.',
        '<b>Base</b>: 3 nến thân nhỏ đi ngang, nơi lệnh mua lớn đang được tích lũy.',
        '<b>Rally</b>: nến tăng rất mạnh rời khỏi base, cho thấy cầu áp đảo cung.',
        'Giá quay lại vùng base lần đầu (vùng "tươi") và bật tăng mạnh. Lệnh chờ mua tại mép trên vùng, SL dưới mép dưới.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Hỗ trợ là gì?',
      options: ['Vùng giá phía trên nơi lực bán mạnh', 'Vùng giá phía dưới nơi lực mua đủ mạnh để ngăn giá giảm tiếp', 'Đường trung bình động', 'Mức giá mở cửa'], answer: 1,
      explain: 'Hỗ trợ là vùng cầu phía dưới giá, nơi giá thường bật lên.' },
    { level: 1, q: 'Vì sao nên vẽ hỗ trợ/kháng cự là "vùng" thay vì "đường"?',
      options: ['Vì vẽ vùng đẹp hơn', 'Vì giá phản ứng trong một khoảng giá, không chính xác tới từng pip; vùng bao gồm cả thân và râu tại điểm phản ứng', 'Vì đường không vẽ được', 'Không có lý do'], answer: 1,
      explain: 'Lệnh của thị trường nằm rải rác trong một khoảng giá, nên phản ứng diễn ra trong vùng.' },
    { level: 1, q: 'Nguyên lý "đổi vai trò" nói gì?',
      options: ['Hỗ trợ luôn là hỗ trợ', 'Kháng cự bị phá vỡ rõ ràng thường trở thành hỗ trợ và ngược lại', 'Giá không bao giờ quay lại vùng cũ', 'Kháng cự chỉ có trên khung D1'], answer: 1,
      explain: 'Khi vùng bị phá, tâm lý người tham gia thay đổi, vùng cũ thường đóng vai trò ngược lại.' },
    { level: 2, q: 'Mô hình "Drop – Base – Rally" (DBR) tạo ra loại vùng nào?',
      options: ['Vùng cung', 'Vùng cầu đảo chiều', 'Vùng cung tiếp diễn', 'Không tạo vùng'], answer: 1,
      explain: 'Giảm → đi ngang → tăng mạnh: lệnh mua lớn ở base. Đây là vùng cầu đảo chiều.' },
    { level: 2, q: 'Quan sát biểu đồ. Vùng tím đã đóng vai trò gì tại điểm X?',
      chart: { seed: 9, start: 100, height: 280,
        seq: [ { to: 106, n: 5 }, { to: 102, n: 4 }, { to: 106.1, n: 4 }, { to: 104, n: 2 }, { to: 110, n: 4 }, { to: 106.4, n: 4, mark: 'X' }, { to: 109, n: 3 } ],
        ann: [ { type: 'zone', x1: 0, x2: 'end', y1: 105.4, y2: 106.7, color: 'purple' }, { type: 'point', at: 'X.l', text: 'X', color: 'navy' } ] },
      options: ['Kháng cự', 'Hỗ trợ sau khi đã là kháng cự bị phá vỡ (retest)', 'Vùng cung', 'Không có vai trò'], answer: 1,
      explain: 'Vùng từng chặn giá 2 lần (kháng cự), bị phá vỡ, rồi giữ giá khi quay lại: đổi vai trò thành hỗ trợ.' },
    { level: 2, q: 'Yếu tố nào làm một vùng hỗ trợ YẾU đi?',
      options: ['Nằm trên khung D1', 'Giá đã chạm vào vùng quá nhiều lần, lệnh mua tại đó bị tiêu thụ dần', 'Trùng số tròn', 'Giá rời vùng bằng nến mạnh'], answer: 1,
      explain: 'Mỗi lần chạm, lệnh chờ tại vùng bị khớp bớt. Vùng chạm 4–5 lần thường dễ bị phá.' },
    { level: 2, q: 'Mua tại hỗ trợ, SL cách 30 pip, kháng cự gần nhất cách 45 pip. Theo quy tắc R:R tối thiểu 1:2, bạn nên làm gì?',
      options: ['Vào lệnh ngay', 'Bỏ qua lệnh vì lợi nhuận tiềm năng (45) nhỏ hơn 2 lần rủi ro (60)', 'Tăng khối lượng', 'Bỏ SL'], answer: 1,
      explain: 'R:R chỉ 1:1.5. Không đạt chuẩn tối thiểu 1:2 nên bỏ qua hoặc tìm điểm vào tốt hơn.' },
    { level: 3, q: 'Đặc điểm nào cho thấy một vùng cung cầu chất lượng cao?',
      options: ['Base dài 20 nến, bứt phá yếu', 'Base ngắn (1–5 nến), bứt phá bằng nến mạnh, giá chưa quay lại kiểm tra', 'Đã bị kiểm tra 5 lần', 'Nằm giữa vùng đi ngang'], answer: 1,
      explain: 'Base ngắn + bứt phá mạnh = lệnh lớn tồn đọng; vùng "tươi" còn nguyên lệnh chờ.' },
    { level: 3, q: 'Kháng cự lớn D1 vừa bị phá bằng một nến tăng mạnh. Chiến lược ít rủi ro nhất là gì?',
      options: ['Mua đuổi ngay ở đỉnh nến phá vỡ', 'Chờ giá hồi về retest vùng vừa phá, có nến từ chối giá thấp thì mua, SL dưới vùng', 'Bán vì giá đã tăng nhiều', 'Đứng ngoài vĩnh viễn'], answer: 1,
      explain: 'Retest cho điểm vào gần vùng (SL ngắn) và xác nhận vùng đã đổi vai trò.' },
    { level: 3, q: 'Xu hướng D1 giảm mạnh, giá đang về một vùng hỗ trợ H1 nhỏ. Bạn nên làm gì?',
      options: ['Mua ngay toàn bộ vì có hỗ trợ', 'Thận trọng: hỗ trợ khung nhỏ ngược xu hướng lớn dễ bị phá; ưu tiên chờ giá hồi lên kháng cự để bán thuận xu hướng', 'Mua với khối lượng gấp đôi', 'Bỏ SL'], answer: 1,
      explain: 'Vùng khung nhỏ có trọng lượng thấp. Giao dịch thuận xu hướng khung lớn có xác suất cao hơn.' }
  ]
},

/* ======================================================
   BÀI 3 — XU HƯỚNG, CẤU TRÚC & ĐƯỜNG XU HƯỚNG
   ====================================================== */
{
  id: 'l3',
  level: 1,
  duration: '30 phút',
  title: 'Xu hướng, cấu trúc & đường xu hướng',
  summary: 'Nhận diện xu hướng qua đỉnh đáy, sóng đẩy và sóng hồi, cách vẽ trendline, kênh giá và tín hiệu xu hướng kết thúc.',
  goals: 'Xác định đúng xu hướng, vẽ trendline và kênh giá chuẩn, nhận biết sớm khi xu hướng có dấu hiệu kết thúc.',
  theory: `
    <h2>1. Xu hướng là gì?</h2>
    <p>Xu hướng là hướng di chuyển chính của giá trong một khoảng thời gian. Theo Price Action, xu hướng được xác định bằng <b>đỉnh và đáy</b>:</p>
    <ul>
      <li><b>Xu hướng tăng</b>: đỉnh sau cao hơn đỉnh trước (HH), đáy sau cao hơn đáy trước (HL).</li>
      <li><b>Xu hướng giảm</b>: đỉnh sau thấp hơn (LH), đáy sau thấp hơn (LL).</li>
      <li><b>Đi ngang</b>: đỉnh và đáy dao động trong một biên độ.</li>
    </ul>

    <h2>2. Sóng đẩy và sóng hồi</h2>
    <div class="def">
      <div>Sóng đẩy (Impulse)</div><div>Nhịp di chuyển <b>theo hướng xu hướng</b>: dài, nhanh, nhiều nến thân lớn.</div>
      <div>Sóng hồi (Correction)</div><div>Nhịp di chuyển <b>ngược xu hướng</b>: ngắn, chậm, nến nhỏ, đan xen.</div>
    </div>
    <p>Xu hướng khỏe: sóng đẩy dài hơn sóng hồi rõ rệt. Khi <b>sóng hồi bắt đầu dài và mạnh bằng sóng đẩy</b>, xu hướng đang yếu đi.</p>

    <h2>3. Đường xu hướng (Trendline)</h2>
    <ul>
      <li><b>Xu hướng tăng</b>: nối ít nhất 2 đáy (HL), lần chạm thứ 3 xác nhận đường.</li>
      <li><b>Xu hướng giảm</b>: nối ít nhất 2 đỉnh (LH).</li>
      <li>Ưu tiên nối các điểm rõ ràng; chấp nhận râu nến xuyên nhẹ, không gượng ép.</li>
      <li>Trendline quá dốc (trên 60°) dễ bị phá; trendline thoải bền vững hơn.</li>
    </ul>

    <h2>4. Kênh giá (Channel)</h2>
    <p>Vẽ một đường <b>song song</b> với trendline đi qua đỉnh (trong uptrend) hoặc đáy (trong downtrend). Kênh giá giúp ước lượng <b>mục tiêu chốt lời</b> (biên trên kênh tăng) và nhận biết khi giá <b>không chạm nổi biên kênh</b> (dấu hiệu yếu).</p>

    <h2>5. Dấu hiệu xu hướng kết thúc</h2>
    <ol class="steps">
      <li><b>Lực yếu đi</b>: sóng đẩy ngắn dần, nến nhỏ dần, không chạm biên kênh.</li>
      <li><b>Phá trendline</b>: giá đóng cửa xuyên trendline. Đây là cảnh báo, chưa phải xác nhận.</li>
      <li><b>Phá cấu trúc</b>: giá đóng cửa dưới đáy HL gần nhất (uptrend). Xu hướng tăng bị vô hiệu.</li>
      <li><b>Xác nhận</b>: giá hồi lên tạo đỉnh thấp hơn (LH) rồi giảm tiếp.</li>
    </ol>

    <div class="callout">
      <b class="c-title">"Xu hướng là bạn"</b>
      <p>Phần lớn lợi nhuận đến từ việc đi theo xu hướng. Giao dịch ngược xu hướng chỉ nên thực hiện khi có đủ dấu hiệu kết thúc (phá cấu trúc + LH/HL mới).</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Xu hướng tăng = HH + HL; xu hướng giảm = LH + LL.</li>
        <li>Trendline nối ≥ 2 điểm, chạm lần 3 để xác nhận; kênh giá dùng để chốt lời.</li>
        <li>Phá trendline = cảnh báo; phá đáy HL / đỉnh LH = xác nhận xu hướng thay đổi.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Giao dịch theo xu hướng</h2>
    <h3>1. Chiến lược "Mua sóng hồi" trong xu hướng tăng</h3>
    <ol class="steps">
      <li>Xác nhận xu hướng tăng trên H4/D1 (HH – HL).</li>
      <li>Chờ sóng hồi về <b>vùng hợp lưu</b>: trendline + hỗ trợ cũ (vùng đổi vai trò).</li>
      <li>Vào lệnh khi có <b>nến tín hiệu tăng</b> (pin bar, engulfing) tại vùng hợp lưu.</li>
      <li>SL dưới đáy sóng hồi. TP tại đỉnh cũ hoặc biên trên kênh giá.</li>
    </ol>

    <h3>2. Quản lý lệnh khi trendline bị phá</h3>
    <div class="table-wrap"><table>
      <tr><th>Tình huống</th><th>Hành động</th></tr>
      <tr><td>Giá phá trendline nhưng vẫn trên HL</td><td>Ngừng mở lệnh mua mới, dời SL hoặc chốt một phần</td></tr>
      <tr><td>Giá đóng cửa dưới HL gần nhất</td><td>Đóng lệnh mua; xu hướng tăng không còn</td></tr>
      <tr><td>Giá hồi lên tạo LH, bị từ chối tại trendline cũ</td><td>Cân nhắc bán theo xu hướng mới</td></tr>
    </table></div>

    <div class="callout tip">
      <b class="c-title">Mẹo vẽ trendline</b>
      <p>Vẽ trên khung lớn trước. Nếu phải "bẻ" đường để nó chạm đúng các điểm, đó không phải trendline tốt. Trendline đúng thường hiện ra rõ ràng ngay khi nhìn.</p>
    </div>
  `,
  examples: [
    {
      title: 'Xu hướng tăng với trendline và kênh giá',
      desc: 'Các đáy cao dần nằm trên một đường thẳng; các đỉnh nằm trên đường song song.',
      chart: {
        seed: 6, start: 100, height: 350,
        seq: [ { to: 106, n: 4, mark: 'H1' }, { to: 102, n: 4, mark: 'L1' }, { to: 110, n: 4, mark: 'H2' }, { to: 105.5, n: 4, mark: 'L2' }, { to: 114, n: 4, mark: 'H3' }, { to: 109, n: 4, mark: 'L3' }, { to: 117, n: 4 } ],
        ann: [
          { type: 'seg', x1: 'L1', y1: 101.6, x2: 'L2', y2: 105.1, extendTo: 'end', color: 'blue', width: 2, label: 'Trendline', labelAtEnd: true, dy: 16 },
          { type: 'seg', x1: 'H1', y1: 106.3, x2: 'H2', y2: 109.8, extendTo: 'end', color: 'blue', dash: true, label: 'Biên trên kênh', labelAtEnd: true },
          { type: 'point', at: 'L1.l', text: '1', color: 'green' }, { type: 'point', at: 'L2.l', text: '2', color: 'green' }, { type: 'point', at: 'L3.l', text: '3 – xác nhận', color: 'green' }
        ]
      },
      legend: [['blue', 'Trendline và kênh giá'], ['green', 'Các điểm chạm']],
      steps: [
        'Nối đáy 1 và đáy 2 được trendline tăng. Kéo dài sang phải.',
        'Đáy 3 chạm đúng trendline và bật lên: trendline được <b>xác nhận</b>, đồng thời là điểm mua thuận xu hướng.',
        'Đường song song qua các đỉnh tạo <b>kênh giá</b>: biên trên là vùng chốt lời hợp lý.'
      ]
    },
    {
      title: 'Xu hướng tăng kết thúc: phá trendline và phá cấu trúc',
      desc: 'Từ cảnh báo đến xác nhận đảo chiều.',
      chart: {
        seed: 11, start: 100, height: 350,
        seq: [ { to: 105, n: 4, mark: 'H1' }, { to: 102, n: 4, mark: 'L1' }, { to: 108, n: 4, mark: 'H2' }, { to: 105, n: 4, mark: 'L2' }, { to: 110, n: 4, mark: 'H3' }, { to: 104, n: 3, mark: 'BRK' }, { to: 108.4, n: 3, mark: 'RT' }, { to: 100, n: 6 } ],
        ann: [
          { type: 'seg', x1: 'L1', y1: 102, x2: 'L2', y2: 105, extendTo: 'end', color: 'blue', width: 2, label: 'Trendline', labelAtEnd: true, dy: -8 },
          { type: 'line', x1: 'L2', x2: 'BRK+1', y: 'L2.l', color: 'orange', dash: false, label: 'Phá đáy HL', labelPos: 'mid', below: true },
          { type: 'point', at: 'H3.h', text: 'Đỉnh cuối', color: 'navy' },
          { type: 'point', at: 'RT.h', text: 'LH – retest trendline', color: 'red' }
        ]
      },
      legend: [['blue', 'Trendline tăng'], ['orange', 'Phá cấu trúc'], ['red', 'Đỉnh thấp hơn']],
      steps: [
        'Xu hướng tăng với trendline nối các đáy. Nhịp tăng cuối ngắn hơn trước: lực yếu dần.',
        'Giá giảm mạnh, xuyên trendline (<b>cảnh báo</b>) và đóng cửa dưới đáy HL gần nhất (<b>phá cấu trúc</b>).',
        'Giá hồi lên chạm mặt dưới trendline cũ nhưng không vượt được đỉnh cuối: tạo <b>LH</b>. Xu hướng giảm được xác nhận, đây là điểm bán.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Xu hướng giảm được xác định bởi điều gì?',
      options: ['Đỉnh cao hơn, đáy cao hơn', 'Đỉnh thấp hơn (LH) và đáy thấp hơn (LL)', 'Giá đi ngang', 'Nến đỏ nhiều hơn nến xanh'], answer: 1,
      explain: 'Downtrend = chuỗi LH và LL.' },
    { level: 1, q: 'Trendline tăng được vẽ bằng cách nào?',
      options: ['Nối các đỉnh', 'Nối ít nhất 2 đáy cao dần (HL)', 'Nối giá mở cửa các nến', 'Vẽ ngang qua giá hiện tại'], answer: 1,
      explain: 'Trendline tăng nối các đáy; chạm lần 3 xác nhận.' },
    { level: 1, q: 'Sóng hồi (correction) thường có đặc điểm gì so với sóng đẩy?',
      options: ['Dài và nhanh hơn', 'Ngắn, chậm hơn, nến nhỏ và đan xen', 'Giống hệt nhau', 'Luôn có khối lượng lớn hơn'], answer: 1,
      explain: 'Sóng hồi là nhịp nghỉ ngược xu hướng, thường yếu và chậm.' },
    { level: 2, q: 'Đáy thứ 3 chạm trendline tăng và bật lên có ý nghĩa gì?',
      options: ['Trendline bị phá', 'Trendline được xác nhận, là điểm mua thuận xu hướng tiềm năng', 'Xu hướng đảo chiều giảm', 'Không có ý nghĩa'], answer: 1,
      explain: 'Hai điểm vẽ được đường, điểm thứ ba xác nhận thị trường đang tôn trọng đường đó.' },
    { level: 2, q: 'Quan sát biểu đồ. Đường cam đánh dấu sự kiện gì?',
      chart: { seed: 11, start: 100, height: 280,
        seq: [ { to: 105, n: 4 }, { to: 102, n: 4 }, { to: 108, n: 4 }, { to: 105, n: 4, mark: 'L2' }, { to: 110, n: 4 }, { to: 104, n: 3, mark: 'BRK' }, { to: 106, n: 2 } ],
        ann: [ { type: 'line', x1: 'L2', x2: 'BRK+1', y: 'L2.l', color: 'orange', dash: false, label: '?', labelPos: 'mid', below: true } ] },
      options: ['Giá phá đỉnh, xu hướng tăng tiếp diễn', 'Giá đóng cửa dưới đáy HL gần nhất: cấu trúc tăng bị phá', 'Giá tạo đáy cao hơn', 'Kênh giá mới'], answer: 1,
      explain: 'Phá đáy HL gần nhất là dấu hiệu xu hướng tăng bị vô hiệu.' },
    { level: 2, q: 'Giá phá trendline tăng nhưng vẫn nằm trên đáy HL gần nhất. Hành động hợp lý?',
      options: ['Bán mạnh ngay', 'Ngừng mở lệnh mua mới, bảo vệ lợi nhuận; chờ xem giá có phá HL không', 'Mua thêm gấp đôi', 'Không làm gì cả'], answer: 1,
      explain: 'Phá trendline là cảnh báo, chưa phải xác nhận. Phòng thủ là hợp lý.' },
    { level: 3, q: 'Trong xu hướng tăng, điểm mua có xác suất cao nhất là ở đâu?',
      options: ['Ngay sau một nến tăng rất mạnh', 'Sóng hồi về vùng hợp lưu (trendline + hỗ trợ cũ) và xuất hiện nến tín hiệu tăng', 'Tại biên trên kênh giá', 'Khi giá phá đáy HL'], answer: 1,
      explain: 'Hợp lưu nhiều yếu tố + nến xác nhận + thuận xu hướng = xác suất cao, SL ngắn.' },
    { level: 3, q: 'Dấu hiệu nào xác nhận rõ nhất rằng xu hướng tăng đã chuyển sang giảm?',
      options: ['Một nến đỏ xuất hiện', 'Giá phá đáy HL, sau đó hồi lên tạo đỉnh thấp hơn (LH) và giảm tiếp', 'Giá chạm biên trên kênh', 'Trendline quá dốc'], answer: 1,
      explain: 'Phá cấu trúc + LH mới = chuỗi đỉnh đáy giảm đã hình thành.' },
    { level: 3, q: 'Các sóng đẩy của xu hướng tăng ngày càng ngắn và không còn chạm biên trên kênh giá. Điều này gợi ý gì?',
      options: ['Xu hướng mạnh lên', 'Động lượng tăng suy yếu; cần thận trọng với lệnh mua mới, chuẩn bị cho khả năng đảo chiều', 'Phải mua thêm', 'Không có ý nghĩa'], answer: 1,
      explain: 'Không chạm nổi biên kênh và sóng đẩy ngắn dần là dấu hiệu sớm của xu hướng suy yếu.' }
  ]
},

/* ======================================================
   BÀI 4 — MÔ HÌNH NẾN ĐẢO CHIỀU & TIẾP DIỄN
   ====================================================== */
{
  id: 'l4',
  level: 2,
  duration: '35 phút',
  title: 'Mô hình nến đảo chiều & tiếp diễn',
  summary: 'Pin bar, Engulfing, Inside bar, Morning/Evening Star: cách nhận diện, điều kiện hợp lệ, điểm vào và stop loss.',
  goals: 'Sử dụng các mô hình nến làm tín hiệu vào lệnh chính xác tại vùng giá quan trọng, với quy tắc entry – SL – TP rõ ràng.',
  theory: `
    <h2>1. Công thức một tín hiệu Price Action</h2>
    <div class="callout">
      <b class="c-title">Tín hiệu = Bối cảnh (xu hướng) + Vị trí (vùng giá) + Mô hình nến + Xác nhận</b>
      <p>Thiếu bối cảnh hoặc vị trí, mô hình nến chỉ là hình vẽ. Mô hình nến là "cò súng", vùng giá mới là "mục tiêu".</p>
    </div>

    <h2>2. Pin bar</h2>
    <ul>
      <li>Râu dài ≥ 2/3 tổng chiều dài nến, thân nhỏ nằm ở một đầu.</li>
      <li>Râu "đâm" vào vùng hỗ trợ/kháng cự rồi bị đẩy ngược lại.</li>
      <li>Râu càng dài so với các nến xung quanh, tín hiệu càng mạnh.</li>
      <li><b>Vào lệnh</b>: khi giá phá đầu thân của pin bar, hoặc lệnh chờ tại 50% râu. <b>SL</b>: ngoài đầu râu.</li>
    </ul>

    <h2>3. Engulfing (Nhấn chìm)</h2>
    <ul>
      <li><b>Bullish Engulfing</b>: nến tăng có thân <b>bao trùm hoàn toàn</b> thân nến giảm trước đó, xuất hiện sau nhịp giảm, tại hỗ trợ.</li>
      <li><b>Bearish Engulfing</b>: nến giảm bao trùm nến tăng trước đó, tại kháng cự.</li>
      <li>Thể hiện sự <b>đảo ngược quyền kiểm soát</b> chỉ trong một phiên.</li>
      <li><b>Vào lệnh</b>: khi nến engulfing đóng cửa hoặc khi giá hồi 50% thân nến. <b>SL</b>: ngoài đáy/đỉnh của mô hình.</li>
    </ul>

    <h2>4. Inside bar</h2>
    <ul>
      <li>Nến có toàn bộ biên độ (high–low) nằm <b>bên trong</b> nến trước đó (gọi là nến mẹ).</li>
      <li>Thể hiện sự <b>tích lũy, tạm nghỉ</b>. Thường là mô hình <b>tiếp diễn</b> trong xu hướng mạnh.</li>
      <li><b>Vào lệnh</b>: lệnh chờ phá đỉnh nến mẹ (uptrend). <b>SL</b>: dưới đáy nến mẹ (hoặc dưới 50% nến mẹ nếu nến mẹ quá dài).</li>
    </ul>

    <h2>5. Morning Star / Evening Star (Sao mai / Sao hôm)</h2>
    <ul>
      <li><b>Morning Star</b> (3 nến, đảo chiều tăng): nến giảm dài → nến thân nhỏ (do dự) → nến tăng dài đóng cửa trên 50% thân nến thứ nhất.</li>
      <li><b>Evening Star</b>: ngược lại, đảo chiều giảm tại kháng cự.</li>
    </ul>

    <div class="table-wrap"><table>
      <tr><th>Mô hình</th><th>Loại</th><th>Vị trí lý tưởng</th><th>Độ tin cậy</th></tr>
      <tr><td>Pin bar</td><td>Đảo chiều / tiếp diễn sau hồi</td><td>Hỗ trợ/kháng cự, trendline</td><td>Cao</td></tr>
      <tr><td>Engulfing</td><td>Đảo chiều</td><td>Cuối nhịp, tại vùng giá</td><td>Cao</td></tr>
      <tr><td>Inside bar</td><td>Tiếp diễn</td><td>Trong xu hướng mạnh, sau nến lực</td><td>Trung bình – cao</td></tr>
      <tr><td>Morning/Evening Star</td><td>Đảo chiều</td><td>Cuối xu hướng, tại vùng giá</td><td>Cao</td></tr>
    </table></div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Mô hình nến chỉ có giá trị tại vùng giá quan trọng và trong bối cảnh rõ ràng.</li>
        <li>Pin bar & Engulfing: đảo chiều; Inside bar: tiếp diễn; Star: đảo chiều 3 nến.</li>
        <li>SL luôn đặt ngoài điểm cực trị của mô hình.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Quy trình giao dịch với mô hình nến</h2>
    <ol class="steps">
      <li><b>Xác định bối cảnh</b> trên D1/H4: xu hướng gì, giá đang ở sóng đẩy hay sóng hồi?</li>
      <li><b>Đánh dấu vùng giá</b> quan trọng phía trước (hỗ trợ, kháng cự, vùng cung cầu, trendline).</li>
      <li><b>Chờ</b> giá đi vào vùng. Không đoán trước, không đặt lệnh khi chưa có tín hiệu.</li>
      <li><b>Nhận diện mô hình</b> khi nến đóng cửa: đủ tiêu chuẩn chưa?</li>
      <li><b>Lập kế hoạch</b>: Entry, SL (ngoài mô hình), TP (vùng đối diện). Tính R:R ≥ 1:2.</li>
      <li><b>Vào lệnh</b> và quản lý theo kế hoạch.</li>
    </ol>

    <h3>Bảng lọc tín hiệu</h3>
    <div class="table-wrap"><table>
      <tr><th>Câu hỏi</th><th>Nếu "Không"</th></tr>
      <tr><td>Mô hình nằm tại vùng giá quan trọng?</td><td>Bỏ qua</td></tr>
      <tr><td>Thuận xu hướng khung lớn (hoặc có dấu hiệu đảo chiều rõ)?</td><td>Bỏ qua hoặc giảm khối lượng</td></tr>
      <tr><td>Mô hình nổi bật hơn các nến xung quanh?</td><td>Tín hiệu yếu</td></tr>
      <tr><td>R:R ≥ 1:2?</td><td>Bỏ qua</td></tr>
    </table></div>

    <div class="callout warn">
      <b class="c-title">Lưu ý</b>
      <p>Luôn chờ nến <b>đóng cửa</b> rồi mới đánh giá mô hình. Một cây "pin bar" khi nến chưa đóng có thể biến thành Marubozu ngay phút cuối.</p>
    </div>
  `,
  examples: [
    {
      title: 'Bullish Engulfing tại hỗ trợ',
      desc: 'Sau nhịp giảm, nến tăng bao trùm hoàn toàn nến giảm trước đó tại vùng hỗ trợ.',
      chart: {
        seed: 13, start: 110, height: 350,
        seq: [ { to: 102.5, n: 7 }, { c: [102.5, 102.8, 101.2, 101.6], mark: 'E1' }, { c: [101.5, 104.2, 101.1, 104], mark: 'E2' }, { to: 109.5, n: 6 } ],
        ann: [
          { type: 'zone', x1: 'E1-4', x2: 'end', y1: 100.8, y2: 102.2, color: 'blue', label: 'Hỗ trợ', labelPos: 'left', labelBelow: true },
          { type: 'box', x1: 'E1', x2: 'E2', label: 'Bullish Engulfing', color: 'green', below: true, dx: 20 },
          { type: 'trade', x1: 'E2+1', x2: 'end', entry: 104.1, sl: 100.7, tp: 111 }
        ]
      },
      legend: [['blue', 'Vùng hỗ trợ'], ['green', 'Mô hình và vùng lợi nhuận']],
      steps: [
        'Bối cảnh: giá giảm về vùng hỗ trợ đã được kiểm chứng.',
        'Nến giảm nhỏ, sau đó nến tăng thân dài <b>bao trùm toàn bộ thân</b> nến giảm: phe mua giành lại quyền kiểm soát.',
        'Entry khi nến engulfing đóng cửa; SL dưới đáy mô hình (dưới vùng hỗ trợ); TP tại vùng kháng cự phía trên. R:R khoảng 1:2.'
      ]
    },
    {
      title: 'Pin bar giảm tại kháng cự',
      desc: 'Râu trên dài đâm vào kháng cự rồi bị đạp xuống.',
      chart: {
        seed: 16, start: 100, height: 350,
        seq: [ { to: 108, n: 7 }, { c: [108, 111.5, 107.7, 108.2], mark: 'P' }, { to: 101, n: 6 } ],
        ann: [
          { type: 'zone', x1: 0, x2: 'end', y1: 109.2, y2: 110.6, color: 'red', label: 'Kháng cự khung lớn', labelPos: 'left' },
          { type: 'box', x1: 'P', label: 'Pin bar giảm', color: 'red', dx: -6 },
          { type: 'trade', x1: 'P+1', x2: 'end', entry: 107.6, sl: 111.9, tp: 99.5 }
        ]
      },
      legend: [['red', 'Kháng cự & tín hiệu'], ['green', 'Lợi nhuận']],
      steps: [
        'Giá tăng lên vùng kháng cự lớn.',
        'Pin bar giảm: râu trên đâm sâu vào vùng kháng cự, thân nhỏ đóng cửa ở dưới. Phe bán từ chối mạnh.',
        'Entry khi giá phá đáy pin bar; SL trên đỉnh râu; TP tại hỗ trợ phía dưới. R:R gần 1:2.'
      ]
    },
    {
      title: 'Inside bar tiếp diễn xu hướng',
      desc: 'Sau nến lực tăng, giá tạm nghỉ bên trong nến mẹ rồi phá lên.',
      chart: {
        seed: 18, start: 100, height: 340,
        seq: [ { to: 106, n: 6 }, { c: [106, 108.5, 105.8, 108.2], mark: 'M' }, { c: [108.1, 108.3, 106.8, 107.3], mark: 'I' }, { c: [107.3, 109.6, 107.1, 109.4], mark: 'BO' }, { to: 113, n: 5 } ],
        ann: [
          { type: 'box', x1: 'M', x2: 'I', label: 'Nến mẹ + Inside bar', color: 'navy', below: true },
          { type: 'line', x1: 'M', x2: 'BO+2', y: 'M.h', color: 'green', label: 'Đỉnh nến mẹ – điểm vào', labelPos: 'left' },
          { type: 'line', x1: 'M', x2: 'BO+2', y: 'M.l', color: 'red', label: 'SL', labelPos: 'right', below: true }
        ]
      },
      legend: [['navy', 'Mô hình Inside bar'], ['green', 'Lệnh chờ mua'], ['red', 'Stop loss']],
      steps: [
        'Xu hướng tăng mạnh, xuất hiện một nến tăng lớn (nến mẹ).',
        'Nến tiếp theo nằm gọn trong biên độ nến mẹ: <b>Inside bar</b>, thị trường tạm nghỉ.',
        'Đặt lệnh chờ mua (Buy Stop) trên đỉnh nến mẹ, SL dưới đáy nến mẹ. Giá phá lên và tiếp diễn xu hướng.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Bullish Engulfing là mô hình gì?',
      options: ['Nến giảm bao trùm nến tăng', 'Nến tăng có thân bao trùm hoàn toàn thân nến giảm trước đó', 'Nến nằm trong nến trước', 'Ba nến tăng liên tiếp'], answer: 1,
      explain: 'Bullish Engulfing: nến tăng "nuốt" thân nến giảm, phe mua đảo ngược tình thế.' },
    { level: 1, q: 'Inside bar là gì?',
      options: ['Nến có biên độ nằm hoàn toàn trong nến trước đó', 'Nến có râu dài', 'Nến lớn nhất trong ngày', 'Nến phá đỉnh'], answer: 0,
      explain: 'Inside bar nằm gọn trong biên độ high–low của nến mẹ, thể hiện sự tích lũy.' },
    { level: 1, q: 'Morning Star gồm mấy nến và báo hiệu điều gì?',
      options: ['1 nến, giảm tiếp', '3 nến, đảo chiều tăng', '2 nến, đi ngang', '5 nến, tiếp diễn giảm'], answer: 1,
      explain: 'Morning Star: nến giảm dài → nến nhỏ do dự → nến tăng dài. Đảo chiều tăng.' },
    { level: 2, q: 'Quan sát hai nến được khoanh. Đây là mô hình gì?',
      chart: { seed: 21, start: 100, height: 280,
        seq: [ { to: 107.5, n: 7 }, { c: [107.4, 109, 107.2, 108.7], mark: 'A' }, { c: [108.9, 109.3, 106.2, 106.5], mark: 'B' }, { to: 104, n: 3 } ],
        ann: [ { type: 'box', x1: 'A', x2: 'B', label: '?', color: 'navy' } ] },
      options: ['Bullish Engulfing', 'Bearish Engulfing', 'Inside bar', 'Doji'], answer: 1,
      explain: 'Nến giảm thứ hai có thân bao trùm hoàn toàn thân nến tăng trước đó, sau nhịp tăng: Bearish Engulfing.' },
    { level: 2, q: 'Với lệnh mua theo Pin bar tăng, stop loss nên đặt ở đâu?',
      options: ['Trên đỉnh thân pin bar', 'Dưới đầu râu dưới của pin bar', 'Giữa thân nến', 'Không cần SL'], answer: 1,
      explain: 'Râu dưới là vùng giá bị từ chối. Nếu giá phá qua đầu râu, tín hiệu không còn hiệu lực.' },
    { level: 2, q: 'Inside bar thường là mô hình tiếp diễn khi nào?',
      options: ['Xuất hiện giữa vùng đi ngang', 'Xuất hiện trong xu hướng mạnh, sau một nến lực theo xu hướng', 'Xuất hiện sau tin tức', 'Không bao giờ'], answer: 1,
      explain: 'Trong xu hướng mạnh, inside bar là nhịp nghỉ ngắn trước khi giá đi tiếp.' },
    { level: 2, q: 'Vì sao phải chờ nến đóng cửa mới xác nhận mô hình?',
      options: ['Vì nến chưa đóng cửa có thể thay đổi hoàn toàn hình dạng', 'Vì sàn yêu cầu', 'Vì đóng cửa luôn tăng', 'Không cần chờ'], answer: 0,
      explain: 'Một cây pin bar giữa phiên có thể thành nến thân dài khi đóng cửa, làm tín hiệu sai.' },
    { level: 3, q: 'Kế hoạch lệnh: Bearish Engulfing tại kháng cự. Entry 1.2500, đỉnh mô hình 1.2530, hỗ trợ gần nhất 1.2420. Đặt SL trên đỉnh mô hình 5 pip. R:R là bao nhiêu?',
      options: ['1:1', '1:2', '1:3', '1:4'], answer: 1,
      explain: 'SL = 1.2535 → rủi ro 35 pip. TP = 1.2420 → lợi nhuận 80 pip. R:R ≈ 1:2.3, xấp xỉ 1:2.' },
    { level: 3, q: 'Tín hiệu nào có chất lượng cao nhất?',
      options: ['Pin bar tăng giữa xu hướng giảm mạnh, không có hỗ trợ', 'Bullish Engulfing tại hỗ trợ D1 trùng trendline tăng, trong xu hướng tăng', 'Inside bar trong vùng đi ngang hẹp', 'Doji trên M1'], answer: 1,
      explain: 'Nhiều yếu tố hợp lưu: xu hướng + hỗ trợ khung lớn + trendline + mô hình đảo chiều mạnh.' },
    { level: 3, q: 'Nến mẹ của Inside bar dài 120 pip. Cách đặt SL hợp lý để cải thiện R:R?',
      options: ['Không đặt SL', 'Đặt SL tại 50% nến mẹ thay vì dưới đáy nến mẹ', 'Đặt SL 300 pip', 'Đặt SL trên đỉnh nến mẹ'], answer: 1,
      explain: 'Khi nến mẹ quá dài, nhiều trader dùng mức 50% nến mẹ làm SL để giảm rủi ro mà vẫn giữ logic mô hình.' }
  ]
}

]);
