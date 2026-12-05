/* ==========================================================
   KHÓA HỌC ICT – SMC  |  Phần 1: Bài 1 – 5
   Mỗi bài: theory (lý thuyết), practice (vận dụng),
            examples (ví dụ minh họa), exercises (bài tập)
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
window.TT_LESSONS['ict-smc'] = (window.TT_LESSONS['ict-smc'] || []).concat([

/* ======================================================
   BÀI 1 — TỔNG QUAN ICT – SMC & TƯ DUY SMART MONEY
   ====================================================== */
{
  id: 'l1',
  level: 1,
  duration: '20 phút',
  title: 'Tổng quan ICT – SMC & tư duy Smart Money',
  summary: 'Smart Money là ai, giá di chuyển vì điều gì và cách SMC nhìn thị trường khác với trader nhỏ lẻ.',
  goals: 'Hiểu bản chất của ICT/SMC, hai "nam châm" hút giá là Thanh khoản và Mất cân bằng, và lộ trình của toàn khóa học.',
  theory: `
    <h2>1. ICT và SMC là gì?</h2>
    <p><b>ICT (Inner Circle Trader)</b> là hệ thống kiến thức do Michael J. Huddleston xây dựng, giải thích cách giá được "phân phối" bởi các tổ chức tài chính lớn. <b>SMC (Smart Money Concepts)</b> là cách cộng đồng trader hệ thống hóa, đơn giản hóa các khái niệm của ICT thành bộ quy tắc dễ áp dụng.</p>
    <p>Hai tên gọi này có chung một nền tảng: <b>thị trường không di chuyển ngẫu nhiên, mà di chuyển để tìm thanh khoản và cân bằng lại những vùng giá bị mất cân bằng.</b></p>

    <h2>2. Smart Money là ai?</h2>
    <p>Smart Money (dòng tiền thông minh) là các tổ chức có khối lượng vốn rất lớn: <b>ngân hàng trung ương, ngân hàng thương mại, quỹ đầu tư, quỹ phòng hộ, nhà tạo lập thị trường (market maker)</b>.</p>
    <p>Vì khối lượng lệnh quá lớn, họ <b>không thể vào lệnh một lần</b> ở một mức giá như trader nhỏ lẻ. Họ cần một lượng lệnh đối ứng tương ứng, tức là <b>thanh khoản</b>. Muốn mua khối lượng lớn, họ cần rất nhiều người bán, và ngược lại.</p>

    <div class="callout">
      <b class="c-title">Ý tưởng cốt lõi</b>
      <p>Muốn <b>MUA</b> khối lượng lớn, Smart Money cần <b>nhiều lệnh BÁN</b>. Lệnh bán ở đâu ra? Từ các lệnh <b>cắt lỗ (stop loss) của người đang mua</b> nằm dưới đáy cũ, và lệnh <b>bán khi phá đáy (sell stop)</b> của trader breakout. Vì vậy giá thường bị đẩy xuống quét đáy trước rồi mới tăng mạnh.</p>
    </div>

    <h2>3. Hai "nam châm" hút giá</h2>
    <div class="def">
      <div>Thanh khoản (Liquidity)</div>
      <div>Nơi tập trung nhiều lệnh chờ và lệnh cắt lỗ: trên các đỉnh cũ (Buy-side Liquidity) và dưới các đáy cũ (Sell-side Liquidity). Giá có xu hướng tìm đến những nơi này để "lấy" thanh khoản.</div>
      <div>Mất cân bằng (Imbalance)</div>
      <div>Vùng giá di chuyển quá nhanh, một chiều, chỉ có bên mua hoặc bên bán khớp lệnh (ví dụ: Fair Value Gap). Giá thường quay lại các vùng này để "cân bằng" trước khi đi tiếp.</div>
    </div>
    <p>Gần như mọi chuyển động giá theo góc nhìn ICT đều là: <b>đi từ thanh khoản này đến vùng mất cân bằng kia, hoặc ngược lại</b>.</p>

    <h2>4. Trader nhỏ lẻ và Smart Money nhìn biểu đồ khác nhau thế nào?</h2>
    <div class="table-wrap"><table>
      <tr><th>Tình huống</th><th>Trader nhỏ lẻ (Retail) nghĩ</th><th>Góc nhìn SMC</th></tr>
      <tr><td>Hai đỉnh bằng nhau</td><td>Kháng cự mạnh, bán tại đây</td><td>Thanh khoản phía trên (Buy-side Liquidity), giá có thể bị kéo lên quét</td></tr>
      <tr><td>Giá phá kháng cự</td><td>Breakout, mua ngay</td><td>Có thể là cú quét thanh khoản, cần chờ xác nhận</td></tr>
      <tr><td>Giá giảm về hỗ trợ</td><td>Hỗ trợ, mua ở đây, stop dưới hỗ trợ</td><td>Dưới hỗ trợ là cụm stop loss (Sell-side Liquidity), mục tiêu của giá</td></tr>
      <tr><td>Nến tăng rất mạnh</td><td>Đã lỡ, không dám mua / mua đuổi</td><td>Dấu chân dòng tiền lớn, chờ giá hồi về FVG/Order Block để vào lệnh</td></tr>
    </table></div>

    <h2>5. Bản đồ kiến thức của khóa học</h2>
    <ol class="steps">
      <li><b>Cấu trúc thị trường</b>: đọc xu hướng qua đỉnh/đáy (HH, HL, LH, LL).</li>
      <li><b>BOS & CHoCH</b>: nhận biết xu hướng tiếp diễn hay đảo chiều.</li>
      <li><b>Thanh khoản</b>: giá đang "săn" ở đâu? Nhận diện cú quét (sweep).</li>
      <li><b>Premium & Discount</b>: mua rẻ, bán đắt trong một biên độ giá.</li>
      <li><b>Fair Value Gap</b> và <b>Order Block</b>: vùng vào lệnh có xác suất cao.</li>
      <li><b>Thời gian</b>: Killzones và mô hình Power of 3 (AMD).</li>
      <li><b>Đa khung thời gian</b> và <b>mô hình vào lệnh hoàn chỉnh</b> kèm quản trị rủi ro.</li>
    </ol>

    <div class="callout warn">
      <b class="c-title">Lưu ý quan trọng</b>
      <p>SMC không phải "chén thánh". Đây là một khung tư duy giúp bạn hiểu <b>vì sao</b> giá di chuyển và chọn điểm vào có lợi thế. Kết quả lâu dài đến từ <b>quản trị rủi ro và kỷ luật</b>, không phải từ việc thắng mọi lệnh.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Smart Money là các tổ chức lớn, họ cần thanh khoản để khớp lệnh khối lượng lớn.</li>
        <li>Giá di chuyển giữa <b>Thanh khoản</b> và <b>vùng Mất cân bằng</b>.</li>
        <li>Nơi trader nhỏ lẻ đặt stop loss chính là "mục tiêu" của dòng tiền lớn.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Áp dụng tư duy Smart Money vào giao dịch</h2>
    <h3>1. Đổi câu hỏi khi nhìn biểu đồ</h3>
    <p>Thay vì hỏi <i>"Giá sẽ lên hay xuống?"</i>, hãy tập hỏi:</p>
    <ul class="checklist">
      <li>Thanh khoản đang nằm ở đâu (đỉnh/đáy nào rõ ràng, nhiều người nhìn thấy)?</li>
      <li>Giá vừa quét thanh khoản nào? Hay vẫn đang hướng tới thanh khoản nào?</li>
      <li>Có vùng mất cân bằng nào chưa được lấp mà giá có thể quay lại?</li>
      <li>Nếu tôi là tổ chức lớn muốn mua/bán, tôi sẽ cần giá đi đến đâu trước?</li>
    </ul>

    <h3>2. Chuẩn bị môi trường giao dịch</h3>
    <div class="table-wrap"><table>
      <tr><th>Hạng mục</th><th>Gợi ý</th></tr>
      <tr><td>Thị trường</td><td>Chọn 1–3 sản phẩm thanh khoản cao: EUR/USD, GBP/USD, XAU/USD (Vàng), chỉ số NASDAQ (NQ), S&P 500 (ES).</td></tr>
      <tr><td>Nền tảng</td><td>TradingView để phân tích; sàn/MT5 để đặt lệnh.</td></tr>
      <tr><td>Múi giờ biểu đồ</td><td>Đặt về <b>New York (UTC-5/-4)</b> vì ICT định nghĩa thời gian theo giờ NY. Bạn vẫn quy đổi sang giờ Việt Nam để biết khi nào ngồi máy.</td></tr>
      <tr><td>Biểu đồ</td><td>Biểu đồ nến sạch, <b>không dùng chỉ báo</b>. Chỉ dùng: đường ngang, hình chữ nhật, Fibonacci, công cụ đo Long/Short.</td></tr>
      <tr><td>Nhật ký</td><td>Một file Excel/Notion ghi lại mỗi lệnh: lý do vào, ảnh chụp biểu đồ, kết quả, bài học.</td></tr>
    </table></div>

    <h3>3. Nguyên tắc hành động từ bài học này</h3>
    <ol class="steps">
      <li><b>Không mua đuổi breakout</b> ngay khi giá vừa vượt đỉnh. Chờ xem đó là phá vỡ thật hay chỉ là cú quét thanh khoản.</li>
      <li><b>Không đặt stop loss ngay tại đỉnh/đáy quá rõ ràng</b>. Đó là nơi thanh khoản tập trung.</li>
      <li><b>Ưu tiên vào lệnh khi giá hồi lại</b> vùng mất cân bằng (FVG, Order Block) sau một cú di chuyển mạnh, thay vì vào giữa đường.</li>
      <li><b>Luôn xác định mục tiêu là thanh khoản đối diện</b>: mua thì chốt lời ở đỉnh cũ, bán thì chốt lời ở đáy cũ.</li>
    </ol>

    <div class="callout tip">
      <b class="c-title">Bài tập thói quen (làm trong 1 tuần)</b>
      <p>Mỗi ngày mở biểu đồ H1 của một cặp tiền, đánh dấu 3 đỉnh và 3 đáy rõ ràng nhất. Cuối ngày xem lại: giá đã quét những mức nào? Sau khi quét, giá đảo chiều hay đi tiếp? Bạn sẽ bắt đầu "nhìn thấy" thanh khoản.</p>
    </div>
  `,
  examples: [
    {
      title: 'Bẫy phá vỡ kháng cự: retail và Smart Money',
      desc: 'Thị trường đi ngang, tạo nhiều đỉnh gần bằng nhau. Trader nhỏ lẻ gọi đó là "kháng cự mạnh".',
      chart: {
        seed: 3, start: 100, height: 340,
        seq: [
          { to: 107, n: 6, mark: 'H1' }, { to: 103, n: 4 }, { to: 107.1, n: 4, mark: 'H2' },
          { to: 103.4, n: 4 }, { to: 106.9, n: 3, mark: 'H3' }, { to: 105.5, n: 2 },
          { to: 109, n: 2, mark: 'BO' }, { big: -4.5, mark: 'D' }, { to: 98, n: 7 }
        ],
        ann: [
          { type: 'line', x1: 'H1', x2: 'BO', y: 'H2.h', color: 'orange', label: 'Equal Highs = Buy-side Liquidity', labelPos: 'left' },
          { type: 'point', at: 'BO.h', text: 'Phá vỡ giả', color: 'red' },
          { type: 'label', x: 'BO+5', y: 'BO.h', text: 'Retail mua breakout → bị kẹt', color: 'red', dy: 4 },
          { type: 'arrow', x1: 'D', y1: 'D.h', x2: 'end', y2: 99, color: 'navy', dash: true }
        ]
      },
      legend: [['orange', 'Thanh khoản phía trên (BSL)'], ['red', 'Điểm phá vỡ giả'], ['navy', 'Chuyển động thật']],
      steps: [
        'Giá tạo 3 đỉnh gần bằng nhau. Người bán khống đặt <b>stop loss ngay phía trên</b>, người chờ breakout đặt <b>lệnh Buy Stop</b> cũng ở đó. Đây là cụm thanh khoản lớn.',
        'Giá vượt lên trên các đỉnh: stop loss của người bán bị kích hoạt (thành lệnh mua) và lệnh breakout được khớp. Smart Money dùng lượng lệnh MUA này để <b>khớp lệnh BÁN</b> khối lượng lớn của họ.',
        'Sau khi đã lấy xong thanh khoản, giá đảo chiều bằng một nến giảm rất mạnh. Người mua breakout bị kẹt lệnh, họ cắt lỗ càng đẩy giá xuống nhanh hơn.'
      ],
      note: '<p>Đỉnh/đáy càng rõ ràng, càng nhiều người nhìn thấy thì càng chứa nhiều thanh khoản và càng dễ bị quét.</p>'
    },
    {
      title: 'Giá quay lại lấp vùng mất cân bằng',
      desc: 'Một nến tăng rất mạnh tạo ra khoảng giá chỉ có bên mua khớp lệnh (Fair Value Gap).',
      chart: {
        seed: 5, start: 100, height: 340,
        seq: [
          { to: 102, n: 5 }, { big: 5, mark: 'D' }, { to: 110, n: 4, mark: 'T' },
          { to: 104.6, n: 4, mark: 'R' }, { to: 115, n: 6 }
        ],
        ann: [
          { type: 'zone', x1: 'D', x2: 'R+2', y1: 'D-1.h', y2: 'D+1.l', color: 'blue', label: 'Vùng mất cân bằng (FVG)', labelPos: 'left' },
          { type: 'point', at: 'D.h', text: 'Nến lực', color: 'navy', dx: -10 },
          { type: 'point', at: 'R.l', text: 'Quay lại cân bằng', color: 'green' },
          { type: 'arrow', x1: 'R+1', y1: 'R.l', x2: 'end', y2: 'end.c', color: 'green', dash: true }
        ]
      },
      legend: [['blue', 'Fair Value Gap'], ['green', 'Phản ứng tăng tiếp']],
      steps: [
        'Nến tăng mạnh (displacement) cho thấy dòng tiền lớn đang mua quyết liệt. Giá đi nhanh đến mức để lại một <b>khoảng trống</b> giữa đỉnh nến trước và đáy nến sau.',
        'Giá tiếp tục tăng, sau đó điều chỉnh <b>quay lại vùng mất cân bằng</b>. Đây là nơi Smart Money có thể mua thêm ở mức giá "hợp lý" (fair value).',
        'Từ vùng FVG, giá bật tăng mạnh và vượt đỉnh cũ. Ai chờ mua tại vùng hồi thay vì mua đuổi sẽ có điểm vào đẹp và cắt lỗ ngắn.'
      ],
      note: '<p>Không đuổi theo nến lực. Hãy đánh dấu vùng mất cân bằng nó để lại và kiên nhẫn chờ giá quay về.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'Theo SMC, "Smart Money" chủ yếu là ai?',
      options: ['Các trader nhỏ lẻ có kinh nghiệm lâu năm', 'Các tổ chức lớn: ngân hàng, quỹ đầu tư, nhà tạo lập thị trường', 'Các chuyên gia phân tích trên mạng xã hội', 'Robot giao dịch tự động của cá nhân'],
      answer: 1, explain: 'Smart Money là các tổ chức có vốn rất lớn. Khối lượng lệnh của họ đủ để dẫn dắt giá.' },
    { level: 1, q: 'Theo ICT, hai yếu tố chính "hút" giá di chuyển là gì?',
      options: ['Chỉ báo RSI và MACD', 'Tin tức và tâm lý đám đông', 'Thanh khoản (Liquidity) và Vùng mất cân bằng (Imbalance)', 'Đường trung bình động và khối lượng'],
      answer: 2, explain: 'Giá di chuyển để lấy thanh khoản (cụm lệnh chờ/stop loss) và để cân bằng lại các vùng giá đi quá nhanh (imbalance).' },
    { level: 1, q: 'Trong SMC, "thanh khoản" thường được hiểu là gì?',
      options: ['Số tiền trong tài khoản của bạn', 'Cụm lệnh chờ và lệnh cắt lỗ tập trung quanh đỉnh/đáy rõ ràng', 'Độ chênh lệch giá mua/bán (spread)', 'Tổng khối lượng giao dịch trong ngày'],
      answer: 1, explain: 'Thanh khoản là nơi có nhiều lệnh đang chờ khớp, chủ yếu là stop loss và lệnh breakout quanh các đỉnh/đáy.' },
    { level: 2, q: 'Vì sao vùng có 2–3 đỉnh bằng nhau (Equal Highs) lại "hấp dẫn" với Smart Money?',
      options: ['Vì đó là kháng cự mạnh, giá chắc chắn không vượt qua', 'Vì phía trên có nhiều stop loss của người bán và lệnh Buy Stop breakout, tức là nguồn thanh khoản lớn', 'Vì ở đó khối lượng giao dịch luôn bằng 0', 'Vì các chỉ báo đều cho tín hiệu quá mua'],
      answer: 1, explain: 'Đỉnh càng rõ, càng nhiều lệnh nằm phía trên. Smart Money cần lượng lệnh mua đó để khớp lệnh bán khối lượng lớn.' },
    { level: 2, q: 'Giá vừa phá lên trên kháng cự. Trader SMC nên hành động thế nào?',
      options: ['Mua ngay lập tức để không lỡ sóng', 'Bán ngay lập tức vì chắc chắn là phá vỡ giả', 'Chờ xác nhận: giá giữ được phía trên hay nhanh chóng quay lại dưới (dấu hiệu quét thanh khoản)', 'Đóng biểu đồ, không giao dịch nữa'],
      answer: 2, explain: 'Breakout có thể là thật hoặc là cú quét thanh khoản. SMC luôn chờ phản ứng của giá sau khi phá vỡ rồi mới quyết định.' },
    { level: 2, q: 'Quan sát biểu đồ. Điều gì đã xảy ra tại điểm X?',
      chart: {
        seed: 21, start: 108, height: 300,
        seq: [
          { to: 102, n: 5, mark: 'L1' }, { to: 105.5, n: 3 }, { to: 102.1, n: 3, mark: 'L2' },
          { to: 105, n: 3 }, { to: 100.6, n: 2, mark: 'X' }, { big: 3.6 }, { to: 108, n: 6 }
        ],
        ann: [
          { type: 'line', x1: 'L1', x2: 'X', y: 'L1.l', color: 'orange', label: 'Đáy bằng nhau', labelPos: 'left', below: true },
          { type: 'point', at: 'X.l', text: 'X', color: 'red' }
        ]
      },
      options: ['Giá phá đáy thành công, xu hướng giảm bắt đầu', 'Giá quét thanh khoản dưới các đáy bằng nhau (Sell-side Liquidity) rồi đảo chiều tăng mạnh', 'Giá tạo đỉnh mới', 'Không có ý nghĩa gì'],
      answer: 1, explain: 'Giá xuyên xuống dưới các đáy bằng nhau để kích hoạt stop loss của người mua (thanh khoản bên bán), sau đó một nến tăng mạnh xuất hiện. Đây là mô hình quét thanh khoản rồi đảo chiều điển hình.' },
    { level: 3, q: 'Thứ tự tư duy nào đúng nhất khi phân tích theo SMC?',
      options: ['Vào lệnh → Xem xu hướng → Đặt stop loss', 'Xác định xu hướng khung lớn → Xác định thanh khoản và vùng quan tâm → Chờ xác nhận ở khung nhỏ → Vào lệnh với quản lý rủi ro', 'Tìm nến đẹp → Vào lệnh ngay → Hy vọng', 'Xem tin tức → Vào lệnh theo cảm xúc thị trường'],
      answer: 1, explain: 'SMC đi từ bức tranh lớn đến chi tiết: bias khung lớn → thanh khoản/POI → xác nhận khung nhỏ → vào lệnh có kế hoạch rủi ro rõ ràng.' },
    { level: 3, q: 'Nhận định nào SAI về phương pháp ICT/SMC?',
      options: ['SMC giúp hiểu vì sao giá di chuyển đến các vùng thanh khoản', 'SMC ưu tiên vào lệnh ở vùng hồi thay vì mua đuổi', 'SMC đảm bảo tỉ lệ thắng trên 90% nếu học đủ khái niệm', 'Quản trị rủi ro vẫn là yếu tố quyết định kết quả lâu dài'],
      answer: 2, explain: 'Không phương pháp nào đảm bảo tỉ lệ thắng cố định. SMC giúp tạo lợi thế, còn lợi nhuận lâu dài đến từ R:R tốt và kỷ luật quản lý vốn.' }
  ]
},

