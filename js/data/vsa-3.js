/* ==========================================================
   VSA  |  Bài mới: Hấp thụ (Absorption) & Nỗ lực không kết quả (chèn sau bài 2)
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['vsa'] = window.TT_EXTRA['vsa'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const V = (x, text, color) => ({ type: 'vnote', x, text, color: color || 'navy' });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });

  /* ---------- Chuỗi giá dùng lại ---------- */
  const ABS_LOW = [ { to: 104.2, n: 6, vol: [1, 1.1, 1.2, 1.2, 1.3, 1.4] },
    { c: [104.2, 104.4, 102.9, 103.4], vol: 2.4, mark: 'A1' }, { c: [103.4, 103.9, 102.8, 103.6], vol: 2.7 },
    { c: [103.6, 103.8, 102.9, 103.7], vol: 2.5 }, { c: [103.7, 104.3, 103.1, 104.1], vol: 2.2, mark: 'A4' } ];
  const SETUP = [ { to: 105, n: 5, vol: 1.1 },
    { c: [105, 105.2, 103.8, 104.2], vol: 2.3, mark: 'A1' }, { c: [104.2, 104.6, 103.7, 104.4], vol: 2.6 },
    { c: [104.4, 104.9, 103.9, 104.6], vol: 2.3, mark: 'A3' }, { to: 106.6, n: 3, vol: [1.4, 1.6, 1.8], mark: 'SOS' },
    { to: 105.3, n: 2, vol: 0.7 }, { c: [105.3, 105.6, 104.8, 105.4], vol: 0.4, mark: 'T' } ];
  const PUSHES = [ { to: 110, n: 2, vol: 1 }, { to: 106, n: 3, vol: 1.0, mark: 'D1' }, { to: 107.5, n: 2, vol: 0.7 },
    { to: 104.5, n: 3, vol: 1.6, mark: 'D2' }, { to: 105.8, n: 2, vol: 0.7 }, { to: 103.9, n: 3, vol: 2.4, mark: 'D3' },
    { to: 105, n: 2, vol: 0.8 }, { to: 103.6, n: 2, vol: 2.9, mark: 'D4' } ];

  X.lessons.push({
    id: 'l9',
    after: 'l2',
    level: 2,
    duration: '35 phút',
    title: 'Hấp thụ (Absorption) & Nỗ lực không kết quả',
    summary: 'Hiểu cách dòng tiền lớn "nuốt" lượng cung hoặc cầu mà không để giá chạy, nhận diện nỗ lực không kết quả, kết quả không nỗ lực, và biến chúng thành kế hoạch giao dịch.',
    goals: 'Nhận diện được vùng hấp thụ ở đáy và ở đỉnh, phân biệt hấp thụ thành công với hấp thụ thất bại, và chỉ vào lệnh khi có xác nhận (Test hoặc nến sức mạnh).',
    theory: `
    <h2>1. Hấp thụ là gì?</h2>
    <p><b>Hấp thụ (Absorption)</b> là khi một bên có tiềm lực lớn dùng <b>lệnh giới hạn</b> (limit) để nhận hết lượng lệnh của bên kia, khiến giá <b>không đi tiếp</b> dù khối lượng rất lớn. Ví dụ ở đáy: đám đông bán tháo, nhưng dòng tiền chuyên nghiệp đặt lệnh mua chờ dày đặc, nhận hết lượng bán. Kết quả là volume cao nhưng giá đứng yên.</p>
    <p>Hấp thụ là phiên bản "chậm" của Stopping Volume: thay vì một cây nến, việc nhận hàng diễn ra qua <b>nhiều nến liên tiếp</b> trong một vùng giá hẹp.</p>

    <h2>2. Nỗ lực – Kết quả: bốn tổ hợp</h2>
    <div class="table-wrap"><table>
      <tr><th>Nỗ lực (volume)</th><th>Kết quả (spread / quãng đi)</th><th>Ý nghĩa</th></tr>
      <tr><td>Cao</td><td>Lớn, cùng hướng</td><td><b>Hài hòa</b>: chuyển động thật, có dòng tiền ủng hộ.</td></tr>
      <tr><td>Cao</td><td>Nhỏ, giá không đi</td><td><b>Nỗ lực không kết quả</b>: có lực cản, một bên đang hấp thụ bên kia.</td></tr>
      <tr><td>Thấp</td><td>Lớn</td><td><b>Kết quả không nỗ lực</b>: giá đi dễ vì không ai cản, nhưng thiếu người tham gia, khó bền.</td></tr>
      <tr><td>Thấp</td><td>Nhỏ</td><td>Thị trường nghỉ, thiếu quan tâm (No Demand / No Supply tùy bối cảnh).</td></tr>
    </table></div>

    <h2>3. Hấp thụ ở đáy và ở đỉnh</h2>
    <div class="def">
      <div>Hấp thụ cung (đáy)</div><div>Sau nhịp giảm, nhiều nến volume trên trung bình, spread hẹp, <b>đóng cửa ở giữa hoặc nửa trên</b>, đáy không thấp hơn được nữa. Cung đang bị dòng tiền lớn nhận hết. Tín hiệu <b>tích cực</b>.</div>
      <div>Hấp thụ cầu (đỉnh)</div><div>Sau nhịp tăng, nhiều nến tăng volume rất cao nhưng giá nhích rất ít, đóng cửa xa đỉnh nến. Người bán lớn đang "xả" vào lực mua của đám đông. Tín hiệu <b>tiêu cực</b>.</div>
    </div>

    <h2>4. Kết quả không nỗ lực</h2>
    <p>Giá đi được quãng dài nhưng volume <b>thấp dần</b>. Ở nhịp tăng, đó là dấu hiệu thiếu cầu thật: giá lên vì không có người bán chặn chứ không phải vì có người mua mạnh. Khi bên bán quay lại, nhịp tăng loại này thường sụp nhanh. Ngược lại, nhịp giảm volume thấp về hỗ trợ trong xu hướng tăng là dấu hiệu tốt (không có áp lực bán).</p>

    <h2>5. Hấp thụ thành công hay thất bại?</h2>
    <ul>
      <li><b>Thành công</b>: sau vùng hấp thụ, giá quay lại kiểm tra (Test) với <b>volume thấp</b>, hoặc bật ra bằng nến spread rộng, volume tăng, đóng gần đỉnh (Sign of Strength).</li>
      <li><b>Thất bại</b>: giá quay lại và <b>đóng cửa xuyên đáy vùng hấp thụ</b> bằng nến spread rộng, volume cao, đóng gần đáy. Lượng cung lớn hơn sức nhận của bên mua.</li>
    </ul>

    <div class="callout warn"><b class="c-title">Lưu ý</b> Hấp thụ chỉ cho biết <b>có người đang nhận hàng</b>, chưa cho biết <b>khi nào</b> giá chạy. Không mua ngay giữa vùng hấp thụ; hãy chờ Test hoặc nến sức mạnh.</div>

    <div class="summary-box"><b>Tóm tắt</b>: Volume cao + giá không đi = có lực cản. Ở đáy, lực cản đến từ người mua lớn (tích cực). Ở đỉnh, lực cản đến từ người bán lớn (tiêu cực). Volume thấp + giá đi xa = chuyển động thiếu người tham gia.</div>
  `,
    practice: `
    <h2>Quy trình đọc một vùng hấp thụ</h2>
    <ol class="steps">
      <li><b>Bối cảnh</b>: giá vừa có nhịp giảm (hoặc tăng) rõ và đang tới vùng hỗ trợ (kháng cự) quan trọng.</li>
      <li><b>Đếm nến</b>: từ 3 nến trở lên có volume trên trung bình, spread hẹp, giá gần như đi ngang.</li>
      <li><b>Xem vị trí đóng cửa</b>: ở đáy, đóng cửa giữa/trên nến là tốt; đóng sát đáy liên tục là cung vẫn mạnh.</li>
      <li><b>Chờ xác nhận</b>: Test volume thấp, hoặc nến bật ra spread rộng volume tăng.</li>
      <li><b>Lập lệnh</b>: entry trên đỉnh nến xác nhận, SL dưới đáy vùng hấp thụ hoặc đáy nến test, TP tại kháng cự kế tiếp.</li>
    </ol>

    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Vùng hấp thụ nằm tại hỗ trợ/kháng cự nhìn thấy rõ trên khung lớn.</li>
      <li>Ít nhất 3 nến volume trên trung bình nhưng giá không đi thêm được.</li>
      <li>Có Test volume thấp hoặc nến sức mạnh xác nhận.</li>
      <li>SL nằm ngoài vùng hấp thụ, R:R tối thiểu 1:2.</li>
      <li>Thoát lệnh nếu giá đóng cửa xuyên vùng hấp thụ bằng nến spread rộng, volume cao.</li>
    </ul>

    <div class="callout tip"><b class="c-title">Mẹo</b> So sánh các nhịp sóng liên tiếp: nếu mỗi nhịp giảm tốn <b>nhiều volume hơn</b> mà đi được <b>ít điểm hơn</b>, sức bán đang bị hấp thụ dần. Đây thường là dấu hiệu sớm của đáy.</div>
  `,
    examples: [
      {
        title: 'Hấp thụ cung tại hỗ trợ rồi Test thành công',
        desc: 'Bốn nến volume cao liên tiếp nhưng giá không giảm thêm.',
        chart: { seed: 41, start: 110, height: 400, volume: true, volAvg: true,
          seq: [ ...ABS_LOW, { to: 104.6, n: 2, vol: 1.2 }, { c: [104.6, 104.7, 103.3, 104.3], vol: 0.45, mark: 'T' }, { to: 108.5, n: 5, vol: 1.5 } ],
          ann: [ { type: 'zone', x1: 'A1', x2: 'A4', y1: 102.8, y2: 104.4, color: 'teal', opacity: 0.12, label: 'Vùng hấp thụ', labelPos: 'left', labelBelow: true },
            V('A1+1', 'Vol cao', 'teal'), B('T', 'Test', 'green', true), V('T', 'Thấp', 'green') ] },
        legend: [['teal', 'Hấp thụ cung'], ['green', 'Test xác nhận']],
        steps: [
          'Giá giảm về hỗ trợ, volume tăng dần: đám đông bán ra.',
          'Bốn nến liên tiếp có <b>volume cao gấp 2–2.7 lần</b> nhịp trước nhưng spread hẹp, đáy không thấp hơn 102.8, đóng cửa ở giữa nến.',
          'Ai đang mua toàn bộ lượng bán đó? Dòng tiền lớn dùng lệnh giới hạn: đây là <b>hấp thụ cung</b>.',
          'Giá nhích lên rồi quay về kiểm tra với <b>volume rất thấp</b>: không còn ai bán. Hấp thụ đã thành công, giá tăng.'
        ],
        note: '<p>Không mua ở nến A1. Lúc đó chưa biết vùng hấp thụ có giữ được hay không. Test volume thấp mới là xác nhận.</p>'
      },
      {
        title: 'Nỗ lực tăng không kết quả tại kháng cự',
        desc: 'Volume cao nhất nhịp tăng nhưng giá gần như không đi.',
        chart: { seed: 42, start: 100, height: 400, volume: true, volAvg: true,
          seq: [ { to: 106, n: 6, vol: 1.2, mark: 'H1' }, { to: 103, n: 3, vol: 0.8 }, { to: 105.6, n: 3, vol: 1.1 },
            { c: [105.6, 106.4, 105.5, 106.0], vol: 2.8, mark: 'E' }, { c: [106, 106.3, 105.6, 105.8], vol: 2.0 }, { to: 101.5, n: 5, vol: 1.6 } ],
          ann: [ { type: 'line', x1: 'H1', y: 106.3, color: 'red', label: 'Kháng cự', labelPos: 'left' },
            B('E', 'Nỗ lực lớn, kết quả nhỏ', 'orange'), V('E', 'Rất cao', 'orange') ] },
        legend: [['red', 'Kháng cự cũ'], ['orange', 'Cung ẩn chặn giá']],
        steps: [
          'Giá hồi lên kháng cự cũ quanh 106.',
          'Nến E có <b>volume cao nhất</b> đoạn này nhưng spread hẹp, đóng cửa xa đỉnh nến.',
          'Lực mua lớn bị một lượng cung lớn hơn nhận hết: <b>hấp thụ cầu</b> tại kháng cự.',
          'Nến sau tiếp tục volume cao, đóng thấp hơn: người bán thắng, giá giảm mạnh.'
        ],
        note: '<p>Đây là lúc người đang giữ lệnh mua nên chốt lời hoặc siết SL, không phải lúc mua đuổi.</p>'
      },
      {
        title: 'Kết quả không nỗ lực: nhịp tăng cạn volume',
        desc: 'Nhịp tăng thứ hai đi xa hơn nhưng volume giảm dần.',
        chart: { seed: 43, start: 102, height: 400, volume: true, volAvg: true,
          seq: [ { to: 100, n: 3, vol: 1.2, mark: 'L0' }, { to: 104, n: 4, vol: [1.5, 1.6, 1.7, 1.6], mark: 'U1' }, { to: 102, n: 3, vol: 0.8 },
            { to: 106, n: 5, vol: [0.8, 0.7, 0.6, 0.55, 0.5], mark: 'U2' }, { to: 101.5, n: 5, vol: 1.5 } ],
          ann: [ B('L0+1', 'Nỗ lực cao', 'green', true, 'U1'), B('U1+4', 'Vol cạn dần', 'orange', true, 'U2'), V('U2', 'Thấp', 'orange'), P('U2.h', 'Đỉnh yếu', 'red') ] },
        legend: [['green', 'Nhịp tăng có cầu thật'], ['orange', 'Nhịp tăng thiếu cầu']],
        steps: [
          'Nhịp tăng đầu tiên có volume cao, hài hòa với kết quả: cầu thật.',
          'Nhịp tăng thứ hai lên đỉnh mới nhưng volume <b>giảm dần từng nến</b>.',
          'Giá lên vì không có người bán chặn, không phải vì có người mua mạnh: <b>kết quả không nỗ lực</b>.',
          'Khi bên bán quay lại với volume tăng, giá rơi nhanh về dưới đáy nhịp hồi.'
        ],
        note: '<p>Một nhịp tăng cạn volume không phải tín hiệu bán ngay. Nó là cảnh báo: chờ thêm Upthrust hoặc No Demand để có điểm vào.</p>'
      },
      {
        title: 'Kế hoạch mua: Hấp thụ → Sign of Strength → Test',
        desc: 'Chuỗi ba bước đầy đủ trước khi vào lệnh.',
        chart: { seed: 44, start: 109, height: 420, volume: true, volAvg: true,
          seq: [ ...SETUP, { to: 110, n: 5, vol: 1.5 } ],
          ann: [ { type: 'zone', x1: 'A1', x2: 'A3', y1: 103.7, y2: 105.2, color: 'teal', opacity: 0.12, label: 'Hấp thụ', labelPos: 'left', labelBelow: true },
            B('SOS', 'SOS', 'green'), B('T', 'Test', 'green', true), V('A1+1', 'Cao', 'teal'), V('T', 'Rất thấp', 'green'),
            { type: 'trade', x1: 'T+1', x2: 'end', entry: 105.7, sl: 104.6, tp: 109.5 } ] },
        legend: [['teal', 'Vùng hấp thụ'], ['green', 'Xác nhận sức mạnh']],
        steps: [
          '<b>Hấp thụ</b>: ba nến volume cao, spread hẹp, đáy giữ quanh 103.7.',
          '<b>Sign of Strength (SOS)</b>: ba nến tăng, volume tăng dần, vượt lên trên vùng hấp thụ.',
          '<b>Test</b>: giá điều chỉnh nhẹ, nến test volume rất thấp, đóng gần đỉnh.',
          'Entry 105.7 (trên đỉnh nến test), SL 104.6 (dưới đáy test), TP 109.5. R:R ≈ 1:3.5.'
        ],
        note: '<p>Thiếu một trong ba bước thì giảm khối lượng lệnh hoặc bỏ qua.</p>'
      },
      {
        title: 'Các nhịp giảm tốn nhiều sức hơn mà đi ít hơn',
        desc: 'So sánh nỗ lực và kết quả của bốn nhịp giảm liên tiếp.',
        chart: { seed: 45, start: 111, height: 420, volume: true, volAvg: true,
          seq: [ ...PUSHES, { to: 107.5, n: 5, vol: 1.3 } ],
          ann: [ P('D1.l', '−4.0', 'red', 'below'), P('D2.l', '−3.0', 'red', 'below'), P('D3.l', '−1.9', 'orange', 'below'), P('D4.l', '−1.4', 'teal', 'below'),
            V('D2', '1.6×', 'red'), V('D3', '2.4×', 'orange'), V('D4', '2.9×', 'teal') ] },
        legend: [['red', 'Nhịp giảm còn hiệu quả'], ['teal', 'Sức bán bị hấp thụ']],
        steps: [
          'Nhịp giảm 1: volume bình thường, giá giảm 4 điểm.',
          'Nhịp 2 và 3: volume tăng lên 1.6× rồi 2.4×, nhưng quãng giảm chỉ còn 3.0 rồi 1.9 điểm.',
          'Nhịp 4: volume cao nhất (2.9×) mà chỉ giảm 1.4 điểm. Nỗ lực tăng, kết quả giảm: <b>sức bán đang bị hấp thụ</b>.',
          'Giá đảo chiều tăng. Người bán muộn ở nhịp 4 bị kẹt.'
        ],
        note: '<p>Đây là phiên bản VSA của "phân kỳ". Nó không cần chỉ báo nào, chỉ cần so sánh volume với quãng đi của giá.</p>'
      }
    ],
    exercises: [
      { level: 1, q: 'Hấp thụ (Absorption) trong VSA là gì?',
        options: ['Dòng tiền lớn dùng lệnh giới hạn nhận hết lệnh của bên kia, khiến volume cao nhưng giá không đi tiếp', 'Giá tăng mạnh với volume thấp', 'Thị trường đóng cửa vì nghỉ lễ', 'Nhà đầu tư nhỏ mua gom cổ phiếu'], answer: 0,
        explain: 'Hấp thụ là khi một bên lớn nhận hết lượng lệnh của bên kia. Dấu vết để lại: volume cao, spread hẹp, giá đứng yên.' },
      { level: 1, q: '"Nỗ lực không kết quả" được nhận diện bằng tổ hợp nào?',
        options: ['Volume thấp, spread rộng', 'Volume cao, spread hẹp hoặc giá không đi thêm', 'Volume thấp, spread hẹp', 'Volume cao, spread rộng cùng hướng xu hướng'], answer: 1,
        explain: 'Nỗ lực (volume) lớn nhưng kết quả (quãng đi của giá) nhỏ: có lực cản đang chặn giá.' },
      { level: 1, q: 'Quan sát vùng được đánh dấu tại hỗ trợ. Đây là hiện tượng gì?',
        chart: { seed: 51, start: 110, height: 320, volume: true, volAvg: true,
          seq: [ ...ABS_LOW, { to: 106, n: 4, vol: 1.3 } ],
          ann: [ { type: 'zone', x1: 'A1', x2: 'A4', y1: 102.8, y2: 104.4, color: 'navy', opacity: 0.1, label: '?', labelPos: 'left' } ] },
        options: ['Phá vỡ hỗ trợ, nên bán', 'Hấp thụ cung: volume cao, spread hẹp, giá không giảm thêm', 'No Demand', 'Buying Climax'], answer: 1,
        explain: 'Bốn nến volume cao liên tiếp nhưng đáy không thấp hơn, đóng cửa ở giữa nến: lượng bán đang bị dòng tiền lớn nhận hết.' },
      { level: 1, q: 'Nến X tại kháng cự có volume cao nhất đoạn tăng. Kết luận nào hợp lý?',
        chart: { seed: 52, start: 100, height: 320, volume: true, volAvg: true,
          seq: [ { to: 106, n: 6, vol: 1.2, mark: 'H1' }, { to: 103, n: 3, vol: 0.8 }, { to: 105.6, n: 3, vol: 1.1 },
            { c: [105.6, 106.4, 105.5, 105.95], vol: 2.8, mark: 'X' } ],
          ann: [ { type: 'line', x1: 'H1', y: 106.3, color: 'red', label: 'Kháng cự', labelPos: 'left' }, B('X', 'X', 'navy'), V('X', 'Rất cao', 'navy') ] },
        options: ['Cầu mạnh, sắp phá kháng cự', 'Nỗ lực tăng không kết quả: cung ẩn đang chặn tại kháng cự', 'No Supply, nên mua', 'Selling Climax'], answer: 1,
        explain: 'Volume rất cao nhưng spread hẹp, đóng xa đỉnh: lực mua bị một lượng bán lớn nhận hết tại kháng cự.' },
      { level: 2, q: 'Nhịp tăng thứ hai (được đánh dấu) lên đỉnh mới nhưng volume giảm dần. Ý nghĩa?',
        chart: { seed: 53, start: 102, height: 320, volume: true, volAvg: true,
          seq: [ { to: 100, n: 3, vol: 1.2 }, { to: 104, n: 4, vol: [1.5, 1.6, 1.7, 1.6], mark: 'U1' }, { to: 102, n: 3, vol: 0.8 },
            { to: 106, n: 5, vol: [0.8, 0.7, 0.6, 0.55, 0.5], mark: 'U2' } ],
          ann: [ B('U1+4', '?', 'navy', true, 'U2') ] },
        options: ['Xu hướng tăng đang mạnh lên', 'Kết quả không nỗ lực: thiếu cầu thật, nhịp tăng dễ thất bại', 'Hấp thụ cung, nên mua thêm', 'Không có ý nghĩa'], answer: 1,
        explain: 'Giá lên vì không ai chặn chứ không phải vì người mua mạnh. Đây là cảnh báo yếu, cần chờ tín hiệu bán xác nhận.' },
      { level: 2, q: 'Trong xu hướng tăng, nhịp điều chỉnh về hỗ trợ có volume thấp dần, spread hẹp. Đây là gì?',
        options: ['Áp lực bán lớn, xu hướng sắp đảo', 'Kết quả không nỗ lực theo hướng giảm: không có áp lực bán thật, tín hiệu tích cực', 'Buying Climax', 'Upthrust'], answer: 1,
        explain: 'Giá giảm nhẹ vì thiếu người mua tạm thời, không phải vì có người bán mạnh. Đây là bối cảnh để tìm No Supply hoặc Test.' },
      { level: 2, q: 'Sau vùng hấp thụ, nến T có volume rất thấp, đóng gần đỉnh. Nên làm gì?',
        chart: { seed: 54, start: 109, height: 320, volume: true, volAvg: true,
          seq: SETUP,
          ann: [ { type: 'zone', x1: 'A1', x2: 'A3', y1: 103.7, y2: 105.2, color: 'teal', opacity: 0.12 }, B('T', 'T', 'navy', true), V('T', 'Thấp', 'navy') ] },
        options: ['Bán ngay vì giá đang giảm', 'Đặt lệnh mua trên đỉnh nến T, SL dưới đáy nến T', 'Chờ giá xuyên đáy vùng hấp thụ rồi mới mua', 'Không giao dịch vì volume thấp là xấu'], answer: 1,
        explain: 'Hấp thụ → SOS → Test volume thấp là chuỗi xác nhận đầy đủ. Entry trên đỉnh nến test để chắc chắn giá đã bật lên.' },
      { level: 2, q: 'Bốn nhịp giảm liên tiếp: volume 1.0× → 1.6× → 2.4× → 2.9×, quãng giảm 4.0 → 3.0 → 1.9 → 1.4. Đánh giá?',
        chart: { seed: 55, start: 111, height: 320, volume: true, volAvg: true, seq: PUSHES,
          ann: [ P('D1.l', '1', 'navy', 'below'), P('D2.l', '2', 'navy', 'below'), P('D3.l', '3', 'navy', 'below'), P('D4.l', '4', 'navy', 'below') ] },
        options: ['Phe bán ngày càng mạnh, tiếp tục bán', 'Nỗ lực tăng nhưng kết quả giảm: sức bán đang bị hấp thụ, khả năng tạo đáy', 'Xu hướng giảm hài hòa', 'Không thể kết luận'], answer: 1,
        explain: 'Nỗ lực và kết quả đi ngược nhau. Bên bán tốn nhiều sức hơn mà đẩy giá được ít hơn: có người lớn đang nhận hàng.' },
      { level: 2, q: 'Sau vùng hấp thụ, nến X đóng cửa xuyên đáy vùng với spread rộng, volume cao, đóng gần đáy. Kết luận?',
        chart: { seed: 56, start: 110, height: 320, volume: true, volAvg: true,
          seq: [ ...ABS_LOW, { to: 104.8, n: 2, vol: 1.0 }, { to: 103.6, n: 2, vol: 1.2 }, { big: -2.6, vol: 3, mark: 'X' }, { to: 99.5, n: 3, vol: 1.6 } ],
          ann: [ { type: 'zone', x1: 'A1', x2: 'A4', y1: 102.8, y2: 104.4, color: 'teal', opacity: 0.12 }, B('X', 'X', 'navy', true), V('X', 'Cao', 'navy') ] },
        options: ['Shakeout, mua ngay', 'Hấp thụ thất bại: lượng cung lớn hơn sức nhận, thoát lệnh mua', 'Test thành công', 'No Supply'], answer: 1,
        explain: 'Hấp thụ thành công phải giữ được đáy vùng. Đóng cửa xuyên đáy bằng nến spread rộng, đóng thấp nghĩa là bên bán thắng.' },
      { level: 2, q: 'Vì sao dòng tiền lớn thường hấp thụ bằng lệnh giới hạn (limit) thay vì lệnh thị trường?',
        options: ['Vì lệnh limit miễn phí', 'Để mua được khối lượng lớn mà không đẩy giá lên, nhận hàng ở mức giá họ muốn', 'Vì sàn bắt buộc', 'Để giá tăng nhanh hơn'], answer: 1,
        explain: 'Lệnh thị trường khối lượng lớn sẽ tự đẩy giá đi. Lệnh limit cho phép "đứng chờ" và nhận hết lượng bán ở một vùng giá.' },
      { level: 3, q: 'Trong xu hướng tăng, nhịp điều chỉnh có volume cao nhưng giá giảm rất ít rồi tăng tiếp. Cách hiểu đúng?',
        chart: { seed: 57, start: 100, height: 320, volume: true, volAvg: true,
          seq: [ { to: 105, n: 6, vol: 1.3 }, { c: [105, 105.2, 104.3, 104.7], vol: 2.2, mark: 'P1' }, { c: [104.7, 104.9, 104.2, 104.6], vol: 2.4 },
            { c: [104.6, 105.0, 104.3, 104.9], vol: 2.0, mark: 'P3' }, { to: 109, n: 5, vol: 1.6 } ],
          ann: [ B('P1', 'Điều chỉnh', 'navy', true, 'P3') ] },
        options: ['Phân phối, sắp đảo chiều giảm', 'Lượng chốt lời bị người mua mới hấp thụ: xu hướng tăng vẫn khỏe', 'No Demand', 'Upthrust'], answer: 1,
        explain: 'Volume cao nhưng giá không giảm được: lượng bán (chốt lời) có người nhận hết. Đây là hấp thụ trong xu hướng tăng.' },
      { level: 3, q: 'Kế hoạch: Entry 105.7, SL 104.6, TP 109.5. R:R xấp xỉ?',
        options: ['1:1.5', '1:2.5', '1:3.5', '1:5'], answer: 2,
        explain: 'Rủi ro 1.1 điểm, lợi nhuận 3.8 điểm. 3.8 / 1.1 ≈ 3.45, xấp xỉ 1:3.5.' },
      { level: 3, q: 'Điểm nào là điểm vào lệnh MUA hợp lý nhất theo VSA?',
        chart: { seed: 58, start: 109, height: 340, volume: true, volAvg: true,
          seq: [ ...SETUP, { to: 109, n: 4, vol: 1.5, mark: 'Z' } ],
          ann: [ P('A1.l', 'A', 'navy', 'below'), P('SOS.h', 'B', 'navy'), P('T.l', 'C', 'navy', 'below'), P('Z.h', 'D', 'navy') ] },
        options: ['A: nến đầu tiên của vùng hấp thụ', 'B: đỉnh nến Sign of Strength', 'C: nến Test volume thấp sau SOS', 'D: sau khi giá đã tăng mạnh'], answer: 2,
        explain: 'A chưa có xác nhận. B mua đuổi, SL xa. D quá muộn. C có đủ chuỗi Hấp thụ → SOS → Test, SL ngắn ngay dưới đáy test.' },
      { level: 3, q: 'Tại hỗ trợ có hai nến volume cao. Nến A spread rộng, đóng sát đáy. Nến B spread hẹp, đóng ở giữa. Nến nào cho thấy hấp thụ?',
        chart: { seed: 59, start: 108, height: 320, volume: true, volAvg: true,
          seq: [ { to: 104, n: 4, vol: 1.1 }, { c: [104, 104.2, 101.8, 101.9], vol: 2.6, mark: 'A' }, { to: 103, n: 3, vol: 0.9 },
            { c: [102.6, 102.9, 101.9, 102.4], vol: 2.6, mark: 'B' }, { to: 104, n: 3, vol: 1.1 } ],
          ann: [ B('A', 'A', 'navy', true), B('B', 'B', 'navy', true) ] },
        options: ['Nến A', 'Nến B', 'Cả hai', 'Không nến nào'], answer: 1,
        explain: 'Nến A là áp lực bán còn hiệu quả (giá giảm mạnh, đóng sát đáy). Nến B cùng volume nhưng giá không giảm được và đóng giữa: lượng bán bị nhận hết.' },
      { level: 3, q: 'Xu hướng tăng đã kéo dài. Gần đây liên tục có nến tăng volume rất cao nhưng giá chỉ nhích rất ít, đóng xa đỉnh. Hành động hợp lý?',
        options: ['Mua thêm vì volume cao là tốt', 'Không mua mới, siết SL lệnh đang giữ, chờ tín hiệu yếu kém xác nhận (Upthrust, No Demand)', 'Bán khống ngay toàn bộ', 'Bỏ qua volume, chỉ nhìn giá'], answer: 1,
        explain: 'Đây là hấp thụ cầu ở đỉnh: người bán lớn đang xả vào lực mua. Chưa phải tín hiệu bán, nhưng là lúc phòng thủ.' }
    ]
  });
})();
