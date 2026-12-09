/* ==========================================================
   KHÓA HỌC ICT – SMC  |  Phần 3 (Chuyên sâu): Bài 11 – 13
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
window.TT_LESSONS['ict-smc'] = (window.TT_LESSONS['ict-smc'] || []).concat([

/* ======================================================
   BÀI 11 — INDUCEMENT, LIQUIDITY ENGINEERING & SMT
   ====================================================== */
{
  id: 'l11',
  level: 4,
  duration: '50 phút',
  title: 'Inducement, Liquidity Engineering & SMT Divergence',
  summary: 'Cách Smart Money "dựng" thanh khoản trước khi ra đòn: Inducement, đỉnh/đáy kỹ thuật giả, và phân kỳ SMT giữa các tài sản tương quan.',
  goals: 'Phân biệt POI thật với POI "mồi", biết chờ thanh khoản bị quét trước khi vào lệnh và dùng SMT để xác nhận điểm đảo chiều.',
  theory: `
    <h2>1. Thanh khoản không tự nhiên mà có</h2>
    <p>Ở các bài trước, ta coi thanh khoản (BSL/SSL) là thứ có sẵn trên biểu đồ. Ở cấp chuyên sâu, cần hiểu thêm: thị trường thường <b>chủ động tạo ra</b> thanh khoản trước khi chạy về POI thật. Quá trình này gọi là <b>Liquidity Engineering</b> (kỹ thuật dựng thanh khoản).</p>
    <div class="def"><b>Inducement (IDM)</b>: một đỉnh/đáy nhỏ, thường là đáy hồi đầu tiên ngay trước POI, "mời" trader vào lệnh sớm. Stop loss của họ trở thành nhiên liệu để giá chạm POI thật.</div>

    <h2>2. Các dạng thanh khoản được dựng sẵn</h2>
    <div class="table-wrap"><table>
      <tr><th>Dạng</th><th>Hình thái</th><th>Ai bị mắc bẫy</th></tr>
      <tr><td>Equal Highs / Equal Lows</td><td>2–3 đỉnh (đáy) gần bằng nhau</td><td>Người đặt stop ngay trên/dưới "hai đỉnh"</td></tr>
      <tr><td>Trendline liquidity</td><td>Đường xu hướng chạm ≥ 3 lần</td><td>Người mua theo trendline, stop dưới đường</td></tr>
      <tr><td>Inducement (IDM)</td><td>Đáy hồi nhỏ ngay trước OB/FVG</td><td>Người mua sớm ở POI "mồi"</td></tr>
      <tr><td>Compression (nén giá)</td><td>Chuỗi đáy cao dần, sát nhau</td><td>Người vào lệnh trong vùng nén</td></tr>
      <tr><td>Session high/low</td><td>Đỉnh/đáy phiên Á, ngày trước</td><td>Breakout trader đầu phiên London</td></tr>
    </table></div>

    <h2>3. POI thật và POI mồi</h2>
    <p>Khi có hai POI cùng hướng, POI <b>gần giá hơn và chưa có thanh khoản bị quét phía trước</b> thường là POI mồi. POI thật thường nằm <b>sau</b> một lớp thanh khoản (IDM, equal lows…). Quy tắc thực hành:</p>
    <ul class="checklist">
      <li>Chỉ coi POI là hợp lệ khi <b>IDM phía trước đã bị quét</b>.</li>
      <li>POI nằm sâu trong Discount (mua) / Premium (bán) ưu tiên hơn POI ở gần EQ.</li>
      <li>POI là nơi khởi phát displacement phá cấu trúc (OB/FVG gốc) mạnh hơn POI ở giữa nhịp.</li>
    </ul>

    <h2>4. SMT Divergence</h2>
    <div class="def"><b>SMT (Smart Money Technique) Divergence</b>: hai tài sản thường đi cùng chiều (EURUSD – GBPUSD, ES – NQ, DXY ngược EURUSD) <b>không cùng xác nhận</b> một đỉnh/đáy mới. Một bên quét thanh khoản, bên kia không làm được.</div>
    <ul>
      <li><b>Bullish SMT</b>: EURUSD tạo đáy thấp hơn (quét SSL) nhưng GBPUSD tạo đáy cao hơn → lực bán đang yếu, khả năng đảo chiều tăng.</li>
      <li><b>Bearish SMT</b>: ES tạo đỉnh cao hơn, NQ không vượt đỉnh cũ → lực mua yếu, khả năng đảo chiều giảm.</li>
    </ul>
    <div class="callout">
      <b class="c-title">SMT chỉ có giá trị tại POI</b>
      <p>SMT ở giữa vùng giá là nhiễu. Nó có giá trị khi xuất hiện <b>tại POI khung lớn</b>, ngay khi quét thanh khoản, trong killzone.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Thanh khoản thường được "dựng" trước: equal highs/lows, trendline, IDM, vùng nén.</li>
        <li>POI hợp lệ thường nằm sau một lớp thanh khoản đã bị quét.</li>
        <li>SMT = hai tài sản tương quan không cùng xác nhận đỉnh/đáy, dùng tại POI để xác nhận đảo chiều.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Quy trình giao dịch có Inducement</h2>
    <ol class="steps">
      <li><b>Khung H4</b>: xác định xu hướng và nhịp hiện tại; đánh dấu dải Premium/Discount.</li>
      <li><b>Liệt kê POI</b> trong Discount (cho lệnh mua): OB gốc, FVG gốc, Breaker.</li>
      <li><b>Tìm IDM</b>: đáy hồi đầu tiên phía trên POI. Đánh dấu nó là "chưa quét".</li>
      <li><b>Chờ</b>: giá quét IDM và chạm POI. Không đặt lệnh limit trước khi IDM bị quét.</li>
      <li><b>Xác nhận M5–M15</b>: MSS + displacement + FVG mới; nếu có cặp tương quan, kiểm tra SMT.</li>
      <li><b>Vào lệnh</b> ở FVG/OB khung nhỏ; SL dưới đáy vừa quét; TP1 tại đỉnh nhịp (BSL gần), TP2 tại thanh khoản khung lớn.</li>
    </ol>

    <h3>Bảng chấm điểm POI (dùng trước mỗi lệnh)</h3>
    <div class="table-wrap"><table>
      <tr><th>Tiêu chí</th><th>Điểm</th></tr>
      <tr><td>IDM phía trước đã bị quét</td><td>+2</td></tr>
      <tr><td>POI trong Discount/Premium sâu (dưới 0.62 / trên 0.62)</td><td>+1</td></tr>
      <tr><td>POI là nguồn gốc của displacement phá cấu trúc</td><td>+2</td></tr>
      <tr><td>Chạm POI trong killzone</td><td>+1</td></tr>
      <tr><td>SMT xác nhận tại POI</td><td>+1</td></tr>
      <tr><td>Có tin tức đỏ trong 30 phút tới</td><td>−2</td></tr>
    </table></div>
    <p>Gợi ý: chỉ giao dịch khi đạt <b>≥ 5 điểm</b>. 3–4 điểm: giảm nửa khối lượng. Dưới 3: bỏ qua.</p>

    <div class="callout warn">
      <b class="c-title">Lỗi thường gặp</b>
      <p>Vào lệnh ở POI đầu tiên chạm tới, đúng lúc thị trường đang "dựng" thanh khoản. Kết quả: dính SL, rồi nhìn giá chạy đúng hướng từ POI sâu hơn. Hãy hỏi: "<b>Ai đang bị mắc bẫy nếu mình vào lệnh ở đây?</b>"</p>
    </div>

    <h3>Tình huống mẫu</h3>
    <p>EURUSD H4 tăng, nhịp hồi về Discount. Có OB-1 ở 1.0860 (gần EQ) và OB-2 ở 1.0815 (OB gốc của BOS). Giữa hai OB có đáy hồi 1.0848 (IDM). Kế hoạch: <b>không</b> mua ở OB-1. Chờ quét 1.0848, chạm OB-2 trong London, M5 MSS → mua ở FVG M5, SL 1.0805, TP1 1.0900, TP2 1.0950.</p>
  `,
  examples: [
    {
      title: 'Inducement trước Order Block thật',
      desc: 'Đáy hồi nhỏ dụ người mua sớm, giá quét nó rồi mới chạm OB gốc và bật mạnh.',
      chart: {
        seed: 111, start: 100, height: 400,
        seq: [
          { to: 99, n: 2 }, { c: [99, 99.3, 97.9, 98.2], mark: 'OB' }, { big: 4.2, mark: 'D' }, { to: 106, n: 3, mark: 'H' },
          { to: 103.6, n: 3 }, { c: [103.6, 104.0, 103.1, 103.8], mark: 'IDM' }, { to: 104.6, n: 2 },
          { to: 101.5, n: 3 }, { c: [101.5, 101.6, 98.8, 99.6], mark: 'TAP' }, { big: 2.6 }, { to: 107.8, n: 5 }
        ],
        ann: [
          { type: 'zone', x1: 'OB', x2: 'end', y1: 97.9, y2: 99.3, color: 'green', label: 'OB gốc (POI thật)', labelPos: 'left', labelBelow: true },
          { type: 'line', x1: 'IDM', x2: 'TAP+1', y: 103.1, color: 'orange', label: 'IDM', labelPos: 'left' },
          { type: 'point', at: 'IDM.l', text: '', color: 'orange' },
          { type: 'box', x1: 'TAP', label: 'Quét IDM → chạm OB', color: 'blue', below: true },
          { type: 'trade', x1: 'TAP+1', x2: 'end', entry: 100.4, sl: 98.5, tp: 106.8 }
        ]
      },
      legend: [['green', 'POI thật'], ['orange', 'Inducement']],
      steps: [
        'Displacement từ OB gốc phá cấu trúc lên đỉnh H.',
        'Trong nhịp hồi, giá tạo đáy nhỏ <b>IDM</b>. Nhiều người mua ở đây, đặt stop ngay dưới.',
        'Giá quét IDM (lấy stop của người mua sớm) rồi lao vào OB gốc.',
        'Tại OB, giá đóng cửa hồi lên mạnh: tín hiệu POI thật phản ứng. Mua sau nến xác nhận, SL dưới OB, TP đỉnh H và xa hơn.'
      ]
    },
    {
      title: 'Equal Lows: thanh khoản được dựng sẵn',
      desc: 'Ba đáy bằng nhau tạo bể SSL, giá quét sạch rồi đảo chiều.',
      chart: {
        seed: 112, start: 104, height: 380,
        seq: [
          { to: 101, n: 3 }, { c: [101.2, 101.6, 100.0, 101.3], mark: 'E1' }, { to: 103, n: 3 },
          { c: [102.0, 102.2, 100.05, 101.4], mark: 'E2' }, { to: 102.6, n: 2 }, { c: [101.6, 101.8, 100.1, 101.0], mark: 'E3' },
          { c: [101.0, 101.2, 98.6, 100.9], mark: 'SW' }, { big: 2.2, mark: 'MSS' }, { to: 106, n: 4 }
        ],
        ann: [
          { type: 'line', x1: 'E1', x2: 'SW+1', y: 100.0, color: 'red', label: 'Equal Lows = SSL', labelPos: 'left', below: true },
          { type: 'box', x1: 'SW', label: 'Sweep', color: 'blue', below: true },
          { type: 'arrow', x1: 'MSS', y1: 101.5, x2: 'MSS+2', y2: 104.8, color: 'green', label: 'MSS', dy: 18 }
        ]
      },
      legend: [['red', 'Thanh khoản bên bán'], ['blue', 'Cú quét']],
      steps: [
        'Ba đáy gần như bằng nhau ở 100.0: trader nhìn thấy "hỗ trợ mạnh", đặt stop ngay dưới.',
        'Nến <b>Sweep</b> xuyên xuống 98.6 lấy toàn bộ stop, nhưng đóng cửa trở lại trên 100.',
        'Nến tiếp theo tăng mạnh phá đỉnh gần nhất (MSS): xác nhận đảo chiều.'
      ],
      note: '<p>Đáy càng "đẹp" và càng bằng nhau thì càng nhiều stop nằm dưới. Đó là mục tiêu, không phải hỗ trợ.</p>'
    },
    {
      title: 'Bullish SMT: hai cặp tiền không cùng xác nhận đáy',
      desc: 'Mô phỏng EURUSD (nến) và GBPUSD (đường) tại cùng một POI.',
      chart: {
        seed: 113, start: 105, height: 400,
        seq: [
          { to: 101.5, n: 4 }, { c: [101.5, 101.8, 100.2, 101.0], mark: 'L1' }, { to: 103.4, n: 4 },
          { to: 101.0, n: 3 }, { c: [101.0, 101.2, 99.3, 100.8], mark: 'L2' }, { big: 2.0 }, { to: 105.5, n: 4 }
        ],
        ann: [
          { type: 'seg', x1: 'L1', y1: 100.2, x2: 'L2', y2: 99.3, color: 'red', label: 'EURUSD: đáy thấp hơn', dy: 18 },
          { type: 'path', points: [['L1', 102.6], ['L1+2', 103.6], ['L1+4', 104.4], ['L2-1', 103.6], ['L2', 103.2], ['L2+2', 104.6], ['end', 106.2]], color: 'purple', dash: true },
          { type: 'seg', x1: 'L1', y1: 102.6, x2: 'L2', y2: 103.2, color: 'purple', label: 'GBPUSD: đáy cao hơn', dy: -10 },
          { type: 'box', x1: 'L2', label: 'SMT', color: 'green', below: true }
        ]
      },
      legend: [['red', 'Đáy EURUSD'], ['purple', 'GBPUSD (đường mô phỏng)']],
      steps: [
        'EURUSD tạo đáy L2 thấp hơn L1, quét SSL.',
        'Cùng thời điểm, GBPUSD lại tạo đáy <b>cao hơn</b>: phe bán không đủ lực đẩy cả hai cặp.',
        'Sự bất đồng này (SMT) tại POI là dấu hiệu dòng tiền lớn đang mua. Giá tăng mạnh sau đó.'
      ]
    }
  ],
  exercises: TT_MIX([
    { level: 2, q: 'Inducement (IDM) thường là gì?',
      options: ['Đỉnh cao nhất của xu hướng', 'Đáy/đỉnh hồi nhỏ ngay trước POI, dụ trader vào lệnh sớm', 'Một vùng FVG lớn', 'Giá mở cửa phiên New York'],
      answer: 1, explain: 'IDM là đáy (đỉnh) hồi nhỏ gần POI. Stop của người vào sớm là nhiên liệu cho giá chạm POI thật.' },
    { level: 2, q: 'Vì sao Equal Lows thường bị phá thay vì giữ vững?',
      options: ['Vì có ít người giao dịch ở đó', 'Vì nhiều stop loss của người mua tập trung ngay dưới, tạo bể thanh khoản hấp dẫn', 'Vì đường trung bình động cắt xuống', 'Vì đó luôn là vùng Premium'],
      answer: 1, explain: 'Đáy càng bằng nhau càng thu hút stop. Smart Money cần thanh khoản đó để khớp lệnh lớn.' },
    { level: 2, q: 'SMT Divergence so sánh điều gì?',
      options: ['Volume giữa hai phiên', 'Đỉnh/đáy của hai tài sản có tương quan', 'RSI và giá', 'Hai khung thời gian của cùng một cặp'],
      answer: 1, explain: 'SMT: hai tài sản tương quan, một bên tạo đỉnh/đáy mới, bên kia không xác nhận.' },
    { level: 2, q: 'Cặp nào thường dùng để kiểm tra SMT với EURUSD?',
      options: ['USDJPY tăng cùng chiều', 'GBPUSD (cùng chiều) hoặc DXY (ngược chiều)', 'Dầu WTI', 'Bitcoin'],
      answer: 1, explain: 'GBPUSD tương quan thuận, DXY tương quan nghịch với EURUSD.' },
    { level: 3, q: 'Có hai OB mua trong Discount: OB-1 gần giá, OB-2 sâu hơn và là gốc của BOS. Giữa chúng có một đáy hồi chưa bị quét. Ưu tiên nào hợp lý?',
      options: ['Mua ngay tại OB-1', 'Chờ đáy hồi (IDM) bị quét rồi xét mua tại OB-2', 'Bán vì giá đang hồi', 'Đặt lệnh mua ở cả hai với khối lượng gấp đôi'],
      answer: 1, explain: 'OB-1 nằm trước IDM chưa quét → dễ là POI mồi. OB-2 là gốc displacement và nằm sau IDM.' },
    { level: 3, q: 'Quan sát biểu đồ. Đường cam đánh dấu điều gì và giá đã làm gì với nó?',
      chart: {
        seed: 114, start: 100, height: 300,
        seq: [ { to: 99, n: 2 }, { c: [99, 99.2, 98.0, 98.3], mark: 'OB' }, { big: 4 }, { to: 105.5, n: 3 }, { to: 103.4, n: 3 }, { c: [103.4, 103.8, 102.9, 103.6], mark: 'I' }, { to: 104.2, n: 2 }, { to: 100.2, n: 4 }, { c: [100.2, 100.4, 98.4, 99.9], mark: 'T' }, { to: 105, n: 4 } ],
        ann: [ { type: 'line', x1: 'I', x2: 'T', y: 102.9, color: 'orange', label: '?', labelPos: 'left' }, { type: 'zone', x1: 'OB', x2: 'end', y1: 98.0, y2: 99.2, color: 'green' } ]
      },
      options: ['Kháng cự, giá bị chặn lại', 'Inducement, giá đã quét nó rồi chạm OB gốc và bật lên', 'Equal highs chưa bị chạm', 'FVG chưa lấp'],
      answer: 1, explain: 'Đáy hồi nhỏ trước OB là IDM. Giá xuyên qua nó (lấy stop) rồi chạm OB gốc và đảo chiều tăng.' },
    { level: 3, q: 'Theo bảng chấm điểm POI: IDM đã quét (+2), POI gốc của displacement (+2), chạm trong killzone (+1), nhưng có tin CPI trong 20 phút (−2). Tổng điểm và hành động?',
      options: ['5 điểm, vào lệnh đủ khối lượng', '3 điểm, giảm nửa khối lượng hoặc chờ tin qua', '7 điểm, gấp đôi khối lượng', '1 điểm, bán ngược lại'],
      answer: 1, explain: '2 + 2 + 1 − 2 = 3 điểm: chỉ được giảm khối lượng, hoặc tốt hơn là chờ tin ra rồi đánh giá lại.' },
    { level: 3, q: 'ES tạo đỉnh cao hơn đỉnh hôm qua, NQ thì không. Cả hai đang ở vùng Premium của khung H4 trong phiên NY AM. Diễn giải hợp lý?',
      options: ['Bullish SMT, mua mạnh', 'Bearish SMT tại POI, ưu tiên tìm MSS giảm để bán', 'Không có ý nghĩa vì khác sàn', 'Chỉ mua NQ vì yếu hơn'],
      answer: 1, explain: 'Một chỉ số quét BSL, chỉ số kia không xác nhận = Bearish SMT. Kết hợp Premium + killzone → tìm setup bán.' },
    { level: 3, q: 'Trendline tăng đã được chạm 4 lần, mỗi lần đều bật lên. Theo tư duy thanh khoản, điều gì có khả năng xảy ra?',
      options: ['Trendline càng chạm nhiều càng không thể phá', 'Dưới trendline tích tụ nhiều stop, có thể bị quét trước khi giá tăng tiếp hoặc đảo chiều', 'Giá sẽ đi ngang mãi', 'Phải mua ngay lần chạm thứ 5'],
      answer: 1, explain: 'Trendline liquidity: stop của người mua theo trendline tích tụ phía dưới, là mục tiêu cho cú quét.' },
    { level: 4, q: 'H4 xu hướng giảm. Giá hồi lên Premium, có FVG-1 tại 0.55 và OB gốc tại 0.75 (tính theo nhịp giảm). Giữa chúng có equal highs. M15 tại FVG-1 vừa có MSS giảm nhỏ. Quyết định tốt nhất?',
      options: ['Bán ngay tại FVG-1 với đủ khối lượng', 'Ưu tiên chờ equal highs bị quét rồi bán từ OB 0.75; FVG-1 chỉ là cảnh báo sớm', 'Mua vì vừa có MSS', 'Bỏ hẳn cặp này'],
      answer: 1, explain: 'Equal highs phía trên chưa bị quét → FVG-1 dễ là POI mồi. POI thật là OB gốc ở Premium sâu, nằm sau lớp thanh khoản.' },
    { level: 4, q: 'Lệnh mua của bạn tại POI dính SL đúng 2 pip dưới đáy, rồi giá bật mạnh. Xem lại thấy SL đặt ngay dưới equal lows. Bài học đúng nhất?',
      options: ['Lần sau không dùng SL', 'Không đặt SL tại chỗ thanh khoản hiển nhiên; chờ cú quét xảy ra trước, rồi vào lệnh với SL dưới đáy quét', 'Nới SL gấp 5 lần', 'Thị trường bị thao túng, không nên giao dịch'],
      answer: 1, explain: 'SL nằm đúng bể thanh khoản là SL của "đám đông". Vào sau cú quét giúp SL nằm ở nơi đã được làm sạch.' },
    { level: 4, q: 'Bullish SMT xuất hiện giữa vùng giá (gần EQ), ngoài killzone, không có POI nào gần. Nên xử lý thế nào?',
      options: ['Vào lệnh mua vì SMT là tín hiệu mạnh', 'Bỏ qua: SMT chỉ có giá trị khi trùng POI khung lớn, cú quét thanh khoản và thời điểm phù hợp', 'Bán vì SMT ngoài killzone đảo ngược ý nghĩa', 'Tăng khối lượng gấp đôi'],
      answer: 1, explain: 'SMT là công cụ xác nhận. Không có POI + thời điểm, nó chỉ là nhiễu tương quan.' }
  ])
},

