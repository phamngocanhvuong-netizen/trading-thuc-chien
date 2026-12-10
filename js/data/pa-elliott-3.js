/* ==========================================================
   PA – ELLIOTT  |  Bài mới: Phá vỡ, phá vỡ giả & Retest (chèn sau bài 3)
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(window.TT_EXTRA['price-action-elliott'] = window.TT_EXTRA['price-action-elliott'] || { lessons: [], add: {} }).lessons.push({
  id: 'l9',
  after: 'l3',
  level: 2,
  duration: '35 phút',
  title: 'Phá vỡ (Breakout), phá vỡ giả & Retest',
  summary: 'Phân biệt phá vỡ thật với phá vỡ giả, hiểu cơ chế "đổi vai" của hỗ trợ – kháng cự và ba cách giao dịch quanh một mức giá bị phá.',
  goals: 'Đánh giá được chất lượng một cú phá vỡ, chọn được kiểu vào lệnh (phá vỡ, retest hay đảo chiều phá vỡ giả), đặt SL/TP và đo mục tiêu bằng chiều cao vùng giá.',
  theory: `
    <h2>1. Phá vỡ là gì?</h2>
    <p><b>Phá vỡ (Breakout)</b> xảy ra khi giá <b>đóng cửa</b> vượt hẳn ra ngoài một mức hỗ trợ/kháng cự, đường xu hướng hoặc biên của một vùng đi ngang. Phá vỡ là lúc cân bằng cung – cầu bị phá: một bên đã thắng và giá cần đi tìm vùng cân bằng mới.</p>
    <p>Vấn đề là <b>phần lớn các lần "chạm qua" mức giá đều thất bại</b>. Người giao dịch cần một bộ tiêu chí để lọc.</p>

    <h2>2. Năm dấu hiệu của phá vỡ chất lượng</h2>
    <div class="def">
      <div>Đóng cửa ngoài mức</div><div>Chỉ <b>giá đóng cửa</b> mới tính. Râu nến xuyên qua rồi rút về không phải phá vỡ.</div>
      <div>Thân nến lớn</div><div>Nến phá vỡ có thân dài, râu ngắn, đóng gần đỉnh (phá lên) hoặc gần đáy (phá xuống): bên thắng áp đảo.</div>
      <div>Có nén trước đó</div><div>Giá đi ngang, biên độ thu hẹp, các đáy (hoặc đỉnh) dồn sát vào mức giá trước khi phá: năng lượng đã được tích tụ.</div>
      <div>Thuận xu hướng lớn</div><div>Phá vỡ cùng chiều xu hướng khung lớn có xác suất thành công cao hơn hẳn phá vỡ ngược xu hướng.</div>
      <div>Có nhịp theo sau</div><div>1–3 nến tiếp theo tiếp tục đi xa khỏi mức giá, không quay lại ngay vào trong vùng cũ.</div>
    </div>

    <h2>3. Phá vỡ giả (False breakout / Fakeout)</h2>
    <p>Giá vượt qua mức bằng <b>râu nến</b> hoặc đóng cửa vượt rất ít, rồi nhanh chóng quay lại bên trong. Đây thường là nơi <b>thanh khoản bị quét</b>: lệnh dừng lỗ của bên bán và lệnh chờ mua phá vỡ bị khớp, rồi dòng tiền lớn đẩy giá đi ngược lại.</p>
    <div class="table-wrap"><table>
      <tr><th>Phá vỡ thật</th><th>Phá vỡ giả</th></tr>
      <tr><td>Đóng cửa xa khỏi mức</td><td>Chỉ có râu vượt qua, đóng lại bên trong</td></tr>
      <tr><td>Thân nến lớn, râu ngắn</td><td>Râu dài phía vượt mức (nến pin bar)</td></tr>
      <tr><td>Nhịp sau tiếp tục đi xa</td><td>Nến sau quay ngược và nuốt nến phá vỡ</td></tr>
      <tr><td>Thuận xu hướng lớn</td><td>Thường ngược xu hướng lớn, hoặc ở cuối một nhịp đã quá dài</td></tr>
    </table></div>

    <h2>4. Retest và nguyên lý "đổi vai"</h2>
    <p>Sau khi phá vỡ, giá thường quay lại <b>kiểm tra (retest)</b> mức vừa bị phá. Kháng cự bị phá lên sẽ trở thành <b>hỗ trợ</b>; hỗ trợ bị phá xuống trở thành <b>kháng cự</b>. Lý do: những người bán ở kháng cự cũ đang lỗ, khi giá quay về họ muốn thoát hòa vốn (mua lại), còn người lỡ nhịp muốn mua giá tốt.</p>
    <div class="callout">
      <b class="c-title">Mô hình Phá vỡ – Retest – Đi tiếp</b>
      <p>Phá vỡ bằng nến mạnh → hồi về chạm mức cũ nhưng <b>không đóng cửa lại bên trong</b> → xuất hiện nến từ chối (pin bar, nhấn chìm) → giá đi tiếp theo hướng phá vỡ.</p>
    </div>

    <h2>5. Đo mục tiêu sau phá vỡ</h2>
    <p>Với vùng đi ngang (range) hoặc mô hình tam giác: <b>Mục tiêu = Mức phá vỡ ± Chiều cao vùng giá</b>. Ví dụ range 103 – 107 (cao 4), phá lên tại 107 → mục tiêu tối thiểu 111.</p>

    <div class="callout warn">
      <b class="c-title">Không đuổi theo phá vỡ đã chạy xa</b>
      <p>Nếu nến phá vỡ đã đi được hơn một nửa mục tiêu, tỉ lệ lợi nhuận/rủi ro khi vào muộn rất xấu. Hãy chờ retest hoặc bỏ qua.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Phá vỡ chỉ được tính khi <b>đóng cửa</b> ra ngoài mức, bằng nến thân lớn.</li>
        <li>Phá vỡ giả: râu vượt mức, đóng lại bên trong → thường là cú quét thanh khoản, cơ hội đánh ngược.</li>
        <li>Mức bị phá đổi vai: kháng cự → hỗ trợ và ngược lại. Retest là điểm vào an toàn nhất.</li>
        <li>Mục tiêu tối thiểu = chiều cao vùng giá cộng/trừ từ điểm phá vỡ.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Ba cách giao dịch quanh một mức giá bị phá</h2>
    <div class="table-wrap"><table>
      <tr><th>Cách</th><th>Vào lệnh</th><th>Dừng lỗ</th><th>Ưu / nhược</th></tr>
      <tr><td><b>1. Vào theo phá vỡ</b> (tấn công)</td><td>Khi nến phá vỡ đóng cửa</td><td>Dưới giữa nến phá vỡ hoặc dưới mức bị phá</td><td>Không lỡ sóng mạnh / dễ dính phá vỡ giả</td></tr>
      <tr><td><b>2. Vào ở retest</b> (thận trọng)</td><td>Khi giá hồi về mức cũ và có nến từ chối</td><td>Dưới đáy nến retest</td><td>SL ngắn, R:R tốt / có thể giá không quay lại</td></tr>
      <tr><td><b>3. Đánh ngược phá vỡ giả</b></td><td>Khi nến đóng lại bên trong vùng</td><td>Trên/dưới râu phá vỡ giả</td><td>R:R rất tốt / cần xác nhận rõ, dễ bắt dao rơi</td></tr>
    </table></div>

    <h3>Checklist trước khi vào lệnh phá vỡ</h3>
    <ul class="checklist">
      <li>Mức giá có ý nghĩa: đã được chạm ít nhất 2 lần, nhìn thấy rõ trên khung lớn.</li>
      <li>Phá vỡ <b>cùng chiều xu hướng</b> khung lớn hơn.</li>
      <li>Có giai đoạn nén giá (biên độ hẹp dần) ngay trước phá vỡ.</li>
      <li>Nến phá vỡ đóng cửa xa mức, thân chiếm hơn 60% biên độ nến.</li>
      <li>Khoảng cách tới vùng cản kế tiếp đủ cho R:R tối thiểu 1:2.</li>
      <li>Không có tin tức lớn trong vài phút tới (tin dễ tạo phá vỡ giả hai chiều).</li>
    </ul>

    <h3>Quản lý lệnh sau khi vào</h3>
    <ol class="steps">
      <li>Nếu giá <b>đóng cửa quay lại bên trong vùng cũ</b> sau phá vỡ: ý tưởng sai, thoát lệnh ngay, không chờ chạm SL.</li>
      <li>Khi giá đi được 1R: dời SL về hòa vốn hoặc dưới đáy retest.</li>
      <li>Chốt một phần tại mục tiêu đo chiều cao vùng giá, phần còn lại dời SL theo cấu trúc.</li>
    </ol>
  `,
  examples: [
    {
      title: 'Phá vỡ – Retest – Đi tiếp: kháng cự thành hỗ trợ',
      desc: 'Mô hình kinh điển và điểm vào thận trọng tại retest.',
      chart: {
        seed: 31, start: 100, height: 370,
        seq: [ { to: 103, n: 3 }, { to: 105.8, n: 3, mark: 'R1' }, { to: 102.2, n: 3 }, { to: 105.9, n: 3, mark: 'R2' }, { to: 104.6, n: 2 },
               { to: 105.3, n: 2 }, { big: 2.6, mark: 'BO' }, { to: 106.3, n: 3, mark: 'RT' }, { c: [106.3, 107.2, 105.95, 107.0], mark: 'PB' }, { to: 111, n: 5 } ],
        ann: [
          { type: 'zone', x1: 'R1', x2: 'end', y1: 105.6, y2: 106.2, color: 'navy', opacity: 0.12, label: 'Kháng cự cũ → Hỗ trợ mới', labelPos: 'left', labelBelow: true },
          { type: 'point', at: 'R1.h', text: 'Chạm 1', color: 'red' }, { type: 'point', at: 'R2.h', text: 'Chạm 2', color: 'red' },
          { type: 'box', x1: 'BO', label: 'Phá vỡ', color: 'green' },
          { type: 'box', x1: 'PB', label: 'Từ chối', color: 'blue', below: true },
          { type: 'trade', x1: 'PB+1', entry: 107.0, sl: 105.4, tp: 111.0 }
        ]
      },
      legend: [['navy', 'Vùng đổi vai'], ['green', 'Nến phá vỡ']],
      steps: [
        'Kháng cự 105.6 – 106.2 được chạm 2 lần: mức giá có ý nghĩa.',
        'Trước phá vỡ, giá không lùi sâu nữa mà dồn sát kháng cự (nén giá): bên bán yếu dần.',
        'Nến phá vỡ thân dài, đóng cửa xa kháng cự: phá vỡ chất lượng.',
        'Giá hồi về vùng cũ nhưng <b>không đóng cửa lại bên trong</b>, xuất hiện pin bar từ chối giảm: vùng đã đổi vai thành hỗ trợ.',
        'Vào mua khi pin bar đóng cửa (107.0), SL dưới vùng (105.4), TP 111: R:R ≈ 1:2.5.'
      ],
      note: '<p>Vào ở retest cho SL ngắn hơn nhiều so với vào ngay khi phá vỡ, nên cùng một mục tiêu sẽ có R:R tốt hơn.</p>'
    },
    {
      title: 'Phá vỡ giả tại kháng cự: cơ hội bán',
      desc: 'Râu vượt kháng cự, đóng lại bên trong, sau đó giá sập.',
      chart: {
        seed: 12, start: 100, height: 360,
        seq: [ { to: 105.5, n: 5, mark: 'R1' }, { to: 102, n: 4 }, { to: 105.6, n: 4, mark: 'R2' }, { to: 103.4, n: 2 }, { to: 105.2, n: 2 },
               { c: [105.2, 107.1, 104.9, 105.0], mark: 'F' }, { c: [105.0, 105.2, 103.6, 103.8], mark: 'CF' }, { to: 100.2, n: 6, mark: 'D' } ],
        ann: [
          { type: 'zone', x1: 'R1', x2: 'end', y1: 105.3, y2: 105.9, color: 'red', opacity: 0.12, label: 'Kháng cự', labelPos: 'left' },
          { type: 'box', x1: 'F', label: 'Phá vỡ giả', color: 'orange' },
          { type: 'box', x1: 'CF', label: 'Xác nhận', color: 'red', below: true },
          { type: 'trade', x1: 'CF+1', entry: 103.8, sl: 107.4, tp: 100.4, entryLabel: 'Sell' }
        ]
      },
      legend: [['orange', 'Râu quét thanh khoản trên kháng cự']],
      steps: [
        'Kháng cự 105.3 – 105.9 đã chặn giá 2 lần. Nhiều người đặt lệnh chờ mua phá vỡ phía trên, và người bán đặt SL cũng ở đó.',
        'Nến F vọt lên 107.1 (khớp toàn bộ các lệnh đó) nhưng <b>đóng cửa lại dưới kháng cự</b>: râu trên rất dài.',
        'Nến tiếp theo giảm mạnh, đóng dưới đáy nến F: xác nhận phá vỡ giả.',
        'Bán khi nến xác nhận đóng cửa, SL trên đỉnh râu (107.4), mục tiêu là đáy vùng đi ngang gần nhất.'
      ],
      note: '<p>Phá vỡ giả là "bẫy" của người mua đuổi. Người bị bẫy phải cắt lỗ (bán ra), góp thêm lực đẩy giá xuống.</p>'
    },
    {
      title: 'Đo mục tiêu bằng chiều cao vùng đi ngang',
      desc: 'Range 103 – 107 phá lên: mục tiêu tối thiểu 111.',
      chart: {
        seed: 5, start: 100, height: 370,
        seq: [ { to: 103.3, n: 3 }, { to: 107, n: 3, mark: 'H1' }, { to: 103.2, n: 3, mark: 'L1' }, { to: 106.8, n: 3, mark: 'H2' }, { to: 103.4, n: 3, mark: 'L2' },
               { to: 106.4, n: 3 }, { big: 2.4, mark: 'BO' }, { to: 109.6, n: 2 }, { to: 108.6, n: 2 }, { to: 111.2, n: 3, mark: 'T' } ],
        ann: [
          { type: 'zone', x1: 'H1-1', x2: 'BO-1', y1: 103, y2: 107, color: 'blue', opacity: 0.1, label: 'Range: cao 4 điểm', labelPos: 'mid', labelInside: true },
          { type: 'arrow', x1: 'L2+1', y1: 103, x2: 'L2+1', y2: 107, color: 'blue', label: 'h = 4', dx: 22, dy: 40 },
          { type: 'arrow', x1: 'BO+1', y1: 107, x2: 'BO+1', y2: 111, color: 'green', label: '+4', dx: -16, dy: -30 },
          { type: 'line', x1: 'BO', y: 111, color: 'green', label: 'Mục tiêu 107 + 4 = 111' },
          { type: 'box', x1: 'BO', label: 'Phá vỡ', color: 'green', below: true }
        ]
      },
      legend: [['blue', 'Chiều cao vùng đi ngang'], ['green', 'Phép chiếu mục tiêu']],
      steps: [
        'Xác định biên trên 107 và biên dưới 103 của vùng đi ngang: chiều cao h = 4.',
        'Giá đóng cửa vượt 107 bằng nến thân lớn.',
        'Mục tiêu tối thiểu = 107 + 4 = <b>111</b>. Giá thực tế đạt 111.2.',
        'Có thể chốt phần lớn vị thế tại mục tiêu, giữ phần nhỏ nếu cấu trúc tăng vẫn còn.'
      ]
    },
    {
      title: 'Phá vỡ thất bại sau retest: thoát lệnh sớm',
      desc: 'Khi giá đóng cửa quay lại trong vùng cũ, ý tưởng đã sai.',
      chart: {
        seed: 44, start: 100, height: 350,
        seq: [ { to: 104.8, n: 4, mark: 'R1' }, { to: 102, n: 3 }, { to: 104.9, n: 3, mark: 'R2' }, { to: 103.8, n: 2 },
               { c: [103.8, 105.8, 103.7, 105.5], mark: 'BO' }, { to: 105.3, n: 2, mark: 'RT' }, { c: [105.3, 105.4, 103.5, 103.7], mark: 'X' }, { to: 100.8, n: 5 } ],
        ann: [
          { type: 'line', x1: 'R1', y: 105, color: 'navy', label: 'Kháng cự 105', labelPos: 'left' },
          { type: 'box', x1: 'BO', label: 'Phá vỡ', color: 'green' },
          { type: 'box', x1: 'X', label: 'Đóng lại dưới 105 → thoát', color: 'red', below: true },
          { type: 'trade', x1: 'BO+1', x2: 'X', entry: 105.4, sl: 103.3, tp: 109.5, entryLabel: 'Buy' }
        ]
      },
      legend: [['red', 'Tín hiệu vô hiệu hóa']],
      steps: [
        'Phá vỡ trông ổn: nến tăng đóng trên 105.',
        'Hai nến sau không đi xa được mà đi ngang sát mức phá vỡ: không có nhịp theo sau, dấu hiệu yếu.',
        'Nến X đóng cửa <b>quay lại dưới 105</b>: phá vỡ thất bại. Người mua theo phá vỡ bị kẹt.',
        'Thoát lệnh ngay khi nến X đóng cửa, không chờ chạm SL 103.3. Phần lỗ nhỏ hơn hẳn.'
      ],
      note: '<p>Điểm vô hiệu hóa của lệnh phá vỡ là <b>giá đóng cửa trở lại bên trong vùng</b>, không chỉ là mức SL.</p>'
    },
    {
      title: 'Phá vỡ đường xu hướng giảm và retest',
      desc: 'Tín hiệu sớm của đảo chiều, xác nhận bằng retest.',
      chart: {
        seed: 9, start: 108, height: 370,
        seq: [ { to: 113, n: 3, mark: 'P1' }, { to: 106, n: 4 }, { to: 109.6, n: 3, mark: 'P2' }, { to: 103, n: 5, mark: 'LOW' },
               { big: 4.6, mark: 'BO' }, { to: 106.8, n: 2, mark: 'RT' }, { to: 112, n: 5 } ],
        ann: [
          { type: 'seg', x1: 'P1', y1: 'P1.h', x2: 'P2', y2: 'P2.h', extendTo: 'RT+3', color: 'red', width: 2, label: 'Trendline giảm', dx: -120, dy: -46 },
          { type: 'point', at: 'P1.h', text: 'Đỉnh 1', color: 'red' }, { type: 'point', at: 'P2.h', text: 'Đỉnh 2', color: 'red' },
          { type: 'box', x1: 'BO', label: 'Phá trendline', color: 'green', below: true },
          { type: 'point', at: 'RT.l', text: 'Retest', color: 'blue' },
          { type: 'trade', x1: 'RT+1', entry: 107.2, sl: 105.2, tp: 112 }
        ]
      },
      legend: [['red', 'Đường xu hướng giảm'], ['blue', 'Retest đường xu hướng']],
      steps: [
        'Đường xu hướng giảm nối hai đỉnh thấp dần.',
        'Sau đáy LOW, nến tăng mạnh đóng cửa trên đường xu hướng: áp lực bán bị phá vỡ.',
        'Giá hồi về chạm lại đường xu hướng từ phía trên nhưng không đóng cửa xuống dưới: retest thành công.',
        'Vào mua sau retest, SL dưới đáy retest, mục tiêu đỉnh gần nhất phía trên.'
      ],
      note: '<p>Phá trendline mới chỉ là <b>tín hiệu sớm</b>. Đảo chiều chắc chắn hơn khi giá tạo thêm đáy cao hơn và phá đỉnh gần nhất.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'Theo Price Action, một cú phá vỡ kháng cự chỉ được tính là hợp lệ khi nào?',
      options: ['Khi râu nến chạm qua kháng cự', 'Khi giá đóng cửa vượt hẳn lên trên kháng cự, tốt nhất bằng nến thân lớn', 'Khi giá chạm kháng cự lần thứ ba', 'Khi có tin tức tốt'], answer: 1,
      explain: 'Chỉ giá đóng cửa mới tính. Râu nến vượt qua rồi rút về có thể là phá vỡ giả.' },
    { level: 1, q: 'Quan sát nến X tại kháng cự. Đây là gì?',
      chart: { seed: 21, start: 100, height: 300,
        seq: [ { to: 104.5, n: 4, mark: 'R1' }, { to: 101.8, n: 3 }, { to: 104.6, n: 3 }, { to: 103.6, n: 2 }, { c: [103.6, 106.4, 103.4, 104.0], mark: 'X' }, { to: 101.5, n: 3 } ],
        ann: [ { type: 'line', x1: 'R1', y: 104.8, color: 'red', label: 'Kháng cự', labelPos: 'left' }, { type: 'box', x1: 'X', label: 'X', color: 'navy' } ] },
      options: ['Phá vỡ hợp lệ, nên mua', 'Phá vỡ giả: râu vượt kháng cự nhưng đóng cửa lại bên dưới', 'Nến tiếp diễn tăng', 'Không có ý nghĩa gì'], answer: 1,
      explain: 'Nến X có râu trên dài vượt kháng cự nhưng giá đóng cửa vẫn dưới mức: người mua đuổi bị bẫy, sau đó giá giảm.' },
    { level: 1, q: '"Retest" sau phá vỡ là gì?',
      options: ['Giá quay lại kiểm tra mức vừa bị phá, mức này giờ đóng vai trò ngược lại', 'Mở lại lệnh vừa bị cắt lỗ', 'Kiểm tra lại chỉ báo RSI', 'Giá luôn quay về điểm xuất phát'], answer: 0,
      explain: 'Kháng cự bị phá lên thường trở thành hỗ trợ khi giá quay lại (và ngược lại).' },
    { level: 1, q: 'Kháng cự 106 đã bị phá lên. Khi giá quay về 106, mức này thường đóng vai trò gì?',
      chart: { seed: 3, start: 101, height: 300,
        seq: [ { to: 105.8, n: 4, mark: 'R' }, { to: 103.5, n: 3 }, { to: 105.7, n: 3 }, { big: 2.2, mark: 'BO' }, { to: 108.6, n: 2 }, { to: 106.4, n: 3, mark: 'Q' } ],
        ann: [ { type: 'line', x1: 'R', y: 106, color: 'navy', label: '106', labelPos: 'left' }, { type: 'point', at: 'Q.l', text: '?', color: 'navy' } ] },
      options: ['Vẫn là kháng cự', 'Hỗ trợ (đổi vai)', 'Không còn ý nghĩa', 'Mức chốt lời bắt buộc'], answer: 1,
      explain: 'Nguyên lý đổi vai: kháng cự bị phá trở thành hỗ trợ khi giá retest.' },

    { level: 2, q: 'Trên biểu đồ, điểm vào lệnh MUA "thận trọng" (R:R tốt nhất, SL ngắn nhất) là điểm nào?',
      chart: { seed: 31, start: 100, height: 320,
        seq: [ { to: 103, n: 3 }, { to: 105.8, n: 3, mark: 'R1' }, { to: 102.2, n: 3 }, { to: 105.9, n: 3 }, { to: 104.6, n: 2 }, { to: 105.3, n: 2 }, { big: 2.6, mark: 'A' }, { to: 106.3, n: 3, mark: 'B' }, { to: 110.5, n: 4, mark: 'C' } ],
        ann: [ { type: 'zone', x1: 'R1', x2: 'end', y1: 105.6, y2: 106.2, color: 'navy', opacity: 0.12 },
               { type: 'point', at: 'A.h', text: 'A', color: 'navy' }, { type: 'point', at: 'B.l', text: 'B', color: 'navy' }, { type: 'point', at: 'C.h', text: 'C', color: 'navy' } ] },
      options: ['A – ngay đỉnh nến phá vỡ', 'B – khi giá retest vùng kháng cự cũ', 'C – sau khi giá đã tăng xa', 'Không có điểm nào hợp lý'], answer: 1,
      explain: 'Retest (B) cho phép đặt SL ngay dưới vùng đổi vai, rủi ro nhỏ nhất. A có SL xa hơn, C là đuổi giá.' },
    { level: 2, q: 'Vùng đi ngang có biên dưới 50.0, biên trên 52.0. Giá phá lên và đóng cửa trên 52.0. Mục tiêu tối thiểu theo phép đo chiều cao là bao nhiêu?',
      chart: { seed: 15, start: 49, height: 300, decimals: 1,
        seq: [ { to: 50.2, n: 2 }, { to: 52, n: 3, mark: 'H' }, { to: 50.1, n: 3 }, { to: 51.9, n: 3 }, { to: 50.3, n: 3 }, { to: 51.7, n: 2 }, { big: 1.1, mark: 'BO' }, { to: 53.2, n: 2 } ],
        ann: [ { type: 'zone', x1: 'H-2', x2: 'BO-1', y1: 50, y2: 52, color: 'blue', opacity: 0.1, label: '50.0 – 52.0', labelPos: 'mid', labelInside: true }, { type: 'box', x1: 'BO', label: 'Phá vỡ', color: 'green', below: true } ] },
      options: ['52.5', '53.0', '54.0', '56.0'], answer: 2,
      explain: 'Chiều cao = 52.0 − 50.0 = 2.0. Mục tiêu = 52.0 + 2.0 = 54.0.' },
    { level: 2, q: 'Bạn bán theo phá vỡ giả ở nến F (râu lên tới 107.1). Đặt dừng lỗ ở đâu hợp lý nhất?',
      chart: { seed: 12, start: 100, height: 320,
        seq: [ { to: 105.5, n: 5, mark: 'R1' }, { to: 102, n: 4 }, { to: 105.6, n: 4 }, { to: 103.4, n: 2 }, { to: 105.2, n: 2 }, { c: [105.2, 107.1, 104.9, 105.0], mark: 'F' }, { c: [105.0, 105.2, 103.6, 103.8], mark: 'CF' } ],
        ann: [ { type: 'zone', x1: 'R1', x2: 'end', y1: 105.3, y2: 105.9, color: 'red', opacity: 0.12, label: 'Kháng cự', labelPos: 'left' }, { type: 'box', x1: 'F', label: 'F', color: 'orange' } ] },
      options: ['Ngay trên kháng cự 105.9', 'Phía trên đỉnh râu nến F (khoảng 107.3 – 107.5)', 'Dưới giá vào lệnh', 'Không cần dừng lỗ'], answer: 1,
      explain: 'Nếu giá vượt đỉnh râu phá vỡ giả, kịch bản "bẫy mua" bị vô hiệu. SL phải nằm trên đỉnh râu, không phải sát kháng cự (dễ bị quét lần nữa).' },
    { level: 2, q: 'Dấu hiệu nào KHÔNG phải đặc điểm của phá vỡ giả?',
      options: ['Râu nến dài phía vượt mức', 'Nến sau quay ngược và nuốt nến phá vỡ', 'Nến phá vỡ thân dài, đóng cửa xa mức và các nến sau tiếp tục đi xa', 'Giá đóng lại bên trong vùng cũ'], answer: 2,
      explain: 'Thân dài, đóng xa và có nhịp theo sau là đặc điểm của phá vỡ THẬT.' },
    { level: 2, q: 'Nến BO phá lên kháng cự như hình. Đánh giá chất lượng cú phá vỡ?',
      chart: { seed: 27, start: 100, height: 300,
        seq: [ { to: 104.8, n: 4, mark: 'R' }, { to: 102, n: 3 }, { to: 104.9, n: 3 }, { to: 104.3, n: 2 }, { c: [104.3, 106.6, 104.2, 105.1], mark: 'BO' } ],
        ann: [ { type: 'line', x1: 'R', y: 105, color: 'navy', label: 'Kháng cự 105', labelPos: 'left' }, { type: 'box', x1: 'BO', label: 'BO', color: 'navy' } ] },
      options: ['Rất mạnh, mua ngay', 'Yếu: đóng cửa chỉ nhỉnh hơn mức và râu trên dài, nên chờ xác nhận hoặc retest', 'Là phá vỡ xuống', 'Không thể đánh giá'], answer: 1,
      explain: 'Nến đóng cửa sát mức 105 với râu trên dài: bên bán vẫn mạnh trên kháng cự. Chưa đủ để vào lệnh tấn công.' },
    { level: 2, q: 'Giá vừa phá đường xu hướng giảm và hồi lại chạm đường này từ phía trên (điểm R). Ý nghĩa?',
      chart: { seed: 9, start: 108, height: 310,
        seq: [ { to: 113, n: 3, mark: 'P1' }, { to: 106, n: 4 }, { to: 109.6, n: 3, mark: 'P2' }, { to: 103, n: 5 }, { big: 4.6 }, { to: 106.8, n: 2, mark: 'R' } ],
        ann: [ { type: 'seg', x1: 'P1', y1: 'P1.h', x2: 'P2', y2: 'P2.h', extendTo: 'R+1', color: 'red', width: 2 }, { type: 'point', at: 'R.l', text: 'R', color: 'navy' } ] },
      options: ['Retest đường xu hướng: nếu giữ được, đây là tín hiệu mua sớm', 'Xu hướng giảm tiếp diễn chắc chắn', 'Nên bán khống ngay', 'Đường xu hướng đã mất ý nghĩa hoàn toàn'], answer: 0,
      explain: 'Đường xu hướng giảm bị phá thường được retest từ phía trên. Giữ được → tín hiệu đảo chiều sớm.' },

    { level: 3, q: 'Bạn đã mua khi giá phá lên 105. Nến X đóng cửa như hình. Hành động đúng?',
      chart: { seed: 44, start: 100, height: 310,
        seq: [ { to: 104.8, n: 4, mark: 'R1' }, { to: 102, n: 3 }, { to: 104.9, n: 3 }, { to: 103.8, n: 2 }, { c: [103.8, 105.8, 103.7, 105.5], mark: 'BO' }, { to: 105.3, n: 2 }, { c: [105.3, 105.4, 103.5, 103.7], mark: 'X' } ],
        ann: [ { type: 'line', x1: 'R1', y: 105, color: 'navy', label: '105', labelPos: 'left' }, { type: 'box', x1: 'X', label: 'X', color: 'red', below: true } ] },
      options: ['Mua thêm vì giá rẻ hơn', 'Giữ nguyên và chờ chạm dừng lỗ', 'Thoát lệnh: giá đóng cửa quay lại dưới mức phá vỡ, ý tưởng đã sai', 'Dời dừng lỗ xa hơn'], answer: 2,
      explain: 'Đóng cửa trở lại bên trong vùng là điểm vô hiệu hóa của lệnh phá vỡ. Thoát sớm giữ lỗ nhỏ.' },
    { level: 3, q: 'Xu hướng chính đang giảm mạnh. Giá phá lên một kháng cự nhỏ (nến BO). Nhận định nào hợp lý?',
      chart: { seed: 19, start: 120, height: 310,
        seq: [ { to: 114, n: 5 }, { to: 116, n: 2 }, { to: 110, n: 5 }, { to: 111.8, n: 2, mark: 'R' }, { to: 109.6, n: 2 }, { to: 111.5, n: 2 }, { big: 1.4, mark: 'BO' } ],
        ann: [ { type: 'line', x1: 'R', y: 112, color: 'navy', label: 'Kháng cự nhỏ', labelPos: 'left' }, { type: 'box', x1: 'BO', label: 'BO', color: 'navy', below: true } ] },
      options: ['Xác suất thành công cao vì phá vỡ nào cũng tốt', 'Phá vỡ ngược xu hướng lớn có xác suất thấp hơn; nhiều khả năng chỉ là nhịp hồi, cần thận trọng', 'Chắc chắn đảo chiều tăng', 'Nên mua với khối lượng lớn'], answer: 1,
      explain: 'Phá vỡ cùng chiều xu hướng lớn mới có xác suất cao. Ngược xu hướng thường chỉ là nhịp hồi trong downtrend.' },
    { level: 3, q: 'Lệnh mua: Entry 107.0, SL 105.4, TP 111.0. Tỉ lệ lợi nhuận/rủi ro (R:R) xấp xỉ bao nhiêu?',
      chart: { seed: 31, start: 100, height: 300,
        seq: [ { to: 103, n: 3 }, { to: 105.8, n: 3, mark: 'R1' }, { to: 102.2, n: 3 }, { to: 105.9, n: 3 }, { to: 104.6, n: 2 }, { to: 105.3, n: 2 }, { big: 2.6 }, { to: 106.3, n: 3 }, { c: [106.3, 107.2, 105.95, 107.0], mark: 'PB' }, { to: 107.5, n: 2 } ],
        ann: [ { type: 'trade', x1: 'PB+1', entry: 107.0, sl: 105.4, tp: 111.0 } ] },
      options: ['1 : 1', '1 : 1.5', '1 : 2.5', '1 : 4'], answer: 2,
      explain: 'Rủi ro = 107.0 − 105.4 = 1.6. Lợi nhuận = 111.0 − 107.0 = 4.0. R:R = 4.0 / 1.6 = 2.5.' },
    { level: 3, q: 'Đỉnh ngang (kháng cự) và các đáy cao dần như hình. Kịch bản có xác suất cao hơn?',
      chart: { seed: 8, start: 100, height: 310,
        seq: [ { to: 106, n: 4, mark: 'H1' }, { to: 101.5, n: 3, mark: 'L1' }, { to: 106, n: 3 }, { to: 103, n: 3, mark: 'L2' }, { to: 106, n: 2 }, { to: 104.4, n: 2, mark: 'L3' }, { to: 105.8, n: 2 } ],
        ann: [ { type: 'line', x1: 'H1', y: 106.2, color: 'red', label: 'Kháng cự ngang', labelPos: 'left' },
               { type: 'seg', x1: 'L1', y1: 'L1.l', x2: 'L3', y2: 'L3.l', extendTo: 'end', color: 'green', width: 2 } ] },
      options: ['Phá xuống, vì kháng cự quá mạnh', 'Phá lên: tam giác tăng, người mua trả giá cao dần còn người bán cạn dần ở cùng một mức', 'Đi ngang mãi mãi', 'Không có kịch bản nào'], answer: 1,
      explain: 'Đáy cao dần dồn vào kháng cự ngang (tam giác tăng) cho thấy cầu mạnh dần, phá lên có xác suất cao hơn.' },
    { level: 3, q: 'Vì sao nên tránh vào lệnh phá vỡ ngay trước giờ ra tin tức quan trọng?',
      options: ['Vì sàn đóng cửa', 'Vì tin tức thường tạo biến động hai chiều, quét cả hai phía, dễ tạo phá vỡ giả và trượt giá', 'Vì không có khối lượng', 'Vì Price Action không hoạt động trong ngày có tin'], answer: 1,
      explain: 'Biến động do tin quét lệnh hai phía, giãn spread, trượt giá: phá vỡ dễ thất bại.' }
  ]
});
