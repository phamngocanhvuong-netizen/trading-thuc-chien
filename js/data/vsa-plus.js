/* ==========================================================
   KHÓA HỌC VSA  |  Nâng cấp chuyên sâu cho Bài 1 – 8
   ========================================================== */
(function () {
  const E = (lid, add) => TT_EXTEND('vsa', lid, add);

  /* ---------------- BÀI 1 ---------------- */
  E('l1', {
    theory: `
      <h2>Mở rộng: Lượng hóa ba yếu tố bằng số</h2>
      <p>Để đọc VSA nhất quán, hãy quy đổi cảm nhận "cao, thấp, rộng, hẹp" thành số:</p>
      <div class="table-wrap"><table>
        <tr><th>Yếu tố</th><th>Cách đo</th><th>Phân loại</th></tr>
        <tr><td>Volume</td><td>So với trung bình 20 nến</td><td>&lt; 0.7: thấp · 0.7–1.5: trung bình · &gt; 1.5: cao · &gt; 2.5: cực cao</td></tr>
        <tr><td>Biên độ (spread)</td><td>High − Low, so với trung bình 20 nến</td><td>&lt; 0.7: hẹp · 0.7–1.3: trung bình · &gt; 1.3: rộng</td></tr>
        <tr><td>Vị trí đóng cửa</td><td>(Close − Low) / (High − Low)</td><td>&lt; 0.33: thấp · 0.33–0.66: giữa · &gt; 0.66: cao</td></tr>
      </table></div>
      <div class="def"><b>Ví dụ</b>: nến có High 105, Low 101, Close 101.8 → vị trí đóng cửa = 0.8 / 4 = 0.2 → <b>đóng thấp</b>. Nếu volume 2.0 lần trung bình và đây là nến tăng ở đỉnh xu hướng → dấu hiệu cung xuất hiện.</div>
    `,
    practice: `
      <h2>Tình huống vận dụng: đọc nhanh 3 nến</h2>
      <div class="table-wrap"><table>
        <tr><th>Nến</th><th>Volume</th><th>Biên độ</th><th>Đóng cửa</th><th>Đọc</th></tr>
        <tr><td>A (tăng)</td><td>2.1x</td><td>Rộng</td><td>0.85</td><td>Cầu mạnh, phe mua kiểm soát</td></tr>
        <tr><td>B (tăng)</td><td>2.4x</td><td>Hẹp</td><td>0.30</td><td>Nỗ lực lớn, kết quả nhỏ: cung chặn lại</td></tr>
        <tr><td>C (tăng)</td><td>0.5x</td><td>Hẹp</td><td>0.50</td><td>Không có cầu (No Demand)</td></tr>
      </table></div>
      <p>Chuỗi A → B → C ở vùng đỉnh kể một câu chuyện: cầu mạnh, sau đó gặp cung, rồi cầu biến mất. Đây là lý do không nên mua sau nến C.</p>
    `,
    examples: [
      {
        title: 'Cùng là nến tăng, ba câu chuyện khác nhau',
        desc: 'Nến A (cầu mạnh), B (cung chặn), C (không có cầu) xuất hiện liên tiếp ở đỉnh.',
        chart: {
          seed: 2101, start: 100, height: 420, volume: true, volAvg: true,
          seq: [ { to: 104, n: 5, vol: 1 }, { c: [104, 106.6, 103.9, 106.4], vol: 2.1, mark: 'A' }, { c: [106.4, 107.1, 106.2, 106.5], vol: 2.4, mark: 'B' }, { c: [106.5, 106.9, 106.3, 106.6], vol: 0.5, mark: 'C' }, { to: 102.5, n: 5, vol: 1.3 } ],
          ann: [
            { type: 'box', x1: 'A', label: 'A', color: 'green' }, { type: 'box', x1: 'B', label: 'B', color: 'red', dx: 4 }, { type: 'box', x1: 'C', label: 'C', color: 'orange', dx: 6 },
            { type: 'vnote', x: 'A', text: '2.1x', color: 'green', dx: -12 }, { type: 'vnote', x: 'B', text: '2.4x', color: 'red', dx: 6 }, { type: 'vnote', x: 'C', text: '0.5x', color: 'orange', dx: 16 }
          ]
        },
        legend: [['green', 'Cầu mạnh'], ['red', 'Cung xuất hiện'], ['orange', 'Không có cầu']],
        steps: [
          'A: rộng, đóng gần đỉnh, volume cao: phe mua mạnh.',
          'B: volume còn cao hơn nhưng biên độ hẹp, đóng thấp: cung lớn chặn đà tăng.',
          'C: hẹp, volume rất thấp: không còn ai muốn mua. Giá giảm sau đó.'
        ]
      },
      {
        title: 'Nến giảm đóng cao với volume lớn: sức mạnh ẩn',
        desc: 'Tại đáy, nến giảm có râu dưới dài, đóng gần đỉnh, volume cao.',
        chart: {
          seed: 2102, start: 108, height: 400, volume: true, volAvg: true,
          seq: [ { to: 103, n: 6, vol: 1.1 }, { c: [103, 103.3, 100.4, 102.8], vol: 2.6, mark: 'H' }, { to: 103.6, n: 2, vol: 0.9 }, { to: 102.9, n: 2, vol: 0.5 }, { to: 107, n: 5, vol: 1.3 } ],
          ann: [
            { type: 'box', x1: 'H', label: 'Đóng 0.83', color: 'green', below: true },
            { type: 'vnote', x: 'H', text: '2.6x', color: 'green' }
          ]
        },
        legend: [['green', 'Sức mạnh ẩn trong nến giảm']],
        steps: [
          'Nến H là nến giảm (đóng dưới mở) nên nhiều người coi là xấu.',
          'Nhưng vị trí đóng cửa (102.8 − 100.4) / (103.3 − 100.4) ≈ 0.83: đóng rất cao.',
          'Volume 2.6x cho thấy lực bán lớn đã bị hấp thụ. Giá tăng sau nhịp test volume thấp.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Nến có High 110, Low 106, Close 109. Vị trí đóng cửa là bao nhiêu và thuộc loại nào?',
        options: ['0.25 – thấp', '0.5 – giữa', '0.75 – cao', '1.0 – đỉnh'],
        answer: 2, explain: '(109 − 106) / (110 − 106) = 0.75 → đóng cao.' },
      { level: 3, q: 'Volume trung bình 20 nến là 8.000. Nến hiện tại 4.800. Phân loại?',
        options: ['Thấp (0.6x)', 'Trung bình', 'Cao', 'Cực cao'],
        answer: 0, explain: '4.800 / 8.000 = 0.6 < 0.7 → thấp.' },
      { level: 3, q: 'Nến tăng biên độ hẹp, volume 2.4x, đóng ở 0.3, sau một nhịp tăng dài. Ý nghĩa?',
        options: ['Cầu mạnh', 'Nỗ lực lớn nhưng kết quả nhỏ: cung đang chặn đà tăng', 'No Supply', 'Không có ý nghĩa'],
        answer: 1, explain: 'Volume cao, biên độ hẹp, đóng thấp ở đỉnh = cung xuất hiện.' },
      { level: 4, q: 'Chuỗi ba nến tăng ở đỉnh: (2.1x, rộng, 0.85) → (2.4x, hẹp, 0.30) → (0.5x, hẹp, 0.5). Kế hoạch hợp lý?',
        options: ['Mua thêm vì ba nến đều tăng', 'Không mua; chuẩn bị kịch bản giảm, tìm bán khi có xác nhận', 'Mua với SL rộng', 'Không đánh giá được'],
        answer: 1, explain: 'Câu chuyện: cầu mạnh → gặp cung → cầu biến mất. Rủi ro giảm cao.' },
      { level: 4, q: 'Tại đáy xu hướng giảm, nến giảm có volume 2.6x, đóng ở 0.83. Nến sau là nến hẹp volume 0.5x. Diễn giải và hành động?',
        options: ['Lực bán mạnh, bán thêm', 'Sức mạnh ẩn (hấp thụ) và cung cạn; chuẩn bị mua khi có nến tăng xác nhận', 'Không có ý nghĩa', 'Upthrust'],
        answer: 1, explain: 'Volume cao mà đóng cao = lực bán bị hấp thụ; nến sau volume thấp = cung cạn.' }
    ])
  });

  /* ---------------- BÀI 2 ---------------- */
  E('l2', {
    theory: `
      <h2>Mở rộng: Nỗ lực – Kết quả trên nhóm nến (sóng)</h2>
      <p>Ngoài so sánh từng nến, hãy so sánh <b>từng nhịp (sóng)</b>: tổng volume của nhịp và quãng đường giá đi được.</p>
      <div class="table-wrap"><table>
        <tr><th>Nhịp tăng</th><th>Tổng volume</th><th>Quãng đường</th><th>Đánh giá</th></tr>
        <tr><td>Nhịp 1</td><td>100</td><td>+8</td><td>Chuẩn</td></tr>
        <tr><td>Nhịp 2</td><td>130</td><td>+9</td><td>Hài hòa</td></tr>
        <tr><td>Nhịp 3</td><td>160</td><td>+3</td><td><b>Nỗ lực tăng, kết quả giảm → cảnh báo</b></td></tr>
      </table></div>
      <div class="def"><b>Weis Wave (sóng volume)</b>: cộng dồn volume của từng nhịp tăng/giảm. Nhịp tăng có tổng volume lớn mà đi được ít, hoặc nhịp giảm có tổng volume nhỏ dần, đều cho biết phe nào đang yếu đi.</div>
    `,
    practice: `
      <h2>Tình huống vận dụng: so sánh nhịp tăng và nhịp giảm</h2>
      <ol class="steps">
        <li>Đánh dấu các nhịp tăng/giảm gần nhất trong xu hướng.</li>
        <li>Ước lượng tổng volume mỗi nhịp (hoặc dùng chỉ báo Weis Wave nếu nền tảng có).</li>
        <li>Xu hướng tăng khỏe: nhịp tăng volume lớn hơn nhịp giảm; nhịp giảm volume nhỏ dần.</li>
        <li>Cảnh báo: nhịp giảm bắt đầu có tổng volume lớn hơn nhịp tăng trước đó → cung đang chiếm ưu thế.</li>
        <li>Quyết định: chỉ mua khi nhịp giảm gần nhất có volume nhỏ; dừng mua khi nhịp giảm có volume lớn.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Nỗ lực tăng, kết quả giảm qua ba nhịp',
        desc: 'Mỗi nhịp tăng tốn nhiều volume hơn nhưng đi được ít hơn.',
        chart: {
          seed: 2201, start: 100, height: 420, volume: true, volAvg: true,
          seq: [ { to: 105, n: 4, vol: 1.0, mark: 'U1' }, { to: 103.6, n: 2, vol: 0.6 }, { to: 107.5, n: 4, vol: 1.3, mark: 'U2' }, { to: 106.2, n: 2, vol: 0.7 }, { to: 108.2, n: 4, vol: 1.9, mark: 'U3' }, { to: 104.5, n: 4, vol: 1.4 } ],
          ann: [
            { type: 'label', x: 'U1', y: 'U1.h', dy: -12, text: '+5 / vol thấp', color: 'green', size: 11 },
            { type: 'label', x: 'U2', y: 'U2.h', dy: -12, text: '+3.9 / vol vừa', color: 'green', size: 11 },
            { type: 'label', x: 'U3', y: 'U3.h', dy: -12, text: '+2 / vol cao', color: 'red', size: 11 }
          ]
        },
        legend: [['green', 'Nỗ lực có kết quả'], ['red', 'Nỗ lực không có kết quả']],
        steps: [
          'Nhịp 1: volume vừa phải, giá đi xa.',
          'Nhịp 3: volume lớn nhất nhưng giá chỉ nhích nhẹ: cung đang hấp thụ lực mua.',
          'Phân kỳ nỗ lực – kết quả theo nhịp là cảnh báo sớm trước đỉnh.'
        ]
      },
      {
        title: 'Nhịp giảm volume nhỏ dần trong xu hướng tăng khỏe',
        desc: 'Các nhịp điều chỉnh ngày càng ít người bán.',
        chart: {
          seed: 2202, start: 100, height: 420, volume: true, volAvg: true,
          seq: [ { to: 104, n: 4, vol: 1.4 }, { to: 102.4, n: 3, vol: 1.0, mark: 'D1' }, { to: 106.5, n: 4, vol: 1.5 }, { to: 105, n: 3, vol: 0.7, mark: 'D2' }, { to: 109, n: 4, vol: 1.5 }, { to: 108, n: 3, vol: 0.45, mark: 'D3' }, { to: 111, n: 3, vol: 1.4 } ],
          ann: [
            { type: 'box', x1: 'D1-2', x2: 'D1', label: 'Giảm vol vừa', color: 'orange', below: true },
            { type: 'box', x1: 'D2-2', x2: 'D2', label: 'Giảm vol thấp', color: 'blue', below: true },
            { type: 'box', x1: 'D3-2', x2: 'D3', label: 'Giảm vol rất thấp', color: 'green', below: true }
          ]
        },
        legend: [['green', 'Cung cạn dần']],
        steps: [
          'Mỗi nhịp điều chỉnh có volume nhỏ hơn nhịp trước.',
          'Nhịp tăng luôn có volume lớn hơn nhịp giảm: cầu áp đảo.',
          'Cuối nhịp giảm volume rất thấp là điểm mua tiếp diễn tốt.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Ba nhịp tăng: (+8, vol 100), (+9, vol 130), (+3, vol 160). Nhịp nào cho thấy phân kỳ nỗ lực – kết quả?',
        options: ['Nhịp 1', 'Nhịp 2', 'Nhịp 3', 'Không nhịp nào'],
        answer: 2, explain: 'Nhịp 3 tốn nhiều volume nhất nhưng đi được ít nhất.' },
      { level: 3, q: 'Trong xu hướng tăng khỏe, volume của các nhịp điều chỉnh thường thế nào?',
        options: ['Lớn dần', 'Nhỏ dần hoặc nhỏ hơn nhịp tăng', 'Luôn bằng nhịp tăng', 'Không liên quan'],
        answer: 1, explain: 'Ít người bán trong nhịp hồi = cung yếu, cầu áp đảo.' },
      { level: 3, q: 'Weis Wave dùng để làm gì?',
        options: ['Đo RSI', 'Cộng dồn volume theo từng nhịp tăng/giảm để so sánh nỗ lực', 'Vẽ Fibonacci', 'Đo biên độ nến'],
        answer: 1, explain: 'Weis Wave giúp so sánh nỗ lực của từng nhịp.' },
      { level: 4, q: 'Xu hướng tăng. Nhịp giảm gần nhất có tổng volume lớn hơn nhịp tăng trước đó và giá giảm sâu 60%. Hành động?',
        options: ['Mua mạnh ở đáy nhịp giảm', 'Dừng mua; cung đã chiếm ưu thế, chờ dấu hiệu mới', 'Mua gấp đôi', 'Không quan tâm volume'],
        answer: 1, explain: 'Nhịp giảm có nỗ lực lớn hơn nhịp tăng là dấu hiệu chuyển giao sang phe bán.' },
      { level: 4, q: 'Cổ phiếu A: nhịp giảm gần nhất vol 0.45x, giữ trên đáy cũ. Cổ phiếu B: nhịp giảm vol 1.4x, thủng đáy cũ. Cả hai đang trong xu hướng tăng. Chọn mua?',
        options: ['B vì giá rẻ hơn', 'A: cung cạn, cấu trúc còn nguyên', 'Cả hai', 'Không mua cái nào'],
        answer: 1, explain: 'A có nhịp hồi lành mạnh; B cho thấy cung lớn và cấu trúc đã gãy.' }
    ])
  });

  /* ---------------- BÀI 3 ---------------- */
  E('l3', {
    theory: `
      <h2>Mở rộng: Khi No Supply / No Demand thất bại</h2>
      <p>Tín hiệu chỉ là giả thuyết; <b>nến tiếp theo</b> là phép thử. No Supply thất bại khi nến sau giảm biên độ rộng, volume cao, đóng thấp: cung đã quay lại.</p>
      <div class="table-wrap"><table>
        <tr><th>Nến sau No Supply</th><th>Ý nghĩa</th><th>Hành động</th></tr>
        <tr><td>Tăng, đóng cao, volume tăng</td><td>Xác nhận</td><td>Vào lệnh mua</td></tr>
        <tr><td>Hẹp, volume thấp</td><td>Chưa rõ</td><td>Chờ thêm</td></tr>
        <tr><td>Giảm rộng, volume cao, đóng thấp</td><td><b>Thất bại</b></td><td>Hủy kế hoạch mua</td></tr>
      </table></div>
      <h3>Cụm No Demand</h3>
      <p>Hai–ba nến No Demand liên tiếp tại kháng cự mạnh hơn một nến đơn lẻ: thị trường đã thử nhiều lần mà không thu hút được người mua.</p>
    `,
    practice: `
      <h2>Tình huống vận dụng: đặt lệnh chờ sau No Supply</h2>
      <ol class="steps">
        <li>Xu hướng tăng, giá điều chỉnh về hỗ trợ / biên dưới kênh.</li>
        <li>Xuất hiện No Supply: nến giảm hẹp, volume thấp hơn 2 nến trước.</li>
        <li>Đặt Buy Stop trên đỉnh nến No Supply (chỉ khớp khi có cầu thật).</li>
        <li>Nếu nến sau là giảm rộng volume cao → hủy lệnh chờ.</li>
        <li>SL dưới đáy No Supply (hoặc dưới hỗ trợ); TP đỉnh gần nhất.</li>
      </ol>
      <div class="callout tip"><b class="c-title">Lệnh chờ là bộ lọc tự động</b><p>Buy Stop trên đỉnh nến tín hiệu nghĩa là bạn chỉ vào lệnh khi thị trường tự chứng minh có cầu. Nếu không khớp, bạn không mất gì.</p></div>
    `,
    examples: [
      {
        title: 'No Supply thất bại: cung quay lại',
        desc: 'Sau No Supply, nến giảm rộng volume cao phá hỗ trợ.',
        chart: {
          seed: 2301, start: 100, height: 400, volume: true, volAvg: true,
          seq: [ { to: 105, n: 5, vol: 1.2 }, { to: 103.4, n: 3, vol: 0.9 }, { c: [103.4, 103.6, 103.0, 103.3], vol: 0.45, mark: 'NS' }, { c: [103.3, 103.4, 100.9, 101.1], vol: 2.0, mark: 'F' }, { to: 99.5, n: 3, vol: 1.2 } ],
          ann: [
            { type: 'box', x1: 'NS', label: 'No Supply', color: 'blue' },
            { type: 'box', x1: 'F', label: 'Thất bại', color: 'red', below: true },
            { type: 'vnote', x: 'NS', text: 'Thấp', color: 'blue', dx: -10 }, { type: 'vnote', x: 'F', text: 'Cao', color: 'red', dx: 10 }
          ]
        },
        legend: [['blue', 'Tín hiệu ban đầu'], ['red', 'Bằng chứng ngược lại']],
        steps: [
          'Nến NS trông như No Supply hợp lệ.',
          'Nến F giảm rộng, volume cao, đóng gần đáy: cung lớn quay lại.',
          'Buy Stop trên đỉnh NS không bao giờ được khớp: bộ lọc tự động đã bảo vệ bạn.'
        ]
      },
      {
        title: 'Cụm No Demand tại kháng cự',
        desc: 'Ba nến tăng hẹp volume thấp liên tiếp dưới kháng cự trong xu hướng giảm.',
        chart: {
          seed: 2302, start: 110, height: 400, volume: true, volAvg: true,
          seq: [ { to: 103, n: 6, vol: 1.3 }, { to: 105.6, n: 2, vol: 1 }, { to: 106.3, n: 3, vol: [0.6, 0.5, 0.4], mark: 'ND' }, { to: 101.5, n: 5, vol: 1.3 } ],
          ann: [
            { type: 'zone', x1: 0, x2: 'end', y1: 106.2, y2: 106.9, color: 'red', opacity: 0.12, label: 'Kháng cự', labelPos: 'left', labelInside: true },
            { type: 'box', x1: 'ND-2', x2: 'ND', label: 'Cụm No Demand', color: 'orange', below: true }
          ]
        },
        legend: [['orange', 'Không có cầu, lặp lại']],
        steps: [
          'Xu hướng giảm; giá hồi lên kháng cự.',
          'Ba nến tăng hẹp liên tiếp, volume giảm dần: không ai muốn mua ở giá này.',
          'Bán dưới đáy nến No Demand cuối, SL trên kháng cự.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Sau No Supply, nến tiếp theo giảm rộng, volume cao, đóng thấp. Ý nghĩa?',
        options: ['Xác nhận No Supply', 'No Supply thất bại: cung quay lại', 'Không có thông tin', 'No Demand'],
        answer: 1, explain: 'Bằng chứng mới cho thấy cung lớn; hủy kế hoạch mua.' },
      { level: 3, q: 'Vì sao dùng Buy Stop trên đỉnh nến No Supply thay vì mua ngay?',
        options: ['Để giá tốt hơn', 'Để chỉ vào lệnh khi thị trường chứng minh có cầu', 'Vì sàn yêu cầu', 'Không có lý do'],
        answer: 1, explain: 'Lệnh chờ là bộ lọc: không có cầu thì lệnh không khớp.' },
      { level: 3, q: 'Ba nến No Demand liên tiếp tại kháng cự so với một nến No Demand đơn lẻ?',
        options: ['Yếu hơn', 'Mạnh hơn: thị trường thử nhiều lần mà không có cầu', 'Như nhau', 'Không liên quan'],
        answer: 1, explain: 'Cụm tín hiệu cho thấy sự thiếu cầu lặp lại, đáng tin hơn.' },
      { level: 4, q: 'Bạn đặt Buy Stop trên đỉnh No Supply. Nến sau hẹp, volume thấp, không khớp lệnh. Nến tiếp theo tăng rộng, volume cao, khớp lệnh và đóng gần đỉnh. Đánh giá?',
        options: ['Lệnh xấu, thoát ngay', 'Xác nhận tốt: cầu xuất hiện, giữ lệnh theo kế hoạch', 'Dời SL ra xa', 'Đóng một nửa ngay'],
        answer: 1, explain: 'Nến tăng rộng volume cao đóng cao là sự xác nhận cầu mạnh.' },
      { level: 4, q: 'No Demand xuất hiện trong xu hướng TĂNG khỏe, giữa nhịp tăng, không ở kháng cự. Nên bán không?',
        options: ['Có, bán mạnh', 'Không: No Demand ngược xu hướng, sai vị trí, thường chỉ là nghỉ ngắn', 'Có, với SL rất xa', 'Mua ngược lại ngay'],
        answer: 1, explain: 'No Demand đáng tin nhất trong xu hướng giảm hoặc tại kháng cự sau dấu hiệu yếu.' }
    ])
  });

  /* ---------------- BÀI 4 ---------------- */
  E('l4', {
    theory: `
      <h2>Mở rộng: Chuỗi sự kiện sau Climax</h2>
      <p>Climax hiếm khi là một nến duy nhất rồi đảo chiều ngay. Chuỗi thường gặp sau <b>Selling Climax (SC)</b>:</p>
      <ol class="steps">
        <li><b>SC</b>: nến giảm rộng, volume cực cao, đóng cách xa đáy.</li>
        <li><b>Automatic Rally (AR)</b>: giá bật lên tự động vì người bán khống chốt lời và người bán đã cạn. Đỉnh AR đánh dấu biên trên của vùng.</li>
        <li><b>Secondary Test (ST)</b>: giá quay lại vùng SC với <b>volume thấp hơn rõ rệt</b>. ST thành công = cung đã cạn.</li>
      </ol>
      <p>Với <b>Buying Climax (BC)</b>, chuỗi tương ứng là BC → Automatic Reaction (AR) → Secondary Test lên vùng BC với volume thấp.</p>
      <div class="callout"><b class="c-title">Climax không phải điểm vào lệnh</b><p>Mua ngay tại SC rất rủi ro vì biến động lớn. Điểm vào tốt hơn là ST volume thấp, khi rủi ro đã rõ ràng.</p></div>
    `,
    practice: `
      <h2>Tình huống vận dụng: giao dịch Secondary Test</h2>
      <ol class="steps">
        <li>Nhận diện SC (volume cực cao, đóng không quá thấp) và AR (đỉnh nhịp bật).</li>
        <li>Đánh dấu vùng SC (đáy) và đỉnh AR: đây là vùng giao dịch tạm thời.</li>
        <li>Chờ giá quay về vùng SC. So volume: ST phải thấp hơn 50% volume SC.</li>
        <li>Vào lệnh mua khi có nến tăng xác nhận tại ST. SL dưới đáy SC.</li>
        <li>TP1: giữa vùng; TP2: đỉnh AR. Nếu giá phá đỉnh AR với volume cao → giữ phần còn lại.</li>
      </ol>
    `,
    examples: [
      {
        title: 'SC → AR → ST: chuỗi tạo đáy hoàn chỉnh',
        desc: 'Secondary Test volume thấp là điểm mua rủi ro thấp.',
        chart: {
          seed: 2401, start: 112, height: 420, volume: true, volAvg: true,
          seq: [ { to: 104, n: 6, vol: 1.2 }, { c: [104, 104.2, 100.2, 101.8], vol: 3.4, mark: 'SC' }, { to: 106, n: 4, vol: 1.3, mark: 'AR' }, { to: 102.4, n: 4, vol: 0.8 }, { c: [102.4, 102.6, 101.0, 102.3], vol: 0.6, mark: 'ST' }, { to: 106.8, n: 5, vol: 1.2 } ],
          ann: [
            { type: 'box', x1: 'SC', label: 'SC', color: 'red', below: true },
            { type: 'point', at: 'AR.h', text: 'AR', color: 'blue' },
            { type: 'box', x1: 'ST', label: 'ST', color: 'green', below: true },
            { type: 'vnote', x: 'SC', text: 'Cực cao', color: 'red' }, { type: 'vnote', x: 'ST', text: 'Thấp', color: 'green' },
            { type: 'trade', x1: 'ST+1', x2: 'end', entry: 102.9, sl: 99.9, tp: 105.8 }
          ]
        },
        legend: [['red', 'Cao trào bán'], ['green', 'Kiểm tra thứ cấp']],
        steps: [
          'SC: volume cực cao, đóng giữa nến. AR: nhịp bật tự động tạo biên trên.',
          'Giá quay về vùng SC: ST có volume chỉ bằng khoảng 1/5 SC.',
          'Mua sau nến xác nhận, SL dưới đáy SC, TP tại đỉnh AR.'
        ]
      },
      {
        title: 'Buying Climax và Automatic Reaction',
        desc: 'Đỉnh volume cực cao, phản ứng giảm tự động, rồi kiểm tra lại volume thấp.',
        chart: {
          seed: 2402, start: 100, height: 420, volume: true, volAvg: true,
          seq: [ { to: 108, n: 6, vol: 1.2 }, { c: [108, 111.6, 107.9, 110.3], vol: 3.2, mark: 'BC' }, { to: 106.4, n: 4, vol: 1.3, mark: 'AR' }, { to: 109.8, n: 4, vol: 0.6, mark: 'ST' }, { to: 104.5, n: 5, vol: 1.3 } ],
          ann: [
            { type: 'box', x1: 'BC', label: 'BC', color: 'red' },
            { type: 'point', at: 'AR.l', text: 'AR', color: 'blue' },
            { type: 'box', x1: 'ST', label: 'ST vol thấp', color: 'orange' },
            { type: 'vnote', x: 'BC', text: 'Cực cao', color: 'red' }
          ]
        },
        legend: [['red', 'Cao trào mua'], ['orange', 'Kiểm tra không có cầu']],
        steps: [
          'BC: nến tăng rộng, volume cực cao sau xu hướng tăng dài.',
          'AR: giá giảm tự động khi cầu cạn, tạo biên dưới của vùng phân phối.',
          'ST: giá hồi lên vùng BC với volume thấp: không có cầu. Bán tại đây với SL trên đỉnh BC.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Sau Selling Climax, thứ tự sự kiện thường gặp là gì?',
        options: ['SC → ST → AR', 'SC → AR → ST', 'AR → SC → ST', 'ST → SC → AR'],
        answer: 1, explain: 'Cao trào bán, nhịp bật tự động, rồi kiểm tra thứ cấp.' },
      { level: 3, q: 'Secondary Test thành công cần điều kiện volume nào?',
        options: ['Cao hơn SC', 'Thấp hơn rõ rệt so với SC', 'Bằng SC', 'Không quan trọng'],
        answer: 1, explain: 'Volume thấp tại vùng SC cho thấy cung đã cạn.' },
      { level: 3, q: 'Vì sao không nên mua ngay tại nến Selling Climax?',
        options: ['Vì SC luôn sai', 'Vì biến động rất lớn, đáy chưa chắc chắn; ST cho điểm vào rủi ro rõ hơn', 'Vì sàn đóng cửa', 'Vì volume thấp'],
        answer: 1, explain: 'SC có biên độ rộng và nhiễu; ST cung cấp xác nhận và SL hợp lý.' },
      { level: 4, q: 'SC volume 3.4x. Giá quay lại vùng SC với volume 2.8x, đóng gần đáy, thủng đáy SC. Đánh giá?',
        options: ['ST thành công, mua', 'ST thất bại: cung vẫn lớn, chưa có đáy', 'Buying Climax', 'No Supply'],
        answer: 1, explain: 'Volume vẫn cao và giá thủng đáy → còn nhiều cung.' },
      { level: 4, q: 'Mua tại ST 102.9, SL 99.9, TP đỉnh AR 105.8. R:R? Nếu giá phá đỉnh AR với volume cao, nên làm gì với phần còn lại?',
        options: ['≈ 1:1, chốt hết tại AR', '≈ 1:1, giữ phần còn lại vì phá AR có volume là dấu hiệu sức mạnh mới', '≈ 1:3, chốt hết', '≈ 1:0.5, thoát ngay'],
        answer: 1, explain: 'Rủi ro 3.0, lợi nhuận 2.9 ≈ 1:1. Phá AR có volume cao mở ra nhịp tăng mới.' }
    ])
  });

  /* ---------------- BÀI 5 ---------------- */
  E('l5', {
    theory: `
      <h2>Mở rộng: Test sau breakout và chuỗi test</h2>
      <p>Test không chỉ xuất hiện ở đáy. Sau khi giá phá kháng cự, dòng tiền lớn thường <b>test lại vùng phá vỡ</b>: nếu volume thấp, vùng cũ đã chuyển thành hỗ trợ.</p>
      <div class="table-wrap"><table>
        <tr><th>Loại test</th><th>Vị trí</th><th>Dấu hiệu tốt</th></tr>
        <tr><td>Test đáy</td><td>Vùng Climax / Stopping Volume</td><td>Volume thấp, đóng cao</td></tr>
        <tr><td>Test sau Shakeout</td><td>Ngay dưới/tại hỗ trợ vừa bị xuyên</td><td>Volume rất thấp, biên độ hẹp</td></tr>
        <tr><td>Test sau breakout</td><td>Đỉnh vùng tích lũy cũ</td><td>Volume thấp, giữ trên vùng</td></tr>
      </table></div>
      <h3>Chuỗi test volume giảm dần</h3>
      <p>Khi có 2–3 test liên tiếp, mỗi lần volume thấp hơn, độ tin cậy tăng dần. Test cuối cùng thường là điểm vào lệnh tốt nhất.</p>
    `,
    practice: `
      <h2>Tình huống vận dụng: chờ test thứ hai</h2>
      <ol class="steps">
        <li>Sau Stopping Volume, test 1 có volume 0.9x, đóng giữa nến: chưa thuyết phục.</li>
        <li>Không vào lệnh. Đánh dấu đáy test 1.</li>
        <li>Test 2 có volume 0.4x, đóng cao, không thủng đáy test 1: cung đã cạn.</li>
        <li>Buy Stop trên đỉnh test 2, SL dưới đáy test 1, TP đỉnh vùng.</li>
      </ol>
      <div class="callout warn"><b class="c-title">Test có volume cao hơn lần trước</b><p>Nếu test sau có volume cao hơn test trước, cung đang tăng lên. Đó là dấu hiệu xấu, không phải "thêm một test nữa".</p></div>
    `,
    examples: [
      {
        title: 'Hai lần test, volume giảm dần',
        desc: 'Test thứ hai thấp hơn hẳn: điểm vào lệnh đáng tin hơn.',
        chart: {
          seed: 2501, start: 110, height: 420, volume: true, volAvg: true,
          seq: [ { to: 103, n: 5, vol: 1.2 }, { c: [103, 103.3, 100.6, 102.4], vol: 2.8, mark: 'SV' }, { to: 105, n: 3, vol: 1.1 }, { c: [103.2, 103.6, 101.6, 102.8], vol: 0.9, mark: 'T1' }, { to: 104.2, n: 2, vol: 0.8 },
            { c: [102.8, 103.3, 101.9, 103.1], vol: 0.4, mark: 'T2' }, { to: 107.6, n: 5, vol: 1.3 } ],
          ann: [
            { type: 'box', x1: 'T1', label: 'Test 1', color: 'orange', below: true }, { type: 'box', x1: 'T2', label: 'Test 2', color: 'green', below: true },
            { type: 'vnote', x: 'T1', text: '0.9x', color: 'orange' }, { type: 'vnote', x: 'T2', text: '0.4x', color: 'green' },
            { type: 'trade', x1: 'T2+1', x2: 'end', entry: 103.5, sl: 101.4, tp: 107.2 }
          ]
        },
        legend: [['orange', 'Test chưa thuyết phục'], ['green', 'Test đạt chuẩn']],
        steps: [
          'Test 1 volume gần trung bình: vẫn còn người bán.',
          'Test 2 volume chỉ 0.4x, đóng cao, không thủng đáy test 1.',
          'Mua trên đỉnh test 2, SL dưới đáy test 1.'
        ]
      },
      {
        title: 'Test vùng phá vỡ: kháng cự thành hỗ trợ',
        desc: 'Sau breakout, giá test lại đỉnh vùng cũ với volume thấp.',
        chart: {
          seed: 2502, start: 101, height: 420, volume: true, volAvg: true,
          seq: [ { to: 104.5, n: 3, vol: 1 }, { to: 102, n: 3, vol: 0.9 }, { to: 104.4, n: 3, vol: 1 }, { c: [104.4, 107, 104.3, 106.8], vol: 2.2, mark: 'BO' }, { to: 105.2, n: 2, vol: 0.6 }, { c: [105.2, 105.4, 104.6, 105.3], vol: 0.35, mark: 'T' }, { to: 109.5, n: 5, vol: 1.3 } ],
          ann: [
            { type: 'zone', x1: 0, x2: 'end', y1: 104.3, y2: 104.8, color: 'blue', opacity: 0.12, label: 'Kháng cự → hỗ trợ', labelPos: 'left', labelBelow: true },
            { type: 'box', x1: 'T', label: 'Test', color: 'green', below: true },
            { type: 'vnote', x: 'BO', text: 'Cao', color: 'blue' }, { type: 'vnote', x: 'T', text: 'Rất thấp', color: 'green' }
          ]
        },
        legend: [['blue', 'Vùng đổi vai trò'], ['green', 'Test thành công']],
        steps: [
          'Breakout với volume cao.',
          'Giá lùi về đỉnh vùng cũ; nến test volume rất thấp, đóng giữa–cao.',
          'Vùng kháng cự cũ đã thành hỗ trợ. Mua trên đỉnh nến test.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Test sau breakout thường diễn ra ở đâu?',
        options: ['Đáy vùng tích lũy', 'Đỉnh vùng tích lũy cũ (kháng cự đã bị phá)', 'Mức giá ngẫu nhiên', 'Đỉnh cao nhất lịch sử'],
        answer: 1, explain: 'Giá quay lại kiểm tra vùng vừa bị phá để xem còn cung không.' },
      { level: 3, q: 'Test 1 volume 0.9x, test 2 volume 0.4x. Điều này nói gì?',
        options: ['Cung đang tăng', 'Cung cạn dần, độ tin cậy tăng', 'Không có ý nghĩa', 'Sắp giảm mạnh'],
        answer: 1, explain: 'Volume giảm dần qua các lần test = ngày càng ít người bán.' },
      { level: 3, q: 'Test 2 có volume CAO hơn test 1. Diễn giải?',
        options: ['Tín hiệu tốt hơn', 'Dấu hiệu xấu: cung đang tăng, không mua', 'Không liên quan', 'Bag Holding'],
        answer: 1, explain: 'Volume test tăng lên nghĩa là còn nhiều cung.' },
      { level: 4, q: 'Mua trên đỉnh test 2 tại 103.5, SL dưới đáy test 1 tại 101.4, TP 107.2. R:R?',
        options: ['1:1', '1:1.8', '1:2.5', '1:4'],
        answer: 1, explain: 'Rủi ro 2.1, lợi nhuận 3.7 ≈ 1:1.76.' },
      { level: 4, q: 'Sau breakout, giá test vùng cũ với volume 0.35x nhưng đóng cửa trong vùng cũ (dưới kháng cự cũ 0.5%). Nến sau tăng rộng vol cao, đóng trên vùng. Hành động?',
        options: ['Bỏ qua vì test đóng trong vùng', 'Vào lệnh mua: test volume rất thấp + nến xác nhận mạnh', 'Bán vì breakout thất bại', 'Chờ thêm 10 nến'],
        answer: 1, explain: 'Xuyên nhẹ vào vùng với volume rất thấp không phải thất bại; nến xác nhận cho thấy cầu mạnh.' }
    ])
  });

  /* ---------------- BÀI 6 ---------------- */
  E('l6', {
    theory: `
      <h2>Mở rộng: Chuỗi yếu kém ở đỉnh và "Supply overcomes Demand"</h2>
      <p>Một Upthrust đơn lẻ có thể sai. Chuỗi tín hiệu dưới đây cho độ tin cậy cao hơn nhiều:</p>
      <ol class="steps">
        <li><b>Buying Climax hoặc End of Rising Market</b>: cung lớn xuất hiện.</li>
        <li><b>Upthrust</b>: giá vượt đỉnh rồi đóng thấp, volume cao.</li>
        <li><b>No Demand</b> ở nhịp hồi tiếp theo.</li>
        <li><b>Supply overcomes Demand</b>: nến giảm rộng, volume cao, đóng gần đáy, phá hỗ trợ ngắn hạn.</li>
      </ol>
      <div class="def"><b>Upthrust sau đỉnh mới</b>: trong xu hướng tăng, giá tạo đỉnh mới nhưng nến đó là Upthrust volume cao. Người mua breakout ở đỉnh mới bị kẹt. Đây là dạng Upthrust mạnh nhất.</div>
    `,
    practice: `
      <h2>Tình huống vận dụng: bán theo chuỗi yếu kém</h2>
      <ol class="steps">
        <li>Ghi nhận tín hiệu 1 (BC/End of Rising Market): <b>không bán</b>, chỉ cảnh giác và chốt lời lệnh mua.</li>
        <li>Tín hiệu 2 (Upthrust): chuẩn bị kế hoạch bán.</li>
        <li>Tín hiệu 3 (No Demand ở nhịp hồi): đặt Sell Stop dưới đáy nến No Demand.</li>
        <li>SL trên đỉnh Upthrust. TP: đáy vùng phân phối / hỗ trợ lớn.</li>
        <li>Tín hiệu 4 (Supply overcomes Demand) nếu xuất hiện sau khi vào lệnh: xác nhận, có thể thêm vị thế ở nhịp hồi.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Upthrust tại đỉnh mới của xu hướng tăng',
        desc: 'Vượt đỉnh cũ, volume cao, đóng gần đáy: bẫy người mua breakout.',
        chart: {
          seed: 2601, start: 100, height: 420, volume: true, volAvg: true,
          seq: [ { to: 106, n: 5, vol: 1.1, mark: 'H1' }, { to: 104, n: 3, vol: 0.9 }, { to: 105.8, n: 3, vol: 1 }, { c: [105.8, 107.6, 105.6, 105.9], vol: 2.5, mark: 'UT' }, { c: [105.9, 106.3, 105.6, 106.0], vol: 0.5, mark: 'ND' }, { to: 101.6, n: 5, vol: 1.4 } ],
          ann: [
            { type: 'line', x1: 'H1', x2: 'end', y: 'H1.h', color: 'navy', label: 'Đỉnh cũ', labelPos: 'left' },
            { type: 'box', x1: 'UT', label: 'Upthrust', color: 'red' },
            { type: 'box', x1: 'ND', label: 'No Demand', color: 'orange', below: true },
            { type: 'vnote', x: 'UT', text: 'Cao', color: 'red', dx: -10 }, { type: 'vnote', x: 'ND', text: 'Thấp', color: 'orange', dx: 12 }
          ]
        },
        legend: [['red', 'Upthrust'], ['orange', 'Xác nhận']],
        steps: [
          'Giá vượt đỉnh cũ: người mua breakout vào lệnh.',
          'Nến UT đóng gần đáy với volume cao: cung đổ ra ngay trên đỉnh cũ.',
          'Nến sau No Demand: không ai mua lại. Bán dưới đáy nến ND, SL trên đỉnh UT.'
        ]
      },
      {
        title: 'Chuỗi yếu kém đầy đủ: UT → ND → Supply overcomes Demand',
        desc: 'Mỗi tín hiệu tăng thêm độ tin cậy cho kịch bản giảm.',
        chart: {
          seed: 2602, start: 100, height: 420, volume: true, volAvg: true,
          seq: [ { to: 107, n: 6, vol: 1.2 }, { c: [107, 108.4, 106.8, 107.1], vol: 2.4, mark: 'UT' }, { to: 105.6, n: 2, vol: 1 }, { c: [105.6, 106.5, 105.4, 106.3], vol: 0.5, mark: 'ND' }, { c: [106.3, 106.4, 103.6, 103.8], vol: 2.2, mark: 'SOD' }, { to: 101, n: 4, vol: 1.3 } ],
          ann: [
            { type: 'box', x1: 'UT', label: '① UT', color: 'red' }, { type: 'box', x1: 'ND', label: '② ND', color: 'orange' }, { type: 'box', x1: 'SOD', label: '③ Cung thắng cầu', color: 'red', below: true },
            { type: 'trade', x1: 'ND+1', x2: 'end', entry: 105.3, sl: 108.7, tp: 101.2 }
          ]
        },
        legend: [['red', 'Tín hiệu cung'], ['orange', 'Thiếu cầu']],
        steps: [
          '① Upthrust ở đỉnh xu hướng.',
          '② Nhịp hồi No Demand: Sell Stop dưới đáy nến này.',
          '③ Nến giảm rộng volume cao khớp lệnh và xác nhận: cung đã thắng cầu.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Dạng Upthrust mạnh nhất thường xuất hiện ở đâu?',
        options: ['Giữa vùng đi ngang', 'Tại đỉnh mới của xu hướng tăng, bẫy người mua breakout', 'Ở đáy xu hướng giảm', 'Sau Selling Climax'],
        answer: 1, explain: 'Vượt đỉnh rồi đóng thấp với volume cao bẫy toàn bộ người mua breakout.' },
      { level: 3, q: '"Supply overcomes Demand" là nến như thế nào?',
        options: ['Tăng rộng, volume cao', 'Giảm rộng, volume cao, đóng gần đáy, phá hỗ trợ ngắn hạn', 'Hẹp, volume thấp', 'Doji'],
        answer: 1, explain: 'Cung áp đảo cầu bằng nỗ lực lớn và kết quả lớn.' },
      { level: 3, q: 'Khi thấy Buying Climax (tín hiệu đầu tiên của chuỗi yếu kém), hành động hợp lý?',
        options: ['Bán khống ngay', 'Cảnh giác, chốt lời lệnh mua; chưa bán cho đến khi có thêm tín hiệu', 'Mua thêm', 'Không làm gì'],
        answer: 1, explain: 'Một tín hiệu chưa đủ để bán; đủ để bảo vệ lợi nhuận.' },
      { level: 4, q: 'Bán Sell Stop 105.3 (dưới No Demand), SL 108.7 (trên Upthrust), TP 101.2. R:R?',
        options: ['1:0.8', '1:1.2', '1:2', '1:3'],
        answer: 1, explain: 'Rủi ro 3.4, lợi nhuận 4.1 ≈ 1:1.2. Cần cân nhắc vì R:R chỉ vừa đủ.' },
      { level: 4, q: 'Upthrust tại đỉnh mới, volume cao. Nhưng nến sau tăng rộng, volume cao hơn, đóng trên đỉnh Upthrust. Đánh giá?',
        options: ['Vẫn bán theo Upthrust', 'Upthrust thất bại: cầu hấp thụ toàn bộ cung, xu hướng tăng có thể tiếp diễn', 'No Demand', 'Không có ý nghĩa'],
        answer: 1, explain: 'Bằng chứng mới mạnh hơn: cầu vượt qua cung tại đỉnh.' }
    ])
  });

  /* ---------------- BÀI 7 ---------------- */
  E('l7', {
    theory: `
      <h2>Mở rộng: Vùng volume cao trong quá khứ là "bộ nhớ" của thị trường</h2>
      <p>Vùng giá từng có volume rất cao chứa nhiều vị thế mở. Khi giá quay lại:</p>
      <ul>
        <li><b>Từ dưới lên</b>: những người mua ở đó đang lỗ muốn thoát hòa vốn → nguồn cung. Cần hấp thụ trước khi vượt qua.</li>
        <li><b>Từ trên xuống</b>: những người mua ở đó đang lời, sẵn sàng bảo vệ vị thế → nguồn cầu.</li>
      </ul>
      <div class="table-wrap"><table>
        <tr><th>Khung lớn (D1)</th><th>Khung nhỏ (H1)</th><th>Quyết định</th></tr>
        <tr><td>Sức mạnh (SOS, test thành công)</td><td>No Supply</td><td>Mua, độ tin cậy cao</td></tr>
        <tr><td>Sức mạnh</td><td>No Demand</td><td>Chỉ là nhịp nghỉ, không bán</td></tr>
        <tr><td>Yếu kém (UT, BC)</td><td>No Supply</td><td>Không mua; chỉ là nhịp hồi</td></tr>
        <tr><td>Yếu kém</td><td>No Demand</td><td>Bán, độ tin cậy cao</td></tr>
      </table></div>
    `,
    practice: `
      <h2>Tình huống vận dụng: nhịp hồi chạm vùng volume cao cũ</h2>
      <ol class="steps">
        <li>D1: xu hướng giảm; có vùng 52.000 – 53.000 từng có volume rất cao (nơi phân phối trước đây).</li>
        <li>Giá hồi lên vùng này. H1: hai nến tăng hẹp, volume thấp (No Demand).</li>
        <li>Đồng thuận D1 yếu + H1 No Demand + vùng cung cũ → bán dưới đáy nến No Demand.</li>
        <li>SL trên vùng 53.000. TP đáy gần nhất trên D1.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Vùng volume cao cũ chặn nhịp hồi',
        desc: 'Xu hướng giảm; nhịp hồi chạm vùng từng phân phối mạnh và gặp No Demand.',
        chart: {
          seed: 2701, start: 104, height: 420, volume: true, volAvg: true,
          seq: [ { to: 107, n: 3, vol: 1 }, { to: 106.5, n: 3, vol: 2.3, mark: 'HV' }, { to: 100.5, n: 6, vol: 1.2 }, { to: 105.6, n: 4, vol: 0.9 }, { to: 106.4, n: 2, vol: [0.55, 0.45], mark: 'ND' }, { to: 101.2, n: 5, vol: 1.3 } ],
          ann: [
            { type: 'zone', x1: 'HV-2', x2: 'end', y1: 105.8, y2: 107.4, color: 'red', opacity: 0.12, label: 'Vùng volume cao cũ', labelPos: 'right', labelInside: true },
            { type: 'vnote', x: 'HV', text: 'Volume cao', color: 'red' },
            { type: 'box', x1: 'ND-1', x2: 'ND', label: 'No Demand', color: 'orange', below: true }
          ]
        },
        legend: [['red', 'Nguồn cung tiềm năng'], ['orange', 'Thiếu cầu']],
        steps: [
          'Vùng 106 – 107 từng có volume cao: nhiều người mua kẹt ở đó.',
          'Giá hồi lên vùng này: người mua cũ muốn thoát hòa vốn.',
          'No Demand tại vùng cho thấy không có cầu mới để hấp thụ. Giá giảm tiếp.'
        ]
      },
      {
        title: 'No Supply H1 trong bối cảnh sức mạnh D1',
        desc: 'Mô phỏng H1: nhịp điều chỉnh volume thấp sau tín hiệu sức mạnh khung ngày.',
        chart: {
          seed: 2702, start: 100, height: 400, volume: true, volAvg: true,
          seq: [ { to: 104.5, n: 5, vol: 1.6 }, { to: 103.2, n: 3, vol: 0.7 }, { c: [103.2, 103.4, 102.8, 103.2], vol: 0.35, mark: 'NS' }, { to: 107, n: 5, vol: 1.3 } ],
          ann: [
            { type: 'box', x1: 0, x2: 4, label: 'Bối cảnh D1: SOS', color: 'green', below: true },
            { type: 'box', x1: 'NS', label: 'No Supply H1', color: 'blue', below: true },
            { type: 'trade', x1: 'NS+1', x2: 'end', entry: 103.6, sl: 102.6, tp: 106.6 }
          ]
        },
        legend: [['green', 'Sức mạnh khung lớn'], ['blue', 'Tín hiệu khung nhỏ']],
        steps: [
          'Khung D1 vừa có Sign of Strength (nến tăng rộng volume cao).',
          'Khung H1: nhịp điều chỉnh volume giảm, kết thúc bằng No Supply.',
          'Hai khung đồng thuận: mua trên đỉnh No Supply, SL ngắn, R:R 1:3.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Vì sao vùng volume cao cũ thường cản giá khi giá hồi lên từ dưới?',
        options: ['Vì có nhiều người mua ở đó đang lỗ, muốn thoát hòa vốn (nguồn cung)', 'Vì volume thấp', 'Vì là số tròn', 'Không cản'],
        answer: 0, explain: 'Người kẹt lệnh tạo nguồn cung khi giá quay lại điểm vào của họ.' },
      { level: 3, q: 'D1 có Upthrust (yếu kém). H1 xuất hiện No Supply. Quyết định?',
        options: ['Mua mạnh', 'Không mua: khung lớn yếu, No Supply khung nhỏ chỉ là nhịp hồi', 'Bán ngay tại No Supply', 'Gấp đôi khối lượng'],
        answer: 1, explain: 'Tín hiệu khung nhỏ ngược khung lớn có độ tin cậy thấp.' },
      { level: 3, q: 'D1 sức mạnh, H1 No Demand. Hành động?',
        options: ['Bán mạnh', 'Coi là nhịp nghỉ, không bán; chờ cơ hội mua', 'Mua gấp đôi ngay', 'Đóng tài khoản'],
        answer: 1, explain: 'No Demand ngược bối cảnh sức mạnh thường chỉ là nghỉ ngắn.' },
      { level: 4, q: 'Giá giảm về vùng volume cao cũ (nơi từng tích lũy) từ trên xuống. H1 có Test volume rất thấp, đóng cao. D1 vẫn tăng. Kế hoạch?',
        options: ['Bán vì giá đang giảm', 'Mua: vùng volume cao cũ là nguồn cầu + test thành công + đồng thuận D1', 'Đứng ngoài', 'Bán khống với SL rộng'],
        answer: 1, explain: 'Người mua cũ bảo vệ vị thế; test volume thấp xác nhận cung cạn.' },
      { level: 4, q: 'Giá tính bằng nghìn đồng. Mua trên No Supply 103.6, SL 102.6. Tài khoản 200 triệu, rủi ro 1%/lệnh. Số cổ phiếu tối đa?',
        options: ['2.000 cổ phiếu', '200 cổ phiếu', '20.000 cổ phiếu', '1.000 cổ phiếu'],
        answer: 0, explain: 'Rủi ro 1% = 2 triệu. Rủi ro mỗi cổ phiếu = 1.0 nghìn = 1.000 đồng → 2.000.000 / 1.000 = 2.000 cổ phiếu.' }
    ])
  });

  /* ---------------- BÀI 8 ---------------- */
  E('l8', {
    theory: `
      <h2>Mở rộng: Gia tăng vị thế (pyramiding) và thoát lệnh theo VSA</h2>
      <p>VSA cung cấp tín hiệu không chỉ để vào lệnh mà còn để <b>thêm vị thế</b> và <b>thoát lệnh</b>:</p>
      <div class="table-wrap"><table>
        <tr><th>Giai đoạn lệnh</th><th>Tín hiệu VSA</th><th>Hành động</th></tr>
        <tr><td>Vào lệnh</td><td>Test / No Supply sau sức mạnh</td><td>Vị thế ban đầu (rủi ro 1%)</td></tr>
        <tr><td>Thêm vị thế</td><td>Breakout có volume + back-up No Supply</td><td>Thêm 50% vị thế; dời SL tổng về hòa vốn</td></tr>
        <tr><td>Giữ lệnh</td><td>Nhịp giảm volume thấp</td><td>Trailing SL dưới đáy nhịp giảm</td></tr>
        <tr><td>Thoát một phần</td><td>Buying Climax / End of Rising Market</td><td>Chốt 50 – 70%</td></tr>
        <tr><td>Thoát toàn bộ</td><td>Upthrust + No Demand, hoặc Supply overcomes Demand</td><td>Đóng hết</td></tr>
      </table></div>
      <div class="callout warn"><b class="c-title">Quy tắc thêm vị thế</b><p>Chỉ thêm vị thế khi lệnh đang lời và sau khi thêm, <b>tổng rủi ro không vượt quá rủi ro ban đầu</b>. Không bao giờ thêm vị thế vào lệnh đang lỗ.</p></div>
    `,
    practice: `
      <h2>Tình huống vận dụng: một vị thế đầy đủ theo VSA</h2>
      <ol class="steps">
        <li>Mua 1.000 cổ phiếu tại test 50.0 (SL 48.0 → rủi ro 2.0 triệu).</li>
        <li>Giá phá kháng cự 54.0 với volume cao; back-up No Supply tại 54.5 → mua thêm 500 cổ tại 55.0, dời SL toàn bộ lên 52.5. Nếu dính SL: lô 1 lãi 1.000 × 2.5 = 2.5 triệu, lô 2 lỗ 500 × 2.5 = 1.25 triệu → tổng vẫn lãi 1.25 triệu.</li>
        <li>Giá lên 62.0, xuất hiện Buying Climax → chốt 900 cổ.</li>
        <li>Upthrust + No Demand tại 63.0 → đóng 600 cổ còn lại tại 61.5.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Thêm vị thế ở back-up sau breakout',
        desc: 'Vị thế ban đầu tại Test, thêm vị thế ở back-up No Supply.',
        chart: {
          seed: 2801, start: 104, height: 440, volume: true, volAvg: true,
          seq: [ { to: 101, n: 3, vol: 1.1 }, { c: [101, 101.3, 100, 101.1], vol: 0.45, mark: 'T' }, { to: 104.2, n: 4, vol: 1.1 }, { to: 103.2, n: 2, vol: 0.8 }, { c: [103.2, 106.2, 103.1, 106], vol: 2.3, mark: 'BO' }, { to: 104.9, n: 2, vol: [0.6, 0.4], mark: 'BU' }, { to: 110, n: 5, vol: 1.3 } ],
          ann: [
            { type: 'box', x1: 'T', label: 'Vào lệnh 1', color: 'green', below: true },
            { type: 'zone', x1: 'T+3', x2: 'end', y1: 104, y2: 104.5, color: 'blue', opacity: 0.12, label: 'Kháng cự cũ', labelPos: 'right', labelBelow: true },
            { type: 'box', x1: 'BU', label: 'Thêm vị thế', color: 'blue', below: true },
            { type: 'vnote', x: 'BO', text: 'Breakout', color: 'blue' }
          ]
        },
        legend: [['green', 'Vị thế ban đầu'], ['blue', 'Vị thế thêm']],
        steps: [
          'Vào lệnh 1 tại test volume thấp ở đáy vùng.',
          'Breakout volume cao xác nhận; back-up về kháng cự cũ với volume thấp.',
          'Thêm vị thế tại back-up, dời SL toàn bộ lên dưới vùng phá vỡ: tổng rủi ro gần như bằng 0.'
        ]
      },
      {
        title: 'Thoát lệnh theo tín hiệu yếu kém',
        desc: 'Chốt phần lớn tại Buying Climax, đóng phần còn lại khi có Upthrust + No Demand.',
        chart: {
          seed: 2802, start: 100, height: 420, volume: true, volAvg: true,
          seq: [ { to: 107, n: 6, vol: 1.2 }, { c: [107, 110, 106.9, 109.4], vol: 3.0, mark: 'BC' }, { to: 107.2, n: 3, vol: 1.2 }, { c: [107.2, 110.3, 107.0, 107.5], vol: 2.2, mark: 'UT' }, { c: [107.5, 108.0, 107.2, 107.6], vol: 0.5, mark: 'ND' }, { to: 103.5, n: 4, vol: 1.3 } ],
          ann: [
            { type: 'box', x1: 'BC', label: 'Chốt 60%', color: 'orange' },
            { type: 'box', x1: 'UT', x2: 'ND', label: 'Đóng phần còn lại', color: 'red' },
            { type: 'vnote', x: 'BC', text: 'BC', color: 'orange' }, { type: 'vnote', x: 'UT', text: 'UT', color: 'red' }
          ]
        },
        legend: [['orange', 'Thoát một phần'], ['red', 'Thoát toàn bộ']],
        steps: [
          'Buying Climax: volume cực cao sau xu hướng tăng dài → chốt phần lớn.',
          'Upthrust vượt đỉnh BC rồi đóng thấp, theo sau là No Demand → đóng phần còn lại.',
          'Bạn thoát gần đỉnh mà không cần đoán đỉnh: VSA cho biết cung đã thắng.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Khi nào được phép thêm vị thế (pyramiding)?',
        options: ['Khi lệnh đang lỗ để trung bình giá', 'Khi lệnh đang lời và có tín hiệu VSA xác nhận mới, tổng rủi ro không vượt rủi ro ban đầu', 'Bất cứ lúc nào', 'Chỉ khi tin tức tốt'],
        answer: 1, explain: 'Thêm vị thế vào lệnh lời, có xác nhận, kiểm soát tổng rủi ro.' },
      { level: 3, q: 'Tín hiệu VSA nào phù hợp để chốt phần lớn vị thế mua?',
        options: ['No Supply', 'Buying Climax / End of Rising Market', 'Test thành công', 'Stopping Volume'],
        answer: 1, explain: 'Cao trào mua cho thấy cung lớn xuất hiện.' },
      { level: 3, q: 'Trong xu hướng tăng đang cầm lệnh, nhịp giảm có volume thấp. Hành động?',
        options: ['Thoát hết', 'Giữ lệnh, trailing SL dưới đáy nhịp giảm', 'Bán khống', 'Thêm vị thế gấp 3'],
        answer: 1, explain: 'Nhịp giảm volume thấp là lành mạnh; giữ lệnh và kéo SL.' },
      { level: 4, q: 'Mua 1.000 cp tại 50.0, thêm 500 cp tại 55.0, SL chung 52.5. Nếu SL bị chạm, kết quả?',
        options: ['Lỗ 1.25 triệu', 'Lãi 1.25 triệu', 'Lãi 2.5 triệu', 'Hòa vốn'],
        answer: 1, explain: 'Lô 1: +2.5 × 1.000 = +2.5 triệu; lô 2: −2.5 × 500 = −1.25 triệu → +1.25 triệu.' },
      { level: 4, q: 'Đang cầm 1.500 cp. Buying Climax tại 62.0, bạn chốt 900. Sau đó giá tăng lên 64.0 với volume cao, đóng gần đỉnh, không có Upthrust. Hành động với 600 cp còn lại?',
        options: ['Đóng hết vì đã có BC', 'Giữ, kéo SL lên dưới đáy gần nhất; chờ tín hiệu yếu kém thật sự để thoát', 'Mua thêm 2.000 cp', 'Bỏ SL'],
        answer: 1, explain: 'Không có tín hiệu yếu kém mới; cầu vẫn mạnh. Giữ phần còn lại với trailing stop.' }
    ])
  });
})();
