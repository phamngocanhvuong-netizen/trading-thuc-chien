/* ==========================================================
   KHÓA HỌC PHƯƠNG PHÁP WYCKOFF  |  Nâng cấp chuyên sâu cho Bài 1 – 8
   ========================================================== */
(function () {
  const E = (lid, add) => TT_EXTEND('wyckoff', lid, add);

  /* ---------------- BÀI 1 ---------------- */
  E('l1', {
    theory: `
      <h2>Mở rộng: Biến ba quy luật thành ba câu hỏi</h2>
      <div class="table-wrap"><table>
        <tr><th>Quy luật</th><th>Câu hỏi khi nhìn biểu đồ</th><th>Câu trả lời dẫn tới</th></tr>
        <tr><td>Cung – Cầu</td><td>Bên nào đang kiểm soát? Nến rộng và volume lớn xuất hiện theo chiều nào?</td><td>Hướng ưu tiên giao dịch</td></tr>
        <tr><td>Nhân – Quả</td><td>Vùng đi ngang đã kéo dài bao lâu, rộng bao nhiêu?</td><td>Quy mô mục tiêu giá</td></tr>
        <tr><td>Nỗ lực – Kết quả</td><td>Volume có tương xứng với quãng đường giá không?</td><td>Cảnh báo đảo chiều hoặc xác nhận xu hướng</td></tr>
      </table></div>
      <div class="def"><b>Hài hòa và phân kỳ</b>: Hài hòa = volume tăng, giá đi xa theo xu hướng. Phân kỳ = volume tăng nhưng giá đi ít (hoặc giá đi xa nhưng volume giảm dần). Phân kỳ là nơi cần chú ý.</div>
    `,
    practice: `
      <h2>Tình huống vận dụng: phân tích một vùng đi ngang</h2>
      <ol class="steps">
        <li><b>Cung – Cầu</b>: ở biên dưới vùng, các nến giảm có volume giảm dần, nến tăng có volume tăng → cầu đang chiếm ưu thế.</li>
        <li><b>Nhân – Quả</b>: vùng kéo dài 4 tháng, rộng 15%. Nguyên nhân lớn → kỳ vọng xu hướng sau đó đáng kể (ước lượng bằng P&F ở bài 7).</li>
        <li><b>Nỗ lực – Kết quả</b>: nhịp giảm cuối có volume cao nhưng chỉ xuyên nhẹ đáy vùng → nỗ lực bán không có kết quả.</li>
        <li><b>Kết luận</b>: nhiều khả năng là tích lũy; chuẩn bị kế hoạch mua ở Spring/LPS.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Nỗ lực bán không có kết quả ở đáy',
        desc: 'Volume tăng mạnh trong nhịp giảm nhưng giá gần như không giảm thêm.',
        chart: {
          seed: 3101, start: 110, height: 420, volume: true, volAvg: true,
          seq: [ { to: 103, n: 5, vol: 1.1 }, { to: 101.5, n: 2, vol: 1.6 }, { c: [101.5, 101.7, 100.6, 101.2], vol: 2.6, mark: 'E1' }, { c: [101.2, 101.5, 100.5, 101.3], vol: 2.4, mark: 'E2' }, { to: 105.6, n: 5, vol: 1.2 } ],
          ann: [
            { type: 'box', x1: 'E1', x2: 'E2', label: 'Nỗ lực lớn, kết quả nhỏ', color: 'green', below: true },
            { type: 'vnote', x: 'E1', text: 'Cao', color: 'green', dx: -10 }
          ]
        },
        legend: [['green', 'Phân kỳ nỗ lực – kết quả']],
        steps: [
          'Nhịp giảm trước: volume trung bình, giá giảm nhanh.',
          'Hai nến cuối: volume gấp 2.5 lần nhưng giá chỉ nhích xuống chút ít, đóng cửa giữa nến.',
          'Cung đang bị hấp thụ: quy luật Nỗ lực – Kết quả báo hiệu đáy.'
        ]
      },
      {
        title: 'Nhân nhỏ – Quả nhỏ, Nhân lớn – Quả lớn',
        desc: 'So sánh hai vùng đi ngang khác độ dài và nhịp tăng sau mỗi vùng.',
        chart: {
          seed: 3102, start: 100, height: 400,
          seq: [ { to: 102, n: 2, mark: 'S1' }, { to: 100.6, n: 2 }, { to: 101.8, n: 2, mark: 'E1' }, { to: 104.5, n: 3 },
            { to: 103, n: 2, mark: 'S2' }, { to: 104.4, n: 2 }, { to: 102.8, n: 2 }, { to: 104.3, n: 2 }, { to: 103, n: 2 }, { to: 104.2, n: 2, mark: 'E2' }, { to: 111, n: 5 } ],
          ann: [
            { type: 'zone', x1: 'S1-1', x2: 'E1', y1: 100.4, y2: 102.2, color: 'gray', opacity: 0.1, label: 'Nhân nhỏ', labelPos: 'left', labelBelow: true },
            { type: 'zone', x1: 'S2-1', x2: 'E2', y1: 102.6, y2: 104.7, color: 'blue', opacity: 0.1, label: 'Nhân lớn', labelPos: 'left', labelBelow: true },
            { type: 'label', x: 'E1+2', y: 105.4, text: 'Quả nhỏ', color: 'gray' },
            { type: 'label', x: 'end', y: 111.8, text: 'Quả lớn', color: 'blue', anchor: 'end' }
          ]
        },
        legend: [['blue', 'Vùng tích lũy dài hơn']],
        steps: [
          'Vùng thứ nhất ngắn (6 nến) → nhịp tăng sau đó ngắn.',
          'Vùng thứ hai dài gấp đôi → nhịp tăng sau đó lớn hơn nhiều.',
          'Thời gian và độ rộng tích lũy là "nhiên liệu" cho xu hướng kế tiếp.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Quy luật Nhân – Quả giúp trả lời câu hỏi nào?',
        options: ['Hướng giao dịch', 'Quy mô (mục tiêu) của xu hướng tiếp theo', 'Thời điểm chính xác vào lệnh', 'Mức phí giao dịch'],
        answer: 1, explain: 'Độ dài/độ rộng vùng tích lũy (nhân) quyết định quy mô xu hướng (quả).' },
      { level: 3, q: 'Volume gấp 2.5 lần trung bình nhưng giá giảm rất ít, đóng giữa nến, ở đáy xu hướng giảm. Quy luật nào đang lên tiếng?',
        options: ['Nhân – Quả', 'Nỗ lực – Kết quả: cung bị hấp thụ', 'Cung – Cầu: cung áp đảo', 'Không quy luật nào'],
        answer: 1, explain: 'Nỗ lực lớn mà kết quả nhỏ → có lực đối ứng (cầu) đang hấp thụ.' },
      { level: 3, q: 'Dấu hiệu "hài hòa" trong xu hướng tăng là gì?',
        options: ['Volume tăng khi giá tăng, giảm khi giá điều chỉnh', 'Volume giảm khi giá tăng', 'Volume cao khi giá điều chỉnh', 'Volume không đổi'],
        answer: 0, explain: 'Nỗ lực và kết quả cùng chiều, xu hướng khỏe.' },
      { level: 4, q: 'Hai cổ phiếu cùng phá vỡ tích lũy. A tích lũy 2 tuần, B tích lũy 5 tháng, độ rộng vùng tương đương. Kỳ vọng nào hợp lý?',
        options: ['A tăng mạnh hơn B', 'B có tiềm năng tăng lớn hơn do nguyên nhân lớn hơn', 'Như nhau', 'Không thể so sánh'],
        answer: 1, explain: 'Nhân lớn hơn → quả lớn hơn (về nguyên tắc).' },
      { level: 4, q: 'Ở biên trên vùng đi ngang, ba nhịp tăng có volume tăng dần nhưng mỗi nhịp đều không vượt được đỉnh vùng. Kết luận hợp lý?',
        options: ['Cầu áp đảo, sắp breakout', 'Nỗ lực mua không có kết quả; cung đang hấp thụ cầu → nghiêng về phân phối', 'Không có thông tin', 'Chắc chắn tích lũy'],
        answer: 1, explain: 'Volume tăng mà giá không đi được là phân kỳ nỗ lực – kết quả tại đỉnh.' }
    ])
  });

  /* ---------------- BÀI 2 ---------------- */
  E('l2', {
    theory: `
      <h2>Mở rộng: Composite Man và tin tức</h2>
      <p>Composite Man cần <b>đối tác</b> để mua và bán khối lượng lớn. Tin tức thường giúp tạo ra đối tác đó:</p>
      <div class="table-wrap"><table>
        <tr><th>Giai đoạn</th><th>Tin tức thường gặp</th><th>Đám đông làm gì</th><th>Composite Man làm gì</th></tr>
        <tr><td>Cuối giảm (SC)</td><td>Tin xấu dồn dập, dự báo bi quan</td><td>Bán tháo</td><td>Mua vào</td></tr>
        <tr><td>Tích lũy</td><td>Ít tin, thị trường "chán"</td><td>Bỏ đi</td><td>Gom dần</td></tr>
        <tr><td>Cuối tăng (BC)</td><td>Tin tốt, lợi nhuận kỷ lục</td><td>Mua đuổi</td><td>Bán ra</td></tr>
        <tr><td>Phân phối</td><td>Tin tốt tiếp tục nhưng giá không tăng</td><td>Hy vọng</td><td>Phân phối nốt</td></tr>
      </table></div>
      <div class="callout"><b class="c-title">Phản ứng của giá quan trọng hơn tin tức</b><p>Tin tốt mà giá không tăng (hoặc giảm) = cung đang hấp thụ. Tin xấu mà giá không giảm = cầu đang hấp thụ. Hãy đọc <b>phản ứng</b>, không đọc tin.</p></div>
    `,
    practice: `
      <h2>Tình huống vận dụng: xác định giai đoạn bằng hành vi nhịp hồi</h2>
      <div class="table-wrap"><table>
        <tr><th>Giai đoạn</th><th>Nhịp đẩy</th><th>Nhịp hồi</th></tr>
        <tr><td>Markup (tăng giá)</td><td>Rộng, volume cao</td><td>Hẹp, volume thấp, nông</td></tr>
        <tr><td>Markdown (giảm giá)</td><td>Giảm rộng, volume cao</td><td>Hồi lên hẹp, volume thấp</td></tr>
        <tr><td>Tích lũy / Phân phối</td><td colspan="2">Hai chiều cân bằng, đi ngang</td></tr>
      </table></div>
      <ol class="steps">
        <li>Quan sát 3 nhịp gần nhất. Nhịp nào có volume và biên độ lớn hơn?</li>
        <li>Nếu nhịp tăng áp đảo và nhịp hồi nông → Markup: chỉ mua ở nhịp hồi.</li>
        <li>Nếu không bên nào áp đảo → vùng đi ngang: chờ cấu trúc hoàn tất.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Markup lành mạnh: nhịp hồi hẹp, volume thấp',
        desc: 'Giai đoạn tăng giá với các nhịp điều chỉnh nông, ít người bán.',
        chart: {
          seed: 3201, start: 100, height: 420, volume: true, volAvg: true,
          seq: [ { to: 105, n: 4, vol: 1.5 }, { to: 104, n: 2, vol: 0.6 }, { to: 109, n: 4, vol: 1.6 }, { to: 107.8, n: 2, vol: 0.55 }, { to: 113, n: 4, vol: 1.5 }, { to: 112, n: 2, vol: 0.5 }, { to: 116, n: 3, vol: 1.4 } ],
          ann: [
            { type: 'box', x1: 4, x2: 5, label: 'Hồi nông', color: 'blue', below: true },
            { type: 'box', x1: 10, x2: 11, label: 'Hồi nông', color: 'blue', below: true },
            { type: 'box', x1: 16, x2: 17, label: 'Hồi nông', color: 'blue', below: true }
          ]
        },
        legend: [['blue', 'Nhịp hồi volume thấp']],
        steps: [
          'Nhịp đẩy: nến rộng, volume trên trung bình.',
          'Nhịp hồi: chỉ 2 nến hẹp, volume thấp: Composite Man không bán.',
          'Mỗi nhịp hồi là cơ hội mua thêm trong giai đoạn Markup.'
        ]
      },
      {
        title: 'Tin tốt nhưng giá giảm: dấu hiệu phân phối',
        desc: 'Nến có gap tăng nhờ tin tốt nhưng đóng cửa thấp, volume cao.',
        chart: {
          seed: 3202, start: 100, height: 420, volume: true, volAvg: true,
          seq: [ { to: 110, n: 7, vol: 1.2 }, { to: 108.4, n: 2, vol: 1 }, { c: [110.6, 112.4, 108.0, 108.4], vol: 2.8, mark: 'NEWS' }, { to: 109.2, n: 2, vol: 0.6 }, { to: 104, n: 5, vol: 1.4 } ],
          ann: [
            { type: 'box', x1: 'NEWS', label: 'Tin tốt', color: 'red' },
            { type: 'vnote', x: 'NEWS', text: 'Cao', color: 'red' }
          ]
        },
        legend: [['red', 'Phản ứng tiêu cực với tin tốt']],
        steps: [
          'Tin tốt khiến giá mở cửa cao, đám đông mua đuổi.',
          'Nhưng nến đóng cửa gần đáy, volume rất cao: Composite Man bán vào lực mua.',
          'Nhịp hồi sau đó volume thấp. Giá giảm: tin tốt đã được dùng để phân phối.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Theo Wyckoff, điều gì quan trọng hơn: nội dung tin tức hay phản ứng của giá?',
        options: ['Nội dung tin tức', 'Phản ứng của giá và volume', 'Ý kiến chuyên gia', 'Số lượt chia sẻ'],
        answer: 1, explain: 'Phản ứng của giá cho biết cung/cầu thật sự.' },
      { level: 3, q: 'Tin xấu ra, giá giảm mạnh đầu phiên nhưng đóng cửa gần đỉnh với volume cao. Ý nghĩa?',
        options: ['Cung áp đảo', 'Cầu hấp thụ lực bán từ tin xấu: dấu hiệu sức mạnh', 'Không có ý nghĩa', 'Phân phối'],
        answer: 1, explain: 'Composite Man mua vào khi đám đông bán do tin xấu.' },
      { level: 3, q: 'Đặc điểm nhịp hồi trong giai đoạn Markup lành mạnh?',
        options: ['Rộng, volume cao, sâu', 'Hẹp, volume thấp, nông', 'Gap giảm', 'Không có nhịp hồi'],
        answer: 1, explain: 'Ít người bán trong nhịp hồi cho thấy xu hướng tăng khỏe.' },
      { level: 4, q: 'Cổ phiếu công bố lợi nhuận kỷ lục, giá mở gap tăng 4% nhưng đóng cửa giảm 1%, volume gấp 3 lần. Đang cầm cổ phiếu từ vùng tích lũy (lãi 60%). Hành động?',
        options: ['Mua thêm vì tin tốt', 'Chốt phần lớn lợi nhuận: phản ứng tiêu cực với tin tốt + volume cực cao là dấu hiệu Buying Climax/phân phối', 'Không làm gì', 'Vay thêm để mua'],
        answer: 1, explain: 'Tin tốt nhất thường đến gần đỉnh; phản ứng giá cho thấy cung lớn.' },
      { level: 4, q: 'Giai đoạn Markdown. Nhịp hồi gần nhất có 4 nến tăng rộng, volume cao, vượt đỉnh nhịp hồi trước. Điều này gợi ý gì?',
        options: ['Markdown tiếp tục mạnh', 'Hành vi nhịp hồi thay đổi: cầu xuất hiện, có thể Markdown sắp kết thúc (chú ý PS/SC)', 'Không có ý nghĩa', 'Phân phối mới'],
        answer: 1, explain: 'Nhịp hồi trong Markdown thường yếu; nhịp hồi mạnh là dấu hiệu thay đổi tính chất.' }
    ])
  });

  /* ---------------- BÀI 3 ---------------- */
  E('l3', {
    theory: `
      <h2>Mở rộng: Đọc giai đoạn B – giai đoạn dài nhất</h2>
      <p>Giai đoạn B chiếm phần lớn thời gian của tích lũy. Đây là lúc Composite Man <b>gom hàng</b> dần trong vùng. Những gì cần theo dõi:</p>
      <ul class="checklist">
        <li><b>Volume ở các nhịp giảm</b> trong vùng giảm dần → cung đang cạn.</li>
        <li><b>Volume ở các nhịp tăng</b> giữ ổn định hoặc tăng → cầu duy trì.</li>
        <li><b>Các ST trong B</b> có thể xuyên nhẹ đáy SC hoặc dừng trên đó; volume thấp hơn SC là điều kiện quan trọng.</li>
        <li><b>Upthrust nhỏ trong B</b> (giá vượt nhẹ đỉnh AR) có thể xảy ra trong tích lũy: đó là sức mạnh, không phải UTAD.</li>
      </ul>
      <div class="callout tip"><b class="c-title">Giai đoạn B không phải lúc giao dịch lớn</b><p>Biến động hai chiều, nhiều tín hiệu giả. Trader Wyckoff thường chỉ quan sát, ghi chép volume, và chờ giai đoạn C.</p></div>
    `,
    practice: `
      <h2>Tình huống vận dụng: chấm điểm giai đoạn B</h2>
      <div class="table-wrap"><table>
        <tr><th>Quan sát</th><th>Nghiêng tích lũy</th><th>Nghiêng phân phối</th></tr>
        <tr><td>Volume các nhịp giảm</td><td>Giảm dần</td><td>Tăng dần</td></tr>
        <tr><td>Volume các nhịp tăng</td><td>Ổn định / tăng</td><td>Giảm dần</td></tr>
        <tr><td>Đáy trong vùng</td><td>Ngang hoặc nâng dần</td><td>Thấp dần</td></tr>
        <tr><td>Nến rộng nhất trong vùng</td><td>Nến tăng</td><td>Nến giảm</td></tr>
      </table></div>
      <p>Đếm số dấu hiệu nghiêng về mỗi bên. 3–4/4 nghiêng tích lũy: chuẩn bị kế hoạch mua ở giai đoạn C.</p>
    `,
    examples: [
      {
        title: 'Volume giảm dần ở các nhịp giảm trong giai đoạn B',
        desc: 'Cấu trúc tích lũy mẫu, đánh dấu volume ở các đáy của giai đoạn B.',
        chart: wyChart(window.WY_ACC, [
          { type: 'vband', x1: 'ST+1', x2: 'BE', color: 'blue', label: 'Giai đoạn B' },
          { type: 'vnote', x: 'SC', text: 'SC', color: 'red' },
          { type: 'vnote', x: 'ST', text: 'Thấp hơn', color: 'orange' },
          { type: 'vnote', x: 'BE', text: 'Rất thấp', color: 'green' },
          { type: 'point', at: 'SC.l', text: 'SC', color: 'red' }, { type: 'point', at: 'ST.l', text: 'ST', color: 'orange' }, { type: 'point', at: 'BE.l', text: 'Cuối B', color: 'green' }
        ]),
        legend: [['blue', 'Giai đoạn B'], ['green', 'Cung cạn dần']],
        steps: [
          'SC có volume cực cao: cung tháo chạy.',
          'Các đáy trong giai đoạn B có volume ngày càng thấp.',
          'Cuối giai đoạn B, volume ở đáy rất thấp: Composite Man đã gom phần lớn hàng. Giai đoạn C sắp tới.'
        ]
      },
      {
        title: 'Nhận diện giai đoạn A: PS và SC',
        desc: 'Hai sự kiện đầu tiên ngăn chặn xu hướng giảm.',
        chart: wyChart(window.WY_ACC, [
          { type: 'box', x1: 'PS', label: 'PS', color: 'orange', below: true },
          { type: 'box', x1: 'SC', label: 'SC', color: 'red', below: true },
          { type: 'point', at: 'AR.h', text: 'AR', color: 'blue' },
          { type: 'vband', x1: 'PS', x2: 'ST', color: 'orange', label: 'Giai đoạn A' },
          { type: 'vnote', x: 'PS', text: 'Tăng', color: 'orange' }, { type: 'vnote', x: 'SC', text: 'Cực cao', color: 'red' }
        ]),
        legend: [['orange', 'Hỗ trợ sơ bộ'], ['red', 'Cao trào bán']],
        steps: [
          'PS: volume tăng lên, nến có râu dưới: người mua lớn bắt đầu xuất hiện.',
          'SC: nến giảm rộng với volume cực cao, đóng cách xa đáy.',
          'AR và ST hoàn tất giai đoạn A: xu hướng giảm đã dừng.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Trong giai đoạn B của tích lũy, volume ở các nhịp giảm nên thế nào?',
        options: ['Tăng dần', 'Giảm dần', 'Luôn cao hơn SC', 'Không quan trọng'],
        answer: 1, explain: 'Cung cạn dần khi Composite Man gom hàng.' },
      { level: 3, q: 'Giá vượt nhẹ đỉnh AR trong giai đoạn B của tích lũy rồi quay lại. Điều này là gì?',
        options: ['UTAD, phải bán', 'Có thể là upthrust nhỏ trong B, dấu hiệu sức mạnh của cầu', 'SOS', 'Spring'],
        answer: 1, explain: 'Trong tích lũy, giá vượt nhẹ đỉnh vùng ở B cho thấy cầu đang thử lực.' },
      { level: 3, q: 'Vì sao trader Wyckoff hạn chế giao dịch trong giai đoạn B?',
        options: ['Vì giai đoạn B rất ngắn', 'Vì biến động hai chiều, nhiều tín hiệu giả; cơ hội tốt hơn ở giai đoạn C và D', 'Vì sàn đóng cửa', 'Vì luôn thua'],
        answer: 1, explain: 'R:R tốt nhất ở Spring/LPS, không phải giữa vùng.' },
      { level: 4, q: 'Chấm điểm vùng: volume nhịp giảm giảm dần (TL), volume nhịp tăng giảm dần (PP), đáy nâng dần (TL), nến rộng nhất là nến tăng (TL). Kết luận?',
        options: ['Nghiêng phân phối 3/4', 'Nghiêng tích lũy 3/4: chuẩn bị kế hoạch mua giai đoạn C', 'Không kết luận được', 'Chắc chắn phân phối'],
        answer: 1, explain: 'Ba trên bốn dấu hiệu nghiêng tích lũy.' },
      { level: 4, q: 'ST trong giai đoạn B có volume bằng 90% volume SC và thủng đáy SC 3%. Đánh giá?',
        options: ['ST lý tưởng', 'Cung vẫn còn nhiều; vùng có thể cần thêm thời gian hoặc chưa phải tích lũy', 'Spring hoàn hảo', 'SOS'],
        answer: 1, explain: 'ST tốt có volume thấp hơn rõ rệt SC. Volume gần bằng SC nghĩa là cung chưa cạn.' }
    ])
  });

  /* ---------------- BÀI 4 ---------------- */
  E('l4', {
    theory: `
      <h2>Mở rộng: Hành vi volume trong phân phối</h2>
      <ul class="checklist">
        <li><b>Nhịp tăng</b> trong vùng có volume <b>giảm dần</b>: cầu yếu dần.</li>
        <li><b>Nhịp giảm</b> trong vùng có volume <b>tăng dần</b>, biên độ rộng hơn: cung mạnh dần.</li>
        <li><b>SOW</b> (dấu hiệu yếu) thường xuất hiện trước khi giá phá đáy vùng: nhịp giảm rộng tới gần/xuyên đáy AR.</li>
        <li><b>LPSY</b> có thể lặp lại nhiều lần, mỗi lần đỉnh thấp hơn: cơ hội bán thêm.</li>
      </ul>
      <div class="def"><b>Phân phối không có UTAD</b>: tương tự tích lũy không có Spring, khi cung quá mạnh, giai đoạn C là một <b>LPSY đỉnh thấp hơn</b> thay vì UTAD.</div>
    `,
    practice: `
      <h2>Tình huống vận dụng: bán ở các LPSY liên tiếp</h2>
      <ol class="steps">
        <li>Sau SOW, đánh dấu đáy SOW và đỉnh UTAD.</li>
        <li><b>LPSY 1</b>: nhịp hồi volume thấp, không vượt giữa vùng → bán 50% vị thế, SL trên đỉnh LPSY 1.</li>
        <li>Giá phá đáy vùng (break of ice).</li>
        <li><b>LPSY 2</b>: hồi lên đáy vùng cũ (nay là kháng cự), volume thấp → bán thêm 50%, dời SL tổng xuống trên LPSY 2.</li>
        <li>TP: P&F count của vùng phân phối hoặc vùng hỗ trợ lớn bên dưới.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Volume trong phân phối: nhịp tăng yếu dần, nhịp giảm mạnh dần',
        desc: 'Cấu trúc phân phối mẫu với chú thích volume.',
        chart: wyChart(window.WY_DIST, [
          { type: 'point', at: 'BC.h', text: 'BC', color: 'red' }, { type: 'point', at: 'UTAD.h', text: 'UTAD', color: 'red' },
          { type: 'point', at: 'SOW.l', text: 'SOW', color: 'red' }, { type: 'point', at: 'LPSY.h', text: 'LPSY', color: 'orange' },
          { type: 'vnote', x: 'BE', text: 'Tăng, vol thấp', color: 'orange' },
          { type: 'vnote', x: 'SOW', text: 'Giảm, vol cao', color: 'red' }
        ]),
        legend: [['orange', 'Cầu yếu'], ['red', 'Cung mạnh']],
        steps: [
          'Sau BC, các nhịp tăng trong vùng có volume ngày càng thấp.',
          'UTAD kéo giá lên trên đỉnh nhưng không giữ được.',
          'SOW: nhịp giảm volume cao. LPSY: nhịp hồi volume thấp → điểm bán.'
        ]
      },
      {
        title: 'Phân phối không có UTAD: LPSY đỉnh thấp dần',
        desc: 'Cung mạnh tới mức không cần kéo giá lên trên đỉnh vùng.',
        chart: {
          seed: 3401, start: 92, height: 420, volume: true, volAvg: true,
          seq: [ { to: 103, n: 5, vol: 1.2 }, { c: [103, 107.5, 102.8, 105.6], vol: 3.0, mark: 'BC' }, { to: 100.5, n: 4, vol: 1.4, mark: 'AR' }, { to: 106.2, n: 4, vol: 0.9, mark: 'ST' },
            { to: 101, n: 3, vol: 1.2 }, { to: 105, n: 3, vol: 0.7, mark: 'L1' }, { to: 100.4, n: 3, vol: 1.5, mark: 'SOW' }, { to: 103.4, n: 3, vol: 0.5, mark: 'L2' }, { to: 95, n: 5, vol: 1.6 } ],
          ann: [
            { type: 'point', at: 'BC.h', text: 'BC', color: 'red' }, { type: 'point', at: 'ST.h', text: 'ST', color: 'orange' },
            { type: 'point', at: 'L1.h', text: 'LPSY', color: 'orange' }, { type: 'point', at: 'L2.h', text: 'LPSY', color: 'orange' },
            { type: 'seg', x1: 'ST', y1: 'ST.h', x2: 'L2', y2: 'L2.h', color: 'red', dash: true },
            { type: 'line', x1: 'AR', x2: 'end', y: 'AR.l', color: 'navy', label: 'Đáy vùng (AR)', labelPos: 'right', below: true }
          ]
        },
        legend: [['red', 'Đỉnh hạ dần'], ['navy', 'Hỗ trợ vùng']],
        steps: [
          'Sau BC và AR, không có UTAD: các đỉnh trong vùng thấp dần.',
          'Mỗi LPSY có volume thấp hơn: cầu ngày càng ít.',
          'Giá phá đáy vùng với volume cao: giai đoạn Markdown bắt đầu.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Trong phân phối, volume các nhịp tăng trong vùng thường thế nào?',
        options: ['Tăng dần', 'Giảm dần', 'Luôn cao nhất', 'Không đổi'],
        answer: 1, explain: 'Cầu yếu dần khi Composite Man phân phối hàng.' },
      { level: 3, q: 'Phân phối không có UTAD có đặc điểm gì?',
        options: ['Đỉnh vùng nâng dần', 'Giai đoạn C là LPSY với đỉnh thấp hơn', 'Có Spring', 'Volume tăng ở nhịp tăng'],
        answer: 1, explain: 'Cung mạnh nên không cần kéo giá vượt đỉnh.' },
      { level: 3, q: 'SOW (Sign of Weakness) là gì?',
        options: ['Nhịp tăng mạnh', 'Nhịp giảm rộng, volume cao, tới gần hoặc xuyên đáy vùng', 'Nến doji', 'Nhịp hồi volume thấp'],
        answer: 1, explain: 'SOW cho thấy cung đã kiểm soát.' },
      { level: 4, q: 'Bán 50% tại LPSY 1 (SL trên đỉnh LPSY 1), giá phá đáy vùng, rồi hồi lên đáy vùng cũ với volume thấp (LPSY 2). Hành động?',
        options: ['Đóng lệnh vì giá hồi', 'Bán thêm 50% tại LPSY 2, dời SL tổng xuống trên LPSY 2', 'Mua vào', 'Không làm gì'],
        answer: 1, explain: 'LPSY 2 tại kháng cự mới là điểm thêm vị thế với rủi ro được kiểm soát.' },
      { level: 4, q: 'Trong vùng nghi là phân phối, nhịp giảm gần nhất có volume thấp và giá giữ trên đáy AR; nhịp tăng sau đó volume cao vượt đỉnh ST. Đánh giá lại?',
        options: ['Phân phối chắc chắn', 'Bằng chứng nghiêng về tái tích lũy; không bán, theo dõi khả năng SOS', 'Bán gấp đôi', 'Không có ý nghĩa'],
        answer: 1, explain: 'Hành vi volume ngược với phân phối: cung yếu, cầu mạnh.' }
    ])
  });

  /* ---------------- BÀI 5 ---------------- */
  E('l5', {
    theory: `
      <h2>Mở rộng: Spring trong thực tế và Test nhiều lần</h2>
      <div class="table-wrap"><table>
        <tr><th>Loại Spring</th><th>Volume</th><th>Độ xuyên</th><th>Cần test?</th></tr>
        <tr><td>#1 (Terminal Shakeout)</td><td>Cao</td><td>Sâu</td><td>Bắt buộc, thường nhiều lần</td></tr>
        <tr><td>#2</td><td>Trung bình</td><td>Vừa</td><td>Cần một test volume thấp</td></tr>
        <tr><td>#3</td><td>Thấp</td><td>Nhẹ</td><td>Có thể vào lệnh ngay</td></tr>
      </table></div>
      <h3>Test thất bại sau Spring</h3>
      <p>Nếu nến test có volume <b>cao hơn</b> Spring và đóng gần đáy, cung chưa cạn. Không mua; chờ test khác hoặc chấp nhận khả năng cấu trúc thất bại.</p>
      <div class="def"><b>Shakeout trong xu hướng tăng</b>: một cú giảm nhanh xuyên hỗ trợ gần nhất rồi phục hồi ngay, xảy ra trong giai đoạn Markup (không phải trong vùng tích lũy). Đây là phiên bản "mini Spring" để mua thêm.</div>
    `,
    practice: `
      <h2>Tình huống vận dụng: Spring #2 và test</h2>
      <ol class="steps">
        <li>Đáy vùng tích lũy 50.0. Spring xuyên xuống 48.5, volume 1.3x, đóng 49.8.</li>
        <li>Đây là Spring #2 → chưa mua. Chờ test.</li>
        <li>Test: giá về 49.3, volume 0.5x, đóng 50.2 (cao trong nến).</li>
        <li>Mua 50.5 (trên đỉnh nến test). SL 48.3 (dưới đáy Spring). Mục tiêu 1: đỉnh AR 56.0.</li>
        <li>R:R = 5.5 / 2.2 ≈ 1:2.5 cho mục tiêu 1; mục tiêu P&F còn xa hơn.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Spring #2: cần test trước khi vào lệnh',
        desc: 'Spring volume trung bình, test volume thấp xác nhận.',
        chart: {
          seed: 3501, start: 110, height: 440, volume: true, volAvg: true,
          seq: [ { to: 102.5, n: 4, vol: 1.2 }, { to: 107, n: 4, vol: 1.1, mark: 'AR' }, { to: 102.4, n: 4, vol: 0.9 }, { to: 106, n: 3, vol: 0.8 }, { to: 102.6, n: 3, vol: 0.8 },
            { c: [102.6, 102.8, 100.8, 102.2], vol: 1.3, mark: 'SP' }, { to: 104, n: 2, vol: 0.9 }, { c: [103.2, 103.6, 101.6, 103.4], vol: 0.5, mark: 'T' }, { to: 108.6, n: 5, vol: 1.5 } ],
          ann: [
            { type: 'line', x1: 0, x2: 'end', y: 102.3, color: 'navy', label: 'Đáy vùng', labelPos: 'left', below: true },
            { type: 'box', x1: 'SP', label: 'Spring #2', color: 'orange', below: true },
            { type: 'box', x1: 'T', label: 'Test', color: 'green', below: true },
            { type: 'vnote', x: 'SP', text: '1.3x', color: 'orange' }, { type: 'vnote', x: 'T', text: '0.5x', color: 'green' },
            { type: 'trade', x1: 'T+1', x2: 'end', entry: 103.8, sl: 100.6, tp: 107.6 }
          ]
        },
        legend: [['orange', 'Spring volume trung bình'], ['green', 'Test xác nhận']],
        steps: [
          'Spring xuyên đáy vùng với volume trung bình: vẫn còn một phần cung.',
          'Test sau đó: volume chỉ 0.5x, đóng cao: cung đã cạn.',
          'Mua trên đỉnh nến test, SL dưới đáy Spring.'
        ]
      },
      {
        title: 'Test thất bại sau Spring',
        desc: 'Nến test có volume cao hơn Spring và đóng thấp.',
        chart: {
          seed: 3502, start: 110, height: 420, volume: true, volAvg: true,
          seq: [ { to: 102.5, n: 4, vol: 1.2 }, { to: 107, n: 4, vol: 1.1 }, { to: 102.4, n: 4, vol: 0.9 }, { c: [102.4, 102.6, 100.9, 102.0], vol: 1.1, mark: 'SP' }, { to: 103.6, n: 2, vol: 0.8 },
            { c: [103.6, 103.7, 101.4, 101.6], vol: 1.6, mark: 'FT' }, { to: 99, n: 4, vol: 1.4 } ],
          ann: [
            { type: 'line', x1: 0, x2: 'end', y: 102.3, color: 'navy', label: 'Đáy vùng', labelPos: 'left', below: true },
            { type: 'box', x1: 'SP', label: 'Spring', color: 'orange', below: true },
            { type: 'box', x1: 'FT', label: 'Test thất bại', color: 'red', below: true },
            { type: 'vnote', x: 'FT', text: 'Cao hơn', color: 'red' }
          ]
        },
        legend: [['red', 'Cung chưa cạn']],
        steps: [
          'Spring xuyên đáy vùng, hồi lên nhẹ.',
          'Nến test giảm rộng, volume cao hơn Spring, đóng gần đáy: cung vẫn lớn.',
          'Không mua. Giá thủng đáy Spring sau đó: kịch bản tích lũy bị vô hiệu.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Spring nào có thể vào lệnh ngay mà không cần test?',
        options: ['Spring #1', 'Spring #2', 'Spring #3 (xuyên nhẹ, volume thấp)', 'Không loại nào'],
        answer: 2, explain: 'Spring #3 đã cho thấy cung cạn ngay trong nến Spring.' },
      { level: 3, q: 'Nến test sau Spring có volume cao hơn Spring, đóng gần đáy. Hành động?',
        options: ['Mua ngay', 'Không mua: test thất bại, cung chưa cạn', 'Mua gấp đôi', 'Bỏ qua volume'],
        answer: 1, explain: 'Test thành công cần volume thấp và đóng cao.' },
      { level: 3, q: 'Shakeout trong giai đoạn Markup có vai trò gì?',
        options: ['Báo hiệu phân phối', 'Rũ bỏ tay yếu ngắn hạn, là cơ hội mua thêm', 'Kết thúc xu hướng tăng', 'Không có vai trò'],
        answer: 1, explain: 'Shakeout trong xu hướng tăng là "mini Spring" để mua thêm.' },
      { level: 4, q: 'Spring 48.5, test đóng 50.2. Mua 50.5, SL 48.3, mục tiêu đỉnh AR 56.0. R:R?',
        options: ['1:1.5', '1:2.5', '1:4', '1:6'],
        answer: 1, explain: 'Rủi ro 2.2, lợi nhuận 5.5 → 1:2.5.' },
      { level: 4, q: 'Spring #1 với volume 3x xuyên sâu 5%. Test 1 volume 1.4x, đóng giữa nến. Test 2 volume 0.6x, đóng cao. Vào lệnh khi nào?',
        options: ['Ngay tại Spring', 'Sau test 1', 'Sau test 2: volume thấp, đóng cao', 'Không bao giờ'],
        answer: 2, explain: 'Spring #1 cần test thành công; test 1 chưa đạt, test 2 đạt chuẩn.' }
    ])
  });

  /* ---------------- BÀI 6 ---------------- */
  E('l6', {
    theory: `
      <h2>Mở rộng: UT trong giai đoạn B và UTAD trong giai đoạn C</h2>
      <div class="table-wrap"><table>
        <tr><th></th><th>UT (giai đoạn B)</th><th>UTAD (giai đoạn C)</th></tr>
        <tr><td>Vị trí</td><td>Giữa vùng phân phối, vượt nhẹ đỉnh BC</td><td>Cuối vùng, thường vượt rõ đỉnh BC</td></tr>
        <tr><td>Mục đích</td><td>Thăm dò cầu</td><td>Bẫy người mua breakout cuối cùng</td></tr>
        <tr><td>Sau đó</td><td>Giá dao động tiếp trong vùng</td><td>SOW mạnh, giá rời vùng</td></tr>
        <tr><td>Giao dịch</td><td>Không nên bán vị thế lớn</td><td>Điểm bán tốt (sau khi có xác nhận)</td></tr>
      </table></div>
      <p>Phân biệt bằng <b>bối cảnh</b>: đã đủ thời gian phân phối chưa (giai đoạn B dài)? Volume nhịp tăng trong vùng đã cạn chưa? Có SOW nào trước đó chưa?</p>
    `,
    practice: `
      <h2>Tình huống vận dụng: không bán quá sớm</h2>
      <ol class="steps">
        <li>BC tại 110, AR tại 101. Giai đoạn B mới được 2 tuần.</li>
        <li>Giá vượt 110 lên 111 rồi quay xuống: đây nhiều khả năng là <b>UT trong B</b>.</li>
        <li>Không bán lớn. Ghi chú volume của UT để so sánh.</li>
        <li>Sau 6 tuần, giá lại vượt lên 112.5 với volume thấp hơn UT, đóng thấp, rồi SOW rộng → <b>UTAD</b>.</li>
        <li>Bán ở LPSY sau SOW, SL trên 112.5.</li>
      </ol>
    `,
    examples: [
      {
        title: 'UT trong giai đoạn B và UTAD trong giai đoạn C',
        desc: 'Hai lần vượt đỉnh: lần đầu thăm dò, lần sau là cái bẫy cuối.',
        chart: {
          seed: 3601, start: 94, height: 440, volume: true, volAvg: true,
          seq: [ { to: 103, n: 4, vol: 1.2 }, { c: [103, 107.6, 102.8, 105.8], vol: 2.8, mark: 'BC' }, { to: 101, n: 4, vol: 1.3, mark: 'AR' }, { c: [105.4, 108.2, 105.2, 106.2], vol: 1.6, mark: 'UT' },
            { to: 101.6, n: 4, vol: 1.1 }, { to: 106.4, n: 4, vol: 0.8 }, { to: 102.4, n: 3, vol: 1.0 }, { to: 106.8, n: 3, vol: 0.7 }, { c: [106.8, 109.2, 106.6, 107.0], vol: 1.4, mark: 'UTAD' }, { to: 100.2, n: 4, vol: 1.8, mark: 'SOW' }, { to: 103.2, n: 3, vol: 0.5, mark: 'LPSY' }, { to: 97, n: 3, vol: 1.4 } ],
          ann: [
            { type: 'line', x1: 'BC', x2: 'UTAD+1', y: 'BC.h', color: 'navy', label: 'Đỉnh BC', labelPos: 'left' },
            { type: 'box', x1: 'UT', label: 'UT (B)', color: 'orange' },
            { type: 'box', x1: 'UTAD', label: 'UTAD (C)', color: 'red' },
            { type: 'point', at: 'SOW.l', text: 'SOW', color: 'red' }, { type: 'point', at: 'LPSY.h', text: 'LPSY', color: 'red' }
          ]
        },
        legend: [['orange', 'Thăm dò trong B'], ['red', 'Bẫy cuối và xác nhận']],
        steps: [
          'UT ở đầu giai đoạn B: giá vượt nhẹ đỉnh BC rồi quay lại vùng. Phân phối chưa xong.',
          'Giai đoạn B tiếp tục; volume các nhịp tăng giảm dần.',
          'UTAD: vượt đỉnh lần nữa, sau đó SOW rộng và LPSY volume thấp → điểm bán.'
        ]
      },
      {
        title: 'Bán tại LPSY sau UTAD: kế hoạch đầy đủ',
        desc: 'Dùng cấu trúc phân phối mẫu.',
        chart: wyChart(window.WY_DIST, [
          { type: 'box', x1: 'UTAD', label: 'UTAD', color: 'red' },
          { type: 'point', at: 'SOW.l', text: 'SOW', color: 'red' },
          { type: 'trade', x1: 'LPSY', x2: 'end', entry: 101.6, sl: 107.2, tp: 94.5 }
        ]),
        legend: [['red', 'Chuỗi sự kiện bán']],
        steps: [
          'UTAD bẫy người mua; giá nhanh chóng quay lại vùng.',
          'SOW phá xuống đáy vùng với volume cao: cung kiểm soát.',
          'LPSY volume thấp: bán, SL trên đỉnh LPSY/vùng, mục tiêu theo P&F.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'UT trong giai đoạn B khác UTAD ở điểm nào?',
        options: ['UT xảy ra sớm, là thăm dò; UTAD ở giai đoạn C, là bẫy cuối trước SOW', 'Không khác nhau', 'UT luôn có volume cao hơn', 'UTAD xảy ra trước BC'],
        answer: 0, explain: 'Vị trí trong cấu trúc và diễn biến sau đó phân biệt hai sự kiện.' },
      { level: 3, q: 'Vì sao không nên bán vị thế lớn tại UT trong giai đoạn B?',
        options: ['Vì UT luôn đúng', 'Vì phân phối chưa xong, giá có thể dao động trong vùng rất lâu', 'Vì volume thấp', 'Vì sàn không cho'],
        answer: 1, explain: 'Giai đoạn B còn dài; bán sớm dễ bị quét SL bởi các nhịp tăng sau.' },
      { level: 3, q: 'Sau UTAD, sự kiện nào xác nhận phân phối?',
        options: ['Spring', 'SOW: nhịp giảm rộng, volume cao', 'SOS', 'Back-up'],
        answer: 1, explain: 'SOW cho thấy cung kiểm soát sau cái bẫy UTAD.' },
      { level: 4, q: 'Bán LPSY 101.6, SL 107.2, mục tiêu 94.5. R:R?',
        options: ['1:0.8', '1:1.3', '1:2', '1:3'],
        answer: 1, explain: 'Rủi ro 5.6, lợi nhuận 7.1 → khoảng 1:1.27.' },
      { level: 4, q: 'Giá vượt đỉnh BC lần thứ hai với volume CAO hơn lần đầu, đóng gần đỉnh, nến sau tiếp tục tăng. Đánh giá?',
        options: ['UTAD chắc chắn', 'Có thể là breakout thật (tái tích lũy), không phải UTAD; không bán', 'SOW', 'LPSY'],
        answer: 1, explain: 'Cầu mạnh, đóng cao, tiếp diễn là hành vi của breakout thật.' }
    ])
  });

  /* ---------------- BÀI 7 ---------------- */
  E('l7', {
    theory: `
      <h2>Mở rộng: Đếm Point & Figure chi tiết</h2>
      <ol class="steps">
        <li><b>Chọn box size và đảo chiều</b>: ví dụ box 1 điểm, đảo chiều 3 box (3-box reversal).</li>
        <li><b>Chọn hàng đếm</b>: thường là mức giá của LPS (tích lũy) hoặc LPSY (phân phối) trên biểu đồ P&F.</li>
        <li><b>Đếm số cột</b> từ phải (LPS) sang trái tới điểm bắt đầu vùng (thường gần PS hoặc SC).</li>
        <li><b>Mục tiêu</b> = số cột × box size × đảo chiều, cộng vào mức hàng đếm (tích lũy) hoặc trừ đi (phân phối).</li>
      </ol>
      <div class="table-wrap"><table>
        <tr><th>Loại mục tiêu</th><th>Cách đo</th></tr>
        <tr><td>Thận trọng</td><td>Đếm từ LPS tới ST/Spring (một phần vùng)</td></tr>
        <tr><td>Tích cực</td><td>Đếm từ LPS tới PS/SC (toàn bộ vùng)</td></tr>
      </table></div>
      <div class="def"><b>Ví dụ</b>: hàng đếm 50, đếm được 12 cột, box 1, đảo chiều 3 → 12 × 1 × 3 = 36. Mục tiêu = 50 + 36 = 86 (tích cực). Đếm thận trọng 7 cột → 50 + 21 = 71.</div>
    `,
    practice: `
      <h2>Tình huống vận dụng: dùng mục tiêu P&F để quản lý lệnh</h2>
      <ol class="steps">
        <li>Tính mục tiêu thận trọng (71) và tích cực (86).</li>
        <li>Chốt 50% gần mục tiêu thận trọng, đặc biệt nếu tại đó có kháng cự khung lớn.</li>
        <li>Phần còn lại: trailing dưới các LPS mới hoặc vùng tái tích lũy.</li>
        <li>Nếu xuất hiện tái tích lũy giữa đường, có thể đếm thêm một mục tiêu mới từ vùng đó.</li>
        <li>Nếu giá vượt mục tiêu tích cực mà không có dấu hiệu phân phối, mục tiêu chỉ là ước lượng; tiếp tục theo dấu hiệu giá/volume.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Ước lượng chiều ngang "nguyên nhân" trên biểu đồ nến',
        desc: 'Mô phỏng: độ dài vùng tích lũy từ SC tới LPS là cơ sở cho mục tiêu giá.',
        chart: wyChart(window.WY_ACC, [
          { type: 'vband', x1: 'SC', x2: 'LPS', color: 'blue', label: 'Nguyên nhân (vùng đếm)' },
          { type: 'line', x1: 'SC', x2: 'end', y: 'LPS.l', color: 'green', label: 'Hàng đếm (LPS)', labelPos: 'left', below: true },
          { type: 'point', at: 'LPS.l', text: 'LPS', color: 'green' }
        ]),
        legend: [['blue', 'Chiều ngang vùng tích lũy'], ['green', 'Mức giá dùng để đếm']],
        steps: [
          'Trên biểu đồ P&F, chiều ngang vùng tích lũy được đo bằng số cột.',
          'Vùng càng rộng theo chiều ngang (nhiều cột), mục tiêu càng xa.',
          'Mục tiêu được cộng vào mức giá của LPS (hàng đếm).'
        ],
        note: '<p>Biểu đồ nến chỉ minh họa ý tưởng; tính toán chính xác cần biểu đồ Point & Figure.</p>'
      },
      {
        title: 'Tái tích lũy có Spring nhỏ giữa xu hướng tăng',
        desc: 'Vùng đi ngang giữa xu hướng, có Spring và test trước khi tăng tiếp.',
        chart: {
          seed: 3701, start: 96, height: 440, volume: true, volAvg: true,
          seq: [ { to: 106, n: 6, vol: 1.4 }, { to: 102.6, n: 3, vol: 1.0, mark: 'A1' }, { to: 105.6, n: 3, vol: 0.9 }, { to: 103, n: 3, vol: 0.7 }, { to: 105.4, n: 3, vol: 0.8 },
            { c: [103.4, 103.6, 101.8, 103.1], vol: 1.0, mark: 'SP' }, { c: [103.1, 103.8, 102.6, 103.6], vol: 0.45, mark: 'T' }, { to: 108.5, n: 4, vol: 1.6 }, { to: 112, n: 4, vol: 1.3 } ],
          ann: [
            { type: 'zone', x1: 'A1-2', x2: 'T', y1: 102.4, y2: 106.2, color: 'blue', opacity: 0.08, label: 'Tái tích lũy', labelPos: 'left', labelInside: true },
            { type: 'box', x1: 'SP', label: 'Spring', color: 'green', below: true },
            { type: 'box', x1: 'T', label: 'Test', color: 'green', dx: 4 },
            { type: 'trade', x1: 'T+1', x2: 'end', entry: 104.2, sl: 101.5, tp: 111.5 }
          ]
        },
        legend: [['blue', 'Vùng tái tích lũy'], ['green', 'Điểm vào']],
        steps: [
          'Xu hướng tăng dừng lại thành vùng đi ngang; volume trong vùng thấp hơn nhịp tăng trước.',
          'Spring nhỏ xuyên đáy vùng, test volume thấp ngay sau.',
          'Mua trên test, SL dưới Spring. Mục tiêu mới có thể đếm từ chính vùng này.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Trong P&F count cho tích lũy, hàng đếm thường được chọn ở đâu?',
        options: ['Đỉnh AR', 'Mức giá của LPS', 'Đỉnh BC', 'Giá đóng cửa hôm nay'],
        answer: 1, explain: 'LPS là điểm cuối của nguyên nhân, thường dùng làm hàng đếm.' },
      { level: 3, q: 'Box 1, đảo chiều 3, đếm 12 cột từ hàng 50. Mục tiêu?',
        options: ['62', '74', '86', '98'],
        answer: 2, explain: '12 × 1 × 3 = 36 → 50 + 36 = 86.' },
      { level: 3, q: 'Mục tiêu "thận trọng" và "tích cực" khác nhau ở điểm nào?',
        options: ['Box size', 'Độ dài phần vùng được đếm (một phần hay toàn bộ)', 'Hướng giao dịch', 'Không khác'],
        answer: 1, explain: 'Thận trọng đếm một phần vùng; tích cực đếm toàn bộ.' },
      { level: 4, q: 'Box 2, đảo chiều 3, đếm 8 cột từ hàng 120 (phân phối). Mục tiêu giảm?',
        options: ['72', '96', '104', '144'],
        answer: 0, explain: '8 × 2 × 3 = 48 → 120 − 48 = 72.' },
      { level: 4, q: 'Giá đạt mục tiêu P&F thận trọng 71, tại đó có kháng cự tuần và xuất hiện nến tăng volume cực cao đóng giữa nến. Hành động?',
        options: ['Mua thêm', 'Chốt phần lớn: mục tiêu đạt + kháng cự + dấu hiệu Buying Climax tiềm năng', 'Bỏ SL', 'Không làm gì'],
        answer: 1, explain: 'Hợp lưu mục tiêu, kháng cự và dấu hiệu cung là lý do mạnh để chốt lời.' }
    ])
  });

  /* ---------------- BÀI 8 ---------------- */
  E('l8', {
    theory: `
      <h2>Mở rộng: Xây vị thế theo ba lần và theo dõi bằng giai đoạn</h2>
      <div class="table-wrap"><table>
        <tr><th>Lần mua</th><th>Sự kiện</th><th>Tỉ trọng</th><th>SL</th></tr>
        <tr><td>1</td><td>Test sau Spring (giai đoạn C)</td><td>30%</td><td>Dưới đáy Spring</td></tr>
        <tr><td>2</td><td>LPS sau SOS (giai đoạn D)</td><td>40%</td><td>Dời SL tổng lên dưới LPS</td></tr>
        <tr><td>3</td><td>Back-up sau JAC / đầu giai đoạn E</td><td>30%</td><td>Dời SL tổng lên dưới back-up</td></tr>
      </table></div>
      <p>Cách xây vị thế này giúp: vị thế đầu nhỏ khi xác suất còn thấp; vị thế lớn dần khi cấu trúc được xác nhận; và SL luôn được kéo lên theo các LPS mới.</p>
      <div class="callout warn"><b class="c-title">Thoát theo dấu hiệu phân phối</b><p>Trong giai đoạn E, theo dõi PSY và BC. Khi xuất hiện BC + AR, chốt phần lớn; phần còn lại thoát khi có SOW.</p></div>
    `,
    practice: `
      <h2>Tình huống vận dụng: nhật ký một vị thế Wyckoff</h2>
      <div class="table-wrap"><table>
        <tr><th>Ngày</th><th>Sự kiện</th><th>Hành động</th><th>Vị thế</th></tr>
        <tr><td>Tuần 1</td><td>Spring + test volume thấp tại 102</td><td>Mua 30%, SL 99</td><td>30%</td></tr>
        <tr><td>Tuần 3</td><td>SOS vượt đỉnh AR 109, LPS tại 107</td><td>Mua 40%, SL tổng 105</td><td>70%</td></tr>
        <tr><td>Tuần 5</td><td>Back-up tại 110 sau JAC</td><td>Mua 30%, SL tổng 108</td><td>100%</td></tr>
        <tr><td>Tuần 12</td><td>BC tại 128, AR về 121</td><td>Bán 70%</td><td>30%</td></tr>
        <tr><td>Tuần 14</td><td>SOW phá 120</td><td>Bán 30% còn lại</td><td>0%</td></tr>
      </table></div>
    `,
    examples: [
      {
        title: 'Ba điểm mua trong một cấu trúc tích lũy',
        desc: 'Mua 30% – 40% – 30% tại Test, LPS và back-up.',
        chart: wyChart(window.WY_ACC, [
          { type: 'box', x1: 'TS', label: '① 30%', color: 'green', below: true },
          { type: 'point', at: 'LPS.l', text: '② 40%', color: 'green' },
          { type: 'point', at: 'SOS.h', text: 'SOS', color: 'blue' },
          { type: 'line', x1: 'SP', x2: 'LPS', y: 'SP.l', color: 'red', label: 'SL ban đầu', labelPos: 'left', below: true },
          { type: 'line', x1: 'LPS', x2: 'end', y: 106.8, color: 'orange', label: 'SL dời lên', labelPos: 'right', below: true }
        ]),
        legend: [['green', 'Điểm mua'], ['orange', 'SL được kéo lên']],
        steps: [
          '① Mua 30% sau test của Spring, SL dưới đáy Spring.',
          'SOS xác nhận cầu vượt trội.',
          '② Mua 40% ở LPS volume thấp; dời SL tổng lên dưới LPS. Lần ③ ở back-up (nếu có) sau JAC.'
        ]
      },
      {
        title: 'Thoát vị thế khi giai đoạn phân phối xuất hiện',
        desc: 'Bán phần lớn tại BC/AR, phần còn lại tại SOW.',
        chart: wyChart(window.WY_DIST, [
          { type: 'box', x1: 'BC', label: 'Bán 70%', color: 'orange' },
          { type: 'point', at: 'AR.l', text: 'AR', color: 'blue' },
          { type: 'box', x1: 'SOW', label: 'Bán 30% còn lại', color: 'red', below: true }
        ]),
        legend: [['orange', 'Thoát phần lớn'], ['red', 'Thoát toàn bộ']],
        steps: [
          'BC với volume cực cao: dấu hiệu cung lớn → chốt 70%.',
          'AR giảm mạnh xác nhận cầu đã cạn tạm thời.',
          'SOW phá đáy vùng → bán nốt. Không cần đoán đỉnh chính xác.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Vì sao lần mua đầu (tại test sau Spring) chỉ nên chiếm tỉ trọng nhỏ?',
        options: ['Vì giá cao nhất', 'Vì xác suất cấu trúc thành công còn thấp nhất ở thời điểm đó', 'Vì volume cao', 'Vì luôn thua'],
        answer: 1, explain: 'Chưa có SOS xác nhận; vị thế nhỏ giúp kiểm soát rủi ro.' },
      { level: 3, q: 'Khi mua thêm tại LPS sau SOS, SL tổng nên làm gì?',
        options: ['Giữ nguyên dưới đáy Spring', 'Dời lên dưới LPS', 'Bỏ SL', 'Dời xuống thấp hơn'],
        answer: 1, explain: 'Cấu trúc mới (LPS) là mức vô hiệu mới.' },
      { level: 3, q: 'Trong giai đoạn E, dấu hiệu nào gợi ý chốt phần lớn vị thế?',
        options: ['No Supply', 'Buying Climax và Automatic Reaction', 'LPS', 'Spring'],
        answer: 1, explain: 'BC + AR là sự kiện mở đầu phân phối.' },
      { level: 4, q: 'Vị thế: 30% mua 102, 40% mua 107, 30% mua 110. Giá vốn bình quân?',
        options: ['106.4', '107.0', '108.0', '104.5'],
        answer: 0, explain: '0.3 × 102 + 0.4 × 107 + 0.3 × 110 = 30.6 + 42.8 + 33 = 106.4.' },
      { level: 4, q: 'Giá vốn bình quân 106.4. Bán 70% tại 126, 30% tại 119. Lợi nhuận bình quân trên toàn vị thế (%)?',
        options: ['≈ 12%', '≈ 16%', '≈ 22%', '≈ 30%'],
        answer: 1, explain: 'Giá bán bình quân = 0.7 × 126 + 0.3 × 119 = 88.2 + 35.7 = 123.9 → (123.9 − 106.4) / 106.4 ≈ 16.4%.' }
    ])
  });
})();