/* ======================================================
   BÀI 12 — SILVER BULLET, TURTLE SOUP & MÔ HÌNH THEO PHIÊN
   ====================================================== */
{
  id: 'l12',
  level: 4,
  duration: '55 phút',
  title: 'Silver Bullet, Turtle Soup & các mô hình theo phiên',
  summary: 'Ba mô hình vào lệnh theo thời gian của ICT: Silver Bullet (khung giờ 1 tiếng), Turtle Soup (bẫy breakout) và London/NY Reversal, kèm quy tắc chọn mục tiêu.',
  goals: 'Thực hiện một mô hình cụ thể từ đầu đến cuối: biết khung giờ, điều kiện, điểm vào, SL, TP và khi nào bỏ lệnh.',
  theory: `
    <h2>1. Thời gian là một yếu tố của setup</h2>
    <p>ICT nhấn mạnh: <b>giá + thời gian</b>. Cùng một FVG, nếu bị chạm trong khung giờ có thanh khoản lớn thì xác suất phản ứng cao hơn nhiều. Các mô hình dưới đây đều gắn với một <b>cửa sổ thời gian cố định</b> (giờ New York, EST).</p>

    <h2>2. Silver Bullet</h2>
    <div class="table-wrap"><table>
      <tr><th>Cửa sổ</th><th>Giờ NY</th><th>Giờ Việt Nam (mùa hè / mùa đông)</th></tr>
      <tr><td>London Open SB</td><td>03:00 – 04:00</td><td>14:00 – 15:00 / 15:00 – 16:00</td></tr>
      <tr><td>NY AM SB</td><td>10:00 – 11:00</td><td>21:00 – 22:00 / 22:00 – 23:00</td></tr>
      <tr><td>NY PM SB</td><td>14:00 – 15:00</td><td>01:00 – 02:00 / 02:00 – 03:00</td></tr>
    </table></div>
    <ol class="steps">
      <li>Xác định <b>mục tiêu thanh khoản</b> (draw on liquidity) trước giờ mở cửa sổ: đỉnh/đáy phiên trước, equal highs/lows.</li>
      <li>Trong cửa sổ, chờ giá <b>quét thanh khoản phía đối diện</b>, rồi displacement về phía mục tiêu.</li>
      <li>Displacement để lại <b>FVG đầu tiên</b> (M1–M5). Vào lệnh khi giá quay lại FVG đó.</li>
      <li>SL: sau đỉnh/đáy vừa quét. TP: mục tiêu thanh khoản đã chọn. Yêu cầu tối thiểu ~10–15 pip (FX) hoặc 5–10 điểm (NQ) tới mục tiêu.</li>
    </ol>

    <h2>3. Turtle Soup</h2>
    <div class="def"><b>Turtle Soup</b>: giá phá đỉnh/đáy cũ dễ thấy (ví dụ đáy 20 nến), kích hoạt lệnh breakout và stop, rồi <b>nhanh chóng quay lại bên trong</b> vùng cũ. Người breakout bị kẹt và phải thoát, đẩy giá theo hướng ngược lại.</div>
    <ul class="checklist">
      <li>Mức bị phá phải là mức "ai cũng thấy": đáy ngày trước, đáy tuần, equal lows.</li>
      <li>Cú phá <b>không có follow-through</b>: nến đóng cửa trở lại trong vùng.</li>
      <li>Xác nhận bằng MSS khung nhỏ theo hướng ngược lại.</li>
    </ul>

    <h2>4. London Reversal & NY Reversal</h2>
    <p>Phiên London thường tạo đỉnh hoặc đáy của ngày bằng cách quét high/low phiên Á (Judas Swing). Phiên New York có thể <b>tiếp diễn</b> hướng London, hoặc <b>đảo chiều</b> sau khi chạm mục tiêu khung lớn. Dấu hiệu NY Reversal: London đã chạm POI H4/Daily, NY mở cửa quét thêm một chút rồi MSS ngược lại.</p>

    <div class="callout warn">
      <b class="c-title">Cửa sổ thời gian không phải tín hiệu</b>
      <p>Đến giờ Silver Bullet mà không có cú quét + displacement thì <b>không có lệnh</b>. Thời gian chỉ là bộ lọc, không phải lý do vào lệnh.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Silver Bullet: cửa sổ 1 tiếng, quét → displacement → FVG đầu tiên → mục tiêu thanh khoản.</li>
        <li>Turtle Soup: phá mức dễ thấy rồi quay lại nhanh, bẫy người breakout.</li>
        <li>London thường tạo đỉnh/đáy ngày; NY tiếp diễn hoặc đảo chiều tùy mục tiêu khung lớn đã đạt chưa.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Kế hoạch một phiên NY AM Silver Bullet</h2>
    <ol class="steps">
      <li><b>Trước 20:30 (giờ VN, mùa hè)</b>: xem Daily/H4 để có bias. Đánh dấu high/low phiên Á, London, ngày trước, các equal highs/lows.</li>
      <li><b>Chọn mục tiêu</b>: thanh khoản theo hướng bias gần nhất chưa bị lấy. Ghi rõ: "Mục tiêu: PDH 1.0920".</li>
      <li><b>21:00 – 22:00</b>: chỉ quan sát M1–M5. Chờ một cú quét ngược bias (ví dụ quét low London) rồi displacement theo bias.</li>
      <li><b>Vào lệnh</b> ở FVG đầu tiên sau displacement. Nếu FVG không được chạm lại trong cửa sổ, <b>bỏ</b>.</li>
      <li><b>Quản lý</b>: dời SL về hòa vốn khi giá đạt 1R hoặc phá đỉnh nội bộ gần nhất. Chốt toàn bộ ở mục tiêu thanh khoản.</li>
      <li><b>Sau 22:00</b>: không tìm thêm setup SB; ghi nhật ký.</li>
    </ol>

    <h3>Bảng điều kiện bỏ lệnh</h3>
    <div class="table-wrap"><table>
      <tr><th>Tình huống</th><th>Hành động</th></tr>
      <tr><td>Mục tiêu đã bị lấy trước cửa sổ</td><td>Không giao dịch SB hôm đó</td></tr>
      <tr><td>Khoảng cách tới mục tiêu nhỏ hơn 2 lần rủi ro</td><td>Bỏ qua</td></tr>
      <tr><td>Displacement yếu, không để lại FVG rõ</td><td>Bỏ qua</td></tr>
      <tr><td>Tin tức đỏ trong cửa sổ (CPI, NFP, FOMC)</td><td>Đứng ngoài hoặc chỉ giao dịch sau tin 15 phút</td></tr>
      <tr><td>Đã thua 1 lệnh SB trong ngày</td><td>Dừng, không "gỡ"</td></tr>
    </table></div>

    <h3>Turtle Soup: checklist nhanh</h3>
    <ul class="checklist">
      <li>Mức bị phá là PDH/PDL, đỉnh/đáy tuần, hoặc equal highs/lows rõ ràng.</li>
      <li>Phá ra tối đa vài nến rồi đóng cửa trở lại bên trong.</li>
      <li>Có MSS ngược chiều + FVG trên M5.</li>
      <li>Mục tiêu: phía bên kia của vùng giá (thanh khoản đối diện).</li>
    </ul>
  `,
  examples: [
    {
      title: 'NY AM Silver Bullet: quét đáy → FVG → mục tiêu đỉnh',
      desc: 'Mô phỏng M5 trong cửa sổ 10:00 – 11:00 NY, bias tăng, mục tiêu là đỉnh London.',
      chart: {
        seed: 121, start: 102, height: 400,
        seq: [
          { to: 104.5, n: 4, mark: 'LH' }, { to: 102.4, n: 4 }, { c: [102.4, 102.7, 101.6, 102.5], mark: 'LL' }, { to: 103.2, n: 2, mark: 'SB0' },
          { to: 102.2, n: 2 }, { c: [102.2, 102.3, 101.1, 101.9], mark: 'SW' }, { c: [101.9, 103.3, 101.8, 103.2], mark: 'F1' }, { c: [103.2, 104.0, 102.8, 103.9], mark: 'F2' },
          { c: [103.9, 104.1, 103.4, 103.6] }, { to: 102.9, n: 2, mark: 'RT' }, { to: 104.9, n: 4, mark: 'TG' }, { to: 104.6, n: 2 }
        ],
        ann: [
          { type: 'vband', x1: 'SB0', x2: 'TG', color: 'blue', label: 'Cửa sổ 10:00 – 11:00' },
          { type: 'line', x1: 'LH', x2: 'end', y: 104.62, color: 'green', label: 'Đỉnh London (mục tiêu)', labelPos: 'left' },
          { type: 'line', x1: 'LL', x2: 'SW+1', y: 101.6, color: 'red', label: 'Đáy London', labelPos: 'left', below: true },
          { type: 'zone', x1: 'F1', x2: 'RT+1', y1: 102.3, y2: 102.8, color: 'purple', label: 'FVG đầu tiên', labelPos: 'right', labelBelow: true },
          { type: 'trade', x1: 'RT', x2: 'end', entry: 102.75, sl: 101.0, tp: 104.6 }
        ]
      },
      legend: [['green', 'Mục tiêu thanh khoản'], ['purple', 'FVG vào lệnh']],
      steps: [
        'Trước cửa sổ: bias tăng, mục tiêu là đỉnh London chưa bị lấy.',
        'Trong cửa sổ, giá quét đáy London (SW): lấy SSL ngược bias.',
        'Displacement tăng hai nến để lại FVG. Giá quay lại FVG → vào lệnh mua.',
        'SL dưới đáy quét, TP tại đỉnh London. Lệnh hoàn tất trong chưa đầy một giờ.'
      ]
    },
    {
      title: 'Turtle Soup tại đáy ngày trước (PDL)',
      desc: 'Phá PDL kích hoạt lệnh bán breakout rồi quay lại ngay.',
      chart: {
        seed: 122, start: 106, height: 380,
        seq: [
          { to: 103, n: 4 }, { c: [103, 103.4, 101.0, 101.6], mark: 'PDL' }, { to: 104.5, n: 4 }, { to: 102, n: 4 },
          { c: [102, 102.2, 100.1, 100.4], mark: 'BRK' }, { c: [100.4, 101.9, 100.2, 101.8], mark: 'BACK' }, { big: 1.8, mark: 'MSS' }, { to: 105.6, n: 4 }
        ],
        ann: [
          { type: 'line', x1: 'PDL', x2: 'end', y: 101.0, color: 'red', label: 'PDL', labelPos: 'left', below: true },
          { type: 'box', x1: 'BRK', x2: 'BACK', label: 'Phá rồi quay lại', color: 'orange', below: true },
          { type: 'trade', x1: 'MSS', x2: 'end', entry: 102.0, sl: 99.9, tp: 104.5 }
        ]
      },
      legend: [['red', 'Đáy ngày trước'], ['orange', 'Bẫy breakout']],
      steps: [
        'PDL là mức ai cũng thấy. Người bán breakout chờ phá để bán, người mua đặt stop dưới đó.',
        'Nến BRK đóng dưới PDL: lệnh bán breakout được kích hoạt.',
        'Nến BACK đóng cửa trở lại trên PDL: người bán breakout bị kẹt.',
        'MSS tăng xác nhận. Mua khi giá hồi về, SL dưới đáy phá, TP tại đỉnh vùng.'
      ]
    },
    {
      title: 'London tạo đáy ngày, NY tiếp diễn',
      desc: 'Judas Swing ở London quét low phiên Á, NY tiếp tục tăng về PDH.',
      chart: {
        seed: 123, start: 101, height: 400,
        seq: [
          { to: 101.8, n: 3, mark: 'AS' }, { to: 101.0, n: 2 }, { to: 101.7, n: 2, mark: 'AE' },
          { c: [101.7, 101.8, 100.0, 100.3], mark: 'J' }, { big: 1.5 }, { to: 103.3, n: 4, mark: 'LE' }, { to: 102.6, n: 2, mark: 'NY' }, { to: 105.3, n: 5, mark: 'T' }
        ],
        ann: [
          { type: 'zone', x1: 'AS', x2: 'AE', y1: 100.8, y2: 102.0, color: 'gray', label: 'Phiên Á', labelPos: 'left', labelBelow: true },
          { type: 'box', x1: 'J', label: 'Judas (London)', color: 'red', below: true },
          { type: 'line', x1: 0, x2: 'end', y: 105.0, color: 'green', label: 'PDH', labelPos: 'left' },
          { type: 'box', x1: 'NY', label: 'NY mở cửa', color: 'blue', below: true }
        ]
      },
      legend: [['gray', 'Biên phiên Á'], ['green', 'Mục tiêu ngày']],
      steps: [
        'Phiên Á đi ngang hẹp, tạo high/low rõ ràng.',
        'London mở cửa, đạp xuống quét low phiên Á (Judas Swing) rồi đảo chiều: thường là đáy của ngày.',
        'NY mở cửa chỉ hồi nhẹ rồi tiếp diễn tăng về PDH, vì mục tiêu khung lớn chưa đạt.'
      ]
    }
  ],
  exercises: TT_MIX([
    { level: 2, q: 'Cửa sổ NY AM Silver Bullet là khung giờ nào (giờ New York)?',
      options: ['08:30 – 09:30', '10:00 – 11:00', '14:00 – 15:00', '03:00 – 04:00'],
      answer: 1, explain: 'NY AM SB: 10:00 – 11:00 EST. London SB 03:00 – 04:00, NY PM SB 14:00 – 15:00.' },
    { level: 2, q: 'Trong Silver Bullet, vào lệnh ở đâu?',
      options: ['Ngay khi cửa sổ mở', 'FVG đầu tiên tạo bởi displacement sau cú quét', 'Đỉnh cao nhất của phiên Á', 'Đường MA 200'],
      answer: 1, explain: 'Điểm vào chuẩn là FVG đầu tiên xuất hiện sau cú quét và displacement trong cửa sổ.' },
    { level: 2, q: 'Turtle Soup là bẫy dành cho ai?',
      options: ['Người giữ lệnh dài hạn', 'Người giao dịch breakout tại mức dễ thấy', 'Người không giao dịch', 'Ngân hàng trung ương'],
      answer: 1, explain: 'Người vào lệnh breakout tại mức hiển nhiên bị kẹt khi giá quay lại bên trong.' },
    { level: 2, q: 'Đặc điểm quan trọng nhất phân biệt Turtle Soup với breakout thật?',
      options: ['Volume thấp', 'Giá đóng cửa trở lại bên trong vùng, không có follow-through', 'Nến có thân rất dài', 'Xảy ra vào cuối tuần'],
      answer: 1, explain: 'Breakout thật có nến đóng cửa ngoài vùng và tiếp diễn. Turtle Soup quay lại ngay.' },
    { level: 3, q: 'Đến 10:00 NY, giá đã chạm mục tiêu PDH từ lúc 09:40. Có nên tìm lệnh mua Silver Bullet về PDH?',
      options: ['Có, vì đang trong cửa sổ', 'Không, mục tiêu đã bị lấy trước cửa sổ', 'Có, với khối lượng gấp đôi', 'Chỉ mua nếu RSI quá bán'],
      answer: 1, explain: 'Draw on liquidity đã đạt. Không còn mục tiêu cho lệnh mua. Có thể xét kịch bản đảo chiều, nhưng không phải SB mua.' },
    { level: 3, q: 'Silver Bullet mua: entry 1.0850, SL 1.0838, mục tiêu thanh khoản 1.0862. Nên làm gì?',
      options: ['Vào lệnh, R:R 1:1 là đủ', 'Bỏ qua: khoảng cách tới mục tiêu chỉ bằng 1R, dưới tiêu chuẩn 2R', 'Dời TP lên 1.0900 cho đẹp', 'Bỏ SL'],
      answer: 1, explain: 'Rủi ro 12 pip, lợi nhuận 12 pip = 1R. Không đạt chuẩn tối thiểu 2R; không được tự đẩy TP vượt mục tiêu thanh khoản.' },
    { level: 3, q: 'Quan sát biểu đồ. Giá vừa làm gì tại đường đỏ?',
      chart: {
        seed: 124, start: 104, height: 290,
        seq: [ { to: 101.5, n: 4 }, { c: [101.5, 101.9, 100.5, 101.2], mark: 'L' }, { to: 103.5, n: 4 }, { to: 101.6, n: 3 }, { c: [101.6, 101.7, 99.6, 100.0], mark: 'B' }, { c: [100.0, 101.6, 99.9, 101.5] }, { big: 1.6 }, { to: 104, n: 3 } ],
        ann: [ { type: 'line', x1: 'L', x2: 'end', y: 100.5, color: 'red', label: 'Đáy cũ', labelPos: 'left', below: true } ]
      },
      options: ['Breakout giảm thật, nên bán', 'Turtle Soup: phá đáy cũ rồi quay lại nhanh, ưu tiên mua sau MSS', 'Đi ngang, không có thông tin', 'Gap cuối tuần'],
      answer: 1, explain: 'Một nến phá đáy cũ, nến sau đóng cửa trở lại trên mức đó và giá tăng mạnh: Turtle Soup điển hình.' },
    { level: 3, q: 'London đã quét low phiên Á và tăng mạnh. Daily bias tăng, PDH còn cách 40 pip, chưa bị lấy. NY mở cửa hồi về FVG H1 của London. Kịch bản ưu tiên?',
      options: ['NY Reversal giảm', 'NY tiếp diễn tăng: tìm mua tại FVG, mục tiêu PDH', 'Đứng ngoài cả ngày', 'Bán vì giá đã tăng nhiều'],
      answer: 1, explain: 'Mục tiêu khung lớn (PDH) chưa đạt, bias tăng → NY nhiều khả năng tiếp diễn hướng London.' },
    { level: 3, q: 'Đổi giờ NY sang giờ Việt Nam vào mùa đông (NY = UTC−5, VN = UTC+7). Cửa sổ NY PM SB 14:00 – 15:00 NY tương ứng?',
      options: ['01:00 – 02:00', '02:00 – 03:00', '21:00 – 22:00', '03:00 – 04:00'],
      answer: 1, explain: 'Chênh lệch 12 giờ vào mùa đông: 14:00 NY = 02:00 VN hôm sau.' },
    { level: 4, q: 'London đã chạm OB Daily và tạo MSS giảm trên M15. NY mở cửa, giá quét đỉnh London thêm 5 pip rồi displacement giảm để lại FVG. Kịch bản và điểm vào?',
      options: ['NY tiếp diễn tăng, mua ở FVG', 'NY Reversal: bán khi giá hồi lên FVG, SL trên đỉnh vừa quét', 'Không giao dịch vì có hai tín hiệu ngược nhau', 'Mua vì vừa phá đỉnh London'],
      answer: 1, explain: 'POI khung lớn đã chạm + quét BSL đỉnh London + displacement giảm = NY Reversal. Bán tại FVG, SL trên đỉnh quét.' },
    { level: 4, q: 'Bạn thua 1 lệnh London SB. Tới NY AM SB có setup đạt chuẩn. Quy tắc cá nhân: tối đa 2 lệnh/ngày, dừng khi lỗ 1.5R. Lệnh NY rủi ro 1R. Có được vào?',
      options: ['Không bao giờ được vào sau khi thua', 'Được: tổng lỗ tối đa nếu thua là 2R, vượt giới hạn 1.5R nên phải giảm rủi ro lệnh này còn 0.5R', 'Được, rủi ro 2R để gỡ', 'Được, không cần SL'],
      answer: 1, explain: 'Đã lỗ 1R; giới hạn ngày 1.5R → lệnh tiếp chỉ được rủi ro tối đa 0.5R. Quy tắc quản trị rủi ro quan trọng hơn setup.' },
    { level: 4, q: 'Một tuần backtest Silver Bullet: 5 lệnh, thắng 2 (mỗi lệnh +2.5R), thua 3 (−1R). Kỳ vọng mỗi lệnh?',
      options: ['−0.2R', '+0.4R', '+1R', '+2.5R'],
      answer: 1, explain: '(2 × 2.5 − 3 × 1) / 5 = (5 − 3) / 5 = +0.4R mỗi lệnh. Tỉ lệ thắng 40% vẫn có lãi nhờ R:R cao.' }
  ])
},