/* ======================================================
   BÀI 2 — CẤU TRÚC THỊ TRƯỜNG
   ====================================================== */
{
  id: 'l2',
  level: 1,
  duration: '30 phút',
  title: 'Cấu trúc thị trường (Market Structure)',
  summary: 'Nhận diện swing high/low, HH – HL – LH – LL, xu hướng tăng/giảm/đi ngang và đỉnh đáy mạnh/yếu.',
  goals: 'Đánh dấu chính xác cấu trúc thị trường trên mọi khung thời gian, từ đó luôn giao dịch thuận xu hướng.',
  theory: `
    <h2>1. Swing High và Swing Low</h2>
    <p>Cấu trúc thị trường được xây dựng từ các <b>điểm xoay (swing point)</b>:</p>
    <div class="def">
      <div>Swing High (đỉnh)</div>
      <div>Một nến có <b>giá cao nhất cao hơn</b> nến liền trước và nến liền sau (mô hình 3 nến). Đỉnh "chuẩn" thường có 2–3 nến thấp hơn ở mỗi bên.</div>
      <div>Swing Low (đáy)</div>
      <div>Một nến có <b>giá thấp nhất thấp hơn</b> nến liền trước và nến liền sau.</div>
    </div>
    <div class="callout">
      <b class="c-title">Mẹo</b>
      <p>Không đánh dấu mọi đỉnh/đáy nhỏ. Chỉ chọn những đỉnh/đáy tạo ra một <b>nhịp di chuyển rõ ràng</b>, tức là nơi giá thực sự đổi hướng.</p>
    </div>

    <h2>2. Bốn loại điểm cấu trúc</h2>
    <div class="table-wrap"><table>
      <tr><th>Ký hiệu</th><th>Tên đầy đủ</th><th>Ý nghĩa</th></tr>
      <tr><td><b>HH</b></td><td>Higher High (đỉnh cao hơn)</td><td>Đỉnh mới cao hơn đỉnh trước, bên mua mạnh</td></tr>
      <tr><td><b>HL</b></td><td>Higher Low (đáy cao hơn)</td><td>Đáy mới cao hơn đáy trước, bên mua bảo vệ giá</td></tr>
      <tr><td><b>LH</b></td><td>Lower High (đỉnh thấp hơn)</td><td>Đỉnh mới thấp hơn đỉnh trước, bên bán đè giá</td></tr>
      <tr><td><b>LL</b></td><td>Lower Low (đáy thấp hơn)</td><td>Đáy mới thấp hơn đáy trước, bên bán mạnh</td></tr>
    </table></div>

    <h2>3. Ba trạng thái của thị trường</h2>
    <ul>
      <li><b>Xu hướng tăng (Bullish)</b>: chuỗi <b>HH và HL</b>. Mỗi nhịp tăng vượt đỉnh cũ, mỗi nhịp giảm dừng trên đáy cũ.</li>
      <li><b>Xu hướng giảm (Bearish)</b>: chuỗi <b>LH và LL</b>. Mỗi nhịp giảm phá đáy cũ, mỗi nhịp hồi dừng dưới đỉnh cũ.</li>
      <li><b>Đi ngang (Range)</b>: giá dao động giữa một đỉnh và một đáy, không tạo được HH/LL rõ ràng.</li>
    </ul>

    <h2>4. Đỉnh/Đáy mạnh và yếu (Strong / Weak)</h2>
    <p>Đây là khái niệm rất quan trọng trong SMC, cho biết <b>điểm nào cần được bảo vệ</b> và <b>điểm nào là mục tiêu</b>:</p>
    <div class="def">
      <div>Strong Low</div>
      <div>Trong xu hướng tăng: đáy đã tạo ra cú phá đỉnh (BOS). Đây là điểm "bảo vệ" xu hướng. Chừng nào giá còn nằm trên Strong Low, xu hướng tăng còn hiệu lực.</div>
      <div>Weak High</div>
      <div>Trong xu hướng tăng: đỉnh mới nhất chưa bị phá. Đây là <b>mục tiêu thanh khoản</b> mà giá có xu hướng quay lại phá vỡ.</div>
      <div>Strong High / Weak Low</div>
      <div>Ngược lại cho xu hướng giảm: đỉnh tạo ra cú phá đáy là Strong High (bảo vệ), đáy mới nhất là Weak Low (mục tiêu).</div>
    </div>

    <h2>5. Cấu trúc chính và cấu trúc nội bộ</h2>
    <p><b>Cấu trúc chính (Swing structure)</b> là các đỉnh/đáy lớn, rõ ràng. Bên trong mỗi nhịp lớn có các nhịp nhỏ hơn gọi là <b>cấu trúc nội bộ (Internal structure)</b>. Thị trường có tính <b>fractal</b>: một nhịp điều chỉnh giảm trên H4 có thể là một xu hướng giảm hoàn chỉnh trên M15.</p>

    <div class="callout warn">
      <b class="c-title">Sai lầm phổ biến</b>
      <p>Nhầm một nhịp điều chỉnh nội bộ ở khung nhỏ thành đảo chiều xu hướng lớn. Luôn xác định bạn đang phân tích cấu trúc của khung nào.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Xu hướng tăng = HH + HL; xu hướng giảm = LH + LL.</li>
        <li>Strong Low/High là điểm bảo vệ xu hướng; Weak High/Low là mục tiêu thanh khoản.</li>
        <li>Cấu trúc có tính fractal, luôn xác định rõ khung thời gian đang xét.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Đánh dấu và giao dịch thuận cấu trúc</h2>
    <h3>1. Quy trình đánh dấu cấu trúc (5 bước)</h3>
    <ol class="steps">
      <li>Mở khung thời gian cần phân tích (gợi ý bắt đầu với H4 hoặc H1). Thu nhỏ biểu đồ để thấy khoảng 100–150 nến.</li>
      <li>Tìm đỉnh/đáy <b>rõ ràng nhất</b> ở phía bên trái làm điểm bắt đầu.</li>
      <li>Đi từ trái sang phải, đánh dấu lần lượt từng swing high và swing low quan trọng.</li>
      <li>So sánh mỗi điểm với điểm cùng loại trước đó để gắn nhãn HH/HL/LH/LL.</li>
      <li>Kết luận xu hướng hiện tại và xác định <b>Strong Low/High</b> (điểm bảo vệ) và <b>Weak High/Low</b> (mục tiêu).</li>
    </ol>

    <h3>2. Quy tắc giao dịch theo cấu trúc</h3>
    <div class="table-wrap"><table>
      <tr><th></th><th>Xu hướng tăng (HH – HL)</th><th>Xu hướng giảm (LH – LL)</th></tr>
      <tr><td>Hướng ưu tiên</td><td>Chỉ tìm lệnh <b>MUA</b></td><td>Chỉ tìm lệnh <b>BÁN</b></td></tr>
      <tr><td>Vùng chờ vào lệnh</td><td>Nhịp điều chỉnh về tạo HL mới</td><td>Nhịp hồi lên tạo LH mới</td></tr>
      <tr><td>Stop loss</td><td>Dưới đáy HL (Strong Low)</td><td>Trên đỉnh LH (Strong High)</td></tr>
      <tr><td>Mục tiêu</td><td>Weak High (đỉnh gần nhất) và xa hơn</td><td>Weak Low (đáy gần nhất) và xa hơn</td></tr>
      <tr><td>Xu hướng bị nghi ngờ khi</td><td>Giá đóng cửa dưới HL gần nhất</td><td>Giá đóng cửa trên LH gần nhất</td></tr>
    </table></div>

    <h3>3. Quy tắc thân nến và râu nến</h3>
    <p>Khi xét một đỉnh/đáy bị phá vỡ, <b>ưu tiên giá đóng cửa của thân nến</b>. Nếu chỉ có râu nến vượt qua rồi đóng cửa quay lại, đó thường là cú <b>quét thanh khoản</b> chứ chưa phải phá vỡ cấu trúc (sẽ học kỹ ở bài 3 và 4).</p>

    <div class="callout tip">
      <b class="c-title">Thực hành ngay</b>
      <p>Mở EUR/USD khung H4, đánh dấu 6–8 điểm cấu trúc gần nhất và gắn nhãn HH/HL/LH/LL. Sau đó xuống H1 và làm lại. Bạn sẽ thấy H1 có nhiều nhịp nhỏ nằm bên trong một nhịp của H4.</p>
    </div>
  `,
  examples: [
    {
      title: 'Xu hướng tăng: chuỗi HH – HL',
      desc: 'Mỗi đỉnh sau cao hơn đỉnh trước, mỗi đáy sau cao hơn đáy trước.',
      chart: {
        seed: 8, start: 100, height: 340,
        seq: [
          { to: 105, n: 5, mark: 'H1' }, { to: 102, n: 3, mark: 'L1' }, { to: 109, n: 5, mark: 'H2' },
          { to: 105.5, n: 3, mark: 'L2' }, { to: 113, n: 5, mark: 'H3' }, { to: 109.5, n: 3, mark: 'L3' }, { to: 117, n: 5, mark: 'H4' }
        ],
        ann: [
          { type: 'path', points: [[0, '0.o'], ['H1', 'H1.h'], ['L1', 'L1.l'], ['H2', 'H2.h'], ['L2', 'L2.l'], ['H3', 'H3.h'], ['L3', 'L3.l'], ['H4', 'H4.h']], color: 'blue' },
          { type: 'point', at: 'H1.h', text: 'H', color: 'navy' },
          { type: 'point', at: 'L1.l', text: 'L', color: 'navy' },
          { type: 'point', at: 'H2.h', text: 'HH', color: 'green' },
          { type: 'point', at: 'L2.l', text: 'HL', color: 'green' },
          { type: 'point', at: 'H3.h', text: 'HH', color: 'green' },
          { type: 'point', at: 'L3.l', text: 'HL', color: 'green' },
          { type: 'point', at: 'H4.h', text: 'HH', color: 'green' }
        ]
      },
      legend: [['blue', 'Đường nối cấu trúc'], ['green', 'Điểm cấu trúc tăng']],
      steps: [
        'Bắt đầu từ đỉnh H và đáy L đầu tiên làm mốc so sánh.',
        'Giá tăng vượt H tạo <b>HH</b>, sau đó điều chỉnh nhưng dừng trên L, tạo <b>HL</b>. Xu hướng tăng được xác lập.',
        'Chuỗi HH – HL lặp lại. Mỗi HL là cơ hội mua thuận xu hướng, stop loss đặt dưới HL đó.'
      ],
      note: '<p>Trong xu hướng tăng, các nhịp giảm là <b>cơ hội mua</b> chứ không phải tín hiệu bán.</p>'
    },
    {
      title: 'Xu hướng giảm: chuỗi LH – LL',
      desc: 'Hình ảnh đối xứng của xu hướng tăng.',
      chart: {
        seed: 12, start: 120, height: 340,
        seq: [
          { to: 115, n: 5, mark: 'L1' }, { to: 118, n: 3, mark: 'H1' }, { to: 111, n: 5, mark: 'L2' },
          { to: 114.5, n: 3, mark: 'H2' }, { to: 107, n: 5, mark: 'L3' }, { to: 110.5, n: 3, mark: 'H3' }, { to: 103, n: 5, mark: 'L4' }
        ],
        ann: [
          { type: 'path', points: [[0, '0.o'], ['L1', 'L1.l'], ['H1', 'H1.h'], ['L2', 'L2.l'], ['H2', 'H2.h'], ['L3', 'L3.l'], ['H3', 'H3.h'], ['L4', 'L4.l']], color: 'blue' },
          { type: 'point', at: 'L1.l', text: 'L', color: 'navy' },
          { type: 'point', at: 'H1.h', text: 'H', color: 'navy' },
          { type: 'point', at: 'L2.l', text: 'LL', color: 'red' },
          { type: 'point', at: 'H2.h', text: 'LH', color: 'red' },
          { type: 'point', at: 'L3.l', text: 'LL', color: 'red' },
          { type: 'point', at: 'H3.h', text: 'LH', color: 'red' },
          { type: 'point', at: 'L4.l', text: 'LL', color: 'red' }
        ]
      },
      legend: [['blue', 'Đường nối cấu trúc'], ['red', 'Điểm cấu trúc giảm']],
      steps: [
        'Giá phá đáy L tạo <b>LL</b>, nhịp hồi sau đó không vượt được đỉnh H, tạo <b>LH</b>.',
        'Chuỗi LH – LL cho thấy bên bán kiểm soát. Mỗi LH là cơ hội bán, stop loss đặt trên LH.',
        'Chỉ khi giá đóng cửa vượt lên trên LH gần nhất, xu hướng giảm mới bị nghi ngờ.'
      ]
    },
    {
      title: 'Strong Low và Weak High',
      desc: 'Xác định điểm bảo vệ xu hướng và mục tiêu thanh khoản tiếp theo.',
      chart: {
        seed: 31, start: 100, height: 340,
        seq: [
          { to: 106, n: 5, mark: 'H1' }, { to: 102.5, n: 3, mark: 'L1' }, { to: 110, n: 5, mark: 'H2' },
          { to: 106, n: 4, mark: 'L2' }, { to: 114, n: 5, mark: 'H3' }, { to: 109.5, n: 5, mark: 'P' }
        ],
        ann: [
          { type: 'line', x1: 'H1', x2: 'H2-2', y: 'H1.h', color: 'gray', label: 'BOS', labelPos: 'mid' },
          { type: 'line', x1: 'H2', x2: 'H3-2', y: 'H2.h', color: 'gray', label: 'BOS', labelPos: 'mid' },
          { type: 'line', x1: 'L2', x2: 'end', y: 'L2.l', color: 'green', label: 'Strong Low – điểm bảo vệ', labelPos: 'right', below: true },
          { type: 'line', x1: 'H3', x2: 'end', y: 'H3.h', color: 'orange', label: 'Weak High – mục tiêu', labelPos: 'right' },
          { type: 'point', at: 'L2.l', text: '', color: 'green' },
          { type: 'point', at: 'H3.h', text: '', color: 'orange' }
        ]
      },
      legend: [['green', 'Strong Low'], ['orange', 'Weak High (thanh khoản)']],
      steps: [
        'Đáy L2 là nơi xuất phát của nhịp tăng <b>phá vỡ đỉnh H2</b>, nên L2 là <b>Strong Low</b>, điểm mà bên mua phải bảo vệ.',
        'Đỉnh H3 là đỉnh mới nhất, chưa bị phá, nên là <b>Weak High</b>. Phía trên có thanh khoản (stop loss của người bán).',
        'Giá đang điều chỉnh. Chừng nào giá còn trên Strong Low, kịch bản ưu tiên là tăng tiếp lên quét Weak High.'
      ],
      note: '<p>Đặt stop loss dưới Strong Low và chốt lời tại/qua Weak High là cách đơn giản để giao dịch thuận cấu trúc.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'Xu hướng tăng được xác định bởi chuỗi điểm nào?',
      options: ['LH và LL', 'HH và HL', 'HH và LL', 'LH và HL'],
      answer: 1, explain: 'Xu hướng tăng = đỉnh sau cao hơn đỉnh trước (HH) và đáy sau cao hơn đáy trước (HL).' },
    { level: 1, q: '"LH" là viết tắt của gì?',
      options: ['Low High: đáy cao', 'Lower High: đỉnh thấp hơn đỉnh trước', 'Lower Low: đáy thấp hơn', 'Long Hold: giữ lệnh dài hạn'],
      answer: 1, explain: 'Lower High là đỉnh mới thấp hơn đỉnh trước, đặc trưng của xu hướng giảm.' },
    { level: 1, q: 'Theo mô hình 3 nến, một Swing High được xác định khi nào?',
      options: ['Nến có thân dài nhất', 'Nến có giá cao nhất cao hơn cả nến liền trước và nến liền sau', 'Nến có giá đóng cửa cao nhất trong ngày', 'Bất kỳ nến tăng nào'],
      answer: 1, explain: 'Swing High là nến có đỉnh cao hơn hai nến hai bên, thể hiện một điểm giá đổi hướng.' },
    { level: 2, q: 'Quan sát biểu đồ. Điểm C được gọi là gì so với điểm A?',
      chart: {
        seed: 44, start: 100, height: 290,
        seq: [
          { to: 105, n: 5, mark: 'A' }, { to: 102, n: 3, mark: 'B' }, { to: 109, n: 5, mark: 'C' },
          { to: 105.5, n: 3, mark: 'D' }, { to: 112, n: 4 }
        ],
        ann: [
          { type: 'point', at: 'A.h', text: 'A', color: 'navy' }, { type: 'point', at: 'B.l', text: 'B', color: 'navy' },
          { type: 'point', at: 'C.h', text: 'C', color: 'navy' }, { type: 'point', at: 'D.l', text: 'D', color: 'navy' }
        ]
      },
      options: ['Lower High (LH)', 'Higher High (HH)', 'Higher Low (HL)', 'Lower Low (LL)'],
      answer: 1, explain: 'C là một đỉnh và cao hơn đỉnh A, nên C là Higher High (HH).' },
    { level: 2, q: 'Cũng với biểu đồ trên, điểm D là gì và nó có ý nghĩa gì?',
      chart: {
        seed: 44, start: 100, height: 290,
        seq: [
          { to: 105, n: 5, mark: 'A' }, { to: 102, n: 3, mark: 'B' }, { to: 109, n: 5, mark: 'C' },
          { to: 105.5, n: 3, mark: 'D' }, { to: 112, n: 4 }
        ],
        ann: [
          { type: 'point', at: 'A.h', text: 'A', color: 'navy' }, { type: 'point', at: 'B.l', text: 'B', color: 'navy' },
          { type: 'point', at: 'C.h', text: 'C', color: 'navy' }, { type: 'point', at: 'D.l', text: 'D', color: 'navy' }
        ]
      },
      options: ['LL – xu hướng giảm bắt đầu', 'HL – nhịp điều chỉnh trong xu hướng tăng, vùng có thể tìm lệnh mua', 'LH – tín hiệu bán', 'HH – đỉnh mới'],
      answer: 1, explain: 'D là đáy cao hơn đáy B nên là Higher Low. Trong xu hướng tăng, HL là nơi bên mua bảo vệ giá, phù hợp tìm điểm mua.' },
    { level: 2, q: 'Trong xu hướng tăng, "Strong Low" là đáy như thế nào?',
      options: ['Đáy thấp nhất trong lịch sử', 'Đáy đã tạo ra nhịp tăng phá vỡ đỉnh trước (BOS)', 'Đáy gần nhất bất kỳ', 'Đáy có râu nến dài nhất'],
      answer: 1, explain: 'Strong Low là đáy khởi phát cú phá đỉnh. Đây là điểm bảo vệ: nếu bị phá, cấu trúc tăng bị nghi ngờ.' },
    { level: 2, q: 'Thị trường đang trong xu hướng giảm (LH – LL). Đâu là vùng hợp lý để tìm lệnh?',
      options: ['Mua khi giá tạo LL mới', 'Bán khi giá hồi lên tạo LH', 'Mua khi giá hồi lên', 'Bán khi giá đang ở đáy LL'],
      answer: 1, explain: 'Giao dịch thuận xu hướng giảm: chờ nhịp hồi tạo LH để bán, stop loss trên LH.' },
    { level: 3, q: 'Vì sao "Weak High" thường được xem là mục tiêu của giá trong xu hướng tăng?',
      options: ['Vì đó là kháng cự giá không thể vượt qua', 'Vì phía trên đỉnh chưa bị phá có thanh khoản (stop loss của người bán, lệnh buy stop), và xu hướng tăng thường tiếp diễn để lấy thanh khoản đó', 'Vì đỉnh đó có khối lượng thấp', 'Vì chỉ báo RSI quá mua'],
      answer: 1, explain: 'Weak High chưa được "xử lý", thanh khoản phía trên vẫn còn. Trong xu hướng tăng, giá có xu hướng quay lại phá vỡ nó.' },
    { level: 3, q: 'Khung H4 đang tăng rõ ràng (HH – HL). Trên M15, giá đang tạo LH – LL. Cách hiểu nào đúng nhất?',
      options: ['Xu hướng H4 đã đảo chiều giảm, bán mạnh', 'M15 đang là nhịp điều chỉnh nội bộ trong xu hướng tăng H4; chờ M15 đảo chiều tăng trở lại ở vùng giá tốt để mua', 'Hai khung mâu thuẫn, không bao giờ giao dịch được', 'Mua ngay trên M15 bất kể cấu trúc'],
      answer: 1, explain: 'Cấu trúc có tính fractal: nhịp giảm trên M15 thường chỉ là nhịp hồi tạo HL của H4. Trader chờ M15 đổi cấu trúc lên lại để mua thuận H4.' }
  ]
},

