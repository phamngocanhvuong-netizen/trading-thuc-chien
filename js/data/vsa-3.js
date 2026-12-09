/* ==========================================================
   KHÓA HỌC VSA  |  Phần 3 (Chuyên sâu): Bài 9 – 10
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
window.TT_LESSONS['vsa'] = (window.TT_LESSONS['vsa'] || []).concat([

/* ======================================================
   BÀI 9 — TÍN HIỆU VSA NÂNG CAO
   ====================================================== */
{
  id: 'l9',
  level: 4,
  duration: '50 phút',
  title: 'Tín hiệu nâng cao: Bag Holding, Two-bar Reversal & End of Rising Market',
  summary: 'Những tín hiệu VSA ít gặp nhưng có độ tin cậy cao: Bag Holding ở đáy, đảo chiều hai nến, End of Rising Market, Pseudo Upthrust và Reverse Upthrust.',
  goals: 'Nhận ra các mẫu hình VSA phức tạp gồm 2–3 nến và đặt chúng vào đúng bối cảnh để giao dịch đảo chiều có rủi ro thấp.',
  theory: `
    <h2>1. Bag Holding (Ôm hàng)</h2>
    <div class="def"><b>Bag Holding</b>: sau một xu hướng giảm dài, xuất hiện <b>nến giảm biên độ rộng, volume cực cao, nhưng đóng cửa ở giữa hoặc gần đỉnh</b>. Tiếp theo là vài nến đi ngang volume giảm dần. Dòng tiền lớn đang "ôm" toàn bộ hàng bán tháo.</div>
    <p>Bag Holding giống Selling Climax nhưng thường kéo dài 2–4 nến volume cao liên tiếp, giá đóng cửa không còn tạo đáy mới. Đây là dấu hiệu chuyển giao tài sản từ tay yếu sang tay mạnh.</p>

    <h2>2. Two-bar Reversal (Đảo chiều hai nến)</h2>
    <div class="table-wrap"><table>
      <tr><th></th><th>Đảo chiều tăng</th><th>Đảo chiều giảm</th></tr>
      <tr><td>Nến 1</td><td>Giảm, biên độ rộng, đóng gần đáy, volume cao</td><td>Tăng, biên độ rộng, đóng gần đỉnh, volume cao</td></tr>
      <tr><td>Nến 2</td><td>Tăng, mở gần đáy nến 1, đóng gần/trên đỉnh nến 1, volume cao</td><td>Giảm, mở gần đỉnh nến 1, đóng gần/dưới đáy nến 1, volume cao</td></tr>
      <tr><td>Ý nghĩa</td><td>Mọi lệnh bán của nến 1 bị hấp thụ ngay lập tức</td><td>Mọi lệnh mua của nến 1 bị bán hết ngay lập tức</td></tr>
    </table></div>
    <p>Điểm mấu chốt: <b>cả hai nến đều có volume cao</b>. Nến 2 volume thấp không có giá trị.</p>

    <h2>3. End of Rising Market (Kết thúc thị trường tăng)</h2>
    <p>Ở đỉnh xu hướng tăng kéo dài, xuất hiện nến tăng <b>volume cực cao</b> (cao nhất nhiều tháng), nhưng biên độ <b>hẹp</b> và đóng cửa <b>ở giữa hoặc gần đáy</b>. Nỗ lực khổng lồ nhưng kết quả nhỏ: lượng cung đổ ra đủ chặn mọi lực mua. Nến sau đó thường là No Demand hoặc giảm mạnh.</p>

    <h2>4. Pseudo Upthrust và Reverse Upthrust</h2>
    <ul>
      <li><b>Pseudo Upthrust</b>: trông như Upthrust (râu trên dài, đóng gần đáy) nhưng <b>volume thấp</b>, xuất hiện trong xu hướng tăng khỏe. Dòng tiền lớn dọa người mua, không phải đang bán. Thường là bẫy để mua giá rẻ hơn.</li>
      <li><b>Reverse Upthrust</b> (Upthrust đảo): râu dưới dài, đóng gần đỉnh, volume cao ở đáy, tương tự Shakeout nhưng xảy ra trong vùng đi ngang hẹp.</li>
    </ul>

    <div class="callout warn"><b class="c-title">Tín hiệu hiếm = cần bối cảnh chặt</b><p>Các mẫu hình này hiếm và dễ bị "nhìn thấy" khắp nơi nếu nới lỏng tiêu chí. Luôn kiểm tra: xu hướng trước đó đủ dài chưa? Volume có thực sự là cao nhất/thấp nhất trong vùng so sánh không?</p></div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Bag Holding: chuỗi nến giảm volume cực cao nhưng đóng không thấp hơn → tay mạnh gom hàng.</li>
        <li>Two-bar Reversal: hai nến ngược chiều, cả hai volume cao, nến 2 xóa nến 1.</li>
        <li>End of Rising Market: volume cao nhất, biên độ hẹp, đóng giữa/thấp ở đỉnh xu hướng.</li>
        <li>Pseudo Upthrust: hình dạng Upthrust nhưng volume thấp → thường là bẫy trong xu hướng tăng.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Quy trình giao dịch Two-bar Reversal tăng</h2>
    <ol class="steps">
      <li><b>Bối cảnh</b>: giá đã giảm ít nhất 2 nhịp, đang ở hỗ trợ khung lớn hoặc vùng volume cao trong quá khứ.</li>
      <li><b>Nến 1</b>: giảm rộng, đóng gần đáy, volume trên 1.5 lần trung bình.</li>
      <li><b>Nến 2</b>: tăng rộng, đóng cửa ≥ 70% chiều cao nến 1, volume ≥ nến 1.</li>
      <li><b>Entry</b>: Buy Stop trên đỉnh nến 2, hoặc chờ một nhịp hồi No Supply.</li>
      <li><b>SL</b>: dưới đáy thấp nhất của hai nến.</li>
      <li><b>Hủy</b>: nếu nến 3 giảm mạnh với volume cao, đóng dưới giữa nến 2.</li>
    </ol>

    <h2>Phân biệt Upthrust và Pseudo Upthrust</h2>
    <div class="table-wrap"><table>
      <tr><th></th><th>Upthrust thật</th><th>Pseudo Upthrust</th></tr>
      <tr><td>Volume</td><td>Cao</td><td>Thấp</td></tr>
      <tr><td>Bối cảnh</td><td>Sau tăng dài, tại kháng cự, đã có dấu hiệu yếu</td><td>Trong xu hướng tăng khỏe, chưa có dấu hiệu yếu</td></tr>
      <tr><td>Nến tiếp theo</td><td>No Demand hoặc giảm</td><td>Test / No Supply rồi tăng</td></tr>
      <tr><td>Hành động</td><td>Tìm bán</td><td>Tìm mua ở nhịp test sau đó</td></tr>
    </table></div>

    <div class="callout tip"><b class="c-title">Đo volume bằng số</b><p>Dùng đường trung bình volume 20 kỳ. "Cao" = trên 1.5 lần trung bình, "cực cao" = trên 2.5 lần, "thấp" = dưới 0.7 lần. Tiêu chí bằng số giúp bạn không tự lừa mình.</p></div>
  `,
  examples: [
    {
      title: 'Bag Holding ở đáy xu hướng giảm',
      desc: 'Chuỗi nến volume cực cao, đóng cửa không thấp hơn: dòng tiền lớn gom toàn bộ hàng bán tháo.',
      chart: {
        seed: 931, start: 112, height: 420, volume: true, volAvg: true,
        seq: [ { to: 104, n: 7, vol: 1.1 }, { c: [104, 104.3, 100.8, 102.2], vol: 3.2, mark: 'B1' }, { c: [102.2, 103.0, 100.9, 102.6], vol: 2.8, mark: 'B2' }, { c: [102.6, 103.1, 101.2, 102.4], vol: 2.4, mark: 'B3' },
          { to: 102.8, n: 3, vol: [0.9, 0.7, 0.5] }, { to: 107.5, n: 5, vol: 1.3 } ],
        ann: [
          { type: 'box', x1: 'B1', x2: 'B3', label: 'Bag Holding', color: 'green', below: true },
          { type: 'vnote', x: 'B1', text: 'Cực cao', color: 'green' },
          { type: 'zone', x1: 'B1', x2: 'end', y1: 100.8, y2: 101.3, color: 'blue', opacity: 0.12, label: 'Đáy được bảo vệ', labelPos: 'right', labelBelow: true }
        ]
      },
      legend: [['green', 'Chuỗi hấp thụ'], ['blue', 'Đáy vùng hấp thụ']],
      steps: [
        'Xu hướng giảm dài, rồi ba nến liên tiếp volume cực cao.',
        'Cả ba nến đều đóng cửa ở giữa hoặc nửa trên, không tạo đáy đóng cửa mới: lực bán bị hấp thụ.',
        'Sau đó volume giảm dần trong vùng đi ngang (cung cạn), rồi giá tăng.'
      ]
    },
    {
      title: 'Two-bar Reversal tăng tại hỗ trợ',
      desc: 'Nến giảm volume cao bị nến tăng volume cao xóa sạch ngay lập tức.',
      chart: {
        seed: 932, start: 108, height: 420, volume: true, volAvg: true,
        seq: [ { to: 103.5, n: 5, vol: 1 }, { c: [103.5, 103.7, 100.6, 100.9], vol: 2.2, mark: 'N1' }, { c: [100.9, 103.9, 100.7, 103.6], vol: 2.6, mark: 'N2' },
          { to: 103.0, n: 2, vol: [0.6, 0.5], mark: 'NS' }, { to: 107.6, n: 5, vol: 1.3 } ],
        ann: [
          { type: 'box', x1: 'N1', x2: 'N2', label: 'Two-bar Reversal', color: 'green', below: true },
          { type: 'vnote', x: 'N1', text: 'Cao', color: 'red', dx: -14 }, { type: 'vnote', x: 'N2', text: 'Cao', color: 'green', dx: 14 },
          { type: 'trade', x1: 'NS+1', x2: 'end', entry: 104.0, sl: 100.4, tp: 107.4 }
        ]
      },
      legend: [['green', 'Mẫu hình đảo chiều']],
      steps: [
        'Nến N1 giảm mạnh, volume cao: trông như lực bán áp đảo.',
        'Nến N2 tăng mạnh, đóng gần đỉnh N1, volume còn cao hơn: toàn bộ lực bán bị hấp thụ.',
        'Hai nến hồi volume thấp (No Supply) xác nhận. Buy Stop trên đỉnh N2, SL dưới đáy hai nến.'
      ]
    },
    {
      title: 'End of Rising Market',
      desc: 'Volume cao nhất xu hướng, biên độ hẹp, đóng thấp: đỉnh của thị trường tăng.',
      chart: {
        seed: 933, start: 100, height: 420, volume: true, volAvg: true,
        seq: [ { to: 106, n: 5, vol: 1.1 }, { to: 109.5, n: 4, vol: 1.3 }, { c: [109.5, 110.4, 109.3, 109.6], vol: 3.3, mark: 'END' },
          { c: [109.6, 110.0, 109.2, 109.4], vol: 0.6, mark: 'ND' }, { to: 104.5, n: 5, vol: 1.4 } ],
        ann: [
          { type: 'box', x1: 'END', label: 'End of Rising Market', color: 'red' },
          { type: 'vnote', x: 'END', text: 'Cao nhất', color: 'red' },
          { type: 'box', x1: 'ND', label: 'No Demand', color: 'orange', below: true }
        ]
      },
      legend: [['red', 'Nỗ lực lớn, kết quả nhỏ'], ['orange', 'Xác nhận yếu']],
      steps: [
        'Xu hướng tăng dài; volume tăng dần theo giá.',
        'Nến END: volume cao nhất cả xu hướng nhưng biên độ hẹp, đóng gần giữa/đáy. Cung lớn đã xuất hiện.',
        'Nến sau là No Demand: phe mua biến mất. Giá giảm mạnh sau đó.'
      ]
    }
  ],
  exercises: TT_MIX([
    { level: 2, q: 'Đặc điểm cốt lõi của Bag Holding?',
      options: ['Chuỗi nến giảm volume thấp', 'Chuỗi nến giảm volume cực cao nhưng đóng cửa ở giữa/gần đỉnh, không tạo đáy đóng cửa mới', 'Nến tăng volume thấp ở đỉnh', 'Gap giảm'],
      answer: 1, explain: 'Volume cực cao mà giá không giảm thêm = lực bán bị hấp thụ hoàn toàn.' },
    { level: 2, q: 'Trong Two-bar Reversal, điều kiện volume là gì?',
      options: ['Chỉ nến 1 có volume cao', 'Cả hai nến đều có volume cao', 'Cả hai nến volume thấp', 'Volume không quan trọng'],
      answer: 1, explain: 'Nến 2 phải có volume cao để chứng minh lực đối ứng thực sự.' },
    { level: 2, q: 'End of Rising Market có tổ hợp nào?',
      options: ['Volume thấp, biên độ rộng, đóng cao', 'Volume cao nhất, biên độ hẹp, đóng giữa/thấp, sau xu hướng tăng dài', 'Volume trung bình, đóng cao', 'Gap tăng'],
      answer: 1, explain: 'Nỗ lực cực lớn nhưng kết quả nhỏ ở đỉnh = cung xuất hiện.' },
    { level: 2, q: 'Pseudo Upthrust khác Upthrust thật ở điểm nào?',
      options: ['Pseudo Upthrust có volume thấp', 'Pseudo Upthrust có volume cực cao', 'Pseudo Upthrust đóng cửa gần đỉnh', 'Không khác nhau'],
      answer: 0, explain: 'Hình dạng giống, nhưng volume thấp cho thấy không có lực bán thật.' },
    { level: 3, q: 'Volume trung bình 20 kỳ là 10.000. Theo quy ước bài học, nến có volume 26.000 được xếp loại?',
      options: ['Thấp', 'Trung bình', 'Cao', 'Cực cao (trên 2.5 lần)'],
      answer: 3, explain: '26.000 / 10.000 = 2.6 lần > 2.5 → cực cao.' },
    { level: 3, q: 'Xu hướng tăng khỏe, chưa có dấu hiệu yếu. Xuất hiện nến râu trên dài, đóng gần đáy, volume 0.6 lần trung bình. Nến sau là No Supply. Hành động?',
      options: ['Bán vì Upthrust', 'Đây là Pseudo Upthrust; tìm mua ở nhịp test/No Supply', 'Đứng ngoài vĩnh viễn', 'Bán khống với SL rộng'],
      answer: 1, explain: 'Volume thấp + bối cảnh khỏe + No Supply → bẫy dọa người mua, không phải cung thật.' },
    { level: 3, q: 'Quan sát biểu đồ. Hai nến được đánh dấu là mẫu hình gì?',
      chart: {
        seed: 934, start: 100, height: 320, volume: true, volAvg: true,
        seq: [ { to: 106, n: 5, vol: 1 }, { c: [106, 109.0, 105.9, 108.8], vol: 2.3, mark: 'A' }, { c: [108.8, 109.1, 105.6, 105.9], vol: 2.7, mark: 'B' }, { to: 102.5, n: 4, vol: 1.2 } ],
        ann: [ { type: 'box', x1: 'A', x2: 'B', label: '?', color: 'orange' } ]
      },
      options: ['Two-bar Reversal giảm', 'Bag Holding', 'No Supply', 'Test thành công'],
      answer: 0, explain: 'Nến tăng rộng volume cao bị nến giảm rộng volume cao hơn xóa sạch → đảo chiều giảm hai nến.' },
    { level: 3, q: 'Two-bar Reversal tăng: nến 2 đóng cửa chỉ ở 40% chiều cao nến 1, volume thấp hơn nến 1 nhiều. Đánh giá?',
      options: ['Tín hiệu mạnh', 'Không đạt chuẩn: nến 2 không xóa được nến 1 và thiếu volume', 'Đảo chiều giảm', 'Bag Holding'],
      answer: 1, explain: 'Tiêu chí: nến 2 đóng ≥ 70% chiều cao nến 1 và volume ≥ nến 1.' },
    { level: 4, q: 'Two-bar Reversal tăng: đáy hai nến 1.0805, đỉnh nến 2 là 1.0862. Kháng cự gần nhất 1.0990. Buy Stop 1.0865, SL 1.0800. R:R?',
      options: ['1:1', '1:1.5', '1:1.9', '1:3'],
      answer: 2, explain: 'Rủi ro 65 pip, lợi nhuận 125 pip ≈ 1:1.9.' },
    { level: 4, q: 'Sau End of Rising Market, giá giảm 3 nến rồi hồi lên với 2 nến tăng biên độ hẹp, volume 0.5 lần trung bình, chạm đáy nến END. Kế hoạch?',
      options: ['Mua vì xu hướng tăng tiếp', 'Nhịp hồi No Demand tại vùng cung → bán, SL trên đỉnh nến END', 'Đứng ngoài vì không có tín hiệu', 'Mua với khối lượng nhỏ'],
      answer: 1, explain: 'Hồi lên vùng cung với volume thấp = không có cầu. Điểm bán rủi ro thấp.' },
    { level: 4, q: 'Bạn thấy "Bag Holding" sau một nhịp giảm chỉ 3 nến, giữa vùng đi ngang, volume 1.3 lần trung bình. Nhận định?',
      options: ['Bag Holding chuẩn, mua mạnh', 'Không đạt tiêu chí: thiếu xu hướng giảm dài, volume không cực cao, sai bối cảnh', 'Two-bar Reversal', 'End of Rising Market'],
      answer: 1, explain: 'Bag Holding cần xu hướng giảm kéo dài và volume cực cao. Nới tiêu chí là tự lừa mình.' },
    { level: 4, q: 'Nến 1 giảm rộng, vol 2.0x. Nến 2 tăng rộng đóng gần đỉnh nến 1, vol 2.4x. Nến 3 giảm rộng, vol 2.2x, đóng dưới giữa nến 2. Hành động?',
      options: ['Vào lệnh mua ngay', 'Hủy kế hoạch mua: nến 3 cho thấy cung quay lại mạnh, mẫu hình thất bại', 'Mua thêm', 'Dời SL xa hơn'],
      answer: 1, explain: 'Điều kiện hủy: nến 3 giảm mạnh, volume cao, đóng dưới giữa nến 2.' }
  ])
},

