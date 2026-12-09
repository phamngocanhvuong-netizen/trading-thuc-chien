/* ==========================================================
   KHÓA HỌC ICT – SMC  |  Nâng cấp chuyên sâu cho Bài 1 – 10
   (lý thuyết mở rộng, tình huống vận dụng, ví dụ & bài tập bổ sung)
   ========================================================== */
(function () {
  const E = (lid, add) => TT_EXTEND('ict-smc', lid, add);

  /* ---------------- BÀI 1 ---------------- */
  E('l1', {
    theory: `
      <h2>Mở rộng: Vì sao giá cần thanh khoản để di chuyển</h2>
      <p>Một quỹ muốn mua 5.000 lot EURUSD không thể bấm "Buy" một lần: sổ lệnh không có đủ người bán ở một mức giá. Họ cần <b>lệnh đối ứng</b>. Lệnh đối ứng lớn nhất nằm ở đâu? Ở <b>stop loss của người đang bán</b> (đặt trên đỉnh) và <b>lệnh bán breakout</b> (đặt dưới đáy).</p>
      <ul>
        <li>Muốn <b>mua</b> khối lượng lớn → cần nhiều người <b>bán</b> → đẩy giá xuống dưới đáy, nơi stop của phe mua (thành lệnh bán) và lệnh sell-stop breakout nằm.</li>
        <li>Muốn <b>bán</b> khối lượng lớn → cần nhiều người <b>mua</b> → đẩy giá lên trên đỉnh, nơi buy-stop tập trung.</li>
      </ul>
      <div class="def"><b>IPDA (Interbank Price Delivery Algorithm)</b>: cách ICT mô tả thị trường như một thuật toán "phân phối giá", luôn di chuyển giữa hai nhiệm vụ: <b>lấy thanh khoản</b> (đỉnh/đáy cũ) và <b>cân bằng giá</b> (lấp FVG, vùng mất cân bằng).</div>
      <div class="table-wrap"><table>
        <tr><th>Câu hỏi của retail</th><th>Câu hỏi của Smart Money</th></tr>
        <tr><td>Giá sẽ lên hay xuống?</td><td>Thanh khoản gần nhất ở đâu, phía nào chưa bị lấy?</td></tr>
        <tr><td>Chỉ báo nào đang báo mua?</td><td>Vùng mất cân bằng nào giá chưa quay lại?</td></tr>
        <tr><td>Stop loss đặt ở đâu cho an toàn?</td><td>Stop loss của đám đông đang nằm ở đâu?</td></tr>
      </table></div>
    `,
    practice: `
      <h2>Tình huống vận dụng: đọc một biểu đồ bằng hai cách</h2>
      <p>Giá đi ngang 2 ngày trong vùng 1.0820 – 1.0860, có hai đỉnh bằng nhau ở 1.0860.</p>
      <div class="table-wrap"><table>
        <tr><th></th><th>Cách nhìn retail</th><th>Cách nhìn Smart Money</th></tr>
        <tr><td>Hai đỉnh 1.0860</td><td>Kháng cự mạnh, bán ở đây</td><td>Bể BSL, mục tiêu tiềm năng</td></tr>
        <tr><td>Giá phá 1.0860</td><td>Breakout, mua đuổi</td><td>Đang lấy thanh khoản, chờ xem có quay lại không</td></tr>
        <tr><td>Giá quay về 1.0850</td><td>"Bị lừa", cắt lỗ</td><td>Cú quét hoàn tất, tìm MSS giảm để bán</td></tr>
      </table></div>
      <ol class="steps">
        <li>Mỗi sáng, viết ra <b>hai</b> bể thanh khoản gần nhất: một phía trên, một phía dưới.</li>
        <li>Đánh dấu các FVG lớn chưa lấp giữa hai bể đó.</li>
        <li>Đặt câu hỏi: "Hôm nay thuật toán cần đi lấy bể nào trước?" Dùng bias khung lớn để trả lời.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Vùng đi ngang: lấy thanh khoản một phía rồi chạy về phía kia',
        desc: 'Hai bể thanh khoản ở hai biên. Giá quét đáy trước, rồi chạy lên lấy đỉnh.',
        chart: {
          seed: 1101, start: 102, height: 380,
          seq: [ { to: 104, n: 3, mark: 'H1' }, { to: 101, n: 3, mark: 'L1' }, { to: 103.95, n: 3, mark: 'H2' }, { to: 101.05, n: 3 },
            { c: [101.05, 101.3, 99.6, 100.9], mark: 'SW' }, { big: 1.8 }, { to: 104.3, n: 3 }, { c: [104.3, 105.2, 104.1, 105.0], mark: 'RUN' }, { to: 105.6, n: 2 } ],
          ann: [
            { type: 'line', x1: 'H1', x2: 'end', y: 104.05, color: 'green', label: 'BSL', labelPos: 'left' },
            { type: 'line', x1: 'L1', x2: 'SW+1', y: 100.95, color: 'red', label: 'SSL', labelPos: 'left', below: true },
            { type: 'box', x1: 'SW', label: '① Lấy SSL', color: 'blue', below: true },
            { type: 'box', x1: 'RUN', label: '② Lấy BSL', color: 'green' }
          ]
        },
        legend: [['green', 'Thanh khoản bên mua'], ['red', 'Thanh khoản bên bán']],
        steps: [
          'Vùng đi ngang tích tụ stop ở cả hai biên.',
          '① Giá quét SSL trước: người mua trong vùng bị cắt lỗ, Smart Money mua được giá tốt.',
          '② Sau đó giá chạy thẳng lên lấy BSL ở biên trên, nơi Smart Money chốt lời.',
          'Bài học: phá biên dưới chưa chắc là xu hướng giảm. Hãy xem nến đóng cửa ở đâu.'
        ]
      },
      {
        title: 'Hai nhiệm vụ của giá: lấy thanh khoản và lấp mất cân bằng',
        desc: 'Giá tăng mạnh để lại FVG, lên lấy đỉnh cũ, rồi quay lại lấp FVG.',
        chart: {
          seed: 1102, start: 100, height: 380,
          seq: [ { to: 103, n: 3, mark: 'OH' }, { to: 100.5, n: 3 }, { c: [100.5, 100.8, 100.2, 100.6], mark: 'F1' }, { c: [100.6, 103.4, 100.5, 103.2] }, { c: [103.2, 104.0, 101.6, 103.8], mark: 'F3' },
            { c: [103.8, 104.4, 103.5, 103.9], mark: 'TOP' }, { to: 101.2, n: 4, mark: 'FILL' }, { to: 105.5, n: 4 } ],
          ann: [
            { type: 'line', x1: 'OH', x2: 'TOP+1', y: 103.1, color: 'green', label: 'Đỉnh cũ', labelPos: 'left' },
            { type: 'zone', x1: 'F1', x2: 'FILL+1', y1: 100.8, y2: 101.6, color: 'purple', label: 'FVG', labelPos: 'left', labelBelow: true },
            { type: 'box', x1: 'TOP', label: 'Lấy thanh khoản', color: 'green' },
            { type: 'box', x1: 'FILL', label: 'Cân bằng giá', color: 'purple', below: true }
          ]
        },
        legend: [['green', 'Lấy thanh khoản'], ['purple', 'Lấp mất cân bằng']],
        steps: [
          'Nến lực tăng tạo FVG (vùng giá chỉ có một phía giao dịch).',
          'Giá lên vượt đỉnh cũ: nhiệm vụ "lấy thanh khoản" hoàn tất.',
          'Giá quay lại FVG: nhiệm vụ "cân bằng giá". Sau đó tiếp tục tăng.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Một quỹ muốn MUA khối lượng rất lớn. Theo tư duy Smart Money, họ cần giá đi đến đâu trước?',
        options: ['Lên trên các đỉnh cũ', 'Xuống dưới các đáy cũ, nơi có nhiều lệnh bán (stop của phe mua, sell-stop breakout)', 'Đứng yên tại giá hiện tại', 'Đến mức giá tròn bất kỳ'],
        answer: 1, explain: 'Người mua lớn cần người bán lớn. Lệnh bán tập trung dưới đáy cũ (stop loss của phe mua).' },
      { level: 3, q: 'IPDA mô tả thị trường luân phiên giữa hai nhiệm vụ nào?',
        options: ['Tăng và giảm', 'Lấy thanh khoản và cân bằng giá (lấp vùng mất cân bằng)', 'Mở cửa và đóng cửa', 'Tạo nến xanh và nến đỏ'],
        answer: 1, explain: 'Giá đi lấy thanh khoản (đỉnh/đáy cũ) rồi quay lại cân bằng các vùng mất cân bằng (FVG).' },
      { level: 4, q: 'Giá đi ngang, đỉnh 1.0860 bị phá lên 1.0868 rồi nến H1 đóng cửa ở 1.0851. Bias khung H4 đang giảm. Cách hiểu hợp lý nhất?',
        options: ['Breakout thành công, mua đuổi', 'Cú quét BSL theo bias giảm; tìm MSS giảm để bán', 'Không có thông tin', 'Chắc chắn sẽ tăng lại lên 1.0900'],
        answer: 1, explain: 'Phá đỉnh nhưng đóng cửa trở lại trong vùng, cùng bias giảm → lấy thanh khoản rồi đảo chiều.' },
      { level: 4, q: 'Bạn định đặt stop loss lệnh mua "an toàn" ngay dưới hai đáy bằng nhau. Nhận xét?',
        options: ['Rất an toàn vì hai đáy là hỗ trợ kép', 'Đó chính là nơi thanh khoản tập trung, dễ bị quét; nên chờ quét xảy ra hoặc đặt SL sau một cấu trúc khác', 'Không ảnh hưởng gì', 'Nên đặt SL trên đỉnh'],
        answer: 1, explain: 'SL cùng chỗ với đám đông là mục tiêu của cú quét.' },
      { level: 4, q: 'Giá vừa lấy BSL của đỉnh tuần trước và đang ở Premium. Bên dưới có một FVG H4 chưa lấp. Theo IPDA, kịch bản ưu tiên?',
        options: ['Tiếp tục tăng lên vô hạn', 'Nhiệm vụ lấy thanh khoản đã xong, giá có xu hướng quay về cân bằng FVG H4 bên dưới', 'Đi ngang mãi', 'Không thể đánh giá'],
        answer: 1, explain: 'Sau khi lấy thanh khoản ngoài (ERL), giá thường tìm về vùng mất cân bằng bên trong (IRL).' }
    ])
  });

  /* ---------------- BÀI 2 ---------------- */
  E('l2', {
    theory: `
      <h2>Mở rộng: Quy tắc xác định swing hợp lệ</h2>
      <p>Nhiều người đếm cấu trúc sai vì coi mọi nếp gấp nhỏ là một swing. Dùng hai quy tắc khách quan:</p>
      <ul class="checklist">
        <li><b>Quy tắc 3 nến (fractal)</b>: Swing High là nến có high cao hơn high của nến liền trước và liền sau. Swing Low ngược lại.</li>
        <li><b>Quy tắc phá vỡ</b>: một đáy chỉ trở thành Higher Low "được xác nhận" khi giá <b>phá được đỉnh</b> phía trước nó (tạo HH mới). Trước đó nó chỉ là đáy tạm.</li>
      </ul>
      <div class="def"><b>Đáy được bảo vệ (Protected Low)</b>: đáy gần nhất đã tạo ra BOS tăng. Nếu đáy này bị phá bằng thân nến, xu hướng tăng trên khung đó bị vô hiệu.</div>
      <h3>Cấu trúc trong vùng đi ngang</h3>
      <p>Khi giá liên tục tạo đỉnh/đáy mà không phá được biên vùng, đừng cố đếm HH/HL. Hãy chuyển sang tư duy <b>dải giá (range)</b>: mua gần biên dưới, bán gần biên trên, hoặc chờ phá vỡ có displacement.</p>
    `,
    practice: `
      <h2>Tình huống vận dụng: Protected Low và vị trí SL</h2>
      <p>EURUSD H1: HL tại 1.0790 tạo BOS lên 1.0845. Giá hồi về 1.0815 và có FVG M15 tại 1.0812 – 1.0818.</p>
      <ol class="steps">
        <li><b>Protected Low</b> = 1.0790 (đáy tạo BOS). Chừng nào nó còn, cấu trúc H1 vẫn tăng.</li>
        <li>Vào lệnh mua ở FVG 1.0815. SL "cấu trúc" dưới 1.0790 (khoảng 27 pip) hoặc SL "nội bộ" dưới đáy M15 gần nhất (khoảng 10 pip).</li>
        <li>Chọn SL nội bộ khi có xác nhận M15 rõ; khi đó TP1 = 1.0845 (BSL), R:R ≈ 1:3.</li>
        <li>Nếu giá đóng H1 dưới 1.0790 → cấu trúc gãy, <b>không</b> mua lại cho tới khi có CHoCH mới.</li>
      </ol>
      <div class="callout tip"><b class="c-title">Mẹo đánh dấu</b><p>Chỉ đánh dấu cấu trúc trên 2 khung: khung bias (H4) và khung xác nhận (M15). Đánh dấu trên mọi khung sẽ tạo ra mâu thuẫn giả.</p></div>
    `,
    examples: [
      {
        title: 'Protected Low: đáy được bảo vệ của xu hướng tăng',
        desc: 'Mỗi BOS tăng chuyển "đáy được bảo vệ" lên đáy mới.',
        chart: {
          seed: 1201, start: 100, height: 380,
          seq: [ { to: 103, n: 3, mark: 'H1' }, { to: 101.2, n: 3, mark: 'L1' }, { to: 104.6, n: 3, mark: 'H2' }, { to: 102.6, n: 3, mark: 'L2' }, { to: 106.4, n: 3, mark: 'H3' }, { to: 104.6, n: 3, mark: 'L3' }, { to: 105.6, n: 2 } ],
          ann: [
            { type: 'point', at: 'L1.l', text: 'HL', color: 'gray' },
            { type: 'point', at: 'L2.l', text: 'HL', color: 'gray' },
            { type: 'line', x1: 'L2', x2: 'end', y: 'L2.l', color: 'green', label: 'Protected Low', labelPos: 'right', below: true },
            { type: 'line', x1: 'H2', x2: 'H3', y: 'H2.h', color: 'blue', label: 'BOS', labelPos: 'right' }
          ]
        },
        legend: [['green', 'Đáy được bảo vệ'], ['blue', 'BOS']],
        steps: [
          'L1 là HL; khi giá phá H1 thì L1 trở thành đáy được bảo vệ.',
          'Giá tạo L2 rồi phá H2 (BOS): đáy được bảo vệ chuyển lên L2.',
          'Giá đang hồi (L3). Chừng nào L2 chưa bị phá bằng thân nến, ưu tiên mua.'
        ]
      },
      {
        title: 'Vùng đi ngang: ngừng đếm HH/HL',
        desc: 'Đỉnh và đáy không vượt biên, cấu trúc không còn ý nghĩa xu hướng.',
        chart: {
          seed: 1202, start: 101, height: 360,
          seq: [ { to: 104, n: 3 }, { to: 101.2, n: 3 }, { to: 103.7, n: 3 }, { to: 101.5, n: 3 }, { to: 103.9, n: 3 }, { to: 101.3, n: 3 }, { to: 102.4, n: 2 } ],
          ann: [
            { type: 'zone', x1: 0, x2: 'end', y1: 103.6, y2: 104.3, color: 'red', label: 'Biên trên (bán)', labelPos: 'left', labelInside: true },
            { type: 'zone', x1: 0, x2: 'end', y1: 100.8, y2: 101.6, color: 'green', label: 'Biên dưới (mua)', labelPos: 'left', labelBelow: true }
          ]
        },
        legend: [['red', 'Vùng bán'], ['green', 'Vùng mua']],
        steps: [
          'Đỉnh sau không vượt đỉnh trước một cách rõ ràng, đáy sau không thủng đáy trước.',
          'Đếm HH/HL ở đây sẽ cho tín hiệu đảo liên tục, dễ thua lỗ.',
          'Chiến lược đúng: giao dịch biên vùng hoặc chờ phá vỡ có displacement.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Theo quy tắc 3 nến, một Swing High hợp lệ là gì?',
        options: ['Nến có thân dài nhất', 'Nến có high cao hơn high của nến liền trước và liền sau', 'Nến tăng bất kỳ', 'Nến đóng cửa cao nhất trong ngày'],
        answer: 1, explain: 'Fractal 3 nến: high giữa cao hơn hai nến hai bên.' },
      { level: 3, q: 'Một đáy được xác nhận là Higher Low khi nào?',
        options: ['Ngay khi nến xanh đầu tiên xuất hiện', 'Khi giá phá được đỉnh phía trước nó, tạo HH mới', 'Khi RSI dưới 30', 'Sau 10 nến'],
        answer: 1, explain: 'Chỉ khi có BOS tăng, đáy phía trước mới được xác nhận là HL.' },
      { level: 3, q: 'Protected Low là gì?',
        options: ['Đáy thấp nhất lịch sử', 'Đáy gần nhất đã tạo ra BOS tăng; bị phá thì xu hướng tăng bị vô hiệu', 'Đáy của phiên Á', 'Mức stop loss của sàn'],
        answer: 1, explain: 'Đáy được bảo vệ là "chân đế" của xu hướng tăng hiện tại.' },
      { level: 4, q: 'H1 tăng, Protected Low 1.0790. Giá có râu xuống 1.0785 nhưng đóng cửa 1.0798, rồi tăng lại. Cấu trúc thế nào?',
        options: ['Xu hướng tăng đã gãy', 'Vẫn tăng: chỉ râu xuyên qua (có thể là quét thanh khoản), thân nến chưa đóng dưới', 'Chuyển sang giảm mạnh', 'Không xác định'],
        answer: 1, explain: 'Gãy cấu trúc cần thân nến đóng dưới. Râu xuyên qua rồi quay lại thường là quét thanh khoản.' },
      { level: 4, q: 'Giá dao động 1.0800 – 1.0850 suốt 3 ngày, các đỉnh/đáy đều nằm trong vùng. Cách tiếp cận đúng?',
        options: ['Đếm HH/HL trên M1 để tìm xu hướng', 'Coi là range: giao dịch biên hoặc chờ phá vỡ có displacement và đóng cửa ngoài vùng', 'Mua ở giữa vùng', 'Bán mỗi khi có nến đỏ'],
        answer: 1, explain: 'Trong range, cấu trúc xu hướng không có giá trị dự báo; dùng biên vùng.' }
    ])
  });

  /* ---------------- BÀI 3 ---------------- */
  E('l3', {
    theory: `
      <h2>Mở rộng: BOS thật, BOS giả và CHoCH nội bộ</h2>
      <div class="table-wrap"><table>
        <tr><th>Dấu hiệu</th><th>BOS thật</th><th>BOS giả (quét)</th></tr>
        <tr><td>Nến phá</td><td>Thân dài, đóng cửa xa mức phá</td><td>Râu dài, đóng cửa sát hoặc quay lại dưới mức</td></tr>
        <tr><td>FVG</td><td>Thường để lại FVG</td><td>Hiếm khi có FVG</td></tr>
        <tr><td>Nến kế tiếp</td><td>Tiếp diễn hoặc hồi nông</td><td>Quay ngược mạnh</td></tr>
        <tr><td>Vị trí</td><td>Từ Discount phá lên (mua)</td><td>Thường xảy ra ở Premium sâu</td></tr>
      </table></div>
      <h3>CHoCH nội bộ trong nhịp hồi</h3>
      <p>Trong xu hướng tăng, nhịp hồi giảm có cấu trúc nội bộ LH – LL. Khi nhịp hồi chạm POI và xuất hiện <b>CHoCH nội bộ tăng</b> (phá LH gần nhất của nhịp hồi), đó là tín hiệu nhịp hồi kết thúc. Đây là điểm vào lệnh theo xu hướng chính có rủi ro thấp nhất.</p>
      <div class="callout"><b class="c-title">Thứ bậc tín hiệu</b><p>CHoCH nội bộ (khung nhỏ) &lt; MSS có displacement &lt; CHoCH swing (khung lớn). Tín hiệu càng lớn càng đáng tin nhưng điểm vào càng xa.</p></div>
    `,
    practice: `
      <h2>Tình huống vận dụng: vào lệnh bằng CHoCH nội bộ</h2>
      <ol class="steps">
        <li>H4 tăng; giá hồi về OB H4 trong Discount.</li>
        <li>Chuyển xuống M15: nhịp hồi có cấu trúc LH – LL rõ.</li>
        <li>Tại OB, nến M15 phá LH gần nhất bằng thân dài để lại FVG → <b>CHoCH nội bộ tăng</b>.</li>
        <li>Vào lệnh ở FVG đó, SL dưới LL vừa tạo, TP đỉnh H4 trước đó.</li>
      </ol>
      <div class="callout warn"><b class="c-title">Khi nào bỏ qua CHoCH nội bộ</b><p>Nếu CHoCH xảy ra <b>ngoài</b> POI (ví dụ giữa nhịp hồi, gần EQ), nó thường chỉ là nhịp nghỉ, giá còn hồi sâu hơn.</p></div>
    `,
    examples: [
      {
        title: 'BOS giả: râu vượt đỉnh rồi đảo chiều',
        desc: 'Nến phá đỉnh bằng râu, đóng cửa dưới đỉnh; giá giảm ngay sau đó.',
        chart: {
          seed: 1301, start: 100, height: 380,
          seq: [ { to: 104, n: 4, mark: 'H' }, { to: 102, n: 3 }, { to: 103.6, n: 2 }, { c: [103.6, 105.2, 103.4, 103.7], mark: 'FK' }, { big: -2.2, mark: 'D' }, { to: 99.6, n: 4 } ],
          ann: [
            { type: 'line', x1: 'H', x2: 'FK+2', y: 'H.h', color: 'navy', label: 'Đỉnh cũ', labelPos: 'left' },
            { type: 'box', x1: 'FK', label: 'Râu vượt, thân không', color: 'red' },
            { type: 'arrow', x1: 'D', y1: 103, x2: 'D+3', y2: 100.4, color: 'red', label: 'Đảo chiều', dx: 70, dy: 8 }
          ]
        },
        legend: [['navy', 'Mức bị "phá"'], ['red', 'BOS giả']],
        steps: [
          'Nến FK vượt đỉnh cũ bằng râu dài nhưng đóng cửa ngay dưới đỉnh: không phải BOS.',
          'Người mua breakout bị kẹt; nến giảm mạnh tiếp theo xác nhận cú quét.',
          'Nếu đã có lệnh mua theo "BOS", đây là lúc thoát, không phải gồng.'
        ]
      },
      {
        title: 'CHoCH nội bộ tại POI: kết thúc nhịp hồi',
        desc: 'Nhịp hồi LH – LL chạm OB, rồi phá LH gần nhất.',
        chart: {
          seed: 1302, start: 100, height: 400,
          seq: [ { to: 99.4, n: 2 }, { c: [99.4, 99.6, 98.6, 98.9], mark: 'OB' }, { big: 4, mark: 'D' }, { to: 106, n: 3, mark: 'TOP' },
            { to: 103.5, n: 3 }, { to: 104.4, n: 2, mark: 'LH' }, { to: 101.0, n: 3 }, { c: [101.0, 101.2, 99.2, 99.9], mark: 'LL' }, { c: [99.9, 102.4, 99.8, 102.2] }, { c: [102.2, 104.8, 102.0, 104.6], mark: 'CH' }, { to: 106.8, n: 3 } ],
          ann: [
            { type: 'zone', x1: 'OB', x2: 'end', y1: 98.6, y2: 99.6, color: 'green', label: 'OB H4', labelPos: 'left', labelBelow: true },
            { type: 'line', x1: 'LH', x2: 'CH+1', y: 'LH.h', color: 'blue', label: 'CHoCH nội bộ', labelPos: 'right' },
            { type: 'point', at: 'LL.l', text: 'LL', color: 'red' },
            { type: 'trade', x1: 'CH+1', x2: 'end', entry: 103.4, sl: 98.9, tp: 106.6 }
          ]
        },
        legend: [['green', 'POI khung lớn'], ['blue', 'Tín hiệu kết thúc hồi']],
        steps: [
          'Nhịp hồi có cấu trúc giảm nội bộ: LH rồi LL.',
          'LL chạm đúng OB H4 trong Discount.',
          'Giá phá LH gần nhất bằng thân dài: CHoCH nội bộ → nhịp hồi kết thúc.',
          'Vào lệnh ở nhịp hồi nhỏ sau CHoCH, SL dưới LL, TP đỉnh cũ.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Dấu hiệu nào cho thấy một cú phá đỉnh nhiều khả năng là BOS giả?',
        options: ['Thân nến dài, đóng cửa xa đỉnh, để lại FVG', 'Râu dài vượt đỉnh, thân đóng cửa dưới đỉnh, nến sau giảm mạnh', 'Giá đi ngang trên đỉnh', 'Volume trung bình'],
        answer: 1, explain: 'Râu vượt nhưng thân không giữ được là đặc trưng của cú quét thanh khoản.' },
      { level: 3, q: 'CHoCH nội bộ tăng trong một nhịp hồi được xác nhận khi nào?',
        options: ['Khi giá phá LH gần nhất của nhịp hồi bằng thân nến', 'Khi giá tạo LL mới', 'Khi nến doji xuất hiện', 'Khi giá chạm EQ'],
        answer: 0, explain: 'Phá LH gần nhất của cấu trúc giảm nội bộ = thay đổi tính chất trên khung nhỏ.' },
      { level: 4, q: 'H4 tăng. M15 xuất hiện CHoCH nội bộ tăng nhưng giá đang ở 0.4 của nhịp (gần EQ, chưa vào Discount sâu) và chưa chạm POI nào. Nên làm gì?',
        options: ['Mua ngay với khối lượng đầy đủ', 'Thận trọng: CHoCH ngoài POI thường chỉ là nhịp nghỉ; chờ giá về POI trong Discount', 'Bán vì sắp hồi tiếp', 'Bỏ khung H4'],
        answer: 1, explain: 'Tín hiệu khung nhỏ chỉ có giá trị khi xuất hiện tại POI khung lớn.' },
      { level: 4, q: 'Quan sát biểu đồ. Cú phá đỉnh tại nến được khoanh là gì?',
        chart: {
          seed: 1303, start: 100, height: 290,
          seq: [ { to: 103.5, n: 4, mark: 'H' }, { to: 101.8, n: 3 }, { to: 103.2, n: 2 }, { c: [103.2, 104.6, 103.0, 103.3], mark: 'X' }, { big: -1.8 }, { to: 99.8, n: 3 } ],
          ann: [ { type: 'line', x1: 'H', x2: 'end', y: 'H.h', color: 'navy' }, { type: 'box', x1: 'X', label: '?', color: 'orange' } ]
        },
        options: ['BOS tăng hợp lệ', 'Cú quét BSL (BOS giả), sau đó giá đảo chiều giảm', 'CHoCH tăng', 'Fair Value Gap'],
        answer: 1, explain: 'Chỉ râu vượt đỉnh, thân đóng cửa dưới đỉnh, nến sau giảm mạnh → quét thanh khoản.' },
      { level: 4, q: 'Bạn mua sau BOS H1. Nến H1 kế tiếp đóng cửa quay lại dưới mức vừa phá, không có FVG. Hành động hợp lý?',
        options: ['Gồng lệnh vì BOS đã xảy ra', 'Đánh giá lại: BOS không được giữ, khả năng là quét; thu hẹp rủi ro hoặc thoát lệnh', 'Mua thêm để trung bình giá', 'Dời SL xa hơn'],
        answer: 1, explain: 'BOS mất hiệu lực khi giá đóng cửa quay lại. Bảo vệ vốn trước.' }
    ])
  });

  /* ---------------- BÀI 4 ---------------- */
  E('l4', {
    theory: `
      <h2>Mở rộng: Thứ tự ưu tiên của thanh khoản</h2>
      <p>Không phải bể thanh khoản nào cũng "hút" giá như nhau. Thứ tự ưu tiên thường dùng:</p>
      <ol class="steps">
        <li><b>Khung thời gian càng lớn càng mạnh</b>: đỉnh tháng &gt; đỉnh tuần &gt; đỉnh ngày (PDH) &gt; đỉnh phiên.</li>
        <li><b>Càng lâu chưa bị chạm càng mạnh</b>: một đáy 3 tuần chưa bị lấy tích tụ nhiều stop hơn đáy hôm qua.</li>
        <li><b>Càng "đẹp" càng mạnh</b>: equal highs/lows, đỉnh trùng số tròn.</li>
      </ol>
      <h3>Chu kỳ ERL → IRL → ERL</h3>
      <p>Giá thường đi từ <b>thanh khoản ngoài</b> (ERL: đỉnh/đáy của dải giá) về <b>thanh khoản trong</b> (IRL: FVG, OB bên trong dải), rồi lại hướng tới ERL phía đối diện. Khi giá vừa lấy ERL, mục tiêu tiếp theo thường là IRL; khi giá vừa chạm IRL (FVG), mục tiêu tiếp theo thường là ERL.</p>
    `,
    practice: `
      <h2>Tình huống vận dụng: chọn mục tiêu chốt lời theo thanh khoản</h2>
      <p>Bạn mua ở FVG H1 1.0820. Phía trên có: đỉnh phiên London 1.0845, PDH 1.0870, equal highs tuần 1.0905.</p>
      <div class="table-wrap"><table>
        <tr><th>Mục tiêu</th><th>Vai trò</th><th>Hành động</th></tr>
        <tr><td>1.0845 (đỉnh London)</td><td>Thanh khoản gần, nhỏ</td><td>Chốt 50%, dời SL về hòa vốn</td></tr>
        <tr><td>1.0870 (PDH)</td><td>Thanh khoản khung ngày</td><td>Chốt thêm 30%</td></tr>
        <tr><td>1.0905 (equal highs tuần)</td><td>Bể lớn, "nam châm" chính</td><td>Để 20% còn lại chạy tới đây</td></tr>
      </table></div>
      <div class="callout tip"><b class="c-title">Đừng chốt lời ngay trước bể thanh khoản</b><p>Đặt TP ngay <b>dưới</b> đỉnh mục tiêu vài pip (mua) để chắc chắn khớp, vì giá đôi khi chỉ chạm sát rồi quay đầu.</p></div>
    `,
    examples: [
      {
        title: 'Chu kỳ ERL → IRL → ERL',
        desc: 'Giá lấy đáy dải (ERL), lấp FVG bên trong (IRL), rồi chạy lên đỉnh dải (ERL).',
        chart: {
          seed: 1401, start: 104, height: 400,
          seq: [ { to: 106.5, n: 3, mark: 'RH' }, { c: [106.5, 106.7, 103.6, 103.8], mark: 'G1' }, { c: [103.8, 104.0, 101.4, 101.6] }, { c: [101.6, 102.6, 101.2, 102.4], mark: 'G3' },
            { to: 100.6, n: 3 }, { c: [100.6, 100.8, 99.4, 100.2], mark: 'ERL1' }, { to: 103.4, n: 3, mark: 'IRL' }, { to: 102.5, n: 2 }, { to: 106.9, n: 4, mark: 'ERL2' } ],
          ann: [
            { type: 'line', x1: 'RH', x2: 'end', y: 106.7, color: 'green', label: 'ERL trên', labelPos: 'left' },
            { type: 'zone', x1: 'G1', x2: 'IRL+1', y1: 102.6, y2: 103.6, color: 'purple', label: 'FVG (IRL)', labelPos: 'right', labelInside: true },
            { type: 'point', at: 'ERL1.l', text: '① ERL dưới', color: 'red' },
            { type: 'point', at: 'IRL.h', text: '② IRL', color: 'purple' },
            { type: 'point', at: 'ERL2.h', text: '③ ERL trên', color: 'green' }
          ]
        },
        legend: [['purple', 'Thanh khoản trong'], ['green', 'Thanh khoản ngoài']],
        steps: [
          '① Giá quét đáy của dải: lấy ERL phía dưới.',
          '② Giá hồi lên lấp FVG để lại từ nhịp giảm: chạm IRL.',
          '③ Sau một nhịp nghỉ, giá chạy tới đỉnh dải: lấy ERL phía trên.'
        ]
      },
      {
        title: 'Đáy lâu chưa bị chạm hút giá mạnh hơn',
        desc: 'Đáy cũ (đã lâu) bị quét sâu; đáy gần chỉ là trạm dừng.',
        chart: {
          seed: 1402, start: 103, height: 380,
          seq: [ { to: 100.2, n: 3, mark: 'OLD' }, { to: 105.5, n: 5 }, { to: 103.2, n: 3, mark: 'NEW' }, { to: 104.6, n: 2 }, { to: 101.5, n: 4 }, { c: [101.5, 101.6, 99.3, 100.4], mark: 'SW' }, { big: 2 }, { to: 105.8, n: 4 } ],
          ann: [
            { type: 'line', x1: 'OLD', x2: 'end', y: 'OLD.l', color: 'red', label: 'Đáy cũ (lâu chưa chạm)', labelPos: 'right', below: true },
            { type: 'line', x1: 'NEW', x2: 'SW', y: 'NEW.l', color: 'orange', label: 'Đáy gần', labelPos: 'left', below: true },
            { type: 'box', x1: 'SW', label: 'Quét đáy cũ', color: 'blue', below: true }
          ]
        },
        legend: [['red', 'Bể thanh khoản lớn'], ['orange', 'Bể nhỏ']],
        steps: [
          'Đáy gần bị phá dễ dàng, giá không dừng ở đó.',
          'Giá đi thẳng tới đáy cũ, nơi tích tụ stop lâu ngày, quét qua rồi đảo chiều.',
          'Khi chọn POI mua, ưu tiên vùng ngay sau cú quét bể lớn.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Bể thanh khoản nào thường có sức hút mạnh nhất?',
        options: ['Đỉnh phiên Á hôm nay', 'Đỉnh tuần đã nhiều tuần chưa bị chạm, có equal highs', 'Đỉnh M1 gần nhất', 'Đỉnh của nến doji'],
        answer: 1, explain: 'Khung lớn + lâu chưa chạm + đỉnh bằng nhau = tích tụ nhiều stop nhất.' },
      { level: 3, q: 'Giá vừa quét đáy tháng (ERL). Theo chu kỳ ERL → IRL, mục tiêu tiếp theo thường là gì?',
        options: ['Một đáy thấp hơn nữa', 'Vùng thanh khoản bên trong như FVG/OB phía trên', 'Không có mục tiêu', 'Đỉnh tháng ngay lập tức'],
        answer: 1, explain: 'Sau khi lấy ERL, giá thường tìm về IRL (vùng mất cân bằng bên trong dải).' },
      { level: 3, q: 'Vì sao nên đặt TP lệnh mua ngay DƯỚI đỉnh mục tiêu vài pip?',
        options: ['Để giảm phí', 'Vì giá có thể chỉ chạm sát rồi quay đầu; TP sớm vài pip giúp chắc chắn khớp', 'Vì sàn bắt buộc', 'Không có lý do'],
        answer: 1, explain: 'Đỉnh là nơi nhiều người chốt lời/đặt lệnh; giá có thể đảo chiều trước khi vượt hẳn.' },
      { level: 4, q: 'Mua tại 1.0820, SL 1.0805. Mục tiêu: 1.0845, 1.0870, 1.0905. Kế hoạch chốt 50% / 30% / 20%. R trung bình nếu cả ba mục tiêu đều đạt?',
        options: ['+2.0R', '+3.0R', '+5.7R', '+1.7R'],
        answer: 1, explain: 'R = 15 pip. Mục tiêu = 25/50/85 pip = 1.67R/3.33R/5.67R. 0.5×1.67 + 0.3×3.33 + 0.2×5.67 ≈ 0.83 + 1.0 + 1.13 ≈ 3.0R.' },
      { level: 4, q: 'Giá vừa chạm FVG H4 (IRL) và có MSS tăng trên M15. Phía trên có PDH và đỉnh tuần chưa bị chạm. Mục tiêu hợp lý?',
        options: ['FVG H4 khác bên dưới', 'ERL phía trên: PDH trước, sau đó đỉnh tuần', 'Giữ lệnh vô thời hạn', 'Đóng lệnh ngay khi có lãi 5 pip'],
        answer: 1, explain: 'Từ IRL, giá thường hướng tới ERL. Chia mục tiêu theo các bể thanh khoản phía trên.' }
    ])
  });

  /* ---------------- BÀI 5 ---------------- */
  E('l5', {
    theory: `
      <h2>Mở rộng: Dải giá lồng nhau và chọn đúng dải</h2>
      <p>Mỗi khung có dealing range riêng. Một mức giá có thể nằm ở <b>Discount của H4</b> nhưng lại ở <b>Premium của M15</b>. Quy tắc chọn:</p>
      <ul class="checklist">
        <li><b>Dải giá lớn quyết định hướng</b>: chỉ mua khi giá ở Discount của dải khung bias (H4/Daily).</li>
        <li><b>Dải giá nhỏ quyết định thời điểm</b>: trong vùng Discount lớn, chờ giá vào Discount của nhịp nhỏ để vào lệnh.</li>
        <li><b>Dải giá chỉ được cập nhật khi có BOS</b>: đỉnh mới chưa phá cấu trúc thì chưa kéo lại Fibonacci.</li>
      </ul>
      <div class="def"><b>Hợp lưu "Discount trong Discount"</b>: điểm vào nằm dưới 0.5 của dải H4 <b>và</b> dưới 0.5 (lý tưởng: OTE) của nhịp M15. Đây là vị trí rủi ro thấp nhất cho lệnh mua.</div>
    `,
    practice: `
      <h2>Tình huống vận dụng: kéo Fibonacci hai lớp</h2>
      <ol class="steps">
        <li><b>H4</b>: đáy 1.0700 → đỉnh 1.0900 (đã BOS). EQ = 1.0800. Vùng mua: dưới 1.0800.</li>
        <li><b>M15</b>: giá giảm từ 1.0860 xuống 1.0785 rồi bật lên 1.0815 (MSS). Kéo Fib nhịp M15: 1.0785 → 1.0815.</li>
        <li>OTE của nhịp M15: 0.62–0.79 ≈ 1.0791 – 1.0796. Đặt lệnh mua 1.0795, SL 1.0780.</li>
        <li>TP1: 1.0860 (đỉnh nhịp giảm); TP2: 1.0900 (đỉnh dải H4). R:R lần lượt ≈ 1:4.3 và 1:7.</li>
      </ol>
      <div class="callout warn"><b class="c-title">Lỗi phổ biến</b><p>Kéo Fibonacci từ một đỉnh chưa phá cấu trúc khiến vùng Discount bị đặt sai chỗ. Luôn kéo từ đáy tạo BOS tới đỉnh mới nhất đã phá cấu trúc.</p></div>
    `,
    examples: [
      {
        title: 'Discount trong Discount: hai lớp Fibonacci',
        desc: 'Điểm vào nằm trong OTE của nhịp nhỏ, đồng thời trong Discount của dải lớn.',
        chart: {
          seed: 1501, start: 100, height: 420,
          seq: [ { to: 99, n: 2, mark: 'A' }, { to: 110, n: 6, mark: 'B' }, { to: 105.5, n: 4 }, { c: [105.5, 105.7, 103.6, 104.0], mark: 'C' }, { c: [104.0, 106.2, 103.9, 106.0], mark: 'M' }, { to: 104.6, n: 2, mark: 'E' }, { to: 110.5, n: 4 } ],
          ann: [
            { type: 'fib', from: 'A.l', to: 'B.h', x1: 'A', x2: 'end', levels: [0.5], pd: true },
            { type: 'fib', from: 'C.l', to: 'M.h', x1: 'C', x2: 'E', levels: [0.62, 0.79], ote: true },
            { type: 'trade', x1: 'E', x2: 'end', entry: 104.6, sl: 103.3, tp: 109.8 }
          ]
        },
        legend: [['green', 'Discount dải lớn'], ['blue', 'OTE nhịp nhỏ']],
        steps: [
          'Dải lớn: A → B. Giá hồi vào nửa dưới (Discount).',
          'Nhịp nhỏ: đáy C → đỉnh M (MSS). Kéo Fib cho nhịp này.',
          'Giá hồi vào OTE nhịp nhỏ: vào lệnh mua với SL dưới C. R:R lớn vì SL ngắn.'
        ]
      },
      {
        title: 'Kéo Fibonacci sai khi đỉnh chưa phá cấu trúc',
        desc: 'Đỉnh mới chưa BOS; kéo từ đó làm vùng Discount bị đặt quá cao.',
        chart: {
          seed: 1502, start: 100, height: 380,
          seq: [ { to: 106, n: 4, mark: 'H1' }, { to: 102, n: 3, mark: 'L' }, { to: 105.6, n: 3, mark: 'H2' }, { to: 103.6, n: 2, mark: 'W' }, { to: 101.6, n: 3 }, { to: 107, n: 4 } ],
          ann: [
            { type: 'line', x1: 'H1', x2: 'end', y: 'H1.h', color: 'navy', label: 'Đỉnh cấu trúc', labelPos: 'left' },
            { type: 'point', at: 'H2.h', text: 'Chưa BOS', color: 'orange' },
            { type: 'box', x1: 'W', label: 'Mua sớm (sai)', color: 'red', below: true }
          ]
        },
        legend: [['orange', 'Đỉnh chưa phá cấu trúc'], ['red', 'Điểm mua sai']],
        steps: [
          'H2 thấp hơn H1: chưa có BOS, dải giá vẫn là L → H1.',
          'Kéo Fib từ L lên H2 khiến "Discount" bị đặt quá cao, mua ở W và bị quét.',
          'Dải đúng vẫn là dải cũ; giá về sát đáy L mới là vùng mua tốt.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Một mức giá nằm ở Discount H4 nhưng ở Premium M15. Với bias tăng, nên làm gì?',
        options: ['Mua ngay', 'Chờ giá xuống Discount của nhịp M15 để vào lệnh mua', 'Bán vì đang ở Premium M15', 'Bỏ qua cặp tiền'],
        answer: 1, explain: 'Dải lớn cho hướng (mua), dải nhỏ cho thời điểm: chờ Discount trong Discount.' },
      { level: 3, q: 'Khi nào cập nhật lại dải Fibonacci của khung bias?',
        options: ['Mỗi khi có nến mới', 'Khi có BOS tạo đỉnh/đáy cấu trúc mới', 'Mỗi ngày đầu tuần', 'Khi RSI đổi chiều'],
        answer: 1, explain: 'Dải giá chỉ thay đổi khi cấu trúc thay đổi (BOS).' },
      { level: 4, q: 'Dải H4: 1.0700 → 1.0900. Nhịp M15: 1.0785 → 1.0815. Vùng OTE M15 (0.62–0.79) khoảng bao nhiêu?',
        options: ['1.0791 – 1.0796', '1.0700 – 1.0750', '1.0815 – 1.0830', '1.0850 – 1.0860'],
        answer: 0, explain: '1.0815 − 0.62×30 pip ≈ 1.0796; 1.0815 − 0.79×30 pip ≈ 1.0791.' },
      { level: 4, q: 'Entry 1.0795, SL 1.0780, TP 1.0900. R:R xấp xỉ?',
        options: ['1:3', '1:7', '1:10', '1:1.5'],
        answer: 1, explain: 'Rủi ro 15 pip, lợi nhuận 105 pip → 1:7.' },
      { level: 4, q: 'Bias giảm Daily. Giá hồi lên 0.70 của dải Daily (Premium), M15 vừa có MSS giảm và tạo nhịp nhỏ. Vị trí bán tối ưu?',
        options: ['Bán ngay khi MSS đóng cửa', 'Bán khi giá hồi lên OTE (Premium) của nhịp M15 vừa tạo', 'Mua vì giá đang hồi', 'Bán ở Discount M15'],
        answer: 1, explain: 'Premium trong Premium: dải lớn cho hướng bán, OTE nhịp nhỏ cho giá bán tốt nhất.' }
    ])
  });

  /* ---------------- BÀI 6 ---------------- */
  E('l6', {
    theory: `
      <h2>Mở rộng: Volume Imbalance, Opening Gap và FVG xếp chồng</h2>
      <div class="table-wrap"><table>
        <tr><th>Khái niệm</th><th>Định nghĩa</th><th>Cách dùng</th></tr>
        <tr><td>Volume Imbalance (VI)</td><td>Hai thân nến liền nhau không chồng lên nhau (dù râu có chạm)</td><td>Như một FVG nhỏ, giá hay quay lại lấp thân</td></tr>
        <tr><td>NDOG / NWOG</td><td>Khoảng trống giữa giá đóng cửa hôm trước/tuần trước và giá mở cửa mới</td><td>Mức tham chiếu, thường được lấp trong ngày/tuần</td></tr>
        <tr><td>FVG xếp chồng</td><td>Nhiều FVG liên tiếp trong một displacement</td><td>FVG đầu tiên (gần nguồn) thường mạnh nhất</td></tr>
      </table></div>
      <h3>FVG khung lớn và khung nhỏ</h3>
      <p>FVG H4 là <b>POI</b>; FVG M5 bên trong nó là <b>điểm vào</b>. Đừng dùng FVG M5 đứng một mình ở giữa không gian giá: nó chỉ đáng giá khi nằm trong FVG/OB khung lớn hơn.</p>
    `,
    practice: `
      <h2>Tình huống vận dụng: FVG H4 + FVG M5</h2>
      <ol class="steps">
        <li>H4 tăng, có Bullish FVG 1.0830 – 1.0850 (CE 1.0840) chưa bị chạm, nằm trong Discount.</li>
        <li>Giá giảm vào FVG H4, chạm 1.0838 (qua CE nhưng chưa đóng dưới mép dưới).</li>
        <li>M5: MSS tăng, để lại FVG M5 1.0841 – 1.0845. Đặt lệnh mua 1.0844.</li>
        <li>SL 1.0828 (dưới mép dưới FVG H4). TP 1.0890 (đỉnh H4). R:R ≈ 1:2.9.</li>
        <li>Nếu một nến H4 đóng cửa dưới 1.0830 → FVG mất hiệu lực, có thể trở thành Inverse FVG.</li>
      </ol>
    `,
    examples: [
      {
        title: 'FVG xếp chồng: FVG đầu tiên giữ giá',
        desc: 'Displacement tạo hai FVG liên tiếp; giá lấp FVG trên rồi bật từ FVG dưới.',
        chart: {
          seed: 1601, start: 100, height: 400,
          seq: [ { to: 100.4, n: 2 }, { c: [100.4, 100.8, 100.0, 100.6], mark: 'A1' }, { c: [100.6, 102.8, 100.5, 102.6] }, { c: [102.6, 104.8, 101.6, 104.6], mark: 'A3' }, { c: [104.6, 106.6, 103.9, 106.4], mark: 'B3' },
            { to: 107, n: 2 }, { to: 103.2, n: 4 }, { c: [103.2, 103.4, 101.4, 102.9], mark: 'T' }, { to: 107.6, n: 4 } ],
          ann: [
            { type: 'zone', x1: 'A1', x2: 'end', y1: 100.8, y2: 101.6, color: 'green', label: 'FVG 1 (gốc)', labelPos: 'left', labelBelow: true },
            { type: 'zone', x1: 'A3', x2: 'T', y1: 102.8, y2: 103.9, color: 'purple', label: 'FVG 2', labelPos: 'left', labelInside: true },
            { type: 'box', x1: 'T', label: 'Bật từ FVG 1', color: 'green', below: true }
          ]
        },
        legend: [['green', 'FVG gần nguồn'], ['purple', 'FVG phía trên']],
        steps: [
          'Displacement tăng để lại hai FVG.',
          'Giá hồi lấp FVG 2 hoàn toàn mà không dừng lại.',
          'FVG 1, gần nguồn displacement nhất, giữ giá và tạo đáy mới.'
        ]
      },
      {
        title: 'Volume Imbalance: thân nến không chồng nhau',
        desc: 'Khoảng trống giữa hai thân nến được giá quay lại lấp.',
        chart: {
          seed: 1602, start: 101, height: 360,
          seq: [ { to: 102, n: 3 }, { c: [102.0, 102.9, 101.8, 102.8], mark: 'V1' }, { c: [103.3, 104.6, 102.7, 104.4], mark: 'V2' }, { to: 105.6, n: 3 }, { to: 103.0, n: 3, mark: 'F' }, { to: 106.2, n: 4 } ],
          ann: [
            { type: 'zone', x1: 'V1', x2: 'F+1', y1: 102.8, y2: 103.3, color: 'blue', label: 'VI', labelPos: 'left', labelInside: true },
            { type: 'box', x1: 'F', label: 'Lấp VI', color: 'blue', below: true }
          ]
        },
        legend: [['blue', 'Volume Imbalance']],
        steps: [
          'Giá đóng nến V1 ở 102.8, nến V2 mở cửa ở 103.3: giữa hai thân có khoảng trống.',
          'Râu nến V2 chạm xuống nhưng thân không chồng lên: đó là Volume Imbalance.',
          'Giá hồi về lấp khoảng thân này rồi tăng tiếp.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Volume Imbalance khác FVG ở điểm nào?',
        options: ['VI chỉ xét khoảng trống giữa hai THÂN nến liền nhau; râu có thể chạm nhau', 'VI cần 5 nến', 'VI chỉ có trên khung tháng', 'Không khác nhau'],
        answer: 0, explain: 'FVG xét râu nến 1 và nến 3; VI xét thân hai nến liền kề.' },
      { level: 3, q: 'Trong một displacement có 3 FVG xếp chồng, FVG nào thường có phản ứng mạnh nhất khi giá hồi sâu?',
        options: ['FVG cuối cùng (xa nguồn nhất)', 'FVG đầu tiên, gần nguồn displacement nhất', 'Cả ba như nhau', 'Không FVG nào'],
        answer: 1, explain: 'FVG gốc gắn với nơi Smart Money khởi động lệnh, thường là chốt chặn cuối cùng.' },
      { level: 3, q: 'NWOG là gì?',
        options: ['Khoảng trống giữa giá đóng cửa thứ Sáu và giá mở cửa đầu tuần mới', 'Đỉnh tuần', 'FVG trên khung tuần', 'Giá mở cửa ngày'],
        answer: 0, explain: 'New Week Opening Gap: chênh lệch giữa close tuần trước và open tuần mới.' },
      { level: 4, q: 'FVG H4 1.0830 – 1.0850. Entry M5 1.0844, SL 1.0828, TP 1.0890. R:R?',
        options: ['1:1.5', '1:2.9', '1:4', '1:6'],
        answer: 1, explain: 'Rủi ro 16 pip, lợi nhuận 46 pip ≈ 1:2.9.' },
      { level: 4, q: 'Một nến H4 đóng cửa dưới mép dưới của Bullish FVG H4 bạn đang chờ mua. Sau đó giá hồi lên chạm lại vùng FVG từ phía dưới. Cách xử lý?',
        options: ['Mua vì FVG là hỗ trợ', 'FVG đã bị vô hiệu; có thể xem nó là Inverse FVG (kháng cự) và tìm setup bán nếu cấu trúc đồng thuận', 'Đặt lệnh mua lớn hơn', 'Bỏ biểu đồ'],
        answer: 1, explain: 'FVG bị đóng cửa xuyên qua đổi vai trò: từ hỗ trợ thành kháng cự (IFVG).' }
    ])
  });

  /* ---------------- BÀI 7 ---------------- */
  E('l7', {
    theory: `
      <h2>Mở rộng: Propulsion Block, Rejection Block và chất lượng OB</h2>
      <div class="table-wrap"><table>
        <tr><th>Khối</th><th>Nhận diện</th><th>Điểm phản ứng</th></tr>
        <tr><td>Propulsion Block</td><td>Nến chạm vào một OB rồi tạo lực đẩy mới; nằm phía trên OB (lệnh mua)</td><td>Thân nến, phản ứng nông hơn OB</td></tr>
        <tr><td>Rejection Block</td><td>Đỉnh/đáy có râu dài liên tiếp</td><td>Từ thân cao nhất tới đỉnh râu (lệnh bán)</td></tr>
        <tr><td>Breaker</td><td>OB thất bại sau khi quét thanh khoản rồi bị phá</td><td>Đổi vai trò hỗ trợ ↔ kháng cự</td></tr>
        <tr><td>Mitigation</td><td>OB thất bại, KHÔNG quét thanh khoản trước</td><td>Yếu hơn Breaker</td></tr>
      </table></div>
      <h3>Thang điểm chất lượng OB</h3>
      <ul class="checklist">
        <li>Displacement mạnh, để lại FVG.</li>
        <li>Phá cấu trúc (BOS/MSS).</li>
        <li>Quét thanh khoản ngay trước khi hình thành.</li>
        <li>Nằm ở Discount (mua) / Premium (bán).</li>
        <li>Chưa bị chạm lại (chưa mitigate).</li>
      </ul>
      <p>OB đạt 4–5 tiêu chí: có thể đặt lệnh limit tại mức mean threshold (50% thân). OB đạt 2–3: chỉ vào lệnh khi có xác nhận khung nhỏ.</p>
    `,
    practice: `
      <h2>Tình huống vận dụng: đặt lệnh limit hay chờ xác nhận?</h2>
      <div class="table-wrap"><table>
        <tr><th>OB</th><th>Tiêu chí đạt</th><th>Cách vào lệnh</th></tr>
        <tr><td>OB-A (H1, sau quét SSL, có FVG, BOS, Discount, chưa chạm)</td><td>5/5</td><td>Limit tại 50% thân, SL dưới đáy OB</td></tr>
        <tr><td>OB-B (H1, có BOS và FVG, nhưng ở EQ, đã chạm 1 lần)</td><td>2/5</td><td>Chờ MSS M5 trong OB rồi mới vào</td></tr>
        <tr><td>OB-C (nến giảm giữa nhịp tăng, không BOS)</td><td>0–1/5</td><td>Không giao dịch</td></tr>
      </table></div>
      <div class="callout warn"><b class="c-title">Đừng biến mọi nến ngược chiều thành OB</b><p>Mỗi nhịp tăng đều có vài nến giảm. Chỉ nến giảm <b>cuối cùng trước displacement phá cấu trúc</b> mới là OB.</p></div>
    `,
    examples: [
      {
        title: 'Bearish Breaker: OB mua thất bại trở thành vùng bán',
        desc: 'Giá quét đỉnh, phá OB mua bên dưới, rồi quay lại chạm OB đó từ dưới lên.',
        chart: {
          seed: 1701, start: 100, height: 400,
          seq: [ { to: 104, n: 3, mark: 'H1' }, { to: 102.4, n: 2 }, { c: [102.4, 102.6, 101.8, 102.0], mark: 'OB' }, { c: [102.0, 105.0, 101.9, 104.8], mark: 'SW' },
            { big: -3.6, mark: 'BRK' }, { to: 99.8, n: 2 }, { to: 102.3, n: 3, mark: 'RT' }, { to: 97.5, n: 4 } ],
          ann: [
            { type: 'line', x1: 'H1', x2: 'SW+1', y: 'H1.h', color: 'navy', label: 'BSL', labelPos: 'left' },
            { type: 'zone', x1: 'OB', x2: 'end', y1: 101.8, y2: 102.6, color: 'red', label: 'Bearish Breaker', labelPos: 'right', labelInside: true },
            { type: 'box', x1: 'RT', label: 'Bán', color: 'red' }
          ]
        },
        legend: [['red', 'Breaker (kháng cự)'], ['navy', 'Đỉnh bị quét']],
        steps: [
          'Nến OB giảm cuối cùng trước nhịp tăng quét BSL.',
          'Ngay sau cú quét, giá giảm mạnh phá qua OB: OB mua thất bại.',
          'Giá hồi lên chạm lại vùng OB từ dưới lên: giờ nó là Bearish Breaker, vùng bán.'
        ]
      },
      {
        title: 'Rejection Block tại đỉnh',
        desc: 'Nhiều râu dài phía trên cho thấy bên bán liên tục từ chối giá cao.',
        chart: {
          seed: 1702, start: 100, height: 360,
          seq: [ { to: 104.5, n: 4 }, { c: [104.5, 106.4, 104.3, 104.9], mark: 'R1' }, { c: [104.9, 106.2, 104.4, 104.7], mark: 'R2' }, { to: 105.2, n: 2 }, { c: [105.2, 106.0, 104.9, 105.1], mark: 'RT' }, { to: 101.4, n: 4 } ],
          ann: [
            { type: 'zone', x1: 'R1', x2: 'end', y1: 104.9, y2: 106.4, color: 'red', label: 'Rejection Block', labelPos: 'right', labelInside: true },
            { type: 'box', x1: 'RT', label: 'Bán khi chạm lại', color: 'red', below: true }
          ]
        },
        legend: [['red', 'Vùng từ chối giá']],
        steps: [
          'Hai nến R1, R2 có râu trên dài: giá bị đẩy xuống mỗi lần lên cao.',
          'Rejection Block: từ thân cao nhất (104.9) tới đỉnh râu (106.4).',
          'Giá quay lại vùng râu và bị từ chối lần nữa: điểm bán, SL trên đỉnh râu.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Breaker khác Mitigation Block ở điểm nào?',
        options: ['Breaker có cú quét thanh khoản trước khi OB thất bại; Mitigation thì không', 'Breaker chỉ có trên khung ngày', 'Mitigation mạnh hơn Breaker', 'Không khác nhau'],
        answer: 0, explain: 'Breaker hình thành sau khi quét đỉnh/đáy rồi phá OB; Mitigation không có cú quét đó.' },
      { level: 3, q: 'Rejection Block được đo từ đâu tới đâu (cho lệnh bán)?',
        options: ['Từ giá đóng cửa thấp nhất tới đáy', 'Từ thân nến cao nhất tới đỉnh râu', 'Từ EQ tới đỉnh', 'Toàn bộ nến'],
        answer: 1, explain: 'Vùng râu (phần giá bị từ chối) là Rejection Block.' },
      { level: 3, q: 'OB đạt 2/5 tiêu chí chất lượng. Cách vào lệnh hợp lý?',
        options: ['Đặt lệnh limit với khối lượng gấp đôi', 'Chỉ vào khi có xác nhận khung nhỏ (MSS) trong OB', 'Vào lệnh ngược chiều', 'Luôn bỏ qua mọi OB'],
        answer: 1, explain: 'OB yếu cần bằng chứng bổ sung từ khung nhỏ trước khi vào lệnh.' },
      { level: 4, q: 'Quan sát biểu đồ. Vùng tô màu khi giá quay lại từ phía dưới đóng vai trò gì?',
        chart: {
          seed: 1703, start: 100, height: 300,
          seq: [ { to: 103.6, n: 3, mark: 'H' }, { to: 102.2, n: 2 }, { c: [102.2, 102.4, 101.6, 101.8], mark: 'OB' }, { c: [101.8, 104.4, 101.7, 104.2] }, { big: -3.4 }, { to: 99.6, n: 2 }, { to: 102.0, n: 3 } ],
          ann: [ { type: 'zone', x1: 'OB', x2: 'end', y1: 101.6, y2: 102.4, color: 'orange' } ]
        },
        options: ['Hỗ trợ, nên mua', 'Bearish Breaker, vùng kháng cự để tìm lệnh bán', 'FVG tăng', 'Không có ý nghĩa'],
        answer: 1, explain: 'OB mua tạo ra cú quét đỉnh rồi bị phá xuống → Breaker giảm; khi chạm lại từ dưới là vùng bán.' },
      { level: 4, q: 'OB-A: 5/5 tiêu chí, ở H1. OB-B: 2/5, gần giá hơn. Bias tăng. Kế hoạch tốt nhất?',
        options: ['Mua ở OB-B với toàn bộ khối lượng', 'Chờ OB-B chỉ với xác nhận M5 (hoặc bỏ qua); đặt limit chính tại OB-A', 'Bán tại OB-A', 'Đặt lệnh ở cả hai với khối lượng gấp đôi'],
        answer: 1, explain: 'Ưu tiên vốn cho POI chất lượng cao; POI yếu chỉ giao dịch khi có xác nhận, hoặc xem như IDM.' }
    ])
  });

  /* ---------------- BÀI 8 ---------------- */
  E('l8', {
    theory: `
      <h2>Mở rộng: Midnight Open và hồ sơ tuần (Weekly Profile)</h2>
      <div class="def"><b>Midnight Open (00:00 NY)</b>: giá mở cửa ICT dùng làm mốc chia Premium/Discount <b>trong ngày</b>. Ngày tăng: tìm mua dưới Midnight Open. Ngày giảm: tìm bán trên Midnight Open.</div>
      <h3>Hồ sơ tuần thường gặp</h3>
      <div class="table-wrap"><table>
        <tr><th>Hồ sơ</th><th>Diễn biến</th><th>Dấu hiệu nhận biết</th></tr>
        <tr><td>Đáy tuần thứ Ba</td><td>Thứ Hai – Ba giảm quét thanh khoản, từ thứ Ba tăng tới cuối tuần</td><td>Thứ Ba London tạo đáy, quét đáy thứ Hai</td></tr>
        <tr><td>Đỉnh tuần thứ Ba</td><td>Ngược lại với trên</td><td>Thứ Ba quét đỉnh thứ Hai rồi đảo chiều</td></tr>
        <tr><td>Đảo chiều giữa tuần</td><td>Xu hướng đầu tuần đảo chiều vào thứ Tư/thứ Năm</td><td>Thường sau tin lớn giữa tuần</td></tr>
        <tr><td>Thứ Năm đảo chiều</td><td>Tăng đầu tuần, thứ Năm tạo đỉnh, thứ Sáu giảm</td><td>Mục tiêu tuần đạt vào thứ Năm</td></tr>
      </table></div>
      <p>Hồ sơ tuần không phải quy luật cố định, nhưng giúp trả lời câu hỏi: "<b>Hôm nay có khả năng là ngày tạo đỉnh/đáy của tuần không?</b>"</p>
    `,
    practice: `
      <h2>Tình huống vận dụng: kế hoạch ngày theo Midnight Open</h2>
      <ol class="steps">
        <li>Bias Daily tăng. Midnight Open = 1.0850.</li>
        <li>Phiên Á đi ngang 1.0845 – 1.0858.</li>
        <li>London mở cửa, giá giảm xuống 1.0832 (dưới Midnight Open, quét low phiên Á) → <b>vùng Discount trong ngày</b>.</li>
        <li>M5 MSS tăng, FVG 1.0838 – 1.0842. Mua 1.0841, SL 1.0829, TP PDH 1.0890.</li>
        <li>Nếu giá chỉ ở trên Midnight Open suốt London, <b>không đuổi mua</b>; chờ NY có nhịp hồi về dưới mốc.</li>
      </ol>
      <div class="callout tip"><b class="c-title">Ba mốc mở cửa nên vẽ mỗi ngày</b><p>Midnight Open (00:00 NY), 08:30 NY (tin Mỹ), và giá mở cửa tuần. Ba đường này giúp nhìn nhanh giá đang "đắt" hay "rẻ" trong ngày.</p></div>
    `,
    examples: [
      {
        title: 'Mua dưới Midnight Open trong ngày tăng',
        desc: 'Judas Swing đưa giá xuống dưới mốc 00:00, sau đó tăng mạnh.',
        chart: {
          seed: 1801, start: 102, height: 380,
          seq: [ { c: [102, 102.4, 101.7, 102.1], mark: 'MO' }, { to: 102.5, n: 3 }, { to: 101.8, n: 2 }, { to: 102.3, n: 2 }, { c: [102.3, 102.4, 100.6, 100.9], mark: 'J' }, { c: [100.9, 101.5, 100.8, 101.4] }, { big: 1.6, mark: 'D' }, { to: 105, n: 5 } ],
          ann: [
            { type: 'line', x1: 'MO', x2: 'end', y: 102, color: 'navy', label: 'Midnight Open', labelPos: 'right', below: true },
            { type: 'zone', x1: 'J', x2: 'D', y1: 100.6, y2: 102, color: 'green', opacity: 0.08, label: 'Discount trong ngày', labelPos: 'left', labelBelow: true },
            { type: 'trade', x1: 'D+1', x2: 'end', entry: 102.2, sl: 100.4, tp: 104.8 }
          ]
        },
        legend: [['navy', 'Mốc giá mở cửa 00:00'], ['green', 'Vùng mua']],
        steps: [
          'Mốc 00:00 NY chia ngày thành vùng "đắt" (trên) và "rẻ" (dưới).',
          'London đưa giá xuống dưới mốc: người bán bị dụ vào lệnh.',
          'Displacement tăng vượt lại mốc: xác nhận ngày tăng. Mua khi hồi về, mục tiêu đỉnh ngày trước.'
        ]
      },
      {
        title: 'Hồ sơ tuần: đáy tuần hình thành thứ Ba',
        desc: 'Mỗi nến là một phiên (sáng/chiều) trong tuần, mô phỏng.',
        chart: {
          seed: 1802, start: 103, height: 380,
          seq: [ { to: 102, n: 3, mark: 'MON' }, { to: 102.6, n: 1 }, { to: 100.6, n: 2, mark: 'TUE' }, { to: 102.8, n: 2 }, { to: 104.4, n: 3, mark: 'WED' }, { to: 103.6, n: 1 }, { to: 106, n: 3, mark: 'THU' }, { to: 106.6, n: 2, mark: 'FRI' } ],
          ann: [
            { type: 'label', x: 'MON-1', y: 104.6, text: 'Thứ Hai', color: 'gray' },
            { type: 'point', at: 'TUE.l', text: 'Đáy tuần (thứ Ba)', color: 'green' },
            { type: 'label', x: 'WED-1', y: 105.6, text: 'Thứ Tư', color: 'gray' },
            { type: 'label', x: 'THU', y: 107.6, text: 'Thứ Năm – Sáu', color: 'gray' }
          ]
        },
        legend: [['green', 'Đáy của tuần']],
        steps: [
          'Thứ Hai giảm nhẹ, tạo đáy đầu tuần.',
          'Thứ Ba quét đáy thứ Hai: thường là đáy cả tuần.',
          'Thứ Tư – Sáu tăng dần về mục tiêu tuần. Từ thứ Ba, chỉ tìm lệnh mua.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Trong một ngày có bias tăng, nên tìm lệnh mua ở đâu so với Midnight Open?',
        options: ['Trên Midnight Open', 'Dưới Midnight Open (vùng Discount trong ngày)', 'Đúng tại Midnight Open bất kể diễn biến', 'Không liên quan'],
        answer: 1, explain: 'Ngày tăng: mua "rẻ" dưới mốc mở cửa 00:00 NY.' },
      { level: 3, q: 'Hồ sơ "Đáy tuần thứ Ba" thường có dấu hiệu gì?',
        options: ['Thứ Ba quét đáy thứ Hai rồi đảo chiều tăng', 'Thứ Sáu tạo đáy', 'Thứ Hai tăng mạnh nhất', 'Không có ngày nào đặc biệt'],
        answer: 0, explain: 'Thứ Ba lấy thanh khoản dưới đáy thứ Hai rồi tăng, thường là đáy tuần.' },
      { level: 3, q: 'Giờ Việt Nam tương ứng với Midnight Open NY vào mùa hè (NY = UTC−4) là?',
        options: ['07:00', '11:00', '12:00', '00:00'],
        answer: 1, explain: 'Chênh lệch 11 giờ vào mùa hè: 00:00 NY = 11:00 giờ Việt Nam.' },
      { level: 4, q: 'Bias tăng. Cả phiên London giá ở trên Midnight Open và tăng 40 pip, chưa có nhịp hồi. Bạn chưa vào lệnh. Lựa chọn tốt?',
        options: ['Mua đuổi ngay ở đỉnh London', 'Không đuổi; chờ NY có nhịp hồi về Discount (dưới mốc hoặc FVG) hoặc bỏ ngày', 'Bán vì đã tăng nhiều', 'Mua với SL rất xa'],
        answer: 1, explain: 'Mua ở Premium trong ngày là R:R kém. Chờ hồi hoặc bỏ lỡ là chấp nhận được.' },
      { level: 4, q: 'Thứ Năm, giá chạm đỉnh tuần trước (mục tiêu tuần) trong phiên NY, kèm SMT với cặp tương quan. Kịch bản thứ Sáu khả dĩ?',
        options: ['Tăng mạnh tiếp', 'Thứ Năm có thể là đỉnh tuần; thứ Sáu thường hồi/giảm, tránh mua mới', 'Không giao dịch thứ Sáu bao giờ', 'Gap lớn đầu ngày'],
        answer: 1, explain: 'Mục tiêu tuần đạt + SMT → hồ sơ "Thứ Năm đảo chiều"; ưu tiên chốt lời và cân nhắc bán.' }
    ])
  });

  /* ---------------- BÀI 9 ---------------- */
  E('l9', {
    theory: `
      <h2>Mở rộng: Ma trận xung đột khung thời gian</h2>
      <div class="table-wrap"><table>
        <tr><th>Daily</th><th>H4</th><th>M15</th><th>Quyết định</th></tr>
        <tr><td>Tăng</td><td>Tăng</td><td>MSS tăng tại POI</td><td>Mua, rủi ro đầy đủ</td></tr>
        <tr><td>Tăng</td><td>Đang hồi giảm</td><td>Chưa có MSS</td><td>Chờ; nhịp hồi H4 chưa kết thúc</td></tr>
        <tr><td>Tăng</td><td>CHoCH giảm</td><td>Giảm</td><td>Đứng ngoài hoặc bán ngắn tới POI Daily (rủi ro nhỏ)</td></tr>
        <tr><td>Đi ngang</td><td>Tăng</td><td>Tăng</td><td>Mua, mục tiêu biên trên dải Daily, chốt sớm</td></tr>
        <tr><td>Giảm</td><td>Tăng</td><td>Tăng</td><td>Không mua mới; nhịp tăng H4 có thể là hồi của Daily</td></tr>
      </table></div>
      <h3>Nguyên tắc "khung lớn thắng"</h3>
      <p>Khi các khung mâu thuẫn, khung lớn thường thắng về <b>hướng</b>, khung nhỏ thắng về <b>thời điểm</b>. Giao dịch ngược khung lớn chỉ hợp lý khi mục tiêu là một POI khung lớn gần và rủi ro được giảm.</p>
    `,
    practice: `
      <h2>Tình huống vận dụng: phân tích Top-down GBPUSD</h2>
      <ol class="steps">
        <li><b>Weekly</b>: tăng, mục tiêu đỉnh tuần 1.2850 (equal highs).</li>
        <li><b>Daily</b>: hồi về Bullish FVG 1.2620 – 1.2650 trong Discount. Chưa chạm.</li>
        <li><b>H4</b>: cấu trúc giảm nội bộ (đang hồi). Kế hoạch: chờ giá vào FVG Daily.</li>
        <li><b>H1/M15</b>: khi giá vào FVG Daily trong London/NY, chờ CHoCH tăng, vào lệnh tại FVG/OB M15.</li>
        <li><b>Rủi ro</b>: SL dưới đáy quét (khoảng 25 pip). TP1 đỉnh H4 gần nhất, TP2 1.2850.</li>
      </ol>
      <div class="callout"><b class="c-title">Viết kế hoạch thành câu điều kiện</b><p>"<b>Nếu</b> giá chạm 1.2650 trong killzone <b>và</b> M15 có MSS tăng <b>thì</b> mua tại FVG M15, SL dưới đáy quét. <b>Nếu</b> Daily đóng dưới 1.2620 <b>thì</b> hủy kế hoạch."</p></div>
    `,
    examples: [
      {
        title: 'Daily hồi về FVG, H1 cho tín hiệu vào lệnh',
        desc: 'Mô phỏng khung H1 bên trong FVG Daily.',
        chart: {
          seed: 1901, start: 106, height: 400,
          seq: [ { to: 103.5, n: 4 }, { to: 104.4, n: 2, mark: 'LH' }, { to: 102.2, n: 3 }, { c: [102.2, 102.3, 100.8, 101.4], mark: 'LL' }, { c: [101.4, 103.2, 101.3, 103.0] }, { c: [103.0, 105.0, 102.9, 104.8], mark: 'CH' }, { to: 103.6, n: 2, mark: 'E' }, { to: 107.4, n: 4 } ],
          ann: [
            { type: 'zone', x1: 0, x2: 'end', y1: 100.6, y2: 102.4, color: 'green', label: 'FVG Daily', labelPos: 'left', labelBelow: true },
            { type: 'line', x1: 'LH', x2: 'CH+1', y: 'LH.h', color: 'blue', label: 'CHoCH H1', labelPos: 'right' },
            { type: 'trade', x1: 'E', x2: 'end', entry: 103.6, sl: 100.6, tp: 107.0 }
          ]
        },
        legend: [['green', 'POI khung Daily'], ['blue', 'Xác nhận H1']],
        steps: [
          'Daily: giá hồi vào FVG trong Discount (vùng xanh).',
          'H1: nhịp hồi có cấu trúc giảm; LL chạm sâu vào FVG Daily.',
          'H1 phá LH gần nhất (CHoCH): nhịp hồi Daily kết thúc. Vào lệnh khi giá hồi nhẹ.'
        ]
      },
      {
        title: 'Xung đột khung: H4 tăng nhưng Daily giảm',
        desc: 'Nhịp tăng H4 chỉ là hồi của Daily, kết thúc tại FVG Daily.',
        chart: {
          seed: 1902, start: 100, height: 380,
          seq: [ { to: 102, n: 3 }, { to: 101.2, n: 2 }, { to: 103.4, n: 3 }, { to: 102.6, n: 2 }, { to: 104.6, n: 3, mark: 'TOP' }, { big: -2.2 }, { to: 99.4, n: 4 } ],
          ann: [
            { type: 'zone', x1: 0, x2: 'end', y1: 104.0, y2: 105.4, color: 'red', label: 'FVG Daily (giảm)', labelPos: 'left', labelInside: true },
            { type: 'box', x1: 'TOP', label: 'H4 tăng kết thúc', color: 'red', below: true }
          ]
        },
        legend: [['red', 'POI bán khung lớn']],
        steps: [
          'H4 có chuỗi HH – HL rõ ràng: trông như xu hướng tăng.',
          'Nhưng Daily đang giảm; nhịp H4 đang hồi lên FVG Daily.',
          'Tại FVG Daily, giá đảo chiều mạnh. Người mua theo H4 bị kẹt.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Khi khung lớn và khung nhỏ mâu thuẫn, nguyên tắc chung là gì?',
        options: ['Khung nhỏ thắng về hướng', 'Khung lớn thắng về hướng, khung nhỏ quyết định thời điểm', 'Luôn đứng ngoài vĩnh viễn', 'Chọn khung nào đang có lãi'],
        answer: 1, explain: 'Hướng theo khung lớn; khung nhỏ dùng để căn thời điểm vào lệnh.' },
      { level: 3, q: 'Daily tăng, H4 đang hồi giảm, M15 chưa có MSS. Quyết định?',
        options: ['Mua ngay', 'Chờ; nhịp hồi H4 chưa kết thúc', 'Bán với khối lượng lớn', 'Đổi sang cặp khác vĩnh viễn'],
        answer: 1, explain: 'Chưa có tín hiệu kết thúc nhịp hồi thì chưa có lệnh.' },
      { level: 4, q: 'Daily giảm, H4 tăng mạnh 3 nhịp HH – HL, giá đang tiến vào FVG Daily phía trên. Bạn nên?',
        options: ['Mua thêm theo H4', 'Không mua mới; chuẩn bị tìm setup bán khi giá vào FVG Daily và M15 có MSS giảm', 'Mua với SL rộng', 'Không quan tâm Daily'],
        answer: 1, explain: 'Nhịp tăng H4 ngược Daily thường là nhịp hồi, kết thúc tại POI Daily.' },
      { level: 4, q: 'Kế hoạch: "Nếu Daily đóng dưới 1.2620 thì hủy". Daily đóng 1.2612. Sáng hôm sau, M15 có MSS tăng đẹp. Hành động?',
        options: ['Mua vì setup đẹp', 'Tuân thủ kế hoạch: hủy ý tưởng mua, phân tích lại từ đầu', 'Mua gấp đôi', 'Dời mức hủy xuống 1.2600'],
        answer: 1, explain: 'Điều kiện vô hiệu đã xảy ra. Tín hiệu khung nhỏ không thể "cứu" một kế hoạch khung lớn đã gãy.' },
      { level: 4, q: 'Weekly tăng, Daily đi ngang trong dải 1.0750 – 1.0900, H4 và M15 tăng. Giá ở 1.0880. Đánh giá lệnh mua mới?',
        options: ['Rất tốt, mục tiêu 1.1000', 'Kém: giá sát biên trên dải Daily (Premium), dư địa ngắn; chờ về Discount của dải', 'Bán khống mạnh', 'Không có thông tin'],
        answer: 1, explain: 'Trong dải Daily, mua ở biên trên có R:R thấp; nên chờ giá về nửa dưới dải.' }
    ])
  });

  /* ---------------- BÀI 10 ---------------- */
  E('l10', {
    theory: `
      <h2>Mở rộng: Quản lý lệnh sau khi vào</h2>
      <div class="table-wrap"><table>
        <tr><th>Kỹ thuật</th><th>Khi nào áp dụng</th><th>Ưu / nhược</th></tr>
        <tr><td>Dời SL về hòa vốn</td><td>Giá đạt 1R hoặc phá đỉnh nội bộ</td><td>Giảm rủi ro / dễ bị quét trước khi chạy</td></tr>
        <tr><td>Chốt từng phần</td><td>Tại các bể thanh khoản trung gian</td><td>Khóa lãi / giảm lợi nhuận tối đa</td></tr>
        <tr><td>Trailing theo cấu trúc</td><td>Xu hướng mạnh, nhiều BOS liên tiếp</td><td>Giữ được sóng lớn / trả lại một phần lãi</td></tr>
        <tr><td>Thoát theo thời gian</td><td>Hết killzone mà giá chưa đi</td><td>Tránh "lệnh chết" / bỏ lỡ cú chạy muộn</td></tr>
      </table></div>
      <h3>Điều kiện vô hiệu (Invalidation)</h3>
      <p>Mỗi lệnh có hai lý do để thoát trước SL: (1) <b>cấu trúc vô hiệu</b> (ví dụ: nến M15 đóng cửa dưới đáy tạo MSS); (2) <b>bối cảnh thay đổi</b> (tin bất ngờ, giá đạt mục tiêu khung lớn khác). Thoát chủ động giúp lỗ nhỏ hơn 1R.</p>
    `,
    practice: `
      <h2>Tình huống vận dụng: quản lý một lệnh mua đầy đủ</h2>
      <ol class="steps">
        <li>Mua 1.0840, SL 1.0825 (15 pip = 1R), TP 1.0900 (4R). Rủi ro 1% tài khoản.</li>
        <li>Giá lên 1.0855 (1R) và phá đỉnh nội bộ M15 → dời SL về 1.0841 (hòa vốn + phí).</li>
        <li>Giá lên 1.0870 (đỉnh London) → chốt 50%, lãi khóa = 0.5 × 2R = 1R.</li>
        <li>Phần còn lại: trailing SL dưới mỗi HL M15 mới. Giá lên 1.0895 rồi quay đầu, SL trailing khớp ở 1.0880 → thêm 0.5 × 2.67R ≈ 1.33R.</li>
        <li>Tổng kết: ≈ +2.33R thay vì +4R tối đa hoặc 0R nếu không quản lý.</li>
      </ol>
      <div class="callout warn"><b class="c-title">Không dời SL ra xa</b><p>Dời SL về hòa vốn hay trailing là hợp lệ. Dời SL <b>xa hơn</b> để "cho lệnh thêm cơ hội" là phá vỡ quản trị rủi ro.</p></div>
    `,
    examples: [
      {
        title: 'Trailing SL theo cấu trúc M15',
        desc: 'Mỗi HL mới là vị trí SL mới; lệnh thoát khi cấu trúc gãy.',
        chart: {
          seed: 2001, start: 100, height: 400,
          seq: [ { c: [100, 101.2, 99.6, 101.0], mark: 'EN' }, { to: 102.5, n: 2 }, { to: 101.6, n: 2, mark: 'L1' }, { to: 103.8, n: 3 }, { to: 102.8, n: 2, mark: 'L2' }, { to: 105.4, n: 3, mark: 'TOP' }, { to: 103.6, n: 2 }, { c: [103.6, 103.7, 102.0, 102.2], mark: 'OUT' }, { to: 101.6, n: 2 } ],
          ann: [
            { type: 'line', x1: 'EN', x2: 'L1+1', y: 99.4, color: 'red', label: 'SL ban đầu', labelPos: 'left', below: true },
            { type: 'line', x1: 'L1', x2: 'L2+1', y: 'L1.l', color: 'orange', label: 'SL dời lần 1', labelPos: 'left', below: true },
            { type: 'line', x1: 'L2', x2: 'OUT+1', y: 'L2.l', color: 'green', label: 'SL dời lần 2', labelPos: 'right', below: true },
            { type: 'box', x1: 'OUT', label: 'Khớp SL trailing', color: 'green', below: true }
          ]
        },
        legend: [['red', 'SL ban đầu'], ['green', 'SL cuối cùng']],
        steps: [
          'Vào lệnh tại EN, SL dưới đáy quét.',
          'Mỗi lần giá phá đỉnh mới, SL được dời xuống dưới HL vừa tạo.',
          'Khi giá đảo chiều và phá HL cuối cùng, lệnh thoát với lãi lớn, không phải đoán đỉnh.'
        ]
      },
      {
        title: 'Thoát chủ động khi cấu trúc vô hiệu',
        desc: 'Giá đóng cửa dưới đáy tạo MSS; thoát trước khi chạm SL.',
        chart: {
          seed: 2002, start: 101, height: 360,
          seq: [ { to: 100, n: 2 }, { c: [100, 100.2, 98.8, 99.4], mark: 'LOW' }, { c: [99.4, 101.6, 99.3, 101.4], mark: 'MSS' }, { to: 100.6, n: 2, mark: 'EN' }, { to: 101.0, n: 2 }, { c: [101.0, 101.1, 98.9, 99.0], mark: 'INV' }, { to: 97.6, n: 3 } ],
          ann: [
            { type: 'line', x1: 'LOW', x2: 'end', y: 98.4, color: 'red', label: 'SL', labelPos: 'right', below: true },
            { type: 'line', x1: 'MSS', x2: 'end', y: 99.3, color: 'orange', label: 'Đáy tạo MSS', labelPos: 'right' },
            { type: 'box', x1: 'INV', label: 'Đóng dưới → thoát', color: 'orange', below: true }
          ]
        },
        legend: [['orange', 'Mức vô hiệu'], ['red', 'Stop loss']],
        steps: [
          'Lệnh mua dựa trên MSS; đáy của nến MSS là mức vô hiệu cấu trúc.',
          'Nến INV đóng cửa dưới mức đó: lý do vào lệnh không còn.',
          'Thoát ngay ở giá đóng cửa (lỗ khoảng 0.5R) thay vì chờ chạm SL (−1R).'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Khi nào thường dời SL về hòa vốn?',
        options: ['Ngay khi vào lệnh', 'Khi giá đạt khoảng 1R hoặc phá đỉnh nội bộ theo hướng lệnh', 'Khi lệnh đang lỗ', 'Không bao giờ'],
        answer: 1, explain: 'Cần cho lệnh "thở" một chút; mốc 1R hoặc BOS nội bộ là phổ biến.' },
      { level: 3, q: 'Việc nào vi phạm quản trị rủi ro?',
        options: ['Dời SL về hòa vốn', 'Trailing SL theo HL', 'Dời SL ra xa hơn khi giá tiến gần SL', 'Chốt lời một phần'],
        answer: 2, explain: 'Nới SL làm tăng rủi ro vượt kế hoạch ban đầu.' },
      { level: 4, q: 'Mua 1.0840, SL 1.0825. Chốt 50% tại 1.0870, 50% còn lại thoát ở 1.0880. Tổng lợi nhuận tính bằng R?',
        options: ['+2.0R', '+2.33R', '+4R', '+1.33R'],
        answer: 1, explain: '1R = 15 pip. 0.5 × 30/15 + 0.5 × 40/15 = 1 + 1.33 = 2.33R.' },
      { level: 4, q: 'Lệnh mua tại POI, hết killzone NY AM mà giá chỉ dao động quanh điểm vào, chưa có tiến triển. Ý tưởng dựa trên SB. Hợp lý nhất?',
        options: ['Giữ qua đêm vô thời hạn', 'Cân nhắc thoát theo thời gian: mô hình dựa trên khung giờ đã hết hiệu lực', 'Mua thêm', 'Nới SL'],
        answer: 1, explain: 'Mô hình gắn với thời gian mất lợi thế khi cửa sổ thời gian đóng.' },
      { level: 4, q: 'Chuỗi 10 lệnh: 4 thắng (+3R, +2R, +2.3R, +4R), 6 thua (5 lệnh −1R, 1 lệnh thoát chủ động −0.4R). Tổng R?',
        options: ['+5.9R', '+6.3R', '+11.3R', '+4.9R'],
        answer: 0, explain: 'Thắng: 11.3R. Thua: 5 + 0.4 = 5.4R. Tổng: 11.3 − 5.4 = +5.9R.' }
    ])
  });
})();