/* ======================================================
   BÀI 3 — BOS & CHoCH
   ====================================================== */
{
  id: 'l3',
  level: 1,
  duration: '35 phút',
  title: 'BOS & CHoCH: tiếp diễn và đảo chiều',
  summary: 'Phân biệt Break of Structure (tiếp diễn) và Change of Character (đảo chiều), MSS và quy tắc đóng cửa thân nến.',
  goals: 'Nhận biết khi nào xu hướng tiếp diễn, khi nào có dấu hiệu đảo chiều, và dùng CHoCH ở khung nhỏ để tìm điểm vào.',
  theory: `
    <h2>1. BOS – Break of Structure (Phá vỡ cấu trúc)</h2>
    <p><b>BOS</b> xảy ra khi giá phá vỡ một điểm cấu trúc <b>theo cùng hướng</b> với xu hướng hiện tại:</p>
    <ul>
      <li>Xu hướng tăng: giá <b>đóng cửa trên đỉnh gần nhất</b> → BOS tăng, xu hướng tiếp diễn.</li>
      <li>Xu hướng giảm: giá <b>đóng cửa dưới đáy gần nhất</b> → BOS giảm, xu hướng tiếp diễn.</li>
    </ul>

    <h2>2. CHoCH – Change of Character (Thay đổi tính chất)</h2>
    <p><b>CHoCH</b> là lần đầu tiên giá phá vỡ cấu trúc <b>ngược hướng</b> với xu hướng hiện tại, tức <b>dấu hiệu đầu tiên</b> cho thấy xu hướng có thể đảo chiều:</p>
    <ul>
      <li>Trong xu hướng tăng: giá <b>đóng cửa dưới HL gần nhất</b> (đáy tạo ra đỉnh cao nhất) → CHoCH giảm.</li>
      <li>Trong xu hướng giảm: giá <b>đóng cửa trên LH gần nhất</b> → CHoCH tăng.</li>
    </ul>

    <div class="table-wrap"><table>
      <tr><th></th><th>BOS</th><th>CHoCH</th></tr>
      <tr><td>Hướng phá vỡ</td><td>Cùng hướng xu hướng</td><td>Ngược hướng xu hướng</td></tr>
      <tr><td>Ý nghĩa</td><td>Xu hướng <b>tiếp diễn</b></td><td>Dấu hiệu <b>đảo chiều</b> đầu tiên</td></tr>
      <tr><td>Uptrend</td><td>Phá đỉnh HH</td><td>Phá đáy HL gần nhất</td></tr>
      <tr><td>Downtrend</td><td>Phá đáy LL</td><td>Phá đỉnh LH gần nhất</td></tr>
      <tr><td>Hành động</td><td>Chờ nhịp hồi để vào thuận xu hướng</td><td>Chờ xác nhận thêm hoặc tìm điểm vào theo hướng mới ở vùng hồi</td></tr>
    </table></div>

    <h2>3. Thân nến hay râu nến?</h2>
    <p>Quy tắc chuẩn: <b>BOS/CHoCH chỉ được xác nhận khi thân nến đóng cửa vượt qua</b> điểm cấu trúc.</p>
    <ul>
      <li><b>Thân nến đóng cửa qua</b>: phá vỡ thật, cấu trúc thay đổi.</li>
      <li><b>Chỉ râu nến vượt qua</b>, thân đóng cửa quay lại: đây là <b>quét thanh khoản (liquidity sweep)</b>, thường báo hiệu giá sẽ đi ngược lại.</li>
    </ul>

    <h2>4. MSS – Market Structure Shift (theo ICT)</h2>
    <p>ICT dùng thuật ngữ <b>MSS</b> cho một cú đổi cấu trúc <b>chất lượng cao</b>. MSS là CHoCH nhưng phải có thêm:</p>
    <ul class="checklist">
      <li><b>Displacement</b>: cú phá vỡ được thực hiện bằng một hoặc nhiều nến thân dài, mạnh mẽ.</li>
      <li>Thường để lại <b>Fair Value Gap</b> (vùng mất cân bằng).</li>
      <li>Lý tưởng nhất là xảy ra <b>ngay sau khi quét thanh khoản</b> (sweep đỉnh/đáy).</li>
    </ul>
    <div class="callout">
      <b class="c-title">Ghi nhớ</b>
      <p>Sweep thanh khoản → MSS (có displacement + FVG) là "bộ đôi" xuất hiện trong hầu hết mô hình vào lệnh của ICT.</p>
    </div>

    <h2>5. Internal và Swing BOS/CHoCH</h2>
    <p>Cũng như cấu trúc, BOS/CHoCH có hai cấp: <b>Internal</b> (phá các đỉnh/đáy nhỏ bên trong một nhịp) và <b>Swing</b> (phá các đỉnh/đáy chính). CHoCH internal xuất hiện sớm hơn nhưng độ tin cậy thấp hơn CHoCH swing.</p>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>BOS = phá cấu trúc cùng chiều (tiếp diễn); CHoCH = phá cấu trúc ngược chiều (đảo chiều).</li>
        <li>Chỉ tính khi <b>thân nến đóng cửa</b> qua; chỉ râu vượt qua là quét thanh khoản.</li>
        <li>MSS = CHoCH kèm displacement và FVG, thường sau một cú sweep.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Dùng BOS & CHoCH để ra quyết định</h2>
    <h3>1. Dùng BOS để giao dịch tiếp diễn</h3>
    <ol class="steps">
      <li>Xác định xu hướng (ví dụ tăng) và đợi một <b>BOS tăng</b> mới.</li>
      <li>Nhịp tăng tạo BOS chính là vùng có lực. Đánh dấu điểm xuất phát của nhịp này (đáy, Order Block, FVG).</li>
      <li>Chờ giá <b>hồi về</b> vùng đó, không mua ngay khi vừa BOS.</li>
      <li>Stop loss dưới đáy tạo BOS; mục tiêu là đỉnh vừa tạo hoặc xa hơn.</li>
    </ol>

    <h3>2. Dùng CHoCH ở khung nhỏ để vào lệnh (kỹ thuật quan trọng nhất)</h3>
    <ol class="steps">
      <li>Khung lớn (H4/H1) tăng, giá đang điều chỉnh về vùng mua (discount, POI).</li>
      <li>Chuyển xuống khung nhỏ (M15/M5): lúc này khung nhỏ đang giảm (vì đang điều chỉnh).</li>
      <li>Chờ khung nhỏ có <b>CHoCH tăng</b>, lý tưởng là sau khi quét một đáy nhỏ. Đây là tín hiệu nhịp điều chỉnh đã kết thúc.</li>
      <li>Vào lệnh khi giá hồi về FVG/Order Block <b>đã tạo ra CHoCH</b>. Stop loss dưới đáy vừa quét.</li>
    </ol>

    <div class="callout danger">
      <b class="c-title">Sai lầm cần tránh</b>
      <ul>
        <li>Vào lệnh ngược xu hướng lớn chỉ vì thấy một CHoCH ở M1.</li>
        <li>Coi mỗi cú râu nến vượt đỉnh là BOS.</li>
        <li>Vào lệnh ngay tại nến phá vỡ (thường là giá xấu, stop loss xa).</li>
      </ul>
    </div>

    <h3>3. Bảng hành động nhanh</h3>
    <div class="table-wrap"><table>
      <tr><th>Bạn thấy</th><th>Ý nghĩa</th><th>Hành động</th></tr>
      <tr><td>BOS tăng trong uptrend</td><td>Tiếp diễn</td><td>Chờ hồi về vùng discount/POI để mua</td></tr>
      <tr><td>CHoCH giảm trong uptrend (khung lớn)</td><td>Có thể đảo chiều</td><td>Ngừng mua, chờ LH + BOS giảm để xác nhận</td></tr>
      <tr><td>CHoCH tăng ở khung nhỏ tại POI của uptrend khung lớn</td><td>Nhịp điều chỉnh kết thúc</td><td>Tìm điểm mua tại FVG/OB vừa hình thành</td></tr>
      <tr><td>Râu vượt đỉnh rồi đóng cửa quay lại</td><td>Quét thanh khoản</td><td>Không mua breakout; quan sát dấu hiệu đảo chiều</td></tr>
    </table></div>
  `,
  examples: [
    {
      title: 'BOS liên tiếp trong xu hướng tăng',
      desc: 'Mỗi lần thân nến đóng cửa trên đỉnh cũ là một BOS, xác nhận xu hướng tiếp diễn.',
      chart: {
        seed: 17, start: 100, height: 340,
        seq: [
          { to: 105, n: 5, mark: 'H1' }, { to: 102, n: 3, mark: 'L1' }, { to: 109, n: 5, mark: 'H2' },
          { to: 105.5, n: 3, mark: 'L2' }, { to: 113, n: 5, mark: 'H3' }, { to: 109.5, n: 3, mark: 'L3' }, { to: 117, n: 5 }
        ],
        ann: [
          { type: 'line', x1: 'H1', x2: 'H2-1', y: 'H1.h', color: 'navy', dash: false, label: 'BOS', labelPos: 'mid' },
          { type: 'line', x1: 'H2', x2: 'H3-1', y: 'H2.h', color: 'navy', dash: false, label: 'BOS', labelPos: 'mid' },
          { type: 'line', x1: 'H3', x2: 'end', y: 'H3.h', color: 'navy', dash: false, label: 'BOS', labelPos: 'mid' },
          { type: 'point', at: 'L1.l', text: 'HL', color: 'green' },
          { type: 'point', at: 'L2.l', text: 'HL', color: 'green' },
          { type: 'point', at: 'L3.l', text: 'HL', color: 'green' }
        ]
      },
      legend: [['navy', 'BOS tăng'], ['green', 'Đáy HL – vùng mua']],
      steps: [
        'Giá đóng cửa trên đỉnh thứ nhất → <b>BOS</b>, xác nhận bên mua kiểm soát.',
        'Sau mỗi BOS, giá điều chỉnh tạo HL. Đây là vùng tìm lệnh mua với stop loss dưới HL.',
        'Chuỗi BOS liên tục cho thấy xu hướng khỏe. Không có lý do để bán khi chưa xuất hiện CHoCH.'
      ]
    },
    {
      title: 'CHoCH: dấu hiệu đầu tiên của đảo chiều',
      desc: 'Xu hướng tăng kết thúc khi giá đóng cửa dưới HL gần nhất, sau đó tạo LH và BOS giảm.',
      chart: {
        seed: 23, start: 100, height: 350,
        seq: [
          { to: 106, n: 5, mark: 'H1' }, { to: 102.5, n: 3, mark: 'L1' }, { to: 109, n: 4, mark: 'H2' },
          { to: 105, n: 3, mark: 'L2' }, { to: 111, n: 4, mark: 'H3' }, { to: 103, n: 5, mark: 'C' },
          { to: 107.5, n: 3, mark: 'LH' }, { to: 99.5, n: 5, mark: 'LL' }
        ],
        ann: [
          { type: 'point', at: 'L2.l', text: 'HL cuối', color: 'green' },
          { type: 'point', at: 'H3.h', text: 'HH cuối', color: 'green' },
          { type: 'line', x1: 'L2', x2: 'C-1', y: 'L2.l', color: 'orange', dash: false, label: 'CHoCH', labelPos: 'mid', below: true },
          { type: 'point', at: 'LH.h', text: 'LH', color: 'red' },
          { type: 'line', x1: 'C', x2: 'LL-1', y: 'C.l', color: 'red', dash: false, label: 'BOS giảm', labelPos: 'mid', below: true }
        ]
      },
      legend: [['orange', 'CHoCH (đổi tính chất)'], ['red', 'Xác nhận xu hướng giảm']],
      steps: [
        'Thị trường đang tăng với HL cuối cùng là đáy trước đỉnh cao nhất (HH cuối).',
        'Giá giảm mạnh và <b>đóng cửa dưới HL cuối</b> → <b>CHoCH</b>. Bên bán lần đầu phá được điểm bảo vệ của bên mua.',
        'Giá hồi lên nhưng chỉ tạo <b>LH</b> (không vượt HH), rồi tiếp tục phá đáy tạo <b>BOS giảm</b>. Lúc này xu hướng giảm được xác nhận rõ ràng.'
      ],
      note: '<p>CHoCH là cảnh báo, LH + BOS giảm là xác nhận. Trader thận trọng chờ đủ cả hai; trader chủ động vào lệnh bán tại LH sau CHoCH.</p>'
    },
    {
      title: 'Râu nến vượt đỉnh: không phải BOS',
      desc: 'Một nến có râu vượt đỉnh cũ nhưng thân đóng cửa quay lại bên dưới.',
      chart: {
        seed: 29, start: 100, height: 320,
        seq: [
          { to: 106, n: 5, mark: 'H1' }, { to: 102, n: 4 }, { to: 105.4, n: 3 },
          { c: [105.4, 107.4, 105.0, 105.5], mark: 'W' }, { to: 99.5, n: 6 }
        ],
        ann: [
          { type: 'line', x1: 'H1', x2: 'W+3', y: 'H1.h', color: 'gray', label: 'Đỉnh cũ', labelPos: 'left' },
          { type: 'point', at: 'W.h', text: 'Râu quét – thân đóng dưới', color: 'orange' },
          { type: 'arrow', x1: 'W+1', y1: 'W.c', x2: 'end', y2: 'end.c', color: 'red', dash: true }
        ]
      },
      legend: [['orange', 'Liquidity sweep'], ['red', 'Giá đảo chiều']],
      steps: [
        'Nến W có râu trên vượt đỉnh cũ: stop loss của người bán và lệnh breakout bị kích hoạt.',
        'Tuy nhiên <b>thân nến đóng cửa quay lại dưới đỉnh</b>. Không có BOS. Đây là cú <b>quét thanh khoản</b>.',
        'Sau cú quét, giá giảm mạnh. Ai mua breakout theo râu nến bị kẹt lệnh.'
      ],
      note: '<p>Luôn chờ nến đóng cửa trước khi kết luận BOS.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'BOS (Break of Structure) là gì?',
      options: ['Phá vỡ cấu trúc ngược hướng xu hướng', 'Phá vỡ cấu trúc cùng hướng xu hướng, xác nhận xu hướng tiếp diễn', 'Một mô hình nến đảo chiều', 'Vùng giá đi ngang'],
      answer: 1, explain: 'BOS là cú phá đỉnh trong xu hướng tăng hoặc phá đáy trong xu hướng giảm, tức xu hướng tiếp diễn.' },
    { level: 1, q: 'CHoCH (Change of Character) báo hiệu điều gì?',
      options: ['Xu hướng chắc chắn tiếp diễn', 'Dấu hiệu đầu tiên cho thấy xu hướng có thể đảo chiều', 'Thị trường đóng cửa', 'Khối lượng giao dịch tăng'],
      answer: 1, explain: 'CHoCH là lần đầu giá phá cấu trúc ngược hướng xu hướng hiện tại, là tín hiệu cảnh báo đảo chiều.' },
    { level: 1, q: 'Điều kiện chuẩn để xác nhận một BOS là gì?',
      options: ['Râu nến chạm đỉnh cũ', 'Thân nến đóng cửa vượt qua điểm cấu trúc', 'Giá tiến gần đỉnh cũ', 'Có tin tức tốt'],
      answer: 1, explain: 'Chỉ khi thân nến đóng cửa vượt qua mới tính là phá vỡ. Râu nến vượt qua thường chỉ là quét thanh khoản.' },
    { level: 2, q: 'Trong xu hướng tăng, CHoCH giảm xảy ra khi giá đóng cửa dưới điểm nào?',
      options: ['Đáy thấp nhất của toàn bộ xu hướng', 'Đáy HL gần nhất (đáy tạo ra đỉnh cao nhất)', 'Đỉnh HH gần nhất', 'Đường trung bình 200'],
      answer: 1, explain: 'HL gần nhất là điểm bảo vệ xu hướng tăng. Khi bị thân nến đóng cửa xuyên qua, tính chất thị trường thay đổi.' },
    { level: 2, q: 'Đường đánh dấu "?" trên biểu đồ thể hiện sự kiện gì?',
      chart: {
        seed: 52, start: 100, height: 300,
        seq: [
          { to: 106, n: 5 }, { to: 103, n: 3, mark: 'L1' }, { to: 109, n: 4, mark: 'H1' },
          { to: 105.5, n: 3, mark: 'L2' }, { to: 111, n: 4 }, { to: 103.5, n: 5, mark: 'C' }, { to: 106.5, n: 3 }
        ],
        ann: [
          { type: 'line', x1: 'L2', x2: 'C-1', y: 'L2.l', color: 'orange', dash: false, label: '?', labelPos: 'mid', below: true },
          { type: 'point', at: 'L2.l', text: '', color: 'orange' }
        ]
      },
      options: ['BOS tăng', 'CHoCH giảm – giá đóng cửa dưới HL cuối của xu hướng tăng', 'Liquidity sweep', 'Equal highs'],
      answer: 1, explain: 'Thị trường đang tăng, giá đóng cửa xuyên xuống dưới HL cuối cùng → Change of Character theo hướng giảm.' },
    { level: 2, q: 'Quan sát nến X. Đây có phải là BOS tăng không?',
      chart: {
        seed: 61, start: 100, height: 300,
        seq: [
          { to: 105.5, n: 5, mark: 'H1' }, { to: 102, n: 4 }, { to: 104.8, n: 3 },
          { c: [104.8, 106.9, 104.5, 104.9], mark: 'X' }, { to: 100, n: 5 }
        ],
        ann: [
          { type: 'line', x1: 'H1', x2: 'X+2', y: 'H1.h', color: 'gray', label: 'Đỉnh cũ', labelPos: 'left' },
          { type: 'point', at: 'X.h', text: 'X', color: 'navy' }
        ]
      },
      options: ['Có, vì giá đã vượt đỉnh cũ', 'Không, chỉ râu nến vượt đỉnh, thân đóng cửa quay lại bên dưới → đây là quét thanh khoản', 'Có, vì nến X là nến tăng', 'Không xác định được'],
      answer: 1, explain: 'BOS cần thân nến đóng cửa trên đỉnh. Nến X chỉ có râu vượt lên rồi đóng cửa dưới đỉnh, đây là cú quét Buy-side Liquidity.' },
    { level: 2, q: 'MSS (Market Structure Shift) theo ICT khác một CHoCH thông thường ở điểm nào?',
      options: ['MSS chỉ xảy ra trên khung tháng', 'MSS đi kèm displacement (nến lực) và thường để lại FVG, lý tưởng là sau một cú quét thanh khoản', 'MSS không cần phá cấu trúc', 'Không có khác biệt'],
      answer: 1, explain: 'MSS là cú đổi cấu trúc chất lượng cao: có lực (displacement), để lại FVG và thường xảy ra ngay sau sweep.' },
    { level: 3, q: 'H4 tăng, giá điều chỉnh về vùng discount. Trên M15 xuất hiện CHoCH tăng kèm nến lực và FVG, sau khi quét một đáy nhỏ. Hành động hợp lý nhất?',
      options: ['Bán vì M15 trước đó đang giảm', 'Mua đuổi ngay tại đỉnh nến lực', 'Chờ giá hồi về FVG/Order Block đã tạo ra CHoCH để mua, stop loss dưới đáy vừa bị quét', 'Không làm gì vì CHoCH không có ý nghĩa'],
      answer: 2, explain: 'Đây là kỹ thuật vào lệnh chuẩn: khung lớn cho hướng, khung nhỏ cho thời điểm. Vào ở vùng hồi giúp stop loss ngắn và R:R tốt.' },
    { level: 3, q: 'Sau một CHoCH giảm, dấu hiệu nào giúp xác nhận xu hướng giảm mới chắc chắn hơn?',
      options: ['Giá quay lên tạo đỉnh cao hơn', 'Giá hồi lên tạo LH (không vượt đỉnh cũ) rồi đóng cửa phá đáy tạo BOS giảm', 'Xuất hiện thêm một CHoCH tăng', 'Khối lượng giảm'],
      answer: 1, explain: 'CHoCH là cảnh báo đầu tiên. LH rồi BOS giảm tạo thành chuỗi LH – LL, xác nhận xu hướng giảm.' },
    { level: 3, q: 'Vì sao không nên bán ngay khi thấy CHoCH giảm trên M1 trong khi H4 đang tăng rất mạnh?',
      options: ['Vì M1 không bao giờ có CHoCH', 'Vì CHoCH M1 thường chỉ là nhịp điều chỉnh nhỏ trong xu hướng lớn; giao dịch ngược H4 có xác suất thấp', 'Vì bán luôn bị cấm', 'Vì phải chờ CHoCH trên khung tháng'],
      answer: 1, explain: 'Khung lớn có trọng số cao hơn. CHoCH ở khung rất nhỏ ngược xu hướng lớn chủ yếu là nhiễu hoặc nhịp hồi ngắn.' }
  ]
},