/* ======================================================
   BÀI 13 — NHẬT KÝ, BACKTEST & PLAYBOOK CÁ NHÂN
   ====================================================== */
{
  id: 'l13',
  level: 4,
  duration: '45 phút',
  title: 'Backtest, nhật ký giao dịch & xây dựng Playbook cá nhân',
  summary: 'Biến kiến thức ICT thành một hệ thống có số liệu: cách backtest đúng, các chỉ số cần đo (win rate, R kỳ vọng, drawdown) và cách viết playbook một trang.',
  goals: 'Tự đo được kỳ vọng của mô hình mình chọn, biết khi nào mô hình còn hiệu quả, và có một playbook rõ ràng để làm theo mỗi ngày.',
  theory: `
    <h2>1. Vì sao cần số liệu</h2>
    <p>ICT có rất nhiều khái niệm. Nếu dùng tất cả, trader sẽ luôn tìm được lý do vào lệnh ở bất kỳ đâu. Giải pháp: <b>chọn một mô hình</b>, quy định nó thành luật, rồi đo hiệu quả bằng số liệu.</p>

    <h2>2. Các chỉ số cốt lõi</h2>
    <div class="table-wrap"><table>
      <tr><th>Chỉ số</th><th>Công thức</th><th>Ý nghĩa</th></tr>
      <tr><td>Win rate (W)</td><td>Số lệnh thắng / tổng lệnh</td><td>Tần suất thắng</td></tr>
      <tr><td>R trung bình khi thắng</td><td>Tổng R thắng / số lệnh thắng</td><td>Độ lớn lợi nhuận</td></tr>
      <tr><td>Kỳ vọng (Expectancy)</td><td>W × R thắng − (1 − W) × R thua</td><td>Lãi trung bình mỗi lệnh, tính bằng R</td></tr>
      <tr><td>Profit factor</td><td>Tổng lãi / tổng lỗ</td><td>&gt; 1.5 là tốt</td></tr>
      <tr><td>Max drawdown</td><td>Mức sụt giảm lớn nhất từ đỉnh tài khoản</td><td>Chịu đựng tâm lý và vốn</td></tr>
      <tr><td>Chuỗi thua dài nhất</td><td>Số lệnh thua liên tiếp tối đa</td><td>Chuẩn bị tâm lý</td></tr>
    </table></div>
    <div class="def"><b>Ví dụ</b>: W = 45%, R thắng trung bình = 2.4, R thua = 1. Kỳ vọng = 0.45 × 2.4 − 0.55 × 1 = <b>+0.53R/lệnh</b>. 100 lệnh với rủi ro 1% → kỳ vọng khoảng +53% (chưa tính phí, trượt giá).</div>

    <h2>3. Backtest đúng cách</h2>
    <ul class="checklist">
      <li><b>Luật trước, dữ liệu sau</b>: viết luật đầy đủ rồi mới chạy. Không sửa luật giữa chừng cho đẹp số.</li>
      <li><b>Che phần tương lai</b>: dùng chế độ replay, chỉ thấy nến đã đóng.</li>
      <li><b>Đủ mẫu</b>: tối thiểu 50–100 lệnh, trải qua nhiều điều kiện thị trường (xu hướng, đi ngang, tin lớn).</li>
      <li><b>Ghi cả lệnh bỏ qua</b>: setup đạt chuẩn nhưng bạn không vào cũng phải ghi, để đo kỷ luật.</li>
      <li><b>Tính chi phí</b>: spread, phí, trượt giá. Lệnh mục tiêu nhỏ bị chi phí ăn mòn mạnh.</li>
    </ul>

    <h2>4. Playbook một trang</h2>
    <p>Playbook là tài liệu ngắn mô tả <b>đúng một mô hình</b>: điều kiện bối cảnh, thời gian, POI, xác nhận, điểm vào, SL, TP, quản lý lệnh, điều kiện không giao dịch, kèm 3–5 ảnh chụp mẫu đẹp nhất. Mỗi buổi giao dịch, bạn chỉ hỏi: "<b>Có đúng playbook không?</b>"</p>

    <div class="callout warn">
      <b class="c-title">Ảo tưởng backtest</b>
      <p>Backtest bằng mắt trên biểu đồ đã chạy xong thường cho kết quả đẹp hơn thực tế 20–40% vì ta "thấy" setup sau khi biết kết quả. Hãy luôn kiểm chứng thêm bằng forward test với khối lượng nhỏ.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Chọn một mô hình, viết luật rõ ràng, đo bằng R.</li>
        <li>Kỳ vọng = W × R thắng − (1 − W) × R thua. Dương mới có lợi thế.</li>
        <li>Backtest đủ mẫu, che tương lai, tính chi phí; sau đó forward test.</li>
        <li>Playbook một trang là "luật chơi" cho mỗi phiên.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Mẫu nhật ký giao dịch</h2>
    <div class="table-wrap"><table>
      <tr><th>Trường</th><th>Ví dụ</th></tr>
      <tr><td>Ngày, phiên</td><td>12/03, NY AM</td></tr>
      <tr><td>Mô hình</td><td>Silver Bullet mua</td></tr>
      <tr><td>Bias Daily/H4</td><td>Tăng, giá trong Discount H4</td></tr>
      <tr><td>Mục tiêu thanh khoản</td><td>PDH 1.0920</td></tr>
      <tr><td>POI & xác nhận</td><td>Quét low London → MSS M5 → FVG</td></tr>
      <tr><td>Entry / SL / TP</td><td>1.0872 / 1.0858 / 1.0918</td></tr>
      <tr><td>Kết quả (R)</td><td>+3.3R</td></tr>
      <tr><td>Điểm chấm theo playbook (0–10)</td><td>9</td></tr>
      <tr><td>Cảm xúc trước/trong lệnh</td><td>Bình tĩnh, muốn chốt sớm ở 1R</td></tr>
      <tr><td>Bài học</td><td>Giữ lệnh đúng kế hoạch, không chốt sớm</td></tr>
    </table></div>

    <h2>Quy trình 4 tuần</h2>
    <ol class="steps">
      <li><b>Tuần 1</b>: viết playbook, backtest 50 lệnh trên 3 tháng dữ liệu gần nhất.</li>
      <li><b>Tuần 2</b>: backtest thêm 50 lệnh ở giai đoạn thị trường khác (ví dụ đi ngang). So sánh hai nhóm.</li>
      <li><b>Tuần 3</b>: forward test trên tài khoản demo hoặc rủi ro 0.25%.</li>
      <li><b>Tuần 4</b>: tổng kết. Nếu kỳ vọng forward &gt; 0 và gần với backtest → tăng dần rủi ro lên 0.5–1%.</li>
    </ol>

    <h3>Khi nào mô hình "hỏng"?</h3>
    <ul class="checklist">
      <li>Chuỗi thua vượt quá 1.5 lần chuỗi thua dài nhất trong backtest.</li>
      <li>Drawdown vượt 1.5 lần max drawdown của backtest.</li>
      <li>Kỳ vọng 30 lệnh gần nhất âm rõ rệt trong khi bạn tuân thủ đúng luật.</li>
    </ul>
    <p>Khi xảy ra: giảm rủi ro một nửa, xem lại điều kiện thị trường, không vội đổi mô hình.</p>

    <div class="callout tip">
      <b class="c-title">Đo kỷ luật, không chỉ đo lợi nhuận</b>
      <p>Thêm cột "Đúng playbook? (Có/Không)". Nếu các lệnh "Không" chiếm phần lớn khoản lỗ, vấn đề là kỷ luật chứ không phải mô hình.</p>
    </div>
  `,
  examples: [
    {
      title: 'Đường cong vốn của mô hình có kỳ vọng dương',
      desc: 'Mô phỏng 40 lệnh với win rate 45%, R thắng trung bình 2.4. Mỗi nến là vốn sau một nhóm lệnh.',
      chart: {
        seed: 131, start: 100, height: 360,
        seq: [ { to: 103, n: 5 }, { to: 101, n: 3, mark: 'DD1' }, { to: 106, n: 5 }, { to: 102.5, n: 5, mark: 'DD2' }, { to: 109, n: 6 }, { to: 107.5, n: 3 }, { to: 112, n: 5, mark: 'E' } ],
        ann: [
          { type: 'line', x1: 0, x2: 'end', y: 100, color: 'gray', label: 'Vốn ban đầu', labelPos: 'left', below: true },
          { type: 'box', x1: 'DD2-4', x2: 'DD2', label: 'Drawdown lớn nhất', color: 'red', below: true },
          { type: 'label', x: 'E', y: 113.2, text: '+12% sau 40 lệnh', color: 'green', anchor: 'end' }
        ]
      },
      legend: [['red', 'Giai đoạn sụt giảm'], ['gray', 'Mốc vốn']],
      steps: [
        'Đường vốn đi lên nhưng không thẳng: có những chuỗi thua kéo vốn xuống.',
        'Drawdown lớn nhất là thước đo bạn cần chịu đựng được khi giao dịch thật.',
        'Nếu bạn bỏ mô hình ngay giữa drawdown, bạn sẽ không bao giờ nhận được phần lợi nhuận phía sau.'
      ],
      note: '<p>Biểu đồ dùng nến để mô phỏng biến động vốn theo nhóm lệnh, không phải giá thị trường.</p>'
    },
    {
      title: 'Ảnh mẫu playbook: setup đạt chuẩn 10/10',
      desc: 'Một lệnh chuẩn để dán vào playbook: bias, quét, MSS, FVG, mục tiêu.',
      chart: {
        seed: 132, start: 104, height: 400,
        seq: [
          { to: 106.5, n: 4, mark: 'TH' }, { to: 103, n: 5 }, { c: [103, 103.2, 101.6, 101.9], mark: 'SW' }, { c: [101.9, 103.6, 101.8, 103.5], mark: 'D1' },
          { c: [103.5, 104.4, 103.3, 104.2], mark: 'D2' }, { to: 103.4, n: 2, mark: 'RT' }, { to: 106.8, n: 5 }
        ],
        ann: [
          { type: 'line', x1: 'TH', x2: 'end', y: 106.6, color: 'green', label: '① Mục tiêu BSL', labelPos: 'left' },
          { type: 'point', at: 'SW.l', text: '② Quét SSL', color: 'red' },
          { type: 'zone', x1: 'D1', x2: 'RT+1', y1: 103.2, y2: 103.6, color: 'purple', label: '③ FVG', labelPos: 'right', labelBelow: true },
          { type: 'trade', x1: 'RT', x2: 'end', entry: 103.55, sl: 101.4, tp: 106.6 }
        ]
      },
      legend: [['green', 'Mục tiêu'], ['purple', 'Điểm vào']],
      steps: [
        '① Trước phiên: xác định mục tiêu thanh khoản rõ ràng.',
        '② Cú quét ngược hướng mục tiêu, trong killzone.',
        '③ Displacement để lại FVG; vào lệnh khi giá quay lại, SL dưới đáy quét.',
        'Đánh số từng bước trên ảnh giúp bạn so sánh nhanh setup mới với mẫu chuẩn.'
      ]
    },
    {
      title: 'So sánh kỳ vọng của ba mô hình',
      desc: 'Win rate cao không đồng nghĩa với lợi nhuận cao.',
      html: `<div class="table-wrap"><table>
        <tr><th>Mô hình</th><th>Win rate</th><th>R thắng TB</th><th>Kỳ vọng / lệnh</th></tr>
        <tr><td>A – Scalp FVG M1</td><td>65%</td><td>0.8R</td><td>0.65 × 0.8 − 0.35 = <b>+0.17R</b></td></tr>
        <tr><td>B – Silver Bullet</td><td>45%</td><td>2.4R</td><td>0.45 × 2.4 − 0.55 = <b>+0.53R</b></td></tr>
        <tr><td>C – Swing H4 OB</td><td>30%</td><td>4.0R</td><td>0.30 × 4 − 0.70 = <b>+0.50R</b></td></tr>
      </table></div>`,
      steps: [
        'Mô hình A thắng nhiều nhất nhưng kỳ vọng thấp nhất, và dễ bị phí/trượt giá xóa sạch lợi thế.',
        'Mô hình B và C có kỳ vọng tương đương, nhưng C có chuỗi thua dài hơn, đòi hỏi tâm lý vững.',
        'Chọn mô hình phù hợp với lịch sinh hoạt và tâm lý của bạn, không chỉ nhìn win rate.'
      ]
    }
  ],
  exercises: TT_MIX([
    { level: 2, q: 'Kỳ vọng (expectancy) của một mô hình được tính bằng công thức nào?',
      options: ['Win rate × 100', 'W × R thắng − (1 − W) × R thua', 'Tổng lãi − tổng số lệnh', 'R thắng / R thua'],
      answer: 1, explain: 'Kỳ vọng = xác suất thắng × lãi trung bình − xác suất thua × lỗ trung bình, đo bằng R.' },
    { level: 2, q: 'Vì sao nên ghi cả những setup đạt chuẩn mà bạn KHÔNG vào lệnh?',
      options: ['Để nhật ký dài hơn', 'Để đo kỷ luật và biết mình bỏ lỡ bao nhiêu kỳ vọng', 'Vì sàn yêu cầu', 'Không cần thiết'],
      answer: 1, explain: 'Bỏ lỡ lệnh tốt cũng làm giảm kết quả. Ghi lại giúp nhận ra nỗi sợ hoặc do dự.' },
    { level: 2, q: 'Cỡ mẫu tối thiểu hợp lý để đánh giá một mô hình là bao nhiêu lệnh?',
      options: ['5 lệnh', '10 lệnh', '50 – 100 lệnh', '1 lệnh thắng lớn'],
      answer: 2, explain: 'Mẫu nhỏ chịu ảnh hưởng của may rủi. 50 – 100 lệnh qua nhiều điều kiện thị trường mới đáng tin.' },
    { level: 3, q: 'W = 40%, R thắng trung bình 2.0, R thua 1.0. Kỳ vọng mỗi lệnh?',
      options: ['−0.2R', '+0.2R', '+0.8R', '+1.0R'],
      answer: 1, explain: '0.4 × 2 − 0.6 × 1 = 0.8 − 0.6 = +0.2R.' },
    { level: 3, q: 'Tổng lãi 42R, tổng lỗ 28R. Profit factor là bao nhiêu và đánh giá?',
      options: ['0.67, thua lỗ', '1.5, mức tốt', '14, rất cao', '70, không tính được'],
      answer: 1, explain: 'PF = 42 / 28 = 1.5: mức tốt cho hệ thống giao dịch thủ công.' },
    { level: 3, q: 'Backtest 100 lệnh cho thấy chuỗi thua dài nhất là 6 lệnh. Thực tế bạn đang thua 7 lệnh liên tiếp, tất cả đều đúng playbook. Nên làm gì?',
      options: ['Bỏ mô hình ngay', 'Tiếp tục bình thường; chỉ hành động (giảm rủi ro một nửa) nếu chuỗi thua vượt khoảng 9 lệnh (1.5 lần)', 'Tăng gấp đôi khối lượng để gỡ', 'Đổi sang mô hình khác mỗi ngày'],
      answer: 1, explain: '7 lệnh vẫn trong biên độ dao động hợp lý. Ngưỡng cảnh báo ~1.5 × 6 = 9 lệnh.' },
    { level: 3, q: 'Một lỗi backtest phổ biến làm kết quả đẹp hơn thực tế là gì?',
      options: ['Dùng quá nhiều dữ liệu', 'Nhìn thấy phần biểu đồ tương lai khi chọn setup (hindsight bias)', 'Ghi chép quá chi tiết', 'Tính cả spread'],
      answer: 1, explain: 'Khi biết kết quả, ta dễ "nhìn ra" setup đẹp. Dùng chế độ replay để che tương lai.' },
    { level: 3, q: 'Mô hình scalp có kỳ vọng +0.15R trước chi phí. Rủi ro mỗi lệnh 5 pip, chi phí (spread + phí) 1 pip/lệnh. Kỳ vọng sau chi phí xấp xỉ?',
      options: ['+0.15R', '−0.05R', '+0.35R', '+0.10R'],
      answer: 1, explain: 'Chi phí 1 pip = 0.2R mỗi lệnh. 0.15R − 0.2R = −0.05R: mô hình thực chất thua lỗ.' },
    { level: 4, q: 'Nhật ký 60 lệnh: 40 lệnh đúng playbook có kỳ vọng +0.5R; 20 lệnh ngoài playbook có kỳ vọng −0.6R. Kỳ vọng chung và kết luận?',
      options: ['+0.13R; vấn đề nằm ở kỷ luật, loại bỏ lệnh ngoài playbook sẽ cải thiện rõ', '−0.1R; mô hình hỏng', '+0.5R; không cần thay đổi', '0R; nên bỏ giao dịch'],
      answer: 0, explain: '(40 × 0.5 − 20 × 0.6) / 60 = (20 − 12) / 60 ≈ +0.13R. Lệnh ngoài playbook đang ăn mất 60% lợi nhuận.' },
    { level: 4, q: 'Hai mô hình cùng kỳ vọng +0.5R. Mô hình X: 8 lệnh/tháng, drawdown tối đa 6R. Mô hình Y: 3 lệnh/tháng, drawdown tối đa 12R. Với rủi ro 1%/lệnh, nhận định nào đúng?',
      options: ['Y tốt hơn vì ít lệnh hơn', 'X cho lợi nhuận kỳ vọng tháng gấp ~2.7 lần và drawdown bằng một nửa', 'Hai mô hình như nhau', 'Không so sánh được'],
      answer: 1, explain: 'X: 8 × 0.5 = 4R/tháng; Y: 3 × 0.5 = 1.5R/tháng. X còn có drawdown nhỏ hơn → vượt trội.' },
    { level: 4, q: 'Backtest cho kỳ vọng +0.6R. Forward test 30 lệnh cho +0.1R, các lệnh đều đúng luật. Giải thích hợp lý nhất và bước tiếp theo?',
      options: ['Thị trường thay đổi vĩnh viễn, bỏ ngay', 'Backtest có thể bị hindsight bias; tiếp tục forward với rủi ro nhỏ, rà lại luật xem có bước nào phụ thuộc phán đoán chủ quan', 'Tăng rủi ro để bù', 'Chỉ dùng kết quả backtest'],
      answer: 1, explain: 'Chênh lệch lớn thường do backtest lạc quan hoặc luật chưa đủ khách quan. 30 lệnh còn ít; giữ rủi ro nhỏ và làm rõ luật.' },
    { level: 4, q: 'Playbook của bạn nên chứa gì để dùng hiệu quả nhất mỗi phiên?',
      options: ['Toàn bộ khái niệm ICT', 'Một mô hình duy nhất: bối cảnh, thời gian, POI, xác nhận, entry/SL/TP, quản lý lệnh, điều kiện không giao dịch, ảnh mẫu', 'Chỉ các lệnh thắng', 'Dự báo giá cho tuần sau'],
      answer: 1, explain: 'Playbook ngắn và cụ thể biến quyết định thành việc đối chiếu, giảm cảm xúc và tùy hứng.' }
  ])
}

]);
