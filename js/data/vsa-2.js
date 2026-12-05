/* ==========================================================
   KHÓA HỌC VSA – VOLUME SPREAD ANALYSIS  |  Phần 2: Bài 5 – 8
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
window.TT_LESSONS['vsa'] = (window.TT_LESSONS['vsa'] || []).concat([

/* ======================================================
   BÀI 5 — TEST & SHAKEOUT
   ====================================================== */
{
  id: 'l5',
  level: 2,
  duration: '35 phút',
  title: 'Test & Shakeout: xác nhận sức mạnh',
  summary: 'Test cung (thành công và thất bại), Shakeout (rũ bỏ) và cách dùng chúng làm điểm vào lệnh mua có xác suất cao.',
  goals: 'Biết khi nào nguồn cung đã thực sự cạn để vào lệnh mua với stop loss ngắn và rõ ràng.',
  theory: `
    <h2>1. Test là gì?</h2>
    <p>Sau khi hấp thụ nguồn cung (Selling Climax, Stopping Volume), dòng tiền lớn cần <b>kiểm tra</b> xem còn người bán nào không trước khi đẩy giá lên. Họ làm điều này bằng cách cho giá giảm xuống vùng từng có volume cao, gọi là <b>Test</b>.</p>

    <h2>2. Test thành công (Successful Test)</h2>
    <ul class="checklist">
      <li>Nến giảm xuống (thường có râu dưới) vào <b>vùng từng có volume cao</b> trước đó.</li>
      <li><b>Volume thấp</b> (thấp hơn hẳn vùng climax và thường thấp hơn 2 nến trước).</li>
      <li>Biên độ hẹp đến trung bình, <b>đóng cửa ở gần đỉnh</b> hoặc giữa.</li>
      <li>Nến tiếp theo tăng: xác nhận.</li>
    </ul>
    <p><b>Ý nghĩa</b>: giá đi xuống vùng cung cũ nhưng không ai bán. Cung đã cạn, con đường tăng giá thông thoáng.</p>

    <h2>3. Test thất bại (Failed Test)</h2>
    <p>Giá xuống test nhưng <b>volume cao</b> và đóng cửa thấp: vẫn còn nhiều người bán. Dòng tiền lớn sẽ chưa đẩy giá lên, có thể phải hấp thụ thêm hoặc giá giảm tiếp. <b>Không mua</b>.</p>

    <h2>4. Shakeout (Rũ bỏ)</h2>
    <ul class="checklist">
      <li>Một nến giảm <b>biên độ rộng</b>, đột ngột xuyên qua hỗ trợ.</li>
      <li><b>Volume cao</b>.</li>
      <li>Nhưng giá <b>đóng cửa gần đỉnh</b> (hồi phục gần như hoàn toàn).</li>
    </ul>
    <p><b>Ý nghĩa</b>: dòng tiền lớn cố tình đạp giá xuống dưới hỗ trợ để kích hoạt stop loss và khiến người nắm giữ hoảng sợ bán ra, sau đó gom toàn bộ. Đây là tín hiệu sức mạnh rất lớn, thường xuất hiện ngay trước một đợt tăng.</p>

    <div class="table-wrap"><table>
      <tr><th></th><th>Test thành công</th><th>Test thất bại</th><th>Shakeout</th></tr>
      <tr><td>Volume</td><td>Thấp</td><td>Cao</td><td>Cao</td></tr>
      <tr><td>Biên độ</td><td>Hẹp – trung bình</td><td>Trung bình – rộng</td><td>Rộng</td></tr>
      <tr><td>Đóng cửa</td><td>Gần đỉnh</td><td>Gần đáy</td><td>Gần đỉnh</td></tr>
      <tr><td>Ý nghĩa</td><td>Cung đã cạn → mua</td><td>Còn cung → chờ</td><td>Rũ bỏ tay yếu → sức mạnh</td></tr>
    </table></div>

    <div class="callout">
      <b class="c-title">Test có thể xảy ra nhiều lần</b>
      <p>Dòng tiền lớn có thể test nhiều lần, mỗi lần volume càng thấp hơn. Test càng thấp volume, độ tin cậy càng cao.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Test thành công: xuống vùng cung cũ, vol thấp, đóng cao → cung cạn.</li>
        <li>Test thất bại: vol cao, đóng thấp → còn cung, không mua.</li>
        <li>Shakeout: đạp xuyên hỗ trợ, vol cao, đóng cao → rũ bỏ trước khi tăng.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Vào lệnh với Test và Shakeout</h2>
    <h3>1. Setup Test thành công</h3>
    <ol class="steps">
      <li><b>Bối cảnh</b>: đã có dấu hiệu sức mạnh (Selling Climax, Stopping Volume, hấp thụ).</li>
      <li><b>Vùng test</b>: vùng giá có volume cao trước đó (vùng climax).</li>
      <li><b>Tín hiệu</b>: nến test vol thấp, đóng cửa cao.</li>
      <li><b>Entry</b>: Buy Stop trên đỉnh nến test, hoặc mua khi nến tiếp theo tăng.</li>
      <li><b>SL</b>: dưới đáy nến test.</li>
      <li><b>TP</b>: đỉnh nhịp bật lên trước đó, sau đó kháng cự lớn.</li>
    </ol>

    <h3>2. Setup sau Shakeout</h3>
    <ol class="steps">
      <li>Nhận diện Shakeout: xuyên hỗ trợ, vol cao, đóng gần đỉnh.</li>
      <li><b>Không mua ngay</b> nếu chưa chắc. Cách an toàn: chờ một <b>Test</b> vol thấp sau Shakeout.</li>
      <li>Entry khi Test thành công hoặc khi giá vượt đỉnh nến Shakeout. SL dưới đáy Shakeout.</li>
    </ol>

    <div class="callout warn">
      <b class="c-title">Phân biệt Shakeout và phá vỡ thật</b>
      <p>Phá vỡ hỗ trợ thật: nến giảm rộng, vol cao, <b>đóng cửa gần đáy</b>, các nến sau tiếp tục giảm. Shakeout: <b>đóng cửa gần đỉnh</b>, giá nhanh chóng quay lại trên hỗ trợ.</p>
    </div>
  `,
  examples: [
    {
      title: 'Test thành công sau Stopping Volume',
      desc: 'Giá quay lại vùng volume cao với volume rất thấp, đóng cửa gần đỉnh.',
      chart: {
        seed: 24, start: 110, height: 400, volume: true, volAvg: true,
        seq: [ { to: 102, n: 6, vol: 1.3 }, { c: [102, 102.4, 99.8, 101.6], vol: 3, mark: 'SV' }, { to: 104.5, n: 4, vol: 1.1 }, { to: 101.8, n: 3, vol: 0.7 }, { c: [101.8, 102.0, 100.6, 101.9], vol: 0.35, mark: 'T' }, { to: 108, n: 6, vol: 1.4 } ],
        ann: [
          { type: 'zone', x1: 'SV', x2: 'end', y1: 99.8, y2: 102.4, color: 'blue', opacity: 0.1, label: 'Vùng vol cao', labelPos: 'right', labelBelow: true },
          { type: 'box', x1: 'SV', label: 'Stopping Vol', color: 'teal', below: true },
          { type: 'box', x1: 'T', label: 'Test', color: 'green', below: true },
          { type: 'vnote', x: 'SV', text: 'Cao', color: 'teal' }, { type: 'vnote', x: 'T', text: 'Rất thấp', color: 'green' },
          { type: 'trade', x1: 'T+1', x2: 'end', entry: 102.2, sl: 100.3, tp: 107.5 }
        ]
      },
      legend: [['blue', 'Vùng cung cũ'], ['green', 'Test thành công']],
      steps: [
        '<b>Bối cảnh</b>: Stopping Volume chặn đà giảm, dòng tiền lớn hấp thụ cung.',
        'Giá bật lên rồi điều chỉnh về lại vùng volume cao.',
        '<b>Test</b>: nến có râu dưới đi vào vùng cung cũ, <b>volume rất thấp</b>, đóng cửa gần đỉnh. Không còn ai bán.',
        'Entry trên đỉnh nến test; SL dưới đáy nến test; TP kháng cự phía trên. R:R gần 1:3.'
      ]
    },
    {
      title: 'Shakeout: đạp xuyên hỗ trợ rồi hồi phục',
      desc: 'Cú rũ bỏ khiến người nắm giữ hoảng sợ ngay trước đợt tăng.',
      chart: {
        seed: 26, start: 106, height: 400, volume: true, volAvg: true,
        seq: [ { to: 108, n: 3, vol: 1 }, { to: 104.5, n: 3, vol: 0.9 }, { to: 107.5, n: 3, vol: 1 }, { to: 104.3, n: 3, vol: 0.9 }, { c: [104.3, 104.6, 100.8, 104.1], vol: 2.8, mark: 'SO' }, { to: 111, n: 6, vol: 1.4 } ],
        ann: [
          { type: 'line', x1: 0, x2: 'end', y: 104.0, color: 'navy', label: 'Hỗ trợ', labelPos: 'left', below: true },
          { type: 'box', x1: 'SO', label: 'Shakeout', color: 'green', below: true },
          { type: 'vnote', x: 'SO', text: 'Vol cao', color: 'green' }
        ]
      },
      legend: [['navy', 'Hỗ trợ của vùng đi ngang'], ['green', 'Shakeout']],
      steps: [
        'Giá đi ngang, hỗ trợ ở đáy vùng rõ ràng. Nhiều người đặt stop loss ngay dưới hỗ trợ.',
        'Nến <b>Shakeout</b>: đạp mạnh xuyên hỗ trợ, kích hoạt stop loss, volume cao. Nhưng giá <b>đóng cửa gần đỉnh</b>, quay lại trên hỗ trợ.',
        'Dòng tiền lớn đã gom toàn bộ cổ phiếu bị bán tháo. Giá tăng mạnh ngay sau đó.'
      ],
      note: '<p>Shakeout là "cú lừa" cuối cùng trước đợt tăng. Nếu bạn bị quét stop loss bởi một nến như thế, hãy xem lại: đó có thể là cơ hội mua.</p>'
    },
    {
      title: 'Test thất bại: volume cao, đóng thấp',
      desc: 'Giá xuống test nhưng vẫn còn nhiều người bán.',
      chart: {
        seed: 28, start: 110, height: 380, volume: true, volAvg: true,
        seq: [ { to: 103, n: 6, vol: 1.3 }, { to: 105, n: 3, vol: 1 }, { c: [105, 105.2, 102.6, 103.0], vol: 2.2, mark: 'FT' }, { to: 99, n: 5, vol: 1.4 } ],
        ann: [
          { type: 'box', x1: 'FT', label: 'Test thất bại', color: 'red', below: true },
          { type: 'vnote', x: 'FT', text: 'Vol cao', color: 'red' }
        ]
      },
      steps: [
        'Giá hồi nhẹ sau nhịp giảm, rồi quay xuống kiểm tra vùng thấp.',
        'Nến test có <b>volume cao</b> và <b>đóng cửa gần đáy</b>: vẫn còn nhiều cung.',
        'Giá tiếp tục giảm. Người kiên nhẫn chờ test vol thấp sẽ tránh được lệnh thua.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Mục đích của một Test theo VSA là gì?',
      options: ['Kiểm tra xem còn nguồn cung (người bán) hay không trước khi đẩy giá lên', 'Kiểm tra tin tức', 'Kiểm tra spread của sàn', 'Không có mục đích'], answer: 0,
      explain: 'Dòng tiền lớn test cung để đảm bảo giá tăng không gặp lực bán lớn.' },
    { level: 1, q: 'Test thành công có volume như thế nào?',
      options: ['Cực cao', 'Thấp', 'Bằng climax', 'Không quan trọng'], answer: 1,
      explain: 'Vol thấp cho thấy không còn người bán ở vùng giá đó.' },
    { level: 1, q: 'Shakeout có đặc điểm gì?',
      options: ['Nến tăng hẹp vol thấp', 'Nến giảm rộng xuyên hỗ trợ, vol cao, nhưng đóng cửa gần đỉnh', 'Nến Doji', 'Nến tăng vol cực cao đóng thấp'], answer: 1,
      explain: 'Shakeout đạp giá xuyên hỗ trợ rồi hồi phục gần hết, đóng cao.' },
    { level: 2, q: 'Nến test đi vào vùng climax nhưng có volume cao và đóng cửa gần đáy. Kết luận?',
      options: ['Test thành công – mua ngay', 'Test thất bại – vẫn còn cung, chưa nên mua', 'Shakeout', 'Buying Climax'], answer: 1,
      explain: 'Vol cao + đóng thấp = còn nhiều người bán.' },
    { level: 2, q: 'Quan sát nến X. Đây là tín hiệu gì?',
      chart: { seed: 30, start: 110, height: 330, volume: true, volAvg: true,
        seq: [ { to: 102, n: 6, vol: 1.3 }, { c: [102, 102.4, 99.8, 101.7], vol: 3, mark: 'SV' }, { to: 104.4, n: 4, vol: 1.1 }, { to: 102, n: 3, vol: 0.7 }, { c: [102, 102.2, 100.7, 102.1], vol: 0.35, mark: 'X' }, { to: 103.5, n: 2, vol: 1.2 } ],
        ann: [ { type: 'box', x1: 'X', label: 'X', color: 'navy', below: true }, { type: 'vnote', x: 'X', text: '?', color: 'navy' } ] },
      options: ['Test thất bại', 'Test thành công: xuống vùng vol cao cũ, vol rất thấp, đóng cửa gần đỉnh', 'Upthrust', 'Buying Climax'], answer: 1,
      explain: 'Sau Stopping Volume, nến X đi xuống vùng cung cũ với vol thấp nhất và đóng cao: Test thành công.' },
    { level: 2, q: 'Điểm khác biệt giữa Shakeout và phá vỡ hỗ trợ thật là gì?',
      options: ['Shakeout đóng cửa gần đỉnh và giá nhanh chóng quay lại trên hỗ trợ; phá vỡ thật đóng cửa gần đáy và tiếp tục giảm', 'Không khác biệt', 'Shakeout có vol thấp', 'Phá vỡ thật luôn đóng cửa cao'], answer: 0,
      explain: 'Vị trí đóng cửa và hành động giá sau đó là chìa khóa phân biệt.' },
    { level: 2, q: 'Entry và SL chuẩn cho setup Test thành công là gì?',
      options: ['Bán dưới đáy nến test', 'Buy Stop trên đỉnh nến test, SL dưới đáy nến test', 'Mua ở đỉnh vùng climax không SL', 'Chờ 1 tháng'], answer: 1,
      explain: 'Vượt đỉnh nến test xác nhận cầu; đáy nến test là điểm vô hiệu.' },
    { level: 3, q: 'Giá test vùng cung cũ 3 lần, volume lần lượt: 1.2×, 0.8×, 0.4× trung bình. Đánh giá?',
      options: ['Cung đang tăng', 'Cung cạn dần qua từng lần test; lần test thứ 3 có độ tin cậy cao nhất', 'Không có ý nghĩa', 'Nên bán'], answer: 1,
      explain: 'Volume test giảm dần thể hiện nguồn cung ngày càng cạn kiệt.' },
    { level: 3, q: 'Bạn bị quét SL bởi một nến xuyên hỗ trợ có vol cao nhưng đóng cửa gần đỉnh. Phản ứng hợp lý?',
      options: ['Bán khống ngay vì hỗ trợ đã bị phá', 'Nhận diện khả năng Shakeout; chờ Test vol thấp hoặc giá vượt đỉnh nến đó để mua lại, SL dưới đáy Shakeout', 'Bỏ giao dịch mãi mãi', 'Mua gấp đôi không SL'], answer: 1,
      explain: 'Shakeout là tín hiệu sức mạnh. Có kế hoạch vào lại với SL rõ ràng.' },
    { level: 3, q: 'Test thành công: đỉnh nến 50.40, đáy 49.80. Entry 50.45, SL 49.75, TP kháng cự 52.55. R:R?',
      options: ['1:1', '1:2', '1:3', '1:4'], answer: 2,
      explain: 'Rủi ro 0.70; lợi nhuận 2.10 → 1:3.' }
  ]
},

/* ======================================================
   BÀI 6 — UPTHRUST & TÍN HIỆU YẾU KÉM
   ====================================================== */
{
  id: 'l6',
  level: 3,
  duration: '35 phút',
  title: 'Upthrust & các tín hiệu yếu kém',
  summary: 'Upthrust, Pseudo Upthrust, Supply Coming In, End of Rising Market và cách vào lệnh bán theo VSA.',
  goals: 'Nhận diện dấu hiệu dòng tiền lớn bán ra ở vùng giá cao, vào lệnh bán với stop loss rõ ràng.',
  theory: `
    <h2>1. Upthrust (Cú đẩy giả)</h2>
    <p><b>Upthrust</b> là hình ảnh đối xứng của Shakeout, xảy ra ở vùng giá cao:</p>
    <ul class="checklist">
      <li>Giá vọt lên trên kháng cự hoặc đỉnh gần đây.</li>
      <li><b>Biên độ rộng</b>, giá <b>đóng cửa gần đáy</b> (râu trên dài).</li>
      <li><b>Volume cao</b> (Upthrust mạnh) hoặc thấp (vẫn là tín hiệu yếu nhưng kém mạnh hơn).</li>
    </ul>
    <p><b>Bản chất</b>: dòng tiền lớn đẩy giá lên để kích hoạt lệnh mua breakout và stop loss của người bán khống, rồi bán ra toàn bộ ở giá cao. Giá đóng cửa thấp cho thấy họ đã bán thành công.</p>

    <h2>2. Các tín hiệu yếu kém khác</h2>
    <div class="def">
      <div>Supply Coming In</div><div>Trong nhịp tăng, xuất hiện nến tăng biên độ rộng, volume cao nhưng nến tiếp theo giảm xuống và đóng cửa thấp hơn, xóa sạch thành quả. Cung đã xuất hiện.</div>
      <div>End of Rising Market</div><div>Sau xu hướng tăng dài, nến tăng biên độ <b>hẹp</b> nhưng volume <b>cực cao</b>: nỗ lực lớn mà kết quả nhỏ, cung hấp thụ toàn bộ cầu.</div>
      <div>Pseudo Upthrust</div><div>Upthrust xảy ra trong nhịp hồi của xu hướng giảm, volume thấp. Xác nhận xu hướng giảm còn tiếp diễn.</div>
      <div>No Demand</div><div>(Bài 3) Nến tăng hẹp, vol thấp: không có cầu.</div>
    </div>

    <h2>3. Chuỗi tín hiệu yếu kém điển hình ở đỉnh</h2>
    <ol class="steps">
      <li><b>Buying Climax</b> hoặc <b>End of Rising Market</b>: dòng tiền lớn bắt đầu bán.</li>
      <li>Giá giảm tự động, sau đó hồi lên.</li>
      <li><b>Upthrust</b> hoặc <b>No Demand</b> tại vùng giá cao: xác nhận cầu đã cạn.</li>
      <li>Giá giảm phá đáy vùng phân phối: xu hướng giảm bắt đầu.</li>
    </ol>

    <div class="callout">
      <b class="c-title">Ghi nhớ đối xứng</b>
      <p>Mỗi tín hiệu sức mạnh có một tín hiệu yếu kém tương ứng: Selling Climax ↔ Buying Climax; Shakeout ↔ Upthrust; No Supply ↔ No Demand; Test ↔ Test cầu (No Demand ở vùng cung).</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Upthrust: vọt qua kháng cự, đóng gần đáy. Volume cao làm tín hiệu mạnh hơn.</li>
        <li>End of Rising Market: biên độ hẹp, vol cực cao sau uptrend dài.</li>
        <li>Chuỗi: Climax → hồi lên → Upthrust/No Demand → giảm.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Setup bán với Upthrust</h2>
    <ol class="steps">
      <li><b>Bối cảnh</b>: đã có dấu hiệu yếu kém trước đó (Buying Climax, vol cực cao ở đỉnh) hoặc xu hướng giảm.</li>
      <li><b>Vị trí</b>: tại kháng cự, đỉnh vùng đi ngang, hoặc đỉnh nhịp hồi.</li>
      <li><b>Tín hiệu</b>: Upthrust (vọt lên, đóng gần đáy).</li>
      <li><b>Entry</b>: Sell Stop dưới đáy nến Upthrust, hoặc chờ một nến No Demand sau Upthrust.</li>
      <li><b>SL</b>: trên đỉnh nến Upthrust.</li>
      <li><b>TP</b>: hỗ trợ gần nhất / đáy vùng đi ngang.</li>
    </ol>

    <div class="table-wrap"><table>
      <tr><th>Đánh giá Upthrust</th><th>Mạnh</th><th>Yếu</th></tr>
      <tr><td>Volume</td><td>Cao</td><td>Thấp</td></tr>
      <tr><td>Đóng cửa</td><td>Sát đáy</td><td>Giữa</td></tr>
      <tr><td>Vị trí</td><td>Tại kháng cự lớn, sau Buying Climax</td><td>Giữa xu hướng tăng khỏe</td></tr>
      <tr><td>Nến tiếp theo</td><td>Giảm, hoặc No Demand</td><td>Tăng mạnh vượt đỉnh Upthrust (vô hiệu)</td></tr>
    </table></div>

    <div class="callout warn">
      <b class="c-title">Không bán khống giữa xu hướng tăng khỏe</b>
      <p>Một "Upthrust" đơn lẻ giữa xu hướng tăng có volume hài hòa thường chỉ dẫn đến nhịp điều chỉnh ngắn. Upthrust có giá trị khi <b>bối cảnh nền đã yếu</b>.</p>
    </div>
  `,
  examples: [
    {
      title: 'Upthrust tại kháng cự của vùng đi ngang',
      desc: 'Giá vọt qua kháng cự rồi đóng cửa sát đáy với volume cao.',
      chart: {
        seed: 32, start: 100, height: 400, volume: true, volAvg: true,
        seq: [ { to: 107, n: 5, vol: 1 }, { to: 104, n: 3, vol: 0.9 }, { to: 106.8, n: 3, vol: 1 }, { c: [106.8, 109, 106.5, 106.7], vol: 2.6, mark: 'UT' }, { to: 100, n: 6, vol: 1.3 } ],
        ann: [
          { type: 'line', x1: 0, x2: 'end', y: 107.3, color: 'navy', label: 'Kháng cự', labelPos: 'left' },
          { type: 'box', x1: 'UT', label: 'Upthrust', color: 'red' },
          { type: 'vnote', x: 'UT', text: 'Vol cao', color: 'red' },
          { type: 'trade', x1: 'UT+1', x2: 'end', entry: 106.3, sl: 109.4, tp: 100.4 }
        ]
      },
      legend: [['red', 'Upthrust & SL'], ['green', 'Lợi nhuận']],
      steps: [
        'Giá đi ngang dưới kháng cự 107.3.',
        '<b>Upthrust</b>: nến vọt lên trên kháng cự (kích hoạt lệnh mua breakout), volume cao, nhưng <b>đóng cửa sát đáy</b>.',
        'Dòng tiền lớn đã bán vào lực mua breakout. Entry Sell Stop dưới đáy Upthrust, SL trên đỉnh, TP đáy vùng đi ngang. R:R ≈ 1:2.'
      ]
    },
    {
      title: 'Supply Coming In và No Demand',
      desc: 'Nến tăng rộng volume cao không được tiếp nối, theo sau là nến không có cầu.',
      chart: {
        seed: 34, start: 100, height: 400, volume: true, volAvg: true,
        seq: [ { to: 108, n: 6, vol: 1.1 }, { c: [108, 111, 107.8, 109.2], vol: 2.8, mark: 'S' }, { c: [109.2, 109.8, 109, 109.5], vol: 0.5, mark: 'ND' }, { to: 103, n: 6, vol: 1.3 } ],
        ann: [
          { type: 'box', x1: 'S', label: 'Cung xuất hiện', color: 'orange', dx: -14 },
          { type: 'box', x1: 'ND', label: 'No Demand', color: 'red', below: true },
          { type: 'vnote', x: 'S', text: 'Cực cao', color: 'orange' }, { type: 'vnote', x: 'ND', text: 'Thấp', color: 'red' }
        ]
      },
      steps: [
        'Nến tăng biên độ rộng, volume cực cao, nhưng <b>đóng cửa chỉ ở giữa</b>: cung đã xuất hiện ở vùng giá cao.',
        'Nến ngay sau đó tăng nhẹ, biên độ hẹp, <b>volume thấp</b>: No Demand. Không ai muốn mua tiếp ở giá này.',
        'Bối cảnh yếu (cung xuất hiện) + No Demand xác nhận: giá giảm mạnh sau đó.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Upthrust là gì?',
      options: ['Giá vọt lên trên kháng cự/đỉnh gần đây rồi đóng cửa gần đáy', 'Nến tăng hẹp vol thấp', 'Nến giảm vol cực cao', 'Giá tăng đều'], answer: 0,
      explain: 'Upthrust là cú đẩy giả lên trên, đóng cửa yếu.' },
    { level: 1, q: 'Upthrust là hình ảnh đối xứng của tín hiệu nào?',
      options: ['No Supply', 'Shakeout', 'Selling Climax', 'Test'], answer: 1,
      explain: 'Shakeout ở dưới (đạp xuống, đóng cao) ↔ Upthrust ở trên (đẩy lên, đóng thấp).' },
    { level: 1, q: 'Upthrust mạnh nhất khi volume như thế nào?',
      options: ['Rất thấp', 'Cao', 'Bằng 0', 'Không liên quan'], answer: 1,
      explain: 'Vol cao cho thấy dòng tiền lớn đã bán ra một lượng lớn vào lực mua breakout.' },
    { level: 2, q: '"End of Rising Market" có đặc điểm gì?',
      options: ['Nến tăng rộng vol thấp', 'Sau uptrend dài, nến tăng biên độ hẹp nhưng volume cực cao', 'Nến giảm vol thấp', 'Giá đi ngang vol bằng 0'], answer: 1,
      explain: 'Nỗ lực rất lớn, kết quả rất nhỏ: cung đang hấp thụ toàn bộ cầu.' },
    { level: 2, q: 'Quan sát nến X. Đây là tín hiệu gì?',
      chart: { seed: 36, start: 100, height: 330, volume: true, volAvg: true,
        seq: [ { to: 106.5, n: 5, vol: 1 }, { to: 104, n: 3, vol: 0.9 }, { to: 106.3, n: 3, vol: 1 }, { c: [106.3, 108.6, 106, 106.2], vol: 2.6, mark: 'X' }, { to: 104.5, n: 2, vol: 1.2 } ],
        ann: [ { type: 'line', x1: 0, x2: 'end', y: 106.9, color: 'navy', label: 'Kháng cự', labelPos: 'left' }, { type: 'box', x1: 'X', label: 'X', color: 'navy' }, { type: 'vnote', x: 'X', text: '?', color: 'navy' } ] },
      options: ['Shakeout – mua', 'Upthrust tại kháng cự – tín hiệu yếu kém', 'No Supply', 'Test thành công'], answer: 1,
      explain: 'Giá vọt qua kháng cự với vol cao rồi đóng cửa sát đáy: Upthrust.' },
    { level: 2, q: 'SL hợp lý cho lệnh bán theo Upthrust là ở đâu?',
      options: ['Dưới đáy nến Upthrust', 'Trên đỉnh nến Upthrust', 'Tại giá mở cửa', 'Không cần SL'], answer: 1,
      explain: 'Nếu giá vượt đỉnh Upthrust, cú đẩy không còn là "giả", tín hiệu bị vô hiệu.' },
    { level: 2, q: 'Nến tiếp theo sau Upthrust tăng mạnh vượt đỉnh Upthrust trên volume cao. Kết luận?',
      options: ['Upthrust được xác nhận', 'Tín hiệu bị vô hiệu: cầu vẫn mạnh', 'Bán thêm', 'Không thay đổi'], answer: 1,
      explain: 'Vượt đỉnh Upthrust với vol cao cho thấy cầu thật sự áp đảo.' },
    { level: 3, q: 'Chuỗi tín hiệu nào cho thấy khả năng đỉnh cao nhất?',
      options: ['No Supply → Test → SOS', 'Buying Climax → giảm tự động → hồi lên vùng climax → Upthrust → No Demand', 'Selling Climax → Shakeout', 'Không có chuỗi nào'], answer: 1,
      explain: 'Chuỗi yếu kém đầy đủ: dòng tiền lớn bán ra và xác nhận cầu đã cạn.' },
    { level: 3, q: 'Trong xu hướng tăng khỏe (vol hài hòa), xuất hiện một Upthrust volume thấp. Nên làm gì?',
      options: ['Bán khống mạnh', 'Thận trọng: tín hiệu yếu và ngược bối cảnh; có thể chỉ là điều chỉnh ngắn. Không bán khống, có thể bảo vệ lợi nhuận lệnh mua', 'Mua thêm không SL', 'Bỏ qua hoàn toàn mọi tín hiệu'], answer: 1,
      explain: 'Upthrust có giá trị khi bối cảnh nền đã yếu.' },
    { level: 3, q: 'Upthrust: đỉnh 1.3080, đáy 1.3030. Entry Sell Stop 1.3027, SL 1.3085, TP hỗ trợ 1.2911. R:R?',
      options: ['1:1', '1:2', '1:3', '1:4'], answer: 1,
      explain: 'Rủi ro 58 pip; lợi nhuận 116 pip → 1:2.' }
  ]
},

/* ======================================================
   BÀI 7 — VSA TRONG BỐI CẢNH XU HƯỚNG & ĐA KHUNG
   ====================================================== */
{
  id: 'l7',
  level: 3,
  duration: '35 phút',
  title: 'VSA kết hợp xu hướng, hỗ trợ/kháng cự & đa khung',
  summary: 'Đặt tín hiệu VSA vào đúng bối cảnh: kênh xu hướng, vùng giá quan trọng và phân tích từ khung lớn đến khung nhỏ.',
  goals: 'Lọc bỏ tín hiệu nhiễu, chỉ giao dịch tín hiệu VSA tại vị trí có lợi thế và thuận xu hướng khung lớn.',
  theory: `
    <h2>1. Ba lớp bối cảnh</h2>
    <div class="def">
      <div>Xu hướng</div><div>Thị trường đang tăng, giảm hay đi ngang? Tín hiệu thuận xu hướng có xác suất cao hơn.</div>
      <div>Vị trí</div><div>Tín hiệu xuất hiện ở đâu? Tại hỗ trợ/kháng cự, đường xu hướng, biên kênh giá, hay giữa không trung?</div>
      <div>Bối cảnh nền (background)</div><div>Trước đó đã có dấu hiệu sức mạnh hay yếu kém lớn chưa (Climax, Stopping Volume, Upthrust…)?</div>
    </div>

    <h2>2. Kênh xu hướng trong VSA</h2>
    <p>Tom Williams rất coi trọng <b>kênh xu hướng</b>. Trong kênh tăng:</p>
    <ul>
      <li>Tìm <b>No Supply / Test</b> khi giá điều chỉnh về <b>biên dưới</b> kênh: cơ hội mua.</li>
      <li>Cảnh giác <b>No Demand / Upthrust</b> khi giá chạm <b>biên trên</b> kênh: chốt lời.</li>
      <li>Giá phá biên dưới với <b>volume cao</b>: xu hướng có thể đã kết thúc.</li>
    </ul>

    <h2>3. Phân tích đa khung thời gian</h2>
    <div class="table-wrap"><table>
      <tr><th>Khung</th><th>Vai trò</th><th>Câu hỏi</th></tr>
      <tr><td>Khung lớn (D1/W1)</td><td>Bối cảnh nền</td><td>Có Climax, hấp thụ, phân phối không? Xu hướng chính là gì?</td></tr>
      <tr><td>Khung trung (H4)</td><td>Vùng giao dịch</td><td>Giá đang ở vùng hỗ trợ/kháng cự nào? Có tín hiệu VSA nào hình thành?</td></tr>
      <tr><td>Khung nhỏ (H1)</td><td>Điểm vào</td><td>Có No Supply/Test (mua) hoặc No Demand/Upthrust (bán) để vào lệnh?</td></tr>
    </table></div>
    <p>Quy tắc: <b>tín hiệu khung nhỏ chỉ có giá trị khi thuận khung lớn</b>. Một No Demand trên H1 trong khi D1 vừa có Selling Climax và Test thành công thường chỉ là nhịp nghỉ.</p>

    <h2>4. Vùng volume cao trong quá khứ</h2>
    <p>Những vùng giá từng có <b>volume rất cao</b> là nơi nhiều lệnh đã khớp. Khi giá quay lại, vùng này thường đóng vai trò hỗ trợ/kháng cự mạnh. VSA dùng chúng để đánh giá Test: giá test vùng volume cao cũ với volume thấp = cung đã cạn.</p>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Tín hiệu VSA = Xu hướng + Vị trí + Bối cảnh nền.</li>
        <li>Kênh xu hướng: mua No Supply ở biên dưới, cảnh giác No Demand ở biên trên.</li>
        <li>Khung lớn cho bối cảnh, khung nhỏ cho điểm vào; chỉ giao dịch khi đồng thuận.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Quy trình phân tích VSA đa khung</h2>
    <ol class="steps">
      <li><b>D1</b>: xác định xu hướng, vùng volume cao quan trọng, các sự kiện Climax gần đây. Kết luận bối cảnh nền: mạnh/yếu/trung tính.</li>
      <li><b>H4</b>: vẽ kênh xu hướng và vùng hỗ trợ/kháng cự. Xác định giá đang ở biên nào.</li>
      <li><b>H1</b>: khi giá đến vùng quan trọng, tìm tín hiệu VSA thuận bối cảnh D1.</li>
      <li><b>Vào lệnh</b> theo quy tắc của tín hiệu; SL ngoài nến tín hiệu hoặc ngoài vùng.</li>
      <li><b>Quản lý</b>: chốt lời khi giá đến biên đối diện của kênh hoặc khi xuất hiện tín hiệu ngược chiều trên H4.</li>
    </ol>

    <h3>Bảng ma trận quyết định</h3>
    <div class="table-wrap"><table>
      <tr><th>Bối cảnh D1</th><th>Tín hiệu H1</th><th>Quyết định</th></tr>
      <tr><td>Mạnh (sau SC/Test)</td><td>No Supply tại hỗ trợ</td><td><b>Mua</b>, khối lượng đầy đủ</td></tr>
      <tr><td>Mạnh</td><td>No Demand</td><td>Không bán; chờ cơ hội mua</td></tr>
      <tr><td>Yếu (sau BC/Upthrust)</td><td>No Demand tại kháng cự</td><td><b>Bán</b>, khối lượng đầy đủ</td></tr>
      <tr><td>Yếu</td><td>No Supply</td><td>Không mua; chờ cơ hội bán</td></tr>
      <tr><td>Trung tính (đi ngang)</td><td>Tín hiệu tại biên vùng</td><td>Giao dịch biên vùng, khối lượng nhỏ</td></tr>
    </table></div>
  `,
  examples: [
    {
      title: 'No Supply tại biên dưới kênh tăng',
      desc: 'Vị trí + tín hiệu + xu hướng đồng thuận.',
      chart: {
        seed: 38, start: 100, height: 400, volume: true, volAvg: true,
        seq: [ { to: 106, n: 4, vol: 1.4, mark: 'H1' }, { to: 102, n: 4, vol: 0.7, mark: 'L1' }, { to: 110, n: 4, vol: 1.5, mark: 'H2' }, { to: 106.2, n: 3, vol: 0.7 }, { c: [106.2, 106.4, 105.6, 105.9], vol: 0.3, mark: 'NS' }, { to: 114, n: 5, vol: 1.4 } ],
        ann: [
          { type: 'seg', x1: 'L1', y1: 101.6, x2: 'NS', y2: 105.5, extendTo: 'end', color: 'blue', label: 'Biên dưới kênh', labelAtEnd: true, dy: 16 },
          { type: 'seg', x1: 'H1', y1: 106.3, x2: 'H2', y2: 110.3, extendTo: 'end', color: 'blue', dash: true, label: 'Biên trên kênh', labelAtEnd: true },
          { type: 'box', x1: 'NS', label: 'No Supply', color: 'green', below: true },
          { type: 'vnote', x: 'NS', text: 'Thấp nhất', color: 'green' }
        ]
      },
      legend: [['blue', 'Kênh xu hướng tăng'], ['green', 'Tín hiệu mua']],
      steps: [
        'Xu hướng tăng với volume cao ở nhịp tăng, thấp ở nhịp hồi: cầu chiếm ưu thế.',
        'Giá điều chỉnh về <b>biên dưới kênh</b>, volume cạn dần.',
        'Nến <b>No Supply</b> xuất hiện đúng biên dưới: ba yếu tố đồng thuận (xu hướng + vị trí + tín hiệu). Mua trên đỉnh nến, SL dưới đáy, mục tiêu biên trên kênh.'
      ]
    },
    {
      title: 'Phân tích đa khung: D1 → H4 → H1',
      desc: 'Ví dụ kế hoạch giao dịch vàng theo VSA đa khung.',
      html: `
        <div class="table-wrap"><table>
          <tr><th>Khung</th><th>Quan sát</th><th>Kết luận</th></tr>
          <tr><td><b>D1</b></td><td>Sau xu hướng giảm, xuất hiện Selling Climax tại 2,280 với volume cao nhất 6 tháng. 2 tuần sau, giá test 2,285 với volume thấp và đóng cửa cao.</td><td>Bối cảnh nền <b>MẠNH</b>. Chỉ tìm lệnh mua.</td></tr>
          <tr><td><b>H4</b></td><td>Giá tăng lên 2,350 rồi điều chỉnh về hỗ trợ 2,315 (đỉnh cũ, đã đổi vai trò). Volume nhịp điều chỉnh thấp.</td><td>Vùng mua: 2,310 – 2,320.</td></tr>
          <tr><td><b>H1</b></td><td>Tại 2,316 xuất hiện nến No Supply: giảm, biên độ hẹp, vol thấp hơn 2 nến trước. Nến tiếp theo vượt đỉnh nến No Supply.</td><td>Tín hiệu vào lệnh.</td></tr>
          <tr><td><b>Kế hoạch</b></td><td>Entry 2,319 · SL 2,309 (dưới đáy nến) · TP1 2,350 (đỉnh cũ) · TP2 2,380</td><td>R:R ≈ 1:3 và 1:6</td></tr>
        </table></div>`,
      steps: [
        '<b>D1</b> cung cấp bối cảnh: Selling Climax + Test thành công → dòng tiền lớn đã tích lũy.',
        '<b>H4</b> cung cấp vị trí: nhịp điều chỉnh volume thấp về hỗ trợ đổi vai trò.',
        '<b>H1</b> cung cấp thời điểm: No Supply + nến xác nhận. Ba khung đồng thuận cho một lệnh chất lượng cao.'
      ]
    },
    {
      title: 'No Demand tại kháng cự trong xu hướng giảm',
      desc: 'Nhịp hồi lên kháng cự cũ với volume cạn kiệt.',
      chart: {
        seed: 40, start: 112, height: 400, volume: true, volAvg: true,
        seq: [ { to: 106, n: 5, vol: 1.4, mark: 'L1' }, { to: 109, n: 3, vol: 0.8, mark: 'R' }, { to: 103, n: 5, vol: 1.5 }, { to: 108.4, n: 4, vol: 0.8 }, { c: [108.4, 108.9, 108.2, 108.7], vol: 0.3, mark: 'ND' }, { to: 100, n: 6, vol: 1.4 } ],
        ann: [
          { type: 'zone', x1: 'R', x2: 'end', y1: 108.3, y2: 109.5, color: 'red', label: 'Kháng cự (đỉnh hồi cũ)', labelPos: 'left' },
          { type: 'box', x1: 'ND', label: 'No Demand', color: 'red', below: true },
          { type: 'vnote', x: 'ND', text: 'Thấp nhất', color: 'red' },
          { type: 'trade', x1: 'ND+1', x2: 'end', entry: 108.0, sl: 109.8, tp: 101 }
        ]
      },
      legend: [['red', 'Kháng cự & tín hiệu bán'], ['green', 'Lợi nhuận']],
      steps: [
        'Xu hướng giảm: volume cao ở nhịp giảm, thấp ở nhịp hồi.',
        'Giá hồi lên đúng vùng kháng cự (đỉnh hồi trước) với volume giảm dần.',
        'No Demand tại kháng cự: không có người mua chuyên nghiệp. Bán dưới đáy nến, SL trên kháng cự, TP đáy mới. R:R ≈ 1:4.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Ba lớp bối cảnh cần xét khi đánh giá tín hiệu VSA là gì?',
      options: ['Giá, thời gian, tin tức', 'Xu hướng, Vị trí, Bối cảnh nền', 'RSI, MACD, MA', 'Mở cửa, đóng cửa, đỉnh'], answer: 1,
      explain: 'Xu hướng + vị trí + background quyết định chất lượng tín hiệu.' },
    { level: 1, q: 'Trong kênh tăng, nên tìm tín hiệu mua (No Supply/Test) ở đâu?',
      options: ['Biên trên kênh', 'Biên dưới kênh', 'Giữa kênh', 'Ngoài kênh phía trên'], answer: 1,
      explain: 'Biên dưới kênh tăng là vùng hỗ trợ động, nơi tìm điểm mua.' },
    { level: 1, q: 'Trong phân tích đa khung VSA, khung lớn (D1) dùng để làm gì?',
      options: ['Tìm điểm vào chính xác', 'Xác định bối cảnh nền và xu hướng chính', 'Đặt SL', 'Không cần dùng'], answer: 1,
      explain: 'D1 cho biết dòng tiền lớn đang tích lũy hay phân phối.' },
    { level: 2, q: 'Bối cảnh D1 mạnh (vừa có Selling Climax + Test). Trên H1 xuất hiện No Demand. Quyết định?',
      options: ['Bán mạnh', 'Không bán; tín hiệu ngược bối cảnh, thường chỉ là nhịp nghỉ. Chờ cơ hội mua', 'Mua toàn bộ vốn không SL', 'Bỏ biểu đồ'], answer: 1,
      explain: 'Tín hiệu khung nhỏ ngược khung lớn có xác suất thấp.' },
    { level: 2, q: 'Giá phá biên dưới kênh tăng với volume cao, đóng cửa gần đáy. Ý nghĩa?',
      options: ['Shakeout chắc chắn', 'Xu hướng tăng có thể đã kết thúc, cung đang chiếm ưu thế', 'Tín hiệu mua mạnh', 'Không có ý nghĩa'], answer: 1,
      explain: 'Phá kênh với vol cao, đóng thấp là dấu hiệu cung thật sự.' },
    { level: 2, q: 'Quan sát biểu đồ. Tín hiệu X có chất lượng thế nào?',
      chart: { seed: 38, start: 100, height: 330, volume: true, volAvg: true,
        seq: [ { to: 106, n: 4, vol: 1.4, mark: 'H1' }, { to: 102, n: 4, vol: 0.7, mark: 'L1' }, { to: 110, n: 4, vol: 1.5, mark: 'H2' }, { to: 106.2, n: 3, vol: 0.7 }, { c: [106.2, 106.4, 105.6, 105.9], vol: 0.3, mark: 'X' }, { to: 107.5, n: 2, vol: 1.2 } ],
        ann: [ { type: 'seg', x1: 'L1', y1: 101.6, x2: 'X', y2: 105.5, extendTo: 'end', color: 'blue' }, { type: 'box', x1: 'X', label: 'X', color: 'navy', below: true } ] },
      options: ['Thấp – No Demand giữa không trung', 'Cao – No Supply tại biên dưới kênh/trendline tăng, thuận xu hướng, volume cạn', 'Upthrust', 'Không thể đánh giá'], answer: 1,
      explain: 'Nến giảm hẹp vol thấp nhất tại trendline tăng: ba yếu tố đồng thuận.' },
    { level: 2, q: 'Vùng giá từng có volume rất cao trong quá khứ có vai trò gì?',
      options: ['Không có vai trò', 'Thường là hỗ trợ/kháng cự mạnh vì nhiều lệnh đã khớp; dùng để đánh giá Test', 'Luôn bị phá vỡ', 'Chỉ dùng cho Forex'], answer: 1,
      explain: 'Vùng vol cao là "trí nhớ" của thị trường.' },
    { level: 3, q: 'Bối cảnh trung tính (đi ngang trên D1). Chiến lược VSA hợp lý?',
      options: ['Giao dịch tín hiệu tại biên vùng đi ngang (No Supply ở đáy, No Demand/Upthrust ở đỉnh) với khối lượng nhỏ hơn', 'Mua bán liên tục giữa vùng', 'Không bao giờ giao dịch', 'Mua toàn bộ vốn'], answer: 0,
      explain: 'Khi không có xu hướng, giao dịch biên vùng với rủi ro thấp hơn.' },
    { level: 3, q: 'Kế hoạch: Entry 2,319, SL 2,309, TP2 2,380. R:R của TP2 là?',
      options: ['1:3', 'Khoảng 1:6', '1:10', '1:1'], answer: 1,
      explain: 'Rủi ro 10, lợi nhuận 61 → ≈ 1:6.' },
    { level: 3, q: 'Đâu là thứ tự phân tích VSA đa khung đúng?',
      options: ['H1 → D1 → vào lệnh', 'D1 (bối cảnh nền) → H4 (vùng giá, kênh) → H1 (tín hiệu vào lệnh)', 'Chỉ cần M5', 'Vào lệnh rồi mới phân tích'], answer: 1,
      explain: 'Từ lớn đến nhỏ: bối cảnh → vị trí → thời điểm.' }
  ]
},

/* ======================================================
   BÀI 8 — HỆ THỐNG GIAO DỊCH VSA HOÀN CHỈNH
   ====================================================== */
{
  id: 'l8',
  level: 3,
  duration: '45 phút',
  title: 'Hệ thống giao dịch VSA hoàn chỉnh & quản trị rủi ro',
  summary: 'Ghép các tín hiệu thành chuỗi hoàn chỉnh cho lệnh mua và bán, checklist, quản lý lệnh, quản trị vốn và nhật ký.',
  goals: 'Xây dựng quy trình giao dịch VSA từ A đến Z, có quy tắc rõ ràng và kiểm soát rủi ro.',
  theory: `
    <h2>1. Chuỗi sức mạnh: setup MUA hoàn chỉnh</h2>
    <ol class="steps">
      <li><b>Dấu hiệu sức mạnh đầu tiên</b>: Selling Climax / Stopping Volume ở cuối xu hướng giảm.</li>
      <li><b>Hồi phục tự động</b>: giá bật lên, xác định biên trên vùng tích lũy.</li>
      <li><b>Xác nhận</b>: Test thành công (vol thấp) hoặc Shakeout.</li>
      <li><b>Điểm vào</b>: No Supply / Test tại hỗ trợ, hoặc nhịp hồi vol thấp sau khi giá vượt kháng cự với volume cao (Sign of Strength).</li>
    </ol>

    <h2>2. Chuỗi yếu kém: setup BÁN hoàn chỉnh</h2>
    <ol class="steps">
      <li><b>Dấu hiệu yếu kém đầu tiên</b>: Buying Climax / End of Rising Market.</li>
      <li><b>Giảm tự động</b>: xác định biên dưới vùng phân phối.</li>
      <li><b>Xác nhận</b>: Upthrust hoặc No Demand khi giá hồi lên vùng cao.</li>
      <li><b>Điểm vào</b>: No Demand tại kháng cự, hoặc nhịp hồi vol thấp sau khi giá phá hỗ trợ với volume cao.</li>
    </ol>

    <h2>3. Quản trị rủi ro</h2>
    <ul class="checklist">
      <li>Rủi ro <b>0.5% – 1%</b> tài khoản mỗi lệnh.</li>
      <li>R:R tối thiểu <b>1:2</b>. Tín hiệu VSA thường cho SL ngắn (ngoài nến tín hiệu) nên R:R tốt là khả thi.</li>
      <li>Chốt lời một phần tại kháng cự/hỗ trợ đầu tiên, dời SL về hòa vốn.</li>
      <li>Thoát lệnh sớm khi xuất hiện <b>tín hiệu VSA ngược chiều mạnh</b> (ví dụ đang mua mà gặp Upthrust vol cao).</li>
      <li>Giới hạn lỗ ngày 2%, tuần 5%.</li>
    </ul>

    <h2>4. Khối lượng vị thế</h2>
    <div class="callout">
      <b class="c-title">Khối lượng = (Vốn × % rủi ro) ÷ (Khoảng cách SL × Giá trị mỗi đơn vị giá)</b>
      <p>Ví dụ cổ phiếu: vốn 200 triệu, rủi ro 1% = 2 triệu; entry 50,000đ, SL 48,500đ (cách 1,500đ) → khối lượng = 2,000,000 ÷ 1,500 ≈ <b>1,300 cổ phiếu</b>.</p>
    </div>

    <h2>5. Những điều VSA KHÔNG làm được</h2>
    <ul>
      <li>Không dự đoán chính xác đỉnh/đáy, chỉ cho biết <b>xác suất nghiêng về bên nào</b>.</li>
      <li>Không hoạt động tốt ở thị trường thanh khoản thấp hoặc khi có tin tức đột biến.</li>
      <li>Cần thời gian luyện tập để đọc bối cảnh chính xác.</li>
    </ul>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Mua: SC/SV → AR → Test/Shakeout → No Supply/hồi vol thấp.</li>
        <li>Bán: BC → AR → Upthrust/No Demand → hồi vol thấp sau khi phá hỗ trợ.</li>
        <li>Rủi ro ≤ 1%, R:R ≥ 1:2, thoát khi có tín hiệu ngược chiều mạnh.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Checklist giao dịch VSA</h2>
    <ul class="checklist">
      <li>Bối cảnh nền khung lớn rõ ràng (mạnh hoặc yếu)</li>
      <li>Lệnh thuận bối cảnh nền</li>
      <li>Giá ở vị trí quan trọng: hỗ trợ/kháng cự, biên kênh, vùng volume cao cũ</li>
      <li>Tín hiệu VSA đạt đủ tiêu chuẩn (volume, spread, close)</li>
      <li>Có nến xác nhận</li>
      <li>SL ngoài nến tín hiệu/vùng; R:R ≥ 1:2</li>
      <li>Khối lượng tính đúng theo rủi ro ≤ 1%</li>
      <li>Không có tin tức lớn sắp ra</li>
    </ul>

    <h3>Mẫu nhật ký giao dịch VSA</h3>
    <div class="table-wrap"><table>
      <tr><th>Mục</th><th>Ví dụ</th></tr>
      <tr><td>Bối cảnh nền</td><td>D1: Selling Climax 12/3, Test thành công 20/3</td></tr>
      <tr><td>Tín hiệu</td><td>H1: No Supply tại hỗ trợ đổi vai trò</td></tr>
      <tr><td>Entry / SL / TP</td><td>2,319 / 2,309 / 2,350 – 2,380</td></tr>
      <tr><td>Kết quả</td><td>+3.1R (chốt 50% TP1, 50% TP2 tại 2,372)</td></tr>
      <tr><td>Bài học</td><td>Volume nhịp hồi cạn dần là dấu hiệu tốt, chờ đủ nến xác nhận</td></tr>
    </table></div>

    <div class="callout tip">
      <b class="c-title">Lộ trình luyện tập</b>
      <ol>
        <li>Tuần 1–2: mỗi ngày đánh dấu 5 tín hiệu VSA trên biểu đồ quá khứ (D1 cổ phiếu/vàng).</li>
        <li>Tuần 3–6: backtest 50 lệnh theo checklist, ghi nhật ký.</li>
        <li>Tháng 2–3: giao dịch demo, rủi ro 1%.</li>
        <li>Sau đó: tài khoản thật nhỏ, chỉ tăng khi thống kê có kỳ vọng dương.</li>
      </ol>
    </div>
  `,
  examples: [
    {
      title: 'Chuỗi sức mạnh hoàn chỉnh → lệnh MUA',
      desc: 'Selling Climax → Automatic Rally → Test thành công → No Supply → vào lệnh.',
      chart: {
        seed: 42, start: 115, height: 410, volume: true, volAvg: true,
        seq: [ { to: 105, n: 6, vol: 1.2 }, { c: [105, 105.3, 101.0, 103.2], vol: 3.2, mark: 'SC' }, { to: 108.5, n: 4, vol: 1.2, mark: 'AR' }, { to: 103.8, n: 4, vol: 0.8 },
          { c: [103.8, 104.0, 102.2, 103.9], vol: 0.4, mark: 'T' }, { to: 107.4, n: 3, vol: 1.2 }, { to: 105.8, n: 2, vol: 0.7 }, { c: [105.8, 106.0, 105.3, 105.6], vol: 0.3, mark: 'NS' }, { to: 113, n: 5, vol: 1.5 } ],
        ann: [
          { type: 'box', x1: 'SC', label: '① SC', color: 'green', below: true },
          { type: 'point', at: 'AR.h', text: '② AR', color: 'navy' },
          { type: 'box', x1: 'T', label: '③ Test', color: 'green', below: true },
          { type: 'box', x1: 'NS', label: '④ No Supply', color: 'green', below: true },
          { type: 'vnote', x: 'SC', text: 'Cực cao', color: 'green' }, { type: 'vnote', x: 'T', text: 'Thấp', color: 'green' }, { type: 'vnote', x: 'NS', text: 'Thấp', color: 'green' },
          { type: 'trade', x1: 'NS+1', x2: 'end', entry: 106.1, sl: 105.0, tp: 112.5 }
        ]
      },
      legend: [['green', 'Chuỗi tín hiệu sức mạnh']],
      steps: [
        '<b>① Selling Climax</b>: vol cực cao, đóng cửa xa đáy. Dòng tiền lớn hấp thụ cung.',
        '<b>② Automatic Rally</b>: giá bật lên, đánh dấu biên trên.',
        '<b>③ Test</b>: giá quay về vùng climax với vol thấp, đóng cao. Cung đã cạn.',
        '<b>④ No Supply</b>: nhịp điều chỉnh nhỏ vol cạn kiệt. Vào lệnh mua trên đỉnh nến, SL dưới đáy, TP vượt AR. R:R > 1:5.'
      ]
    },
    {
      title: 'Chuỗi yếu kém hoàn chỉnh → lệnh BÁN',
      desc: 'Buying Climax → giảm tự động → Upthrust → No Demand → vào lệnh.',
      chart: {
        seed: 44, start: 100, height: 410, volume: true, volAvg: true,
        seq: [ { to: 110, n: 6, vol: 1.2 }, { c: [110, 114, 109.7, 111.5], vol: 3.2, mark: 'BC' }, { to: 106.5, n: 4, vol: 1.2, mark: 'AR' }, { to: 111, n: 4, vol: 0.9 },
          { c: [111, 113.6, 110.8, 111.1], vol: 2.2, mark: 'UT' }, { to: 108, n: 3, vol: 1.2 }, { to: 109.5, n: 2, vol: 0.7 }, { c: [109.5, 109.9, 109.3, 109.7], vol: 0.3, mark: 'ND' }, { to: 102, n: 5, vol: 1.5 } ],
        ann: [
          { type: 'box', x1: 'BC', label: '① BC', color: 'red' },
          { type: 'point', at: 'AR.l', text: '② AR', color: 'navy' },
          { type: 'box', x1: 'UT', label: '③ Upthrust', color: 'red' },
          { type: 'box', x1: 'ND', label: '④ No Demand', color: 'red' },
          { type: 'vnote', x: 'BC', text: 'Cực cao', color: 'red' }, { type: 'vnote', x: 'UT', text: 'Cao', color: 'red' }, { type: 'vnote', x: 'ND', text: 'Thấp', color: 'red' },
          { type: 'trade', x1: 'ND+1', x2: 'end', entry: 109.1, sl: 110.2, tp: 102.5 }
        ]
      },
      legend: [['red', 'Chuỗi tín hiệu yếu kém']],
      steps: [
        '<b>① Buying Climax</b>: vol cực cao, đóng cửa xa đỉnh. Dòng tiền lớn bán ra.',
        '<b>② Automatic Reaction</b>: giá giảm, đánh dấu biên dưới vùng phân phối.',
        '<b>③ Upthrust</b>: giá vọt lên vùng cao rồi đóng sát đáy, vol cao.',
        '<b>④ No Demand</b>: nhịp hồi nhỏ vol cạn kiệt. Bán dưới đáy nến, SL trên đỉnh, TP dưới AR. R:R > 1:5.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Thứ tự đúng của chuỗi sức mạnh (setup mua) là gì?',
      options: ['Upthrust → No Demand → BC', 'Selling Climax → Automatic Rally → Test → No Supply', 'No Demand → Buying Climax', 'Ngẫu nhiên'], answer: 1,
      explain: 'Hấp thụ cung → bật lên → kiểm tra cung → cung cạn → vào lệnh.' },
    { level: 1, q: 'Rủi ro khuyến nghị cho mỗi lệnh là?',
      options: ['0.5% – 1% tài khoản', '10%', '25%', 'Không giới hạn'], answer: 0,
      explain: 'Rủi ro nhỏ giúp tồn tại qua chuỗi thua.' },
    { level: 2, q: 'Thứ tự đúng của chuỗi yếu kém (setup bán) là gì?',
      options: ['Buying Climax → Automatic Reaction → Upthrust/No Demand → vào lệnh bán', 'Selling Climax → Test → mua', 'No Supply → Shakeout', 'Test → SC'], answer: 0,
      explain: 'Phân phối → giảm tự động → xác nhận cầu cạn → bán.' },
    { level: 2, q: 'Vốn 200 triệu, rủi ro 1%, entry 50,000đ, SL 48,500đ. Khối lượng cổ phiếu xấp xỉ?',
      options: ['400 cổ phiếu', '1,300 cổ phiếu', '4,000 cổ phiếu', '13,000 cổ phiếu'], answer: 1,
      explain: 'Rủi ro 2,000,000đ ÷ 1,500đ/cổ phiếu ≈ 1,333 → làm tròn xuống khoảng 1,300.' },
    { level: 2, q: 'Đang giữ lệnh mua, xuất hiện Upthrust vol cao tại kháng cự. Nên làm gì?',
      options: ['Mua thêm', 'Cân nhắc thoát lệnh hoặc chốt phần lớn: tín hiệu ngược chiều mạnh', 'Bỏ SL', 'Không làm gì'], answer: 1,
      explain: 'Tín hiệu VSA ngược chiều mạnh là lý do hợp lý để thoát sớm.' },
    { level: 2, q: 'Quan sát biểu đồ. Điểm vào lệnh tối ưu là nến nào?',
      chart: { seed: 42, start: 115, height: 340, volume: true, volAvg: true,
        seq: [ { to: 105, n: 6, vol: 1.2 }, { c: [105, 105.3, 101.0, 103.2], vol: 3.2, mark: 'A' }, { to: 108.5, n: 4, vol: 1.2, mark: 'B' }, { to: 103.8, n: 4, vol: 0.8 },
          { c: [103.8, 104.0, 102.2, 103.9], vol: 0.4, mark: 'C' }, { to: 107.4, n: 3, vol: 1.2, mark: 'DD' }, { to: 106.5, n: 1, vol: 1 } ],
        ann: [ { type: 'box', x1: 'A', label: 'A', color: 'navy', below: true }, { type: 'point', at: 'B.h', text: 'B', color: 'navy' }, { type: 'box', x1: 'C', label: 'C', color: 'navy', below: true }, { type: 'point', at: 'DD.h', text: 'D', color: 'navy' } ] },
      options: ['A – ngay tại Selling Climax', 'B – đỉnh Automatic Rally', 'C – Test thành công với vol thấp, đóng cao', 'D – mua đuổi đỉnh'], answer: 2,
      explain: 'C xác nhận cung đã cạn, SL ngắn (dưới đáy nến test). A quá sớm, B và D là mua đuổi.' },
    { level: 3, q: 'Hệ thống VSA có tỉ lệ thắng 45%, R:R trung bình 1:2.5. Kỳ vọng mỗi lệnh?',
      options: ['−0.1R', '+0.575R', '+1.5R', '+2.5R'], answer: 1,
      explain: '0.45 × 2.5 − 0.55 × 1 = +0.575R.' },
    { level: 3, q: 'Điều nào VSA KHÔNG làm được?',
      options: ['Nhận diện hoạt động của dòng tiền lớn qua volume', 'Dự đoán chính xác tuyệt đối đỉnh/đáy', 'Đánh giá sức mạnh/yếu kém', 'Lọc tín hiệu theo bối cảnh'], answer: 1,
      explain: 'VSA cho xác suất nghiêng về một phía, không dự đoán chính xác tuyệt đối.' },
    { level: 3, q: 'Sau chuỗi yếu kém, giá phá hỗ trợ với volume cao rồi hồi lên với volume thấp. Đây là cơ hội gì?',
      options: ['Mua vì giá hồi', 'Bán: nhịp hồi vol thấp sau khi phá hỗ trợ là điểm vào thuận xu hướng giảm mới', 'Đứng ngoài vì không rõ', 'Mua gấp đôi'], answer: 1,
      explain: 'Phá vỡ có vol (Sign of Weakness) + hồi không có cầu = điểm bán chất lượng.' },
    { level: 3, q: 'Tình huống nào đủ điều kiện vào lệnh theo checklist VSA?',
      options: ['No Demand giữa xu hướng tăng khỏe, không có kháng cự', 'D1 vừa có SC + Test, H4 giá về hỗ trợ đổi vai trò với vol thấp, H1 có No Supply + nến xác nhận, R:R 1:3, rủi ro 1%', 'No Supply khi bối cảnh D1 yếu, ngay trước tin CPI', 'Upthrust vol thấp giữa vùng đi ngang, R:R 1:1'], answer: 1,
      explain: 'Đáp án B đủ: bối cảnh + vị trí + tín hiệu + xác nhận + R:R + rủi ro.' }
  ]
}

]);