/* ======================================================
   BÀI 10 — EFFORT TO RISE/FALL, HẤP THỤ & BREAKOUT
   ====================================================== */
{
  id: 'l10',
  level: 4,
  duration: '50 phút',
  title: 'Effort to Rise/Fall, hấp thụ tại kháng cự & breakout có xác nhận volume',
  summary: 'Đọc dòng tiền trong các cú phá vỡ: Effort to Rise/Fall, hấp thụ (absorption) tại kháng cự, phân biệt breakout thật và giả bằng volume, và giao dịch "back-up" sau phá vỡ.',
  goals: 'Biết khi nào một cú phá vỡ có dòng tiền thật đứng sau, và vào lệnh an toàn ở nhịp back-up thay vì đuổi theo nến phá vỡ.',
  theory: `
    <h2>1. Effort to Rise và Effort to Fall</h2>
    <div class="def"><b>Effort to Rise</b>: nến tăng biên độ rộng, đóng gần đỉnh, volume cao, xuất hiện <b>sau</b> giai đoạn tích lũy/test. Đây là nỗ lực có kết quả: dòng tiền lớn chủ động đẩy giá. <b>Effort to Fall</b> là phiên bản ngược lại.</div>
    <p>Khác với Climax (cuối xu hướng), Effort to Rise xuất hiện ở <b>đầu</b> nhịp tăng, khi giá vừa rời vùng tích lũy.</p>

    <h2>2. Hấp thụ tại kháng cự (Absorption Volume)</h2>
    <p>Khi giá tiến tới kháng cự cũ (nơi nhiều người mua kẹt lệnh muốn hòa vốn), sẽ có nguồn cung lớn. Nếu dòng tiền lớn muốn giá đi lên, họ phải <b>hấp thụ</b> lượng cung này:</p>
    <ul class="checklist">
      <li>Nhiều nến tăng volume cao, biên độ hẹp đến trung bình, ngay dưới kháng cự.</li>
      <li>Giá không giảm sâu dù volume cao: cung bị "ăn" dần.</li>
      <li>Sau đó volume giảm (cung cạn), giá phá kháng cự dễ dàng.</li>
    </ul>

    <h2>3. Breakout thật và giả</h2>
    <div class="table-wrap"><table>
      <tr><th></th><th>Breakout thật</th><th>Breakout giả</th></tr>
      <tr><td>Trước breakout</td><td>Hấp thụ, test volume thấp</td><td>Không có dấu hiệu chuẩn bị</td></tr>
      <tr><td>Nến phá</td><td>Biên độ rộng, đóng gần đỉnh, volume cao</td><td>Râu dài, đóng thấp, hoặc volume thấp</td></tr>
      <tr><td>Nhịp back-up</td><td>Volume thấp (No Supply), giữ trên kháng cự cũ</td><td>Volume cao, giá rơi lại vào vùng</td></tr>
    </table></div>

    <h2>4. Back-up (Lùi về kiểm tra)</h2>
    <p>Sau breakout thật, giá thường lùi về kiểm tra đỉnh vùng cũ (nay là hỗ trợ). Nhịp lùi có <b>volume thấp, biên độ hẹp</b> là điểm vào lệnh tốt nhất: rủi ro ngắn, xác suất cao.</p>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Effort to Rise/Fall: nến rộng, volume cao, đóng theo hướng đi, ở đầu nhịp mới.</li>
        <li>Trước breakout thật thường có hấp thụ tại kháng cự rồi cung cạn.</li>
        <li>Breakout thật: nến rộng, đóng gần cực trị, volume cao; back-up volume thấp.</li>
        <li>Vào lệnh ở back-up, không đuổi nến phá vỡ.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Checklist breakout có dòng tiền</h2>
    <ol class="steps">
      <li><b>Chuẩn bị</b>: dưới kháng cự có giai đoạn hấp thụ (volume cao, giá không giảm sâu) và ít nhất một test volume thấp.</li>
      <li><b>Phá vỡ</b>: nến đóng cửa trên kháng cự, biên độ rộng hơn 1.5 lần trung bình, volume trên 1.5 lần trung bình.</li>
      <li><b>Không đuổi</b>: đặt cảnh báo tại đỉnh vùng cũ.</li>
      <li><b>Back-up</b>: giá lùi về vùng cũ với 1–3 nến volume dưới 0.7 lần trung bình.</li>
      <li><b>Entry</b>: Buy Stop trên đỉnh nến back-up cuối. <b>SL</b>: dưới đáy back-up hoặc dưới giữa vùng cũ.</li>
      <li><b>TP</b>: chiều cao vùng tích lũy cộng vào điểm phá vỡ (tối thiểu), hoặc kháng cự khung lớn.</li>
    </ol>

    <h3>Tình huống mẫu</h3>
    <p>Cổ phiếu đi ngang 45.000 – 50.000 trong 6 tuần. Hai tuần cuối, các nến chạm 50.000 có volume cao nhưng giá không giảm dưới 48.500 (hấp thụ). Tuần 7, nến phá đóng cửa 52.000, volume 2.1 lần trung bình. Tuần 8, giá lùi về 50.300 với volume 0.5 lần. Kế hoạch: mua 51.000 (trên đỉnh nến back-up), SL 49.400, mục tiêu 55.000 (50.000 + chiều cao vùng 5.000). R:R ≈ 1:2.5.</p>

    <div class="callout warn"><b class="c-title">Breakout volume thấp</b><p>Nến phá vỡ đóng cửa trên kháng cự nhưng volume thấp hơn trung bình: không có dòng tiền lớn tham gia. Xác suất cao là phá vỡ giả, giá sẽ quay lại vùng.</p></div>
  `,
  examples: [
    {
      title: 'Hấp thụ tại kháng cự → breakout → back-up',
      desc: 'Chu trình hoàn chỉnh của một breakout có dòng tiền.',
      chart: {
        seed: 1031, start: 101, height: 440, volume: true, volAvg: true,
        seq: [ { to: 104.6, n: 3, vol: 1 }, { to: 102.2, n: 3, vol: 0.9 }, { to: 104.5, n: 2, vol: 1.6, mark: 'AB1' }, { to: 104.0, n: 1, vol: 1.7 }, { to: 104.6, n: 2, vol: 1.8, mark: 'AB2' },
          { c: [104.6, 104.7, 103.7, 104.3], vol: 0.5, mark: 'T' }, { c: [104.3, 107.0, 104.2, 106.8], vol: 2.4, mark: 'BO' }, { to: 105.2, n: 2, vol: [0.6, 0.45], mark: 'BU' }, { to: 109.6, n: 4, vol: 1.3 } ],
        ann: [
          { type: 'zone', x1: 0, x2: 'end', y1: 104.4, y2: 104.9, color: 'red', opacity: 0.12, label: 'Kháng cự', labelPos: 'left', labelInside: true },
          { type: 'box', x1: 'AB1-1', x2: 'AB2', label: 'Hấp thụ', color: 'purple', below: true },
          { type: 'vnote', x: 'BO', text: 'Effort to Rise', color: 'green' },
          { type: 'box', x1: 'BU-1', x2: 'BU', label: 'Back-up vol thấp', color: 'blue', below: true },
          { type: 'trade', x1: 'BU+1', x2: 'end', entry: 105.8, sl: 104.1, tp: 109.3 }
        ]
      },
      legend: [['purple', 'Hấp thụ cung'], ['blue', 'Back-up']],
      steps: [
        'Giá nhiều lần chạm kháng cự với volume cao nhưng không giảm sâu: cung đang bị hấp thụ.',
        'Nến T: test volume rất thấp → cung đã cạn.',
        'Nến BO: Effort to Rise phá kháng cự, volume cao, đóng gần đỉnh.',
        'Back-up về đỉnh vùng cũ với volume thấp. Mua trên đỉnh back-up, SL dưới vùng cũ.'
      ]
    },
    {
      title: 'Breakout giả: volume thấp rồi rơi lại vào vùng',
      desc: 'Nến phá kháng cự nhưng volume thấp, back-up volume cao.',
      chart: {
        seed: 1032, start: 101, height: 420, volume: true, volAvg: true,
        seq: [ { to: 104.6, n: 3, vol: 1 }, { to: 102.4, n: 3, vol: 1 }, { to: 104.4, n: 3, vol: 1 }, { c: [104.4, 105.8, 104.3, 105.5], vol: 0.6, mark: 'FB' }, { c: [105.5, 105.6, 103.6, 103.8], vol: 1.9, mark: 'DROP' }, { to: 101.6, n: 4, vol: 1.2 } ],
        ann: [
          { type: 'zone', x1: 0, x2: 'end', y1: 104.4, y2: 104.9, color: 'red', opacity: 0.12, label: 'Kháng cự', labelPos: 'left', labelInside: true },
          { type: 'vnote', x: 'FB', text: 'Thấp', color: 'orange' }, { type: 'vnote', x: 'DROP', text: 'Cao', color: 'red' },
          { type: 'box', x1: 'FB', label: 'Phá vỡ volume thấp', color: 'orange' }
        ]
      },
      legend: [['orange', 'Phá vỡ không có dòng tiền'], ['red', 'Cung quay lại']],
      steps: [
        'Không có giai đoạn hấp thụ hay test trước breakout.',
        'Nến FB đóng trên kháng cự nhưng volume chỉ 0.6 lần trung bình: dòng tiền lớn không tham gia.',
        'Nến sau giảm mạnh volume cao, rơi lại vào vùng: breakout giả, người mua đuổi bị kẹt.'
      ]
    },
    {
      title: 'Effort to Fall: phá hỗ trợ có dòng tiền bán',
      desc: 'Sau chuỗi No Demand ở đỉnh vùng, nến giảm rộng volume cao phá hỗ trợ.',
      chart: {
        seed: 1033, start: 104, height: 420, volume: true, volAvg: true,
        seq: [ { to: 106, n: 3, vol: 1 }, { to: 103.8, n: 3, vol: 1 }, { to: 105.6, n: 3, vol: [0.6, 0.5, 0.5], mark: 'ND' }, { to: 104.0, n: 2, vol: 1 },
          { c: [104.0, 104.1, 101.6, 101.8], vol: 2.3, mark: 'EF' }, { to: 103.3, n: 2, vol: [0.6, 0.5], mark: 'BU' }, { to: 99.6, n: 4, vol: 1.3 } ],
        ann: [
          { type: 'zone', x1: 0, x2: 'end', y1: 103.4, y2: 103.9, color: 'green', opacity: 0.12, label: 'Hỗ trợ cũ', labelPos: 'left', labelBelow: true },
          { type: 'box', x1: 'ND-2', x2: 'ND', label: 'No Demand', color: 'orange' },
          { type: 'vnote', x: 'EF', text: 'Effort to Fall', color: 'red' },
          { type: 'trade', x1: 'BU+1', x2: 'end', entry: 102.9, sl: 104.3, tp: 100.0 }
        ]
      },
      legend: [['orange', 'Cầu yếu'], ['red', 'Nỗ lực bán']],
      steps: [
        'Nhịp tăng cuối của vùng có volume thấp (No Demand): phe mua không còn hứng thú.',
        'Nến EF phá hỗ trợ, biên độ rộng, đóng gần đáy, volume cao: Effort to Fall.',
        'Giá hồi về hỗ trợ cũ (nay là kháng cự) với volume thấp: bán, SL trên vùng.'
      ]
    }
  ],
  exercises: TT_MIX([
    { level: 2, q: 'Effort to Rise thường xuất hiện ở đâu?',
      options: ['Cuối xu hướng tăng dài', 'Đầu nhịp tăng, khi giá vừa rời vùng tích lũy', 'Giữa vùng đi ngang', 'Ở mọi nơi'],
      answer: 1, explain: 'Effort to Rise là nỗ lực có kết quả ở đầu nhịp; climax mới là cuối xu hướng.' },
    { level: 2, q: 'Dấu hiệu hấp thụ (absorption) dưới kháng cự?',
      options: ['Volume thấp, giá giảm sâu', 'Volume cao nhưng giá không giảm sâu, nhiều lần chạm kháng cự', 'Gap tăng', 'Không có giao dịch'],
      answer: 1, explain: 'Volume cao mà giá giữ vững = cung đang bị phe mua hấp thụ dần.' },
    { level: 2, q: 'Nhịp back-up lý tưởng sau breakout tăng có đặc điểm gì?',
      options: ['Volume cao, biên độ rộng', 'Volume thấp, biên độ hẹp, giữ trên kháng cự cũ', 'Giá rơi sâu vào vùng cũ', 'Gap giảm'],
      answer: 1, explain: 'Back-up volume thấp = không có cung, kháng cự cũ thành hỗ trợ.' },
    { level: 3, q: 'Nến phá kháng cự đóng cửa trên vùng nhưng volume chỉ 0.6 lần trung bình. Đánh giá?',
      options: ['Breakout rất mạnh', 'Thiếu dòng tiền xác nhận, khả năng phá vỡ giả cao', 'Effort to Rise', 'Không có ý nghĩa'],
      answer: 1, explain: 'Breakout thật cần volume cao để chứng minh dòng tiền lớn tham gia.' },
    { level: 3, q: 'Vùng tích lũy 45.000 – 50.000. Phá vỡ tại 50.000. Mục tiêu tối thiểu theo chiều cao vùng?',
      options: ['52.000', '55.000', '60.000', '50.500'],
      answer: 1, explain: 'Chiều cao 5.000 cộng vào điểm phá vỡ 50.000 → 55.000.' },
    { level: 3, q: 'Sau breakout, giá lùi về kháng cự cũ với nến giảm rộng, volume 1.8 lần, đóng cửa trong vùng cũ. Hành động?',
      options: ['Mua vì đang back-up', 'Không mua: back-up volume cao và rơi lại vào vùng là dấu hiệu breakout thất bại', 'Mua gấp đôi', 'Bỏ qua volume'],
      answer: 1, explain: 'Back-up hợp lệ phải volume thấp và giữ trên vùng.' },
    { level: 3, q: 'Quan sát biểu đồ. Nến được đánh dấu là gì?',
      chart: {
        seed: 1034, start: 100, height: 320, volume: true, volAvg: true,
        seq: [ { to: 103, n: 3, vol: 1 }, { to: 101, n: 3, vol: 0.9 }, { to: 102.6, n: 3, vol: 0.7 }, { c: [102.6, 105.6, 102.5, 105.4], vol: 2.4, mark: 'X' }, { to: 107, n: 3, vol: 1.2 } ],
        ann: [ { type: 'box', x1: 'X', label: '?', color: 'orange' } ]
      },
      options: ['Buying Climax', 'Effort to Rise', 'No Demand', 'Upthrust'],
      answer: 1, explain: 'Rời vùng đi ngang bằng nến rộng, đóng gần đỉnh, volume cao, ở đầu nhịp → Effort to Rise.' },
    { level: 4, q: 'Back-up: mua 51.000, SL 49.400, mục tiêu 55.000. R:R?',
      options: ['1:1.5', '1:2.5', '1:4', '1:0.8'],
      answer: 1, explain: 'Rủi ro 1.600, lợi nhuận 4.000 → 1:2.5.' },
    { level: 4, q: 'Hai cổ phiếu cùng phá kháng cự. A: trước đó có hấp thụ và test volume thấp, nến phá vol 2.2x. B: không có giai đoạn chuẩn bị, nến phá vol 1.1x. Ưu tiên?',
      options: ['B vì rẻ hơn', 'A: có đủ chuỗi chuẩn bị và dòng tiền xác nhận', 'Cả hai như nhau', 'Không mua cái nào'],
      answer: 1, explain: 'Breakout có hấp thụ + test + volume cao có xác suất thành công cao hơn nhiều.' },
    { level: 4, q: 'Bạn lỡ nến breakout (đã tăng 6% trong một phiên). Hôm sau giá tiếp tục tăng thêm 2% với volume thấp. Lựa chọn hợp lý?',
      options: ['Mua đuổi ngay với khối lượng đầy đủ', 'Chờ back-up volume thấp về vùng phá vỡ; nếu không có back-up thì chấp nhận bỏ lỡ', 'Bán khống vì tăng quá nhiều', 'Mua với SL rất xa dưới vùng tích lũy'],
      answer: 1, explain: 'Đuổi giá làm R:R kém. Kỷ luật: chỉ vào ở back-up.' },
    { level: 4, q: 'Breakout giảm (Effort to Fall) phá hỗ trợ. Giá hồi về hỗ trợ cũ với 2 nến tăng hẹp, volume 0.5x. Rồi một nến tăng rộng vol 2x vượt hẳn lên trên vùng. Hành động với lệnh bán đang có?',
      options: ['Giữ lệnh, chắc chắn sẽ giảm', 'Thoát lệnh: nến tăng rộng volume cao vượt lại vùng cho thấy cầu quay lại, breakout giảm thất bại', 'Bán thêm', 'Dời SL xa hơn'],
      answer: 1, explain: 'Bằng chứng mới (cầu mạnh) vô hiệu hóa kịch bản giảm. Thoát trước khi lỗ lớn.' },
    { level: 4, q: 'Dưới kháng cự 50.000, ba tuần liên tiếp volume cao (2x) nhưng giá đi ngang 48.800 – 50.000. Tuần thứ tư volume 0.4x, nến hẹp. Kỳ vọng?',
      options: ['Giá sẽ giảm mạnh', 'Cung đã bị hấp thụ và cạn; khả năng breakout tăng cao, chuẩn bị kế hoạch mua', 'Không có ý nghĩa', 'Bán ngay'],
      answer: 1, explain: 'Hấp thụ (volume cao, giá giữ) rồi cung cạn (volume rất thấp) là chuỗi chuẩn bị cho breakout.' }
  ])
}

]);