/* ======================================================
   BÀI 4 — THANH KHOẢN
   ====================================================== */
{
  id: 'l4',
  level: 2,
  duration: '40 phút',
  title: 'Thanh khoản (Liquidity) & Liquidity Sweep',
  summary: 'Buy-side/Sell-side Liquidity, Equal Highs/Lows, quét thanh khoản, Judas Swing, Inducement và ERL – IRL.',
  goals: 'Biết thanh khoản nằm ở đâu, phân biệt cú quét với phá vỡ thật và dùng thanh khoản làm mục tiêu chốt lời.',
  theory: `
    <h2>1. Thanh khoản là gì?</h2>
    <p>Thanh khoản là <b>các cụm lệnh đang chờ khớp</b> tại một mức giá. Trong SMC, thanh khoản quan trọng nhất là <b>lệnh cắt lỗ (stop loss)</b> và <b>lệnh chờ breakout</b>, vì chúng nằm ở những vị trí rất dễ đoán.</p>

    <div class="def">
      <div>Buy-side Liquidity (BSL)</div>
      <div>Nằm <b>phía trên đỉnh</b>. Gồm stop loss của người bán (khi bị kích hoạt sẽ thành lệnh MUA) và lệnh Buy Stop của người chờ breakout.</div>
      <div>Sell-side Liquidity (SSL)</div>
      <div>Nằm <b>phía dưới đáy</b>. Gồm stop loss của người mua (thành lệnh BÁN) và lệnh Sell Stop của người chờ phá đáy.</div>
    </div>

    <h2>2. Thanh khoản tập trung ở đâu?</h2>
    <ul>
      <li><b>Equal Highs / Equal Lows (EQH/EQL)</b>: 2–3 đỉnh hoặc đáy gần bằng nhau, nơi tập trung nhiều thanh khoản nhất.</li>
      <li><b>Đỉnh/đáy cũ rõ ràng</b>: swing high/low trên khung lớn.</li>
      <li><b>Đỉnh/đáy theo thời gian</b>: PDH/PDL (đỉnh/đáy ngày trước), PWH/PWL (đỉnh/đáy tuần trước), đỉnh/đáy phiên Á.</li>
      <li><b>Trendline liquidity</b>: các đáy chạm đường xu hướng; stop loss nằm ngay dưới trendline.</li>
      <li><b>Biên của vùng đi ngang (range)</b>.</li>
    </ul>

    <h2>3. Quét thanh khoản (Liquidity Sweep / Stop Hunt)</h2>
    <p>Giá vượt qua một đỉnh/đáy để kích hoạt lệnh, sau đó <b>nhanh chóng đảo chiều</b>. Dấu hiệu nhận biết:</p>
    <ul class="checklist">
      <li>Râu nến xuyên qua mức thanh khoản, <b>thân đóng cửa quay lại</b> trong vùng cũ.</li>
      <li>Hoặc vượt qua bằng 1–2 nến rồi xuất hiện <b>displacement ngược chiều</b> mạnh.</li>
      <li>Ngay sau đó thường có <b>CHoCH/MSS</b> ở khung nhỏ.</li>
    </ul>

    <div class="table-wrap"><table>
      <tr><th></th><th>Liquidity Sweep (Raid)</th><th>Phá vỡ thật (Run)</th></tr>
      <tr><td>Đóng cửa</td><td>Quay lại bên trong</td><td>Đóng cửa và giữ được bên ngoài</td></tr>
      <tr><td>Sau đó</td><td>Displacement ngược chiều, CHoCH</td><td>Hồi nhẹ (retest) rồi đi tiếp</td></tr>
      <tr><td>Bối cảnh thường gặp</td><td>Giá chạm POI khung lớn, trong killzone</td><td>Thuận xu hướng khung lớn, hướng tới thanh khoản xa hơn</td></tr>
    </table></div>

    <h2>4. Judas Swing</h2>
    <p><b>Judas Swing</b> (cú "phản bội") là một cú di chuyển <b>giả</b> vào đầu phiên (thường là đầu phiên London hoặc New York), đi <b>ngược</b> hướng thật của ngày để quét thanh khoản, rồi đảo chiều đi theo hướng thật. Ví dụ ngày giảm: đầu phiên giá tăng quét đỉnh phiên Á, sau đó giảm mạnh cả ngày.</p>

    <h2>5. Inducement (IDM): thanh khoản "mồi"</h2>
    <p><b>Inducement</b> là một đỉnh/đáy nhỏ nằm <b>trước</b> vùng POI (Order Block/FVG). Nó "dụ" trader vào lệnh sớm và đặt stop loss tại đó. Smart Money thường quét IDM trước rồi mới chạm POI thật.</p>
    <div class="callout">
      <b class="c-title">Ứng dụng</b>
      <p>Một POI có IDM chưa bị quét phía trước thường <b>kém tin cậy hơn</b>: giá có thể không chạm POI mà chỉ phản ứng ở IDM. POI ngay sau khi IDM đã bị quét có xác suất phản ứng cao hơn.</p>
    </div>

    <h2>6. Thanh khoản ngoài và trong (ERL – IRL)</h2>
    <div class="def">
      <div>ERL – External Range Liquidity</div>
      <div>Thanh khoản <b>ngoài biên</b> của dealing range: đỉnh và đáy của biên độ.</div>
      <div>IRL – Internal Range Liquidity</div>
      <div>Thanh khoản <b>bên trong</b> biên độ: chủ yếu là các <b>Fair Value Gap</b>.</div>
    </div>
    <p>Quy luật giao nhận giá: <b>giá đi từ IRL đến ERL, rồi từ ERL quay về IRL</b>. Sau khi quét một đỉnh (ERL), giá thường quay về lấp FVG (IRL), và ngược lại.</p>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>BSL nằm trên đỉnh, SSL nằm dưới đáy; EQH/EQL chứa nhiều thanh khoản nhất.</li>
        <li>Sweep = vượt qua rồi đóng cửa quay lại + displacement ngược chiều.</li>
        <li>Judas Swing là cú quét đầu phiên; IDM là thanh khoản mồi trước POI.</li>
        <li>Giá luân chuyển giữa ERL (đỉnh/đáy) và IRL (FVG).</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Giao dịch với thanh khoản</h2>
    <h3>1. Mỗi ngày đánh dấu các mức thanh khoản</h3>
    <ul class="checklist">
      <li>PDH và PDL (đỉnh/đáy ngày hôm trước)</li>
      <li>Đỉnh và đáy phiên Á</li>
      <li>Equal Highs / Equal Lows rõ ràng trên H1, M15</li>
      <li>PWH / PWL nếu giá đang ở gần</li>
    </ul>

    <h3>2. Chiến lược "Quét – Đổi cấu trúc – Vào lệnh"</h3>
    <ol class="steps">
      <li>Xác định hướng ưu tiên theo khung lớn (ví dụ tăng).</li>
      <li>Chờ giá <b>quét SSL</b> (đáy rõ ràng, EQL, đáy phiên Á…), lý tưởng nhất là trong killzone.</li>
      <li>Xuống khung nhỏ, chờ <b>CHoCH/MSS tăng</b> có displacement.</li>
      <li>Vào lệnh tại FVG/OB tạo ra MSS. <b>Stop loss dưới râu quét</b>.</li>
      <li>Chốt lời tại <b>BSL đối diện</b>: đỉnh gần nhất, EQH, PDH.</li>
    </ol>

    <h3>3. Đặt stop loss và chốt lời thông minh</h3>
    <div class="table-wrap"><table>
      <tr><th>Việc</th><th>Nên</th><th>Không nên</th></tr>
      <tr><td>Stop loss lệnh mua</td><td>Dưới đáy <b>đã bị quét</b> (điểm vô hiệu của ý tưởng)</td><td>Ngay dưới EQL chưa bị quét</td></tr>
      <tr><td>Chốt lời lệnh mua</td><td>Ngay dưới BSL (đỉnh/EQH) đối diện</td><td>Mục tiêu ngẫu nhiên không có thanh khoản</td></tr>
      <tr><td>Khi giá phá đỉnh</td><td>Chờ đóng cửa và phản ứng</td><td>Mua ngay theo râu nến</td></tr>
    </table></div>

    <div class="callout warn">
      <b class="c-title">Không phải cú quét nào cũng đảo chiều</b>
      <p>Nếu khung lớn đang có xu hướng mạnh hướng về thanh khoản xa hơn, giá có thể phá qua và chạy tiếp (Liquidity Run). Chỉ giao dịch đảo chiều khi cú quét xảy ra <b>tại POI khung lớn</b> và có <b>MSS xác nhận</b>.</p>
    </div>
  `,
  examples: [
    {
      title: 'Quét Equal Lows rồi đảo chiều tăng',
      desc: 'Hai đáy gần bằng nhau tạo ra cụm Sell-side Liquidity hấp dẫn.',
      chart: {
        seed: 41, start: 105, height: 340,
        seq: [
          { to: 100, n: 5, mark: 'L1' }, { to: 103.5, n: 3 }, { to: 100.1, n: 3, mark: 'L2' },
          { to: 103.2, n: 3, mark: 'MH' }, { to: 98.8, n: 3, mark: 'SW' }, { big: 3.6, mark: 'D' }, { to: 107, n: 6 }
        ],
        ann: [
          { type: 'line', x1: 'L1', x2: 'SW', y: 'L1.l', color: 'orange', label: 'SSL – Equal Lows', labelPos: 'left', below: true },
          { type: 'point', at: 'SW.l', text: 'Sweep SSL', color: 'orange' },
          { type: 'line', x1: 'MH', x2: 'D+2', y: 'MH.h', color: 'navy', dash: false, label: 'MSS', labelPos: 'right' },
          { type: 'zone', x1: 'D', x2: 'D+5', y1: 'D-1.h', y2: 'D+1.l', color: 'blue', label: 'FVG', labelPos: 'right', labelBelow: true }
        ]
      },
      legend: [['orange', 'Sell-side Liquidity'], ['navy', 'Market Structure Shift'], ['blue', 'FVG – vùng vào lệnh']],
      steps: [
        'Hai đáy gần bằng nhau: người mua đặt stop loss ngay bên dưới → cụm <b>SSL</b>.',
        'Giá giảm xuyên qua EQL, kích hoạt stop loss (lệnh bán), Smart Money dùng lượng lệnh bán này để <b>mua vào</b>.',
        'Một nến tăng mạnh (displacement) phá đỉnh gần nhất → <b>MSS</b>, để lại FVG.',
        'Kế hoạch: mua khi giá hồi về FVG, stop loss dưới đáy quét, mục tiêu là đỉnh xa hơn (BSL).'
      ],
      note: '<p>Sweep + MSS + FVG là mô hình cốt lõi bạn sẽ gặp lại ở hầu hết các bài sau.</p>'
    },
    {
      title: 'Judas Swing: quét đỉnh phiên Á rồi giảm',
      desc: 'Phiên Á đi ngang. Đầu phiên London giá tăng quét đỉnh phiên Á rồi đảo chiều giảm mạnh.',
      chart: {
        seed: 47, start: 100, height: 340,
        seq: [
          { to: 101.4, n: 4 }, { to: 100.2, n: 3, mark: 'AL' }, { to: 101.6, n: 3, mark: 'AH' }, { to: 100.6, n: 3, mark: 'AE' },
          { to: 102.5, n: 2, mark: 'J' }, { big: -2.1, mark: 'D' }, { to: 97, n: 8 }
        ],
        ann: [
          { type: 'vband', x1: 0, x2: 'AE', color: 'navy', label: 'Phiên Á (tích lũy)' },
          { type: 'vband', x1: 'AE+1', x2: 'end', color: 'blue', opacity: 0.04, label: 'Phiên London' },
          { type: 'line', x1: 0, x2: 'J', y: 'AH.h', color: 'orange', label: 'Asian High (BSL)', labelPos: 'left' },
          { type: 'line', x1: 0, x2: 'end', y: 'AL.l', color: 'green', label: 'Asian Low (SSL) – mục tiêu', labelPos: 'right', below: true },
          { type: 'point', at: 'J.h', text: 'Judas Swing', color: 'red' }
        ]
      },
      legend: [['orange', 'Thanh khoản bị quét'], ['green', 'Thanh khoản mục tiêu']],
      steps: [
        'Phiên Á biên độ hẹp tạo ra đỉnh và đáy rõ ràng: hai cụm thanh khoản.',
        'Đầu phiên London giá tăng vượt đỉnh phiên Á (Judas Swing). Trader mua breakout bị "lừa".',
        'Giá đảo chiều bằng nến giảm mạnh, đi xuyên qua toàn bộ vùng phiên Á và quét luôn <b>Asian Low</b>, hướng thật của ngày là giảm.'
      ],
      note: '<p>Nếu bias ngày là giảm, cú tăng đầu phiên vượt đỉnh phiên Á là cơ hội tìm điểm bán, không phải để mua.</p>'
    },
    {
      title: 'Inducement trước vùng POI',
      desc: 'Một đáy nhỏ (IDM) nằm phía trên Order Block. Giá quét IDM trước rồi mới chạm POI.',
      chart: {
        seed: 53, start: 100.5, height: 340,
        seq: [
          { to: 99.6, n: 2, mark: 'OB' }, { big: 4.2, mark: 'D' }, { to: 108, n: 4, mark: 'H' },
          { to: 105.2, n: 3, mark: 'IDM' }, { to: 107, n: 2 }, { to: 99.9, n: 5, mark: 'TAP' }, { to: 111, n: 6 }
        ],
        ann: [
          { type: 'zone', x1: 'OB', x2: 'TAP+2', y1: 'OB.h', y2: 'OB.l', color: 'blue', label: 'Order Block (POI)', labelPos: 'left', labelBelow: true },
          { type: 'line', x1: 'IDM', x2: 'TAP-2', y: 'IDM.l', color: 'orange', label: 'IDM', labelPos: 'right', below: true },
          { type: 'point', at: 'IDM.l', text: '', color: 'orange' },
          { type: 'point', at: 'TAP.l', text: 'Chạm POI', color: 'green' }
        ]
      },
      legend: [['orange', 'Inducement (thanh khoản mồi)'], ['blue', 'Vùng POI thật']],
      steps: [
        'Sau nhịp tăng mạnh, giá điều chỉnh tạo một đáy nhỏ IDM. Nhiều trader mua tại đây và đặt stop loss dưới IDM.',
        'Giá tiếp tục giảm, <b>quét IDM</b>: stop loss của những người mua sớm bị kích hoạt.',
        'Giá chạm Order Block (POI thật) và bật tăng mạnh. Người kiên nhẫn chờ POI có điểm vào tốt hơn.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Buy-side Liquidity (BSL) nằm ở đâu?',
      options: ['Dưới các đáy cũ', 'Trên các đỉnh cũ', 'Ở giữa vùng đi ngang', 'Tại giá mở cửa'],
      answer: 1, explain: 'BSL là thanh khoản phía trên đỉnh: stop loss của người bán và lệnh buy stop breakout.' },
    { level: 1, q: 'Sell-side Liquidity (SSL) chủ yếu gồm những lệnh nào?',
      options: ['Lệnh mua giới hạn (Buy Limit)', 'Stop loss của người đang mua và lệnh Sell Stop của người chờ phá đáy', 'Lệnh chốt lời của người bán', 'Lệnh của ngân hàng trung ương'],
      answer: 1, explain: 'Dưới đáy có stop loss của người mua (khi khớp thành lệnh bán) và lệnh Sell Stop breakout.' },
    { level: 1, q: '"Equal Highs" (EQH) là gì?',
      options: ['Hai hoặc nhiều đỉnh gần bằng nhau, nơi tập trung nhiều thanh khoản phía trên', 'Đỉnh cao nhất trong năm', 'Hai nến có cùng giá mở cửa', 'Mức giá trung bình của ngày'],
      answer: 0, explain: 'EQH là các đỉnh gần bằng nhau. Trader nhỏ lẻ coi là kháng cự, SMC coi là thanh khoản.' },
    { level: 2, q: 'Đâu là dấu hiệu rõ nhất cho thấy giá vừa quét thanh khoản (sweep) chứ không phải phá vỡ thật?',
      options: ['Giá vượt đỉnh và đóng cửa giữ được phía trên nhiều nến', 'Giá vượt đỉnh bằng râu nến, thân đóng cửa quay lại bên dưới, sau đó xuất hiện nến giảm mạnh', 'Giá đi ngang dưới đỉnh', 'Khối lượng bằng 0'],
      answer: 1, explain: 'Sweep: xuyên qua rồi đóng cửa quay lại, kèm displacement ngược chiều. Phá vỡ thật: đóng cửa và giữ được bên ngoài.' },
    { level: 2, q: 'Quan sát biểu đồ. Diễn biến nào đã xảy ra tại X?',
      chart: {
        seed: 66, start: 110, height: 300,
        seq: [
          { to: 104, n: 5, mark: 'L1' }, { to: 107.5, n: 3 }, { to: 104.1, n: 3 }, { to: 106.8, n: 3, mark: 'MH' },
          { to: 102.8, n: 2, mark: 'X' }, { big: 3.8 }, { to: 110, n: 5 }
        ],
        ann: [
          { type: 'line', x1: 'L1', x2: 'X', y: 'L1.l', color: 'gray', label: 'Đáy cũ', labelPos: 'left', below: true },
          { type: 'point', at: 'X.l', text: 'X', color: 'red' }
        ]
      },
      options: ['Giá phá đáy, xu hướng giảm tiếp diễn', 'Giá quét SSL dưới các đáy bằng nhau, sau đó có displacement tăng và MSS', 'Giá quét BSL', 'Giá tạo Equal Highs'],
      answer: 1, explain: 'Giá xuyên xuống dưới các đáy bằng nhau (SSL) rồi bật tăng mạnh, phá đỉnh gần nhất: Sweep + MSS tăng.' },
    { level: 2, q: 'Judas Swing là gì?',
      options: ['Một mô hình nến Doji', 'Cú di chuyển giả đầu phiên, đi ngược hướng thật của ngày để quét thanh khoản rồi đảo chiều', 'Xu hướng kéo dài nhiều tuần', 'Tin tức kinh tế quan trọng'],
      answer: 1, explain: 'Judas Swing là cú "phản bội" đầu phiên London/NY, quét thanh khoản theo hướng ngược lại trước khi giá đi hướng thật.' },
    { level: 2, q: 'Inducement (IDM) có vai trò gì?',
      options: ['Là vùng vào lệnh tốt nhất', 'Là thanh khoản "mồi" nằm trước POI; giá thường quét IDM trước khi chạm POI thật', 'Là đỉnh cao nhất của xu hướng', 'Là chỉ báo xu hướng'],
      answer: 1, explain: 'IDM dụ trader vào sớm. Smart Money quét stop loss của họ rồi mới cho giá chạm POI thật.' },
    { level: 3, q: 'Giá vừa quét một đỉnh lớn của dealing range (ERL). Theo quy luật ERL – IRL, mục tiêu tiếp theo thường là gì?',
      options: ['Một đỉnh cao hơn nữa, chắc chắn', 'Thanh khoản bên trong biên độ (IRL), như FVG chưa lấp phía dưới', 'Không có mục tiêu', 'Đáy thấp nhất của năm'],
      answer: 1, explain: 'Giá luân chuyển ERL → IRL → ERL. Sau khi lấy thanh khoản ngoài, giá thường quay về cân bằng tại FVG bên trong.' },
    { level: 3, q: 'Theo kịch bản Judas Swing trên biểu đồ (bias ngày giảm), mục tiêu chốt lời hợp lý cho lệnh bán là gì?',
      chart: {
        seed: 71, start: 100, height: 300,
        seq: [
          { to: 101.3, n: 4 }, { to: 100.3, n: 3, mark: 'AL' }, { to: 101.5, n: 3, mark: 'AH' }, { to: 100.8, n: 3, mark: 'AE' },
          { to: 102.3, n: 2, mark: 'J' }, { big: -1.6 }, { to: 100.9, n: 2 }
        ],
        ann: [
          { type: 'vband', x1: 0, x2: 'AE', color: 'navy', label: 'Phiên Á' },
          { type: 'line', x1: 0, x2: 'end', y: 'AH.h', color: 'orange', label: 'Asian High', labelPos: 'left' },
          { type: 'line', x1: 0, x2: 'end', y: 'AL.l', color: 'gray', label: 'Asian Low', labelPos: 'left', below: true },
          { type: 'point', at: 'J.h', text: 'Sweep', color: 'red' }
        ]
      },
      options: ['Asian High phía trên', 'Asian Low (SSL) phía dưới và xa hơn là PDL', 'Ngay tại giá vào lệnh', 'Không cần chốt lời'],
      answer: 1, explain: 'Sau khi quét BSL (Asian High), giá hướng về thanh khoản đối diện: SSL dưới Asian Low, rồi PDL nếu bias giảm mạnh.' },
    { level: 3, q: 'Bạn muốn mua sau khi giá quét Equal Lows và có MSS tăng. Đặt stop loss ở đâu hợp lý nhất?',
      options: ['Ngay dưới đáy Equal Lows ban đầu (trước khi bị quét)', 'Dưới râu nến thấp nhất của cú quét (điểm mà nếu bị phá thì ý tưởng sai)', 'Không cần stop loss', 'Trên đỉnh gần nhất'],
      answer: 1, explain: 'Đáy của cú quét là điểm vô hiệu: nếu giá quay lại phá qua, cú quét không còn ý nghĩa. Stop loss đặt dưới đó (cộng thêm một chút buffer).' }
  ]
},

/* ======================================================
   BÀI 5 — PREMIUM, DISCOUNT & OTE
   ====================================================== */
{
  id: 'l5',
  level: 2,
  duration: '30 phút',
  title: 'Premium & Discount, vùng OTE',
  summary: 'Dealing range, Equilibrium 50%, mua ở vùng Discount, bán ở vùng Premium và vùng vào lệnh tối ưu OTE 62–79%.',
  goals: 'Luôn biết giá đang "rẻ" hay "đắt" trong biên độ hiện tại để chọn POI có xác suất cao và R:R tốt.',
  theory: `
    <h2>1. Dealing Range (biên độ giao dịch)</h2>
    <p><b>Dealing Range</b> là biên độ giá từ <b>một swing low đến một swing high</b> mà bạn đang dùng để phân tích. Chuẩn nhất là chọn nhịp vừa tạo ra BOS gần nhất:</p>
    <ul>
      <li>Xu hướng tăng: từ <b>đáy khởi phát</b> đến <b>đỉnh vừa tạo BOS</b>.</li>
      <li>Xu hướng giảm: từ <b>đỉnh khởi phát</b> đến <b>đáy vừa tạo BOS</b>.</li>
    </ul>

    <h2>2. Equilibrium, Premium và Discount</h2>
    <div class="def">
      <div>Equilibrium (EQ)</div>
      <div>Mức <b>50%</b> của dealing range, giá "cân bằng".</div>
      <div>Premium</div>
      <div>Nửa <b>trên</b> 50%, giá <b>đắt</b>. Vùng ưu tiên <b>BÁN</b>.</div>
      <div>Discount</div>
      <div>Nửa <b>dưới</b> 50%, giá <b>rẻ</b>. Vùng ưu tiên <b>MUA</b>.</div>
    </div>
    <div class="callout">
      <b class="c-title">Nguyên tắc "mua rẻ, bán đắt"</b>
      <p>Smart Money mua ở vùng Discount và bán ở vùng Premium. Trong xu hướng tăng, chỉ tìm POI mua nằm <b>dưới 50%</b>. Trong xu hướng giảm, chỉ tìm POI bán nằm <b>trên 50%</b>.</p>
    </div>

    <h2>3. OTE – Optimal Trade Entry</h2>
    <p><b>OTE</b> là vùng vào lệnh tối ưu theo ICT, nằm trong khoảng <b>62% – 79%</b> của nhịp hồi (đo bằng Fibonacci). Mức <b>70.5%</b> được xem là "điểm ngọt" (sweet spot).</p>
    <div class="table-wrap"><table>
      <tr><th>Mức Fibonacci</th><th>Ý nghĩa</th></tr>
      <tr><td>0</td><td>Điểm kết thúc nhịp (đỉnh trong uptrend / đáy trong downtrend)</td></tr>
      <tr><td>0.5</td><td>Equilibrium, ranh giới Premium/Discount</td></tr>
      <tr><td>0.62</td><td>Bắt đầu vùng OTE</td></tr>
      <tr><td>0.705</td><td>Sweet spot của OTE</td></tr>
      <tr><td>0.79</td><td>Kết thúc vùng OTE</td></tr>
      <tr><td>1</td><td>Điểm bắt đầu nhịp, điểm vô hiệu (đặt stop loss ngoài mức này)</td></tr>
      <tr><td>-0.27 / -0.62</td><td>Mục tiêu chốt lời mở rộng (ICT); nhiều trader dùng thêm -1 và -2</td></tr>
    </table></div>

    <h2>4. Cách kéo Fibonacci đúng</h2>
    <ul>
      <li><b>Xu hướng tăng</b>: kéo từ <b>đáy (1)</b> lên <b>đỉnh (0)</b>. Vùng 0.62–0.79 nằm ở phía dưới, trong Discount.</li>
      <li><b>Xu hướng giảm</b>: kéo từ <b>đỉnh (1)</b> xuống <b>đáy (0)</b>. Vùng 0.62–0.79 nằm ở phía trên, trong Premium.</li>
    </ul>
    <p>Trên TradingView: chọn công cụ Fib Retracement, click điểm thứ nhất tại điểm bắt đầu nhịp, điểm thứ hai tại điểm kết thúc nhịp. Thiết lập các mức: 0, 0.5, 0.62, 0.705, 0.79, 1, -0.27, -0.62.</p>

    <h2>5. Hợp lưu (Confluence)</h2>
    <p>OTE mạnh nhất khi <b>trùng với một POI</b>: Order Block, FVG hoặc Breaker nằm trong vùng 62–79%. Khi đó bạn có lý do về <b>giá (rẻ/đắt)</b> lẫn lý do về <b>dấu chân Smart Money</b>.</p>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Dealing range: từ swing low đến swing high của nhịp tạo BOS gần nhất.</li>
        <li>Trên 50% = Premium (bán), dưới 50% = Discount (mua).</li>
        <li>OTE 62–79% (sweet spot 70.5%) là vùng vào lệnh tối ưu, càng mạnh khi trùng POI.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Dùng Premium/Discount để lọc điểm vào</h2>
    <h3>1. Quy trình 4 bước</h3>
    <ol class="steps">
      <li><b>Xác định xu hướng</b> và nhịp vừa tạo BOS gần nhất.</li>
      <li><b>Kéo Fibonacci</b> trên nhịp đó, xác định mức 50% và vùng OTE.</li>
      <li><b>Lọc POI</b>: chỉ giữ lại Order Block/FVG nằm đúng vùng (Discount nếu mua, Premium nếu bán), ưu tiên POI nằm trong OTE.</li>
      <li><b>Chờ xác nhận</b> ở khung nhỏ (CHoCH) khi giá vào vùng. Stop loss ngoài mức 1 (hoặc ngoài POI), mục tiêu mức 0 rồi -0.27, -0.62.</li>
    </ol>

    <h3>2. Ví dụ tính toán</h3>
    <div class="table-wrap"><table>
      <tr><th>Thông số</th><th>Giá trị (EUR/USD xu hướng tăng)</th></tr>
      <tr><td>Đáy nhịp (mức 1)</td><td>1.0800</td></tr>
      <tr><td>Đỉnh nhịp (mức 0)</td><td>1.0900</td></tr>
      <tr><td>Equilibrium 50%</td><td>1.0900 − 0.0100 × 0.5 = <b>1.0850</b></td></tr>
      <tr><td>OTE 62%</td><td>1.0900 − 0.0062 = <b>1.0838</b></td></tr>
      <tr><td>OTE 70.5%</td><td>1.0900 − 0.00705 ≈ <b>1.0830</b></td></tr>
      <tr><td>OTE 79%</td><td>1.0900 − 0.0079 = <b>1.0821</b></td></tr>
      <tr><td>Kế hoạch</td><td>Mua 1.0830, SL 1.0790 (dưới đáy), TP1 1.0900, TP2 1.0927 (−0.27) → R:R ≈ 1:1.75 đến 1:2.4</td></tr>
    </table></div>

    <div class="callout warn">
      <b class="c-title">Lưu ý</b>
      <ul>
        <li>Đừng mua ở Premium chỉ vì có một Order Block đẹp. Giá "đắt" làm R:R kém và xác suất thấp.</li>
        <li>Dealing range thay đổi mỗi khi có BOS mới. Hãy cập nhật Fibonacci thường xuyên.</li>
        <li>Giá không bắt buộc phải vào OTE. Đôi khi giá chỉ hồi về 50% rồi đi tiếp. OTE là vùng ưu tiên, không phải điều kiện tuyệt đối.</li>
      </ul>
    </div>
  `,
  examples: [
    {
      title: 'Mua trong vùng Discount – OTE (xu hướng tăng)',
      desc: 'Kéo Fibonacci từ đáy lên đỉnh của nhịp tăng, chờ giá hồi về vùng OTE.',
      chart: {
        seed: 9, start: 101, height: 360,
        seq: [
          { to: 100, n: 2, mark: 'L' }, { to: 112, n: 8, mark: 'H' }, { to: 103.8, n: 6, mark: 'P' }, { to: 118, n: 8 }
        ],
        ann: [
          { type: 'fib', x1: 'L', x2: 'end', from: 'L.l', to: 'H.h', pd: true, ote: true },
          { type: 'point', at: 'P.l', text: 'Vào lệnh tại OTE', color: 'green' },
          { type: 'point', at: 'H.h', text: 'Mức 0', color: 'navy' }
        ]
      },
      legend: [['red', 'Premium'], ['green', 'Discount'], ['blue', 'Vùng OTE 62–79%']],
      steps: [
        'Nhịp tăng từ đáy L lên đỉnh H tạo thành dealing range. Kéo Fibonacci từ L (1) lên H (0).',
        'Mức 0.5 chia biên độ thành Premium (trên) và Discount (dưới). Trong xu hướng tăng, chỉ chờ mua ở Discount.',
        'Giá điều chỉnh về vùng <b>OTE 62–79%</b> rồi bật tăng. Stop loss dưới mức 1 (đáy L), mục tiêu mức 0 và xa hơn.'
      ],
      note: '<p>Vào lệnh ở OTE giúp stop loss ngắn (gần đáy) trong khi mục tiêu xa, nên R:R thường từ 1:2 trở lên.</p>'
    },
    {
      title: 'Bán trong vùng Premium – OTE (xu hướng giảm)',
      desc: 'Kéo Fibonacci từ đỉnh xuống đáy của nhịp giảm, chờ giá hồi lên vùng OTE.',
      chart: {
        seed: 14, start: 115, height: 360,
        seq: [
          { to: 116, n: 2, mark: 'H' }, { to: 104, n: 8, mark: 'L' }, { to: 112.3, n: 6, mark: 'P' }, { to: 98, n: 8 }
        ],
        ann: [
          { type: 'fib', x1: 'H', x2: 'end', from: 'H.h', to: 'L.l', pd: true, ote: true },
          { type: 'point', at: 'P.h', text: 'Bán tại OTE', color: 'red' }
        ]
      },
      legend: [['red', 'Premium – vùng bán'], ['blue', 'Vùng OTE']],
      steps: [
        'Nhịp giảm từ đỉnh H xuống đáy L. Kéo Fibonacci từ H (1) xuống L (0).',
        'Vùng OTE lúc này nằm phía trên, trong <b>Premium</b>, nơi giá "đắt" để bán.',
        'Giá hồi lên OTE và bị từ chối, tiếp tục giảm phá đáy L. Stop loss trên đỉnh H.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Equilibrium (EQ) của một dealing range là mức nào?',
      options: ['0%', '50%', '70.5%', '100%'],
      answer: 1, explain: 'Equilibrium là mức 50%, chia biên độ thành Premium và Discount.' },
    { level: 1, q: 'Trong xu hướng tăng, bạn nên ưu tiên tìm điểm MUA ở vùng nào?',
      options: ['Premium (trên 50%)', 'Discount (dưới 50%)', 'Tại đỉnh cao nhất', 'Bất kỳ đâu'],
      answer: 1, explain: 'Mua rẻ: vùng Discount dưới 50% của dealing range.' },
    { level: 1, q: 'Vùng OTE (Optimal Trade Entry) nằm trong khoảng nào của nhịp hồi?',
      options: ['0% – 23.6%', '38.2% – 50%', '62% – 79%', '100% – 127%'],
      answer: 2, explain: 'OTE theo ICT là 62% – 79%, sweet spot 70.5%.' },
    { level: 2, q: 'EUR/USD tăng từ 1.1000 lên 1.1100. Mức Equilibrium là bao nhiêu?',
      options: ['1.1025', '1.1050', '1.1070', '1.1100'],
      answer: 1, explain: '(1.1000 + 1.1100) / 2 = 1.1050.' },
    { level: 2, q: 'Cũng nhịp tăng 1.1000 → 1.1100, mức OTE 70.5% (để mua) xấp xỉ bao nhiêu?',
      options: ['1.1070', '1.1050', '1.1030', '1.1005'],
      answer: 2, explain: 'Trong uptrend, mức hồi tính từ đỉnh xuống: 1.1100 − 0.0100 × 0.705 ≈ 1.10295 ≈ 1.1030.' },
    { level: 2, q: 'Quan sát biểu đồ (xu hướng giảm). Điểm X nằm ở vùng nào và gợi ý hành động gì?',
      chart: {
        seed: 77, start: 114, height: 300,
        seq: [
          { to: 115, n: 2, mark: 'H' }, { to: 104, n: 7, mark: 'L' }, { to: 111.8, n: 6, mark: 'X' }, { to: 110, n: 2 }
        ],
        ann: [
          { type: 'fib', x1: 'H', x2: 'end', from: 'H.h', to: 'L.l', pd: true, levels: [0, 0.5, 1] },
          { type: 'point', at: 'X.h', text: 'X', color: 'navy' }
        ]
      },
      options: ['Discount – tìm lệnh mua', 'Premium – vùng ưu tiên tìm lệnh bán thuận xu hướng giảm', 'Equilibrium – chắc chắn đảo chiều', 'Không thuộc dealing range'],
      answer: 1, explain: 'X nằm trên mức 50% của nhịp giảm, tức vùng Premium. Trong xu hướng giảm, đây là vùng tìm điểm bán.' },
    { level: 3, q: 'Cách xác định dealing range chuẩn nhất là gì?',
      options: ['Đỉnh và đáy của toàn bộ biểu đồ', 'Từ swing low đến swing high của nhịp vừa tạo BOS gần nhất', 'Từ giá mở cửa đến giá hiện tại', 'Hai nến bất kỳ'],
      answer: 1, explain: 'Dealing range dùng nhịp có ý nghĩa cấu trúc, tức nhịp vừa tạo BOS gần nhất.' },
    { level: 3, q: 'Xu hướng tăng. Có Order Block ở mức hồi 30% (Premium) và FVG ở mức hồi 72%. Nên ưu tiên POI nào?',
      options: ['Order Block 30% vì gần giá hơn', 'FVG 72% vì nằm trong Discount và vùng OTE', 'Cả hai đều như nhau', 'Không chọn POI nào'],
      answer: 1, explain: 'POI ở Discount, trùng OTE có hợp lưu cao hơn và cho R:R tốt hơn. Mua ở Premium là mua đắt.' },
    { level: 3, q: 'Vàng tăng từ 2300 lên 2340. Bạn mua tại OTE 70.5%, SL 2298, TP tại đỉnh 2340. R:R xấp xỉ bao nhiêu?',
      options: ['1:1', '1:2', '1:3', '1:5'],
      answer: 1, explain: 'Entry ≈ 2340 − 40 × 0.705 = 2311.8. Rủi ro = 2311.8 − 2298 = 13.8; lợi nhuận = 2340 − 2311.8 = 28.2. R:R ≈ 1:2.' }
  ]
}

]);
