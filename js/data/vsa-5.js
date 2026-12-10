/* ==========================================================
   VSA  |  Bài mới: Case study trọn vẹn – đọc một chu kỳ VSA từ đáy đến đỉnh
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['vsa'] = window.TT_EXTRA['vsa'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const V = (x, text, color) => ({ type: 'vnote', x, text, color: color || 'navy' });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });

  /* ---------- Bốn giai đoạn của một chu kỳ ---------- */
  const P1 = [ { to: 104, n: 6, vol: 1.2 }, { c: [104, 104.3, 100.8, 102.2], vol: 3.2, mark: 'SC' }, { to: 105.5, n: 3, vol: 1.4, mark: 'AR' },
    { to: 102.5, n: 3, vol: 0.9 }, { c: [102.5, 102.8, 101.4, 102.6], vol: 0.4, mark: 'T' } ];
  const P2 = [ { to: 107, n: 3, vol: [1.6, 1.8, 2.0], mark: 'SOS' }, { to: 105.8, n: 2, vol: 0.6 }, { c: [105.8, 106.0, 105.4, 105.7], vol: 0.35, mark: 'NS' },
    { to: 112, n: 6, vol: 1.5 } ];
  const P3 = [ { c: [112, 114.5, 111.9, 113.0], vol: 3.3, mark: 'BC' }, { to: 110.5, n: 3, vol: 1.3 }, { to: 112.8, n: 2, vol: 1.0 },
    { c: [112.8, 114.6, 112.4, 112.6], vol: 2.6, mark: 'UT' } ];
  const P4 = [ { to: 110.5, n: 3, vol: 1.4 }, { c: [110.5, 111.6, 110.4, 111.4], vol: 0.4, mark: 'ND' }, { to: 104, n: 6, vol: 1.6 } ];
  const CYCLE = [ ...P1, ...P2, ...P3, ...P4 ];

  X.lessons.push({
    id: 'l11',
    level: 3,
    duration: '45 phút',
    title: 'Case study trọn vẹn: đọc một chu kỳ VSA từ đáy đến đỉnh',
    summary: 'Ghép toàn bộ tín hiệu đã học thành một câu chuyện liên tục: tích lũy, tăng giá, phân phối, giảm giá. Biết mình đang ở đâu trong chu kỳ và nên làm gì với vị thế ở từng giai đoạn.',
    goals: 'Đọc một biểu đồ từ trái sang phải theo đúng trình tự VSA, gọi tên từng tín hiệu theo bối cảnh, lập kế hoạch vào lệnh, gia tăng vị thế, thoát lệnh và đảo chiều vị thế trong cả chu kỳ.',
    theory: `
    <h2>1. Bốn giai đoạn của một chu kỳ</h2>
    <div class="table-wrap"><table>
      <tr><th>Giai đoạn</th><th>Dòng tiền lớn làm gì</th><th>Tín hiệu VSA đặc trưng</th></tr>
      <tr><td><b>1. Tích lũy</b> (đáy)</td><td>Nhận hàng từ đám đông hoảng loạn</td><td>Selling Climax, Stopping Volume, hấp thụ, Shakeout, Test</td></tr>
      <tr><td><b>2. Tăng giá</b></td><td>Đẩy giá, giữ hàng</td><td>Sign of Strength, No Supply, Test, nhịp tăng hài hòa</td></tr>
      <tr><td><b>3. Phân phối</b> (đỉnh)</td><td>Bán hàng cho đám đông hào hứng</td><td>Buying Climax, Upthrust, nỗ lực tăng không kết quả</td></tr>
      <tr><td><b>4. Giảm giá</b></td><td>Đã bán xong, không đỡ giá</td><td>No Demand, Sign of Weakness, nhịp hồi volume thấp</td></tr>
    </table></div>

    <h2>2. Đọc biểu đồ từ trái sang phải</h2>
    <p>Đừng nhìn nến cuối cùng trước. Hãy bắt đầu từ bên trái và kể lại câu chuyện: <b>nến nào có volume bất thường đầu tiên?</b> Đó thường là dấu vết đầu tiên của dòng tiền lớn. Mọi tín hiệu sau đó được hiểu dựa trên tín hiệu này.</p>
    <ol class="steps">
      <li>Tìm nến <b>volume cực đại</b> gần nhất: Climax hay Stopping Volume? Ở đáy hay đỉnh?</li>
      <li>Xác định <b>bối cảnh nền</b>: mạnh (sau dấu vết mua) hay yếu (sau dấu vết bán).</li>
      <li>Tìm <b>tín hiệu xác nhận</b> cùng chiều bối cảnh: Test, No Supply (nền mạnh) hoặc Upthrust, No Demand (nền yếu).</li>
      <li>Bỏ qua tín hiệu <b>ngược chiều bối cảnh</b>, trừ khi có dấu vết volume cực đại mới làm đổi bối cảnh.</li>
    </ol>

    <h2>3. Quản lý vị thế xuyên suốt chu kỳ</h2>
    <div class="def">
      <div>Vào lệnh</div><div>Ở Test hoặc No Supply đầu tiên sau dấu vết mua ở đáy.</div>
      <div>Gia tăng</div><div>Ở các No Supply / Test tiếp theo trong xu hướng tăng, mỗi lần dời SL lệnh cũ lên dưới đáy gần nhất.</div>
      <div>Thoát lệnh</div><div>Khi xuất hiện Buying Climax hoặc Upthrust volume cao: chốt phần lớn, siết SL phần còn lại.</div>
      <div>Đảo vị thế</div><div>Chỉ bán khống khi đã có <b>cả</b> dấu vết bán (BC/UT) <b>và</b> xác nhận (No Demand trong nhịp hồi).</div>
    </div>

    <div class="callout warn"><b class="c-title">Sai lầm hay gặp</b> Bán khống ngay tại Buying Climax. Climax chỉ cho biết dòng tiền lớn bắt đầu bán, giá vẫn có thể dao động ở đỉnh khá lâu. Hãy chờ Upthrust và No Demand.</div>

    <div class="summary-box"><b>Tóm tắt</b>: Volume cực đại cho biết bối cảnh. Tín hiệu nhỏ cùng chiều bối cảnh cho điểm vào. Tín hiệu ngược bối cảnh là nhiễu, cho tới khi xuất hiện volume cực đại mới.</div>
  `,
    practice: `
    <h2>Mẫu nhật ký phân tích một chu kỳ</h2>
    <div class="table-wrap"><table>
      <tr><th>Mục</th><th>Ghi chép</th></tr>
      <tr><td>Dấu vết volume cực đại</td><td>Loại tín hiệu, vị trí (đáy/đỉnh), mức giá</td></tr>
      <tr><td>Bối cảnh nền</td><td>Mạnh / Yếu / Trung tính, kể từ nến nào</td></tr>
      <tr><td>Tín hiệu xác nhận</td><td>Test, No Supply, Upthrust, No Demand... và volume so với trung bình</td></tr>
      <tr><td>Kế hoạch</td><td>Entry, SL, TP, R:R, khối lượng theo 1% rủi ro</td></tr>
      <tr><td>Điều kiện hủy</td><td>Tín hiệu nào sẽ làm ý tưởng sai (ví dụ: đóng cửa dưới đáy Test với volume cao)</td></tr>
    </table></div>

    <h3>Checklist cuối mỗi phiên</h3>
    <ul class="checklist">
      <li>Mình đang ở giai đoạn nào trong chu kỳ? Có tín hiệu nào làm thay đổi giai đoạn không?</li>
      <li>Vị thế đang giữ còn cùng chiều bối cảnh không?</li>
      <li>SL đã được dời theo cấu trúc mới chưa?</li>
      <li>Có xuất hiện volume cực đại mới không? Nếu có, đánh giá lại toàn bộ.</li>
    </ul>
    <div class="callout tip"><b class="c-title">Mẹo</b> In biểu đồ ra hoặc chụp lại, rồi tự đánh dấu từng tín hiệu bằng tay trước khi xem phần giải thích. Đây là cách luyện mắt VSA nhanh nhất.</div>
  `,
    examples: [
      {
        title: 'Toàn cảnh một chu kỳ VSA',
        desc: 'Từ Selling Climax ở đáy đến No Demand ở đầu xu hướng giảm.',
        chart: { seed: 81, start: 112, height: 460, volume: true, volAvg: true, seq: CYCLE,
          ann: [ { type: 'vband', x1: 'SC', x2: 'T', label: 'Tích lũy', color: 'teal' }, { type: 'vband', x1: 'BC', x2: 'UT', label: 'Phân phối', color: 'red' },
            B('SC', 'SC', 'teal', true), B('T', 'Test', 'green', true), B('SOS', 'SOS', 'green'), B('NS', 'NS', 'green', true),
            B('BC', 'BC', 'red'), B('UT', 'UT', 'red'), B('ND', 'ND', 'orange'), V('SC', 'Cực đại', 'teal'), V('BC', 'Cực đại', 'red') ] },
        legend: [['teal', 'Dấu vết mua'], ['green', 'Xác nhận sức mạnh'], ['red', 'Dấu vết bán'], ['orange', 'Xác nhận yếu kém']],
        steps: [
          '<b>Tích lũy</b>: Selling Climax (volume cực đại) → nhịp hồi tự động → Test volume rất thấp.',
          '<b>Tăng giá</b>: Sign of Strength volume tăng dần, sau đó No Supply trong nhịp điều chỉnh.',
          '<b>Phân phối</b>: Buying Climax (volume cực đại mới, đóng giữa nến) → Upthrust volume cao.',
          '<b>Giảm giá</b>: No Demand trong nhịp hồi xác nhận bối cảnh yếu, giá giảm mạnh.'
        ],
        note: '<p>Hai nến volume cực đại (SC và BC) là hai "cột mốc" chia biểu đồ thành bối cảnh mạnh và bối cảnh yếu.</p>'
      },
      {
        title: 'Giai đoạn 1: Tích lũy và lệnh mua đầu tiên',
        desc: 'Selling Climax, nhịp hồi tự động và Test.',
        chart: { seed: 81, start: 112, height: 400, volume: true, volAvg: true,
          seq: [ ...P1, { to: 107, n: 4, vol: [1.6, 1.8, 2.0, 1.8] } ],
          ann: [ B('SC', 'Selling Climax', 'teal', true), P('AR.h', 'Hồi tự động', 'gray'), B('T', 'Test', 'green', true), V('SC', 'Cực đại', 'teal'), V('T', 'Rất thấp', 'green'),
            { type: 'trade', x1: 'T+1', x2: 'end', entry: 103, sl: 101.2, tp: 107 } ] },
        legend: [['teal', 'Dấu vết mua'], ['green', 'Xác nhận']],
        steps: [
          'Selling Climax: spread rộng, volume cực đại, đóng cửa xa đáy. Dòng tiền lớn nhận hàng bán tháo.',
          'Nhịp hồi tự động lên 105.5 cho biết biên trên của vùng tích lũy.',
          'Giá quay về vùng climax, nến Test có volume rất thấp: không còn người bán.',
          'Entry 103 (trên đỉnh Test), SL 101.2 (dưới đáy Test), TP 107 gần đỉnh nhịp hồi. R:R ≈ 1:2.2.'
        ]
      },
      {
        title: 'Giai đoạn 2: Gia tăng vị thế ở No Supply',
        desc: 'Xu hướng tăng hài hòa cho thêm điểm vào an toàn.',
        chart: { seed: 82, start: 102, height: 400, volume: true, volAvg: true,
          seq: [ { to: 103, n: 2, vol: 0.8 }, ...P2 ],
          ann: [ B('SOS', 'SOS', 'green'), B('NS', 'No Supply', 'green', true), V('NS', 'Rất thấp', 'green'),
            { type: 'trade', x1: 'NS+1', x2: 'end', entry: 106.2, sl: 105.2, tp: 111.5 } ] },
        legend: [['green', 'Tín hiệu mua tiếp diễn']],
        steps: [
          'Sign of Strength: ba nến tăng spread rộng, volume tăng dần, vượt biên trên vùng tích lũy.',
          'Nhịp điều chỉnh có volume thấp. Nến No Supply spread hẹp, volume rất thấp.',
          'Mở lệnh thứ hai trên đỉnh nến No Supply, SL dưới đáy nhịp điều chỉnh.',
          'Dời SL của lệnh thứ nhất lên cùng mức 105.2: lệnh 1 giờ đã khóa lời.'
        ]
      },
      {
        title: 'Giai đoạn 3: Phân phối và thoát lệnh mua',
        desc: 'Buying Climax và Upthrust báo hiệu dòng tiền lớn đang bán.',
        chart: { seed: 83, start: 106, height: 400, volume: true, volAvg: true,
          seq: [ { to: 112, n: 5, vol: 1.5 }, ...P3, { to: 109, n: 3, vol: 1.5 } ],
          ann: [ B('BC', 'Buying Climax', 'red'), B('UT', 'Upthrust', 'red'), V('BC', 'Cực đại', 'red'), V('UT', 'Cao', 'red') ] },
        legend: [['red', 'Dấu vết bán']],
        steps: [
          'Buying Climax: spread rộng, volume cực đại, đóng cửa ở giữa nến. Dòng tiền lớn bán cho đám đông mua đuổi.',
          '<b>Hành động</b>: chốt phần lớn vị thế mua, siết SL phần còn lại dưới đáy gần nhất.',
          'Giá hồi lên, Upthrust vượt đỉnh BC rồi đóng cửa gần đáy với volume cao.',
          'Thoát nốt vị thế mua. Bối cảnh đã chuyển từ mạnh sang yếu.'
        ],
        note: '<p>Chưa bán khống ở BC. Chỉ chuyển sang tìm điểm bán khi đã có cả BC lẫn Upthrust.</p>'
      },
      {
        title: 'Giai đoạn 4: No Demand và lệnh bán',
        desc: 'Xác nhận bối cảnh yếu bằng nhịp hồi thiếu cầu.',
        chart: { seed: 84, start: 111, height: 400, volume: true, volAvg: true,
          seq: [ { to: 112.8, n: 3, vol: 1.1 }, { c: [112.8, 114.6, 112.4, 112.6], vol: 2.6, mark: 'UT' }, ...P4 ],
          ann: [ B('UT', 'Upthrust', 'red'), B('ND', 'No Demand', 'orange'), V('UT', 'Cao', 'red'), V('ND', 'Rất thấp', 'orange'),
            { type: 'trade', x1: 'ND+1', x2: 'end', entry: 110.2, sl: 111.9, tp: 104.5 } ] },
        legend: [['red', 'Dấu vết bán'], ['orange', 'Xác nhận yếu kém']],
        steps: [
          'Bối cảnh yếu sau Buying Climax và Upthrust.',
          'Nhịp hồi có nến tăng spread hẹp, <b>volume rất thấp</b>: No Demand. Không có ai muốn mua ở giá cao.',
          'Entry 110.2 (dưới đáy nến No Demand), SL 111.9 (trên đỉnh nến), TP 104.5.',
          'R:R ≈ 1:3.4. Giá giảm mạnh với volume tăng, xác nhận giai đoạn giảm giá.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Thứ tự đúng của bốn giai đoạn trong một chu kỳ thị trường là gì?',
        options: ['Tích lũy → Tăng giá → Phân phối → Giảm giá', 'Tăng giá → Tích lũy → Giảm giá → Phân phối', 'Phân phối → Tích lũy → Tăng giá → Giảm giá', 'Giảm giá → Tăng giá → Tích lũy → Phân phối'], answer: 0,
        explain: 'Dòng tiền lớn nhận hàng (tích lũy), đẩy giá (tăng giá), bán hàng (phân phối), rồi để giá rơi (giảm giá).' },
      { level: 1, q: 'Khi đọc một biểu đồ theo VSA, nên bắt đầu từ đâu?',
        options: ['Nến cuối cùng bên phải', 'Nến có volume cực đại gần nhất, đọc từ trái sang phải', 'Chỉ báo RSI', 'Tin tức trong ngày'], answer: 1,
        explain: 'Nến volume cực đại là dấu vết rõ nhất của dòng tiền lớn và quyết định bối cảnh cho mọi tín hiệu sau đó.' },
      { level: 1, q: 'Trên biểu đồ toàn chu kỳ, điểm nào là Selling Climax?',
        chart: { seed: 81, start: 112, height: 340, volume: true, volAvg: true, seq: CYCLE,
          ann: [ P('SC.l', 'A', 'navy', 'below'), P('NS.l', 'B', 'navy', 'below'), P('BC.h', 'C', 'navy'), P('ND.h', 'D', 'navy') ] },
        options: ['A', 'B', 'C', 'D'], answer: 0, fixed: true,
        explain: 'A là nến giảm spread rộng với volume cực đại sau nhịp giảm dài, đóng cửa xa đáy: Selling Climax.' },
      { level: 1, q: 'Trên cùng biểu đồ, điểm nào là Buying Climax?',
        chart: { seed: 81, start: 112, height: 340, volume: true, volAvg: true, seq: CYCLE,
          ann: [ P('T.l', 'A', 'navy', 'below'), P('SOS.h', 'B', 'navy'), P('BC.h', 'C', 'navy'), P('ND.h', 'D', 'navy') ] },
        options: ['A', 'B', 'C', 'D'], answer: 2, fixed: true,
        explain: 'C là nến tăng spread rộng, volume cực đại sau nhịp tăng dài, đóng ở giữa nến: dòng tiền lớn bán cho đám đông.' },
      { level: 2, q: 'Nến X có volume rất thấp trong nhịp điều chỉnh sau Sign of Strength. Nên làm gì với vị thế mua đang giữ?',
        chart: { seed: 82, start: 102, height: 320, volume: true, volAvg: true, seq: [ { to: 103, n: 2, vol: 0.8 }, ...P2.slice(0, 3) ],
          ann: [ B('SOS', 'SOS', 'green'), B('NS', 'X', 'navy', true), V('NS', '?', 'navy') ] },
        options: ['Đóng toàn bộ vì giá đang giảm', 'Giữ lệnh, có thể gia tăng trên đỉnh nến X và dời SL lệnh cũ lên', 'Bán khống', 'Không làm gì và bỏ SL'], answer: 1,
        explain: 'X là No Supply trong bối cảnh mạnh: điểm gia tăng vị thế an toàn. SL lệnh cũ dời lên dưới đáy nhịp điều chỉnh.' },
      { level: 2, q: 'Vừa xuất hiện Buying Climax khi đang giữ lệnh mua có lãi lớn. Hành động hợp lý nhất?',
        options: ['Mua thêm vì volume cao', 'Chốt phần lớn vị thế, siết SL phần còn lại', 'Bán khống ngay với khối lượng gấp đôi', 'Không làm gì'], answer: 1,
        explain: 'BC là dấu vết bán đầu tiên. Bảo vệ lợi nhuận trước, chưa vội đảo vị thế vì giá có thể còn dao động ở đỉnh.' },
      { level: 2, q: 'Nến X xuất hiện sau Buying Climax. Đây là tín hiệu gì?',
        chart: { seed: 83, start: 106, height: 320, volume: true, volAvg: true, seq: [ { to: 112, n: 5, vol: 1.5 }, ...P3 ],
          ann: [ B('BC', 'BC', 'red'), B('UT', 'X', 'navy'), V('UT', 'Cao', 'navy') ] },
        options: ['Pseudo Upthrust, mua', 'Upthrust volume cao trong bối cảnh yếu: xác nhận phân phối', 'No Supply', 'Test thành công'], answer: 1,
        explain: 'Râu trên vượt đỉnh BC, đóng gần đáy, volume cao, sau dấu vết bán: Upthrust thật.' },
      { level: 2, q: 'Nến X trong nhịp hồi sau Upthrust có volume rất thấp. Kế hoạch hợp lý?',
        chart: { seed: 84, start: 111, height: 320, volume: true, volAvg: true,
          seq: [ { to: 112.8, n: 3, vol: 1.1 }, { c: [112.8, 114.6, 112.4, 112.6], vol: 2.6, mark: 'UT' }, ...P4.slice(0, 2) ],
          ann: [ B('UT', 'UT', 'red'), B('ND', 'X', 'navy'), V('ND', 'Thấp', 'navy') ] },
        options: ['Mua trên đỉnh nến X', 'Bán dưới đáy nến X, SL trên đỉnh nến X', 'Chờ Selling Climax', 'Không giao dịch'], answer: 1,
        explain: 'X là No Demand trong bối cảnh yếu (sau BC và UT). Đây là điểm bán có xác nhận, SL ngắn.' },
      { level: 2, q: 'Bối cảnh mạnh sau Selling Climax và Test. Trong nhịp tăng xuất hiện một nến No Demand nhỏ. Cách xử lý đúng?',
        options: ['Đảo vị thế sang bán ngay', 'Xem là nhiễu ngược bối cảnh, giữ lệnh mua, chỉ đánh giá lại nếu có volume cực đại mới', 'Đóng toàn bộ lệnh', 'Mua thêm gấp ba'], answer: 1,
        explain: 'Tín hiệu nhỏ ngược chiều bối cảnh thường là nhiễu. Bối cảnh chỉ đổi khi có dấu vết volume cực đại mới (như BC).' },
      { level: 2, q: 'Lệnh mua ở Test: Entry 103, SL 101.2, TP 107. R:R xấp xỉ?',
        options: ['1:1.2', '1:2.2', '1:3', '1:4'], answer: 1,
        explain: 'Rủi ro 1.8 điểm, lợi nhuận 4 điểm. 4 / 1.8 ≈ 2.2.' },
      { level: 3, q: 'Vùng được đánh dấu A và B trên biểu đồ là hai giai đoạn nào?',
        chart: { seed: 81, start: 112, height: 340, volume: true, volAvg: true, seq: CYCLE,
          ann: [ { type: 'vband', x1: 'SC', x2: 'T', label: 'A', color: 'navy' }, { type: 'vband', x1: 'BC', x2: 'UT', label: 'B', color: 'navy' } ] },
        options: ['A: Phân phối, B: Tích lũy', 'A: Tích lũy, B: Phân phối', 'A: Tăng giá, B: Giảm giá', 'Cả hai đều là tích lũy'], answer: 1,
        explain: 'A bắt đầu bằng Selling Climax ở đáy (tích lũy). B bắt đầu bằng Buying Climax ở đỉnh (phân phối).' },
      { level: 3, q: 'Lệnh bán ở No Demand: Entry 110.2, SL 111.9, TP 104.5. Vốn 100 triệu, rủi ro 1%. Mỗi điểm giá ứng với 1 triệu đồng trên mỗi lot. Khối lượng xấp xỉ?',
        options: ['0.3 lot', '0.6 lot', '1.2 lot', '2 lot'], answer: 1,
        explain: 'Rủi ro cho phép 1 triệu. Khoảng SL 1.7 điểm × 1 triệu = 1.7 triệu mỗi lot. 1 / 1.7 ≈ 0.59, xấp xỉ 0.6 lot.' },
      { level: 3, q: 'Điểm nào là điểm BÁN KHỐNG hợp lý nhất trên biểu đồ?',
        chart: { seed: 81, start: 112, height: 340, volume: true, volAvg: true, seq: CYCLE,
          ann: [ P('SOS.h', 'A', 'navy'), P('BC.h', 'B', 'navy'), P('ND.h', 'C', 'navy'), P('end.l', 'D', 'navy', 'below') ] },
        options: ['A: đỉnh Sign of Strength', 'B: Buying Climax', 'C: No Demand sau Upthrust', 'D: cuối nhịp giảm'], answer: 2,
        explain: 'A ngược bối cảnh mạnh. B mới chỉ là dấu vết bán đầu tiên. D quá muộn. C có đủ BC + UT + No Demand xác nhận.' },
      { level: 3, q: 'Đang giữ lệnh mua thì xuất hiện nến giảm volume cực đại mới, đóng gần đáy, ngay trong vùng đỉnh. Việc đầu tiên cần làm?',
        options: ['Bỏ qua vì bối cảnh vẫn mạnh', 'Đánh giá lại toàn bộ bối cảnh: volume cực đại mới có thể đã đổi bối cảnh sang yếu', 'Mua thêm để trung bình giá', 'Tắt biểu đồ'], answer: 1,
        explain: 'Volume cực đại mới là cột mốc mới. Bối cảnh cũ không còn đương nhiên đúng. Cần thoát hoặc siết SL ngay.' },
      { level: 3, q: 'Điều kiện đầy đủ để chuyển từ giữ lệnh mua sang bán khống theo VSA là gì?',
        options: ['Chỉ cần một nến giảm', 'Có dấu vết bán (Buying Climax hoặc Upthrust volume cao) và có xác nhận (No Demand trong nhịp hồi)', 'Giá giảm 3 phiên liên tiếp', 'RSI trên 70'], answer: 1,
        explain: 'Cần cả dấu vết của dòng tiền lớn bán ra và tín hiệu xác nhận không còn cầu. Thiếu một trong hai thì chỉ nên đứng ngoài.' }
    ]
  });
})();
