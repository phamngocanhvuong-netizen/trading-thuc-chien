/* ==========================================================
   KHÓA HỌC ICT – SMC  |  Phần 2: Bài 6 – 10
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
window.TT_LESSONS['ict-smc'] = (window.TT_LESSONS['ict-smc'] || []).concat([

/* ======================================================
   BÀI 6 — FAIR VALUE GAP
   ====================================================== */
{
  id: 'l6',
  level: 2,
  duration: '35 phút',
  title: 'Fair Value Gap (FVG) – Vùng mất cân bằng',
  summary: 'Cấu trúc 3 nến của FVG, Bullish/Bearish FVG, Consequent Encroachment, Inverse FVG và cách vào lệnh.',
  goals: 'Nhận diện chính xác FVG, đánh giá FVG chất lượng và sử dụng FVG làm vùng vào lệnh với stop loss rõ ràng.',
  theory: `
    <h2>1. FVG là gì?</h2>
    <p><b>Fair Value Gap</b> là vùng giá được tạo ra khi thị trường di chuyển <b>quá nhanh theo một chiều</b>, khiến chỉ một bên (mua hoặc bán) được khớp lệnh. Vùng này "chưa hiệu quả", nên giá thường <b>quay lại</b> để cân bằng.</p>
    <p>FVG luôn được xác định bằng <b>mô hình 3 nến</b>, trong đó nến giữa (nến 2) là nến lực có thân dài.</p>

    <div class="def">
      <div>Bullish FVG</div>
      <div>Khoảng trống giữa <b>đỉnh (high) của nến 1</b> và <b>đáy (low) của nến 3</b>, khi low nến 3 &gt; high nến 1. Đóng vai trò <b>hỗ trợ</b>. ICT gọi là BISI (Buyside Imbalance, Sellside Inefficiency).</div>
      <div>Bearish FVG</div>
      <div>Khoảng trống giữa <b>đáy (low) của nến 1</b> và <b>đỉnh (high) của nến 3</b>, khi high nến 3 &lt; low nến 1. Đóng vai trò <b>kháng cự</b>. ICT gọi là SIBI.</div>
    </div>

    <h2>2. Các mức quan trọng trong FVG</h2>
    <ul>
      <li><b>Proximal (mép gần)</b>: mép FVG mà giá chạm đến đầu tiên khi hồi về.</li>
      <li><b>Consequent Encroachment (CE)</b>: mức <b>50%</b> của FVG. Mức phản ứng rất phổ biến.</li>
      <li><b>Distal (mép xa)</b>: mép còn lại. Nếu thân nến đóng cửa xuyên qua mép này, FVG thường mất hiệu lực.</li>
    </ul>

    <h2>3. FVG chất lượng cao</h2>
    <ul class="checklist">
      <li>Được tạo bởi <b>displacement</b> mạnh (nến thân dài, ít râu).</li>
      <li>Nhịp tạo FVG <b>phá vỡ cấu trúc</b> (BOS hoặc MSS).</li>
      <li>Xuất hiện <b>sau một cú quét thanh khoản</b>.</li>
      <li>Nằm đúng vùng: Discount (để mua) hoặc Premium (để bán).</li>
      <li><b>Chưa bị lấp</b> (giá chưa quay lại kiểm tra).</li>
      <li>FVG ở khung lớn (H4, D1) có trọng lượng cao hơn khung nhỏ.</li>
    </ul>

    <h2>4. Inverse FVG (IFVG)</h2>
    <p>Khi một FVG bị <b>thân nến đóng cửa xuyên qua hoàn toàn</b>, nó không còn giữ vai trò ban đầu mà <b>đảo vai trò</b>:</p>
    <ul>
      <li>Bullish FVG bị phá xuống → trở thành <b>kháng cự</b> (Inverse FVG giảm).</li>
      <li>Bearish FVG bị phá lên → trở thành <b>hỗ trợ</b> (Inverse FVG tăng).</li>
    </ul>

    <h2>5. Balanced Price Range (BPR)</h2>
    <p>Khi một Bullish FVG và một Bearish FVG <b>chồng lên nhau</b>, phần giao nhau được gọi là BPR, một vùng phản ứng rất mạnh vì giá đã đi qua đó cả hai chiều một cách mất cân bằng.</p>

    <div class="callout">
      <b class="c-title">Ghi nhớ</b>
      <p>FVG là <b>IRL</b> (thanh khoản bên trong biên độ). Sau khi quét đỉnh/đáy (ERL), giá thường quay về FVG; từ FVG, giá lại hướng tới đỉnh/đáy tiếp theo.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Bullish FVG: high nến 1 → low nến 3. Bearish FVG: low nến 1 → high nến 3.</li>
        <li>CE = 50% FVG; thân đóng cửa qua mép xa = FVG thất bại.</li>
        <li>FVG bị phá trở thành Inverse FVG với vai trò ngược lại.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Giao dịch với FVG</h2>
    <h3>1. Ba cách vào lệnh tại FVG</h3>
    <div class="table-wrap"><table>
      <tr><th>Cách vào</th><th>Ưu điểm</th><th>Nhược điểm</th></tr>
      <tr><td><b>Mép gần</b> (proximal)</td><td>Ít bị lỡ lệnh</td><td>Stop loss xa hơn, R:R thấp hơn</td></tr>
      <tr><td><b>CE 50%</b></td><td>Cân bằng giữa khả năng khớp và R:R</td><td>Thỉnh thoảng giá không chạm tới</td></tr>
      <tr><td>Chờ <b>xác nhận khung nhỏ</b> trong FVG</td><td>Xác suất cao, stop loss rất ngắn</td><td>Cần theo dõi màn hình, có thể lỡ</td></tr>
    </table></div>

    <h3>2. Kế hoạch lệnh mẫu với Bullish FVG</h3>
    <ol class="steps">
      <li><b>Bối cảnh</b>: xu hướng tăng; giá vừa quét SSL và tạo MSS tăng bằng displacement, để lại FVG trong vùng Discount.</li>
      <li><b>Entry</b>: lệnh Buy Limit tại CE của FVG (hoặc mép trên).</li>
      <li><b>Stop loss</b>: dưới đáy nến 1 của FVG, hoặc an toàn hơn là dưới đáy cú quét.</li>
      <li><b>Take profit</b>: BSL gần nhất (đỉnh cũ, EQH, PDH).</li>
      <li><b>Hủy kế hoạch</b>: nếu thân nến đóng cửa xuyên qua mép dưới FVG trước khi giá chạm entry.</li>
    </ol>

    <h3>3. Khi nào bỏ qua FVG?</h3>
    <ul>
      <li>FVG nhỏ, tạo bởi nến yếu, không phá cấu trúc.</li>
      <li>FVG ngược hướng xu hướng khung lớn.</li>
      <li>FVG đã bị giá quay lại kiểm tra nhiều lần.</li>
      <li>FVG mua nằm trong Premium hoặc FVG bán nằm trong Discount.</li>
    </ul>

    <div class="callout tip">
      <b class="c-title">Mẹo TradingView</b>
      <p>Dùng công cụ Hình chữ nhật, kéo từ high nến 1 đến low nến 3 (bullish), kéo dài sang phải. Thêm một đường ngang ở giữa để đánh dấu CE. Tô màu khác nhau cho FVG khung H4 và M15.</p>
    </div>
  `,
  examples: [
    {
      title: 'Giải phẫu một Bullish FVG',
      desc: 'Ba nến liên tiếp: nến 2 tăng mạnh, đáy nến 3 không chạm đỉnh nến 1.',
      chart: {
        seed: 4, start: 100, height: 350,
        seq: [
          { to: 101, n: 4 },
          { c: [101, 101.6, 100.6, 101.4], mark: 'C1' },
          { c: [101.4, 105.2, 101.2, 105.0], mark: 'C2' },
          { c: [105.0, 105.8, 103.4, 105.5], mark: 'C3' },
          { to: 106.5, n: 3 }, { to: 102.9, n: 4, mark: 'R' }, { to: 109, n: 5 }
        ],
        ann: [
          { type: 'zone', x1: 'C1', x2: 'R+2', y1: 'C1.h', y2: 'C3.l', color: 'blue', label: 'Bullish FVG', labelPos: 'right' },
          { type: 'line', x1: 'C1', x2: 'R+2', y: 102.5, color: 'navy', label: 'CE 50%', labelPos: 'right' },
          { type: 'point', at: 'C1.l', text: 'Nến 1', color: 'navy' },
          { type: 'label', x: 'C2', y: 'C2.h', text: 'Nến 2', color: 'navy', dy: -10 },
          { type: 'point', at: 'C3.h', text: 'Nến 3', color: 'navy', dx: 14 },
          { type: 'point', at: 'R.l', text: 'Chạm CE', color: 'green' }
        ]
      },
      legend: [['blue', 'Vùng FVG (high nến 1 → low nến 3)'], ['navy', 'Consequent Encroachment']],
      steps: [
        '<b>Nến 1</b>: nến bình thường, đánh dấu <b>đỉnh</b> của nó.',
        '<b>Nến 2</b>: nến tăng thân dài (displacement), đi nhanh đến mức để lại khoảng trống.',
        '<b>Nến 3</b>: đánh dấu <b>đáy</b> của nó. Vì đáy nến 3 cao hơn đỉnh nến 1, vùng giữa hai mức là Bullish FVG.',
        'Giá quay lại chạm vùng CE (50%) của FVG rồi tăng tiếp, đúng vai trò hỗ trợ.'
      ]
    },
    {
      title: 'Bán tại Bearish FVG trong xu hướng giảm',
      desc: 'Nến giảm mạnh tạo Bearish FVG. Giá hồi lên FVG là cơ hội bán thuận xu hướng.',
      chart: {
        seed: 19, start: 110, height: 350,
        seq: [
          { to: 108, n: 4, mark: 'C1' }, { big: -4, mark: 'C2' }, { to: 103, n: 3, mark: 'B' },
          { to: 106, n: 3, mark: 'R' }, { to: 98, n: 7 }
        ],
        ann: [
          { type: 'zone', x1: 'C1', x2: 'R+1', y1: 'C1.l', y2: 'C2+1.h', color: 'red', label: 'Bearish FVG', labelPos: 'left' },
          { type: 'trade', x1: 'R', x2: 'end', entry: 105.8, sl: 'C1.h', tp: 98.6 },
          { type: 'point', at: 'R.h', text: '', color: 'red' }
        ]
      },
      legend: [['red', 'Bearish FVG (low nến 1 → high nến 3)'], ['green', 'Vùng lợi nhuận'], ['navy', 'Entry']],
      steps: [
        'Xu hướng giảm. Nến lực giảm tạo ra Bearish FVG giữa đáy nến 1 và đỉnh nến 3.',
        'Giá hồi lên đi vào FVG. Đặt lệnh <b>Sell Limit</b> trong FVG.',
        'Stop loss trên đỉnh nến 1 (mép xa của vùng). Take profit tại thanh khoản phía dưới. R:R xấp xỉ 1:3.'
      ],
      note: '<p>FVG thuận xu hướng, được tạo bởi displacement mạnh, là một trong những vùng vào lệnh đơn giản và hiệu quả nhất.</p>'
    },
    {
      title: 'Inverse FVG: FVG bị phá đổi vai trò',
      desc: 'Một Bullish FVG bị thân nến đóng cửa xuyên xuống, sau đó trở thành kháng cự.',
      chart: {
        seed: 27, start: 100, height: 340,
        seq: [
          { to: 102, n: 3, mark: 'C1' }, { big: 3, mark: 'C2' }, { to: 106, n: 3, mark: 'T' },
          { to: 100.8, n: 5, mark: 'BRK' }, { to: 103.6, n: 3, mark: 'RT' }, { to: 97, n: 6 }
        ],
        ann: [
          { type: 'zone', x1: 'C1', x2: 'end', y1: 'C1.h', y2: 'C2+1.l', color: 'purple', label: 'Bullish FVG → Inverse FVG', labelPos: 'right' },
          { type: 'point', at: 'BRK.l', text: 'Đóng cửa xuyên FVG', color: 'red' },
          { type: 'point', at: 'RT.h', text: 'Retest IFVG – bán', color: 'red' }
        ]
      },
      legend: [['purple', 'FVG đã đổi vai trò']],
      steps: [
        'Ban đầu là Bullish FVG (hỗ trợ). Giá hồi về nhưng <b>thân nến đóng cửa xuyên qua mép dưới</b>, FVG thất bại.',
        'Bên bán đã chiếm ưu thế ở vùng này. FVG giờ trở thành <b>Inverse FVG</b>, đóng vai trò kháng cự.',
        'Giá hồi lên kiểm tra lại IFVG và bị từ chối, tiếp tục giảm. Đây là điểm bán với stop loss trên vùng IFVG.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Một FVG được xác định bởi bao nhiêu nến?',
      options: ['1 nến', '2 nến', '3 nến', '5 nến'],
      answer: 2, explain: 'FVG là mô hình 3 nến, trong đó nến giữa là nến lực.' },
    { level: 1, q: 'Bullish FVG là vùng nằm giữa hai mức nào?',
      options: ['Giá mở cửa nến 1 và giá đóng cửa nến 3', 'Đỉnh (high) nến 1 và đáy (low) nến 3', 'Đáy nến 1 và đỉnh nến 3', 'Đỉnh và đáy nến 2'],
      answer: 1, explain: 'Bullish FVG: từ high nến 1 đến low nến 3, khi low nến 3 cao hơn high nến 1.' },
    { level: 1, q: 'Consequent Encroachment (CE) là gì?',
      options: ['Mép trên của FVG', 'Mức 50% của FVG', 'Đỉnh nến 2', 'Mức 79% của nhịp hồi'],
      answer: 1, explain: 'CE là điểm giữa (50%) của FVG, mức phản ứng thường gặp.' },
    { level: 2, q: 'Nến 1 có high = 1.0850. Nến 2 tăng mạnh. Nến 3 có low = 1.0880. FVG và CE là gì?',
      options: ['FVG 1.0850 – 1.0880, CE 1.0865', 'FVG 1.0800 – 1.0850, CE 1.0825', 'Không có FVG', 'FVG 1.0880 – 1.0900, CE 1.0890'],
      answer: 0, explain: 'Low nến 3 (1.0880) > high nến 1 (1.0850) → Bullish FVG 1.0850–1.0880. CE = (1.0850 + 1.0880)/2 = 1.0865.' },
    { level: 2, q: 'Quan sát ba nến 1 – 2 – 3. Đây là loại FVG nào và vai trò của nó?',
      chart: {
        seed: 33, start: 108, height: 290,
        seq: [
          { to: 107, n: 3 }, { c: [107, 107.4, 106.4, 106.6], mark: 'C1' }, { c: [106.6, 106.8, 102.8, 103.0], mark: 'C2' },
          { c: [103.0, 104.6, 102.4, 102.9], mark: 'C3' }, { to: 102, n: 3 }
        ],
        ann: [
          { type: 'point', at: 'C1.h', text: '1', color: 'navy' }, { type: 'point', at: 'C2.l', text: '2', color: 'navy' },
          { type: 'point', at: 'C3.h', text: '3', color: 'navy' }
        ]
      },
      options: ['Bullish FVG – hỗ trợ', 'Bearish FVG (từ low nến 1 xuống high nến 3) – kháng cự', 'Không có FVG vì nến 3 là nến giảm', 'Inverse FVG'],
      answer: 1, explain: 'Nến 2 giảm mạnh; high nến 3 (104.6) thấp hơn low nến 1 (106.4) → Bearish FVG 104.6–106.4, đóng vai trò kháng cự.' },
    { level: 2, q: 'Yếu tố nào KHÔNG làm tăng chất lượng của một FVG?',
      options: ['Được tạo bởi displacement phá cấu trúc', 'Xuất hiện sau cú quét thanh khoản', 'Đã bị giá quay lại kiểm tra nhiều lần', 'Nằm trong vùng Discount (đối với FVG mua)'],
      answer: 2, explain: 'FVG đã bị kiểm tra nhiều lần là đã được "cân bằng", phản ứng tiếp theo yếu hơn. FVG tốt nhất là FVG chưa bị chạm.' },
    { level: 2, q: 'Khi nào một Bullish FVG được xem là mất hiệu lực?',
      options: ['Khi râu nến chạm mép trên', 'Khi giá chạm CE', 'Khi thân nến đóng cửa xuyên qua mép dưới (distal) của FVG', 'Khi xuất hiện một nến tăng'],
      answer: 2, explain: 'Thân nến đóng cửa qua mép xa cho thấy bên bán đã áp đảo vùng này, FVG thất bại và có thể thành IFVG.' },
    { level: 3, q: 'Một Bullish FVG bị thân nến đóng cửa xuyên xuống. Khi giá hồi lên lại vùng này, nó thường đóng vai trò gì?',
      options: ['Hỗ trợ như cũ', 'Kháng cự (Inverse FVG)', 'Không có vai trò gì', 'Mục tiêu chốt lời của lệnh bán'],
      answer: 1, explain: 'FVG bị phá đổi vai trò: Bullish FVG thành Inverse FVG giảm, đóng vai trò kháng cự.' },
    { level: 3, q: 'Quan sát biểu đồ. Hành động hợp lý nhất tại điểm X là gì?',
      chart: {
        seed: 38, start: 100, height: 300,
        seq: [
          { to: 102, n: 3, mark: 'C1' }, { big: 3.2, mark: 'C2' }, { to: 106.4, n: 3 },
          { to: 100.6, n: 5, mark: 'B' }, { to: 103.7, n: 3, mark: 'X' }
        ],
        ann: [
          { type: 'zone', x1: 'C1', x2: 'end', y1: 'C1.h', y2: 'C2+1.l', color: 'purple', label: 'FVG cũ (đã bị phá)', labelPos: 'left' },
          { type: 'point', at: 'X.h', text: 'X', color: 'navy' }
        ]
      },
      options: ['Mua vì đây là Bullish FVG', 'Tìm điểm bán: FVG đã bị đóng cửa xuyên qua nên trở thành Inverse FVG (kháng cự)', 'Mua đuổi vì giá đang tăng', 'Không có ý nghĩa'],
      answer: 1, explain: 'FVG đã bị thân nến đóng cửa phá xuống. Giá hồi lên retest từ bên dưới, đây là vùng kháng cự để tìm điểm bán, stop loss trên vùng.' },
    { level: 3, q: 'Xu hướng H1 tăng. FVG A nằm ở vùng Premium, tạo bởi nến yếu. FVG B nằm ở Discount, tạo bởi displacement vừa phá đỉnh sau cú quét SSL. Chọn FVG nào để chờ mua?',
      options: ['FVG A', 'FVG B', 'Cả hai, vào cùng lúc', 'Không chọn FVG nào'],
      answer: 1, explain: 'FVG B hội tụ đủ: Discount + displacement + MSS + sau sweep. FVG A ở Premium và yếu nên xác suất thấp.' }
  ]
},

/* ======================================================
   BÀI 7 — ORDER BLOCK, BREAKER, MITIGATION
   ====================================================== */
{
  id: 'l7',
  level: 2,
  duration: '40 phút',
  title: 'Order Block, Breaker Block & Mitigation Block',
  summary: 'Nhận diện Order Block hợp lệ, Mean Threshold, Breaker Block, Mitigation Block và cách vào lệnh.',
  goals: 'Xác định đúng Order Block có xác suất cao, phân biệt Breaker và Mitigation, đặt entry/SL/TP chính xác.',
  theory: `
    <h2>1. Order Block là gì?</h2>
    <p><b>Order Block (OB)</b> là vùng giá nơi Smart Money đặt khối lượng lệnh lớn, thể hiện bằng <b>cây nến ngược chiều cuối cùng trước một cú di chuyển mạnh</b> (displacement).</p>
    <div class="def">
      <div>Bullish OB</div>
      <div><b>Nến giảm cuối cùng</b> trước đợt tăng mạnh phá cấu trúc. Khi giá quay lại, vùng này đóng vai trò <b>hỗ trợ</b>.</div>
      <div>Bearish OB</div>
      <div><b>Nến tăng cuối cùng</b> trước đợt giảm mạnh phá cấu trúc. Khi giá quay lại, vùng này đóng vai trò <b>kháng cự</b>.</div>
    </div>

    <h2>2. Tiêu chí của một Order Block hợp lệ</h2>
    <ul class="checklist">
      <li><b>Displacement</b>: sau OB là các nến lực mạnh mẽ.</li>
      <li><b>Để lại FVG</b>: nhịp di chuyển từ OB tạo ra vùng mất cân bằng.</li>
      <li><b>Phá cấu trúc</b>: nhịp từ OB tạo BOS hoặc MSS.</li>
      <li><b>Quét thanh khoản</b> trước khi hình thành (tăng chất lượng đáng kể).</li>
      <li><b>Chưa bị mitigate</b>: giá chưa quay lại chạm vào OB.</li>
      <li>Nằm đúng vùng: OB mua ở Discount, OB bán ở Premium.</li>
    </ul>

    <h2>3. Các mức trong Order Block</h2>
    <ul>
      <li><b>Proximal</b>: mép gần (với Bullish OB là đỉnh nến, hoặc giá mở cửa nếu dùng thân nến).</li>
      <li><b>Mean Threshold</b>: mức <b>50%</b> của OB. Nếu thân nến đóng cửa qua mức này, OB bắt đầu yếu.</li>
      <li><b>Distal</b>: mép xa (với Bullish OB là đáy nến). Stop loss đặt ngoài mức này.</li>
    </ul>

    <h2>4. Breaker Block</h2>
    <p><b>Breaker Block</b> là một Order Block <b>thất bại</b> sau khi giá quét thanh khoản, và đổi vai trò:</p>
    <ul>
      <li><b>Bullish Breaker</b>: trong nhịp giảm, giá tạo một đỉnh, rồi giảm xuống tạo <b>đáy thấp hơn (quét SSL)</b>, sau đó tăng mạnh <b>phá lên trên đỉnh</b> đó. Nến tăng cuối cùng trước nhịp giảm xuống đáy thấp hơn trở thành vùng <b>hỗ trợ</b>.</li>
      <li><b>Bearish Breaker</b>: ngược lại, giá tạo đỉnh cao hơn (quét BSL) rồi phá xuống dưới đáy gần nhất. Nến giảm cuối cùng trước nhịp tăng lên đỉnh cao hơn trở thành <b>kháng cự</b>.</li>
    </ul>

    <h2>5. Mitigation Block</h2>
    <p>Tương tự Breaker nhưng <b>không có cú quét thanh khoản</b>: giá <b>không tạo được</b> đáy thấp hơn (hoặc đỉnh cao hơn), tức một "failure swing", rồi phá cấu trúc. Vùng này là nơi Smart Money "giảm thiểu" (mitigate) lệnh thua trước đó.</p>

    <div class="table-wrap"><table>
      <tr><th></th><th>Order Block</th><th>Breaker Block</th><th>Mitigation Block</th></tr>
      <tr><td>Bản chất</td><td>Nến ngược chiều cuối cùng trước displacement</td><td>OB thất bại sau khi quét thanh khoản</td><td>OB thất bại, không quét thanh khoản</td></tr>
      <tr><td>Có sweep?</td><td>Không bắt buộc (có thì tốt hơn)</td><td><b>Có</b> (tạo LL/HH mới)</td><td><b>Không</b> (failure swing)</td></tr>
      <tr><td>Độ tin cậy</td><td>Cao khi đủ tiêu chí</td><td>Rất cao</td><td>Trung bình – cao</td></tr>
    </table></div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Bullish OB = nến giảm cuối trước nhịp tăng mạnh; Bearish OB = nến tăng cuối trước nhịp giảm mạnh.</li>
        <li>OB hợp lệ: displacement + FVG + phá cấu trúc + chưa mitigate.</li>
        <li>Breaker = OB thất bại có sweep; Mitigation = OB thất bại không sweep.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Giao dịch với Order Block</h2>
    <h3>1. Kế hoạch vào lệnh tại Bullish OB</h3>
    <ol class="steps">
      <li><b>Xác nhận bối cảnh</b>: xu hướng tăng, OB nằm trong Discount, nhịp từ OB đã tạo BOS và để lại FVG.</li>
      <li><b>Entry</b>: Buy Limit tại <b>proximal</b> (đỉnh OB) hoặc <b>Mean Threshold</b> (50%) để R:R tốt hơn.</li>
      <li><b>Stop loss</b>: dưới <b>distal</b> (đáy OB) cộng buffer nhỏ (spread + vài pip).</li>
      <li><b>Take profit</b>: đỉnh gần nhất (BSL), sau đó là thanh khoản xa hơn.</li>
      <li><b>Hủy</b>: nếu thân nến đóng cửa dưới đáy OB.</li>
    </ol>

    <h3>2. Tinh chỉnh OB ở khung nhỏ (Refinement)</h3>
    <p>Một OB trên H4 có thể rộng 40–60 pip. Để stop loss ngắn hơn:</p>
    <ul>
      <li>Chuyển xuống M15/M5 khi giá chạm vào OB H4.</li>
      <li>Tìm OB/FVG nhỏ hơn được hình thành bên trong sau khi có CHoCH ở khung nhỏ.</li>
      <li>Vào lệnh tại vùng nhỏ đó, stop loss dưới đáy vừa tạo. R:R có thể tăng từ 1:2 lên 1:5 trở lên.</li>
    </ul>

    <h3>3. Giao dịch Breaker Block</h3>
    <ol class="steps">
      <li>Nhận diện cú quét SSL (đáy thấp hơn) và sau đó là cú phá lên trên đỉnh trước đó (MSS).</li>
      <li>Đánh dấu nến tăng cuối cùng trước nhịp giảm xuống đáy quét: đó là Bullish Breaker.</li>
      <li>Chờ giá hồi về Breaker, vào lệnh mua, stop loss dưới đáy quét hoặc dưới Breaker.</li>
    </ol>

    <div class="callout warn">
      <b class="c-title">Sai lầm phổ biến với Order Block</b>
      <ul>
        <li>Coi mọi nến ngược chiều là OB, kể cả khi không có displacement hay phá cấu trúc.</li>
        <li>Vào lệnh tại OB đã bị chạm nhiều lần.</li>
        <li>Vào lệnh ngược xu hướng khung lớn chỉ vì có OB.</li>
        <li>Đặt stop loss ngay sát đáy OB, không có buffer, rất dễ bị quét bởi spread.</li>
      </ul>
    </div>
  `,
  examples: [
    {
      title: 'Bullish Order Block hợp lệ',
      desc: 'Nến giảm cuối cùng trước displacement tăng phá đỉnh, để lại FVG.',
      chart: {
        seed: 6, start: 100, height: 360,
        seq: [
          { to: 104, n: 4, mark: 'PH' }, { to: 101, n: 4 }, { c: [101, 101.3, 99.6, 99.9], mark: 'OB' },
          { big: 4.6, mark: 'D' }, { to: 108, n: 3, mark: 'H' }, { to: 101.2, n: 5, mark: 'TAP' }, { to: 112, n: 6 }
        ],
        ann: [
          { type: 'zone', x1: 'OB', x2: 'TAP+2', y1: 'OB.h', y2: 'OB.l', color: 'blue', label: 'Bullish OB', labelPos: 'left', labelBelow: true },
          { type: 'line', x1: 'OB', x2: 'TAP+2', y: 100.45, color: 'navy' },
          { type: 'label', x: 'TAP+4', y: 100.45, text: '← Mean Threshold 50%', color: 'navy', anchor: 'start', dy: 4, size: 11 },
          { type: 'zone', x1: 'D', x2: 'D+3', y1: 'OB.h', y2: 'D+1.l', color: 'purple', label: 'FVG', labelPos: 'right', labelInside: true },
          { type: 'line', x1: 'PH', x2: 'D+1', y: 'PH.h', color: 'navy', dash: false, label: 'BOS', labelPos: 'mid' },
          { type: 'point', at: 'TAP.l', text: 'Mitigate – vào lệnh', color: 'green' }
        ]
      },
      legend: [['blue', 'Order Block'], ['purple', 'FVG đi kèm'], ['navy', 'BOS']],
      steps: [
        'Nến giảm cuối cùng (OB) xuất hiện ngay trước một nến tăng rất mạnh (displacement).',
        'Nhịp tăng phá đỉnh trước đó → <b>BOS</b>, đồng thời để lại <b>FVG</b>. OB đạt đủ tiêu chí.',
        'Giá hồi về chạm vào đỉnh OB (mitigate) rồi tăng mạnh. Entry tại đỉnh OB hoặc Mean Threshold, stop loss dưới đáy OB.'
      ],
      note: '<p>OB + FVG + BOS là bộ ba xác nhận. Thiếu displacement và BOS, cây nến đó chỉ là một nến giảm bình thường.</p>'
    },
    {
      title: 'Bán tại Bearish Order Block',
      desc: 'Nến tăng cuối cùng trước đợt giảm mạnh phá đáy. Kế hoạch lệnh đầy đủ.',
      chart: {
        seed: 15, start: 110, height: 360,
        seq: [
          { to: 106, n: 4, mark: 'PL' }, { to: 109, n: 4 }, { c: [109, 110.6, 108.8, 110.2], mark: 'OB' },
          { big: -5, mark: 'D' }, { to: 102, n: 3, mark: 'L' }, { to: 109.3, n: 5, mark: 'TAP' }, { to: 98, n: 7 }
        ],
        ann: [
          { type: 'zone', x1: 'OB', x2: 'TAP', y1: 'OB.h', y2: 'OB.l', color: 'red', label: 'Bearish OB', labelPos: 'left' },
          { type: 'line', x1: 'PL', x2: 'D+1', y: 'PL.l', color: 'navy', dash: false, label: 'BOS', labelPos: 'mid', below: true },
          { type: 'trade', x1: 'TAP', x2: 'end', entry: 'OB.l', sl: 111, tp: 'L.l', tpLabel: 'TP (đáy cũ – SSL)' }
        ]
      },
      legend: [['red', 'Bearish OB'], ['green', 'Lợi nhuận'], ['navy', 'Entry / BOS']],
      steps: [
        'Nến tăng cuối cùng trước đợt giảm mạnh phá đáy (BOS) là Bearish OB.',
        'Đặt Sell Limit tại mép dưới OB (proximal). Stop loss trên đỉnh OB cộng buffer.',
        'Take profit đầu tiên tại đáy cũ (SSL). Giá còn tiếp tục giảm xa hơn: có thể giữ một phần lệnh.'
      ]
    },
    {
      title: 'Bullish Breaker Block',
      desc: 'Giá quét SSL tạo đáy thấp hơn, sau đó phá đỉnh. Nến tăng cuối trước nhịp quét trở thành hỗ trợ.',
      chart: {
        seed: 22, start: 108, height: 350,
        seq: [
          { to: 104, n: 4, mark: 'L1' }, { to: 107, n: 3, mark: 'UB' }, { to: 101.5, n: 4, mark: 'SW' },
          { big: 4, mark: 'D' }, { to: 109.5, n: 3, mark: 'H' }, { to: 106.3, n: 4, mark: 'RT' }, { to: 113, n: 5 }
        ],
        ann: [
          { type: 'zone', x1: 'UB', x2: 'RT+2', y1: 'UB.h', y2: 'UB.l', color: 'teal', label: 'Bullish Breaker', labelPos: 'right', labelBelow: true },
          { type: 'line', x1: 'L1', x2: 'SW', y: 'L1.l', color: 'orange', label: 'SSL', labelPos: 'left', below: true },
          { type: 'point', at: 'SW.l', text: 'Quét SSL', color: 'orange' },
          { type: 'line', x1: 'UB', x2: 'D+2', y: 'UB.h', color: 'navy', dash: false, label: 'MSS', labelPos: 'mid' },
          { type: 'point', at: 'RT.l', text: 'Retest Breaker', color: 'green' }
        ]
      },
      legend: [['teal', 'Breaker Block'], ['orange', 'Thanh khoản bị quét'], ['navy', 'MSS']],
      steps: [
        'Giá giảm tạo đáy L1, hồi lên (nến tăng cuối cùng của nhịp hồi đánh dấu là vùng Breaker).',
        'Giá giảm tiếp tạo đáy thấp hơn, <b>quét SSL</b> dưới L1.',
        'Displacement tăng mạnh <b>phá lên trên đỉnh nhịp hồi</b> → MSS. Vùng nến tăng cũ giờ là <b>Bullish Breaker</b>.',
        'Giá hồi về Breaker và bật tăng. Entry tại Breaker, stop loss dưới Breaker hoặc dưới đáy quét.'
      ],
      note: '<p>Breaker có độ tin cậy cao vì nó hội tụ cả cú quét thanh khoản lẫn sự thay đổi cấu trúc.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'Bullish Order Block là gì?',
      options: ['Nến tăng cuối cùng trước đợt giảm mạnh', 'Nến giảm cuối cùng trước đợt tăng mạnh phá cấu trúc', 'Nến có thân dài nhất', 'Nến Doji bất kỳ'],
      answer: 1, explain: 'Bullish OB là nến giảm (ngược chiều) cuối cùng trước displacement tăng.' },
    { level: 1, q: 'Bearish Order Block đóng vai trò gì khi giá quay lại?',
      options: ['Hỗ trợ', 'Kháng cự', 'Không có vai trò', 'Mục tiêu chốt lời lệnh mua'],
      answer: 1, explain: 'Bearish OB là vùng bán của Smart Money, khi giá quay lại thường đóng vai trò kháng cự.' },
    { level: 2, q: 'Tổ hợp tiêu chí nào cho thấy một Order Block chất lượng cao?',
      options: ['Nến ngược chiều bất kỳ ở giữa xu hướng', 'Displacement + để lại FVG + phá cấu trúc + chưa bị mitigate', 'Có nhiều râu nến và đã bị chạm 3 lần', 'Nằm ở Premium khi muốn mua'],
      answer: 1, explain: 'OB hợp lệ cần lực (displacement), mất cân bằng (FVG), ý nghĩa cấu trúc (BOS/MSS) và chưa được "dùng".' },
    { level: 2, q: 'Quan sát biểu đồ. Nến nào là Bullish Order Block?',
      chart: {
        seed: 6, start: 100, height: 290,
        seq: [
          { to: 104, n: 4, mark: 'A' }, { to: 101, n: 4 }, { c: [101, 101.3, 99.6, 99.9], mark: 'B' },
          { big: 4.6, mark: 'C' }, { to: 108, n: 3, mark: 'DD' }
        ],
        ann: [
          { type: 'point', at: 'A.h', text: 'A', color: 'navy' }, { type: 'point', at: 'B.l', text: 'B', color: 'navy' },
          { type: 'label', x: 'C', y: 'C.h', text: 'C', color: 'navy', dy: -10 }, { type: 'point', at: 'DD.h', text: 'D', color: 'navy' }
        ]
      },
      options: ['Nến A', 'Nến B', 'Nến C', 'Nến D'],
      answer: 1, explain: 'B là nến giảm cuối cùng trước nến lực C, và nhịp tăng từ B phá đỉnh A. B là Bullish OB. C là nến displacement.' },
    { level: 2, q: 'Mean Threshold của Order Block là gì và có ý nghĩa gì?',
      options: ['Đỉnh OB; giá chạm là phải vào lệnh', 'Mức 50% của OB; nếu thân nến đóng cửa qua mức này, OB bắt đầu yếu', 'Mức 79% của nhịp hồi', 'Giá đóng cửa của nến sau OB'],
      answer: 1, explain: 'Mean Threshold = 50% thân/biên độ OB. OB tốt thường giữ được mức này.' },
    { level: 2, q: 'Vào lệnh mua tại Bullish OB, stop loss nên đặt ở đâu?',
      options: ['Ngay tại đỉnh OB', 'Dưới đáy OB (distal) cộng một khoảng buffer nhỏ', 'Ở giữa OB', 'Không cần đặt'],
      answer: 1, explain: 'Đáy OB là điểm vô hiệu. Thêm buffer để tránh bị quét bởi spread/biến động nhỏ.' },
    { level: 3, q: 'Bullish Breaker Block hình thành khi nào?',
      options: ['Khi giá tăng liên tục không điều chỉnh', 'Khi giá quét SSL tạo đáy thấp hơn, sau đó phá lên trên đỉnh trước đó; nến tăng cuối trước nhịp quét trở thành hỗ trợ', 'Khi giá đi ngang trong phiên Á', 'Khi có một Bullish OB mới'],
      answer: 1, explain: 'Breaker = OB cũ thất bại sau cú quét thanh khoản và MSS, vai trò bị đảo ngược.' },
    { level: 3, q: 'Điểm khác biệt chính giữa Breaker Block và Mitigation Block là gì?',
      options: ['Breaker chỉ có trên khung D1', 'Breaker có cú quét thanh khoản (tạo đáy/đỉnh mới), Mitigation không quét (failure swing)', 'Mitigation luôn mạnh hơn Breaker', 'Không có khác biệt'],
      answer: 1, explain: 'Cả hai đều là OB thất bại đổi vai trò; Breaker có sweep, Mitigation thì giá không tạo được đỉnh/đáy mới.' },
    { level: 3, q: 'Bearish OB từ 1.2650 đến 1.2670. Bạn Sell tại 1.2650, SL 1.2680, TP 1.2560. R:R là bao nhiêu?',
      options: ['1:1', '1:2', '1:3', '1:4'],
      answer: 2, explain: 'Rủi ro = 1.2680 − 1.2650 = 30 pip. Lợi nhuận = 1.2650 − 1.2560 = 90 pip. R:R = 1:3.' },
    { level: 3, q: 'Một Order Block đã bị giá quay lại chạm 2 lần trước đó. Độ tin cậy của nó lần thứ 3 thế nào?',
      options: ['Tăng lên vì đã được kiểm chứng', 'Giảm đi vì lệnh của Smart Money tại đó phần lớn đã được khớp (mitigated)', 'Không thay đổi', 'Chắc chắn 100%'],
      answer: 1, explain: 'Mỗi lần giá quay lại, lệnh tồn đọng trong OB được khớp dần. OB "mới" (chưa chạm) có xác suất phản ứng cao nhất.' }
  ]
},

/* ======================================================
   BÀI 8 — KILLZONES & POWER OF 3
   ====================================================== */
{
  id: 'l8',
  level: 3,
  duration: '35 phút',
  title: 'Phiên giao dịch, Killzones & Power of 3 (AMD)',
  summary: 'Yếu tố thời gian trong ICT: Killzones, quy đổi giờ Việt Nam, Midnight Open và mô hình Tích lũy – Thao túng – Phân phối.',
  goals: 'Biết giao dịch vào thời điểm nào, hiểu nhịp vận động trong ngày theo Power of 3 để bắt đúng hướng thật của giá.',
  theory: `
    <h2>1. Vì sao thời gian quan trọng?</h2>
    <p>Theo ICT, <b>"Thời gian quan trọng hơn giá"</b>. Smart Money hoạt động mạnh nhất vào những khung giờ nhất định khi thanh khoản cao. Những cú di chuyển thật trong ngày thường bắt đầu trong các khung giờ này, gọi là <b>Killzones</b>.</p>

    <h2>2. Killzones (theo giờ New York)</h2>
    <div class="table-wrap"><table>
      <tr><th>Killzone</th><th>Giờ New York</th><th>Giờ VN (mùa hè, ~T3–T11)</th><th>Giờ VN (mùa đông, ~T11–T3)</th></tr>
      <tr><td>Asian Session</td><td>20:00 – 00:00</td><td>07:00 – 11:00</td><td>08:00 – 12:00</td></tr>
      <tr><td><b>London Open KZ</b></td><td>02:00 – 05:00</td><td>13:00 – 16:00</td><td>14:00 – 17:00</td></tr>
      <tr><td><b>New York AM KZ</b></td><td>07:00 – 10:00</td><td>18:00 – 21:00</td><td>19:00 – 22:00</td></tr>
      <tr><td>London Close KZ</td><td>10:00 – 12:00</td><td>21:00 – 23:00</td><td>22:00 – 00:00</td></tr>
    </table></div>
    <p class="muted">Mùa hè New York dùng giờ EDT (UTC−4), chênh Việt Nam 11 giờ. Mùa đông dùng EST (UTC−5), chênh 12 giờ.</p>

    <h3>Silver Bullet: khung 1 giờ "vàng"</h3>
    <p>ICT định nghĩa 3 khung <b>Silver Bullet</b> (giờ NY): <b>03:00–04:00</b>, <b>10:00–11:00</b> và <b>14:00–15:00</b>. Trong mỗi khung, tìm FVG đầu tiên hình thành theo hướng thanh khoản mục tiêu.</p>

    <h2>3. Các mức giá tham chiếu theo thời gian</h2>
    <ul>
      <li><b>Midnight Open</b> (00:00 NY): giá mở cửa "thật" của ngày theo ICT. Ngày tăng: tìm mua dưới Midnight Open. Ngày giảm: tìm bán trên Midnight Open.</li>
      <li><b>Asian High / Low</b>: thanh khoản thường bị quét trong phiên London.</li>
      <li><b>PDH / PDL</b>: đỉnh/đáy ngày trước, mục tiêu thanh khoản phổ biến.</li>
    </ul>

    <h2>4. Power of 3 (AMD)</h2>
    <p>Mỗi cây nến (ngày, tuần, thậm chí H4) đều trải qua 3 giai đoạn:</p>
    <div class="def">
      <div>A – Accumulation (Tích lũy)</div>
      <div>Giá đi ngang biên độ hẹp, Smart Money tích lũy vị thế. Thường là <b>phiên Á</b>.</div>
      <div>M – Manipulation (Thao túng)</div>
      <div>Giá di chuyển <b>ngược hướng thật</b> để quét thanh khoản (Judas Swing). Thường xảy ra trong <b>London Open</b>.</div>
      <div>D – Distribution (Phân phối)</div>
      <div>Cú di chuyển <b>thật và mạnh</b> theo hướng chính của ngày. Thường diễn ra ở <b>London và New York</b>.</div>
    </div>

    <h3>Hình dạng nến ngày theo Power of 3</h3>
    <div class="table-wrap"><table>
      <tr><th>Ngày tăng (bullish)</th><th>Ngày giảm (bearish)</th></tr>
      <tr><td><b>Open → Low → High → Close</b>: mở cửa, giảm xuống tạo đáy (thao túng), tăng mạnh tạo đỉnh, đóng cửa gần đỉnh.</td><td><b>Open → High → Low → Close</b>: mở cửa, tăng lên tạo đỉnh (thao túng), giảm mạnh, đóng cửa gần đáy.</td></tr>
      <tr><td>Râu dưới ngắn ở dưới giá mở cửa, thân tăng dài.</td><td>Râu trên ngắn ở trên giá mở cửa, thân giảm dài.</td></tr>
    </table></div>

    <div class="callout">
      <b class="c-title">Ý nghĩa thực tế</b>
      <p>Nếu bạn tin ngày hôm nay là ngày tăng (bias tăng), thì cú giảm đầu phiên xuống dưới Midnight Open/Asian Low <b>không phải tín hiệu bán</b>, mà là giai đoạn Manipulation, <b>cơ hội mua giá rẻ</b>.</p>
    </div>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Chỉ tập trung giao dịch trong London Open và New York AM Killzone.</li>
        <li>Power of 3: Tích lũy (Á) → Thao túng (London, Judas) → Phân phối (London/NY).</li>
        <li>Ngày tăng: O-L-H-C, mua dưới giá mở cửa. Ngày giảm: O-H-L-C, bán trên giá mở cửa.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Lên kế hoạch giao dịch trong ngày theo PO3</h2>
    <h3>1. Lịch làm việc mẫu (giờ Việt Nam, mùa hè)</h3>
    <div class="table-wrap"><table>
      <tr><th>Giờ VN</th><th>Việc cần làm</th></tr>
      <tr><td>11:00 – 12:00</td><td>Phân tích khung lớn, xác định bias ngày, đánh dấu PDH/PDL, Asian High/Low, Midnight Open (11:00 VN).</td></tr>
      <tr><td>13:00 – 16:00</td><td><b>London Killzone</b>: chờ giá quét Asian High/Low theo hướng ngược bias, chờ MSS khung M5 để vào lệnh.</td></tr>
      <tr><td>18:00 – 21:00</td><td><b>New York Killzone</b>: tìm setup tiếp diễn hoặc cú quét thanh khoản London.</td></tr>
      <tr><td>21:00 – 22:00</td><td>Silver Bullet (10:00–11:00 NY). Sau đó tổng kết, ghi nhật ký.</td></tr>
    </table></div>

    <h3>2. Quy trình vào lệnh theo Power of 3 (ngày tăng)</h3>
    <ol class="steps">
      <li>Bias khung D1/H4 là tăng, mục tiêu là BSL phía trên (PDH, đỉnh H4).</li>
      <li>Phiên Á đi ngang: đánh dấu Asian High/Low. Không giao dịch trong giai đoạn này.</li>
      <li>London Open: chờ giá <b>giảm dưới Midnight Open và quét Asian Low</b> (Manipulation).</li>
      <li>Trên M5/M15, chờ <b>MSS tăng</b> kèm FVG. Vào lệnh mua tại FVG, stop loss dưới đáy quét.</li>
      <li>Mục tiêu: Asian High, rồi PDH. Giữ lệnh qua giai đoạn Distribution.</li>
    </ol>

    <div class="callout warn">
      <b class="c-title">Lưu ý về tin tức</b>
      <p>Tránh vào lệnh mới 15–30 phút trước các tin mạnh (NFP, CPI, FOMC, lãi suất). Các tin này thường ra lúc 08:30 hoặc 14:00 giờ NY, tức 19:30 hoặc 01:00 giờ VN vào mùa hè.</p>
    </div>
  `,
  examples: [
    {
      title: 'Power of 3 trong một ngày tăng',
      desc: 'Tích lũy phiên Á → Thao túng giảm quét Asian Low phiên London → Phân phối tăng phiên New York.',
      chart: {
        seed: 36, start: 100, height: 360,
        seq: [
          { to: 100.8, n: 3 }, { to: 99.7, n: 3, mark: 'AL' }, { to: 100.9, n: 3, mark: 'AH' }, { to: 100.2, n: 3, mark: 'AE' },
          { to: 98.6, n: 4, mark: 'M' }, { big: 1.7, mark: 'D' }, { to: 101.6, n: 4, mark: 'LE' },
          { to: 100.9, n: 2 }, { to: 104.6, n: 7 }
        ],
        ann: [
          { type: 'vband', x1: 0, x2: 'AE', color: 'navy', label: 'A – Tích lũy (Á)' },
          { type: 'vband', x1: 'AE+1', x2: 'LE', color: 'orange', opacity: 0.06, label: 'M – Thao túng (London)' },
          { type: 'vband', x1: 'LE+1', x2: 'end', color: 'green', opacity: 0.06, label: 'D – Phân phối (NY)' },
          { type: 'line', x1: 0, x2: 'end', y: '0.o', color: 'navy', label: 'Midnight Open', labelPos: 'right' },
          { type: 'line', x1: 0, x2: 'M', y: 'AL.l', color: 'orange', label: 'Asian Low', labelPos: 'left', below: true },
          { type: 'point', at: 'M.l', text: 'Judas – quét SSL', color: 'orange' },
          { type: 'zone', x1: 'D', x2: 'D+4', y1: 'D-1.h', y2: 'D+1.l', color: 'blue', label: 'FVG', labelPos: 'right', labelBelow: true }
        ]
      },
      legend: [['navy', 'Tích lũy / Midnight Open'], ['orange', 'Thao túng'], ['green', 'Phân phối']],
      steps: [
        '<b>Tích lũy</b>: phiên Á đi ngang quanh Midnight Open, tạo Asian High và Asian Low.',
        '<b>Thao túng</b>: đầu phiên London giá giảm dưới Midnight Open và <b>quét Asian Low</b>. Người bán theo breakout bị lừa.',
        'Displacement tăng tạo MSS và FVG. Đây là điểm vào lệnh mua tối ưu (mua dưới giá mở cửa ngày).',
        '<b>Phân phối</b>: phiên New York giá tăng mạnh, vượt Asian High. Ngày đóng cửa gần đỉnh: nến ngày O-L-H-C.'
      ],
      note: '<p>Điểm vào tốt nhất của ngày tăng thường nằm <b>dưới</b> giá mở cửa, ngay sau giai đoạn thao túng.</p>'
    },
    {
      title: 'Power of 3 trong một ngày giảm',
      desc: 'Hình ảnh đối xứng: thao túng tăng quét Asian High, sau đó phân phối giảm.',
      chart: {
        seed: 58, start: 100, height: 360,
        seq: [
          { to: 99.3, n: 3 }, { to: 100.4, n: 3, mark: 'AH' }, { to: 99.2, n: 3, mark: 'AL' }, { to: 99.9, n: 3, mark: 'AE' },
          { to: 101.5, n: 4, mark: 'M' }, { big: -1.8, mark: 'D' }, { to: 98.6, n: 4, mark: 'LE' },
          { to: 99.2, n: 2 }, { to: 95.6, n: 7 }
        ],
        ann: [
          { type: 'vband', x1: 0, x2: 'AE', color: 'navy', label: 'A – Tích lũy' },
          { type: 'vband', x1: 'AE+1', x2: 'LE', color: 'orange', opacity: 0.06, label: 'M – Thao túng' },
          { type: 'vband', x1: 'LE+1', x2: 'end', color: 'red', opacity: 0.05, label: 'D – Phân phối' },
          { type: 'line', x1: 0, x2: 'end', y: '0.o', color: 'navy', label: 'Midnight Open', labelPos: 'right' },
          { type: 'line', x1: 0, x2: 'M', y: 'AH.h', color: 'orange', label: 'Asian High', labelPos: 'left' },
          { type: 'point', at: 'M.h', text: 'Judas – quét BSL', color: 'orange' },
          { type: 'zone', x1: 'D', x2: 'D+4', y1: 'D-1.l', y2: 'D+1.h', color: 'red', label: 'FVG', labelPos: 'right', labelBelow: true }
        ]
      },
      legend: [['orange', 'Thao túng'], ['red', 'Phân phối giảm']],
      steps: [
        'Phiên Á tích lũy quanh Midnight Open.',
        'London tăng lên trên Midnight Open, <b>quét Asian High</b>. Đây là Judas Swing.',
        'Nến giảm mạnh tạo MSS giảm và Bearish FVG, điểm bán tối ưu (bán trên giá mở cửa).',
        'Phân phối: giá giảm mạnh trong phiên NY. Nến ngày O-H-L-C.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Power of 3 (AMD) gồm những giai đoạn nào, theo đúng thứ tự?',
      options: ['Analysis – Market – Decision', 'Accumulation – Manipulation – Distribution', 'Asia – Monday – Daily', 'Advance – Move – Drop'],
      answer: 1, explain: 'Tích lũy → Thao túng → Phân phối.' },
    { level: 1, q: 'London Open Killzone theo giờ New York là khung giờ nào?',
      options: ['20:00 – 00:00', '02:00 – 05:00', '07:00 – 10:00', '13:00 – 16:00'],
      answer: 1, explain: 'London Open KZ: 02:00 – 05:00 giờ NY.' },
    { level: 1, q: 'Vào mùa hè (NY dùng EDT), New York AM Killzone (07:00–10:00 NY) tương ứng giờ Việt Nam nào?',
      options: ['07:00 – 10:00', '13:00 – 16:00', '18:00 – 21:00', '21:00 – 00:00'],
      answer: 2, explain: 'Mùa hè chênh 11 giờ: 07:00 + 11 = 18:00; 10:00 + 11 = 21:00.' },
    { level: 2, q: 'Trong một ngày có bias tăng, giai đoạn Manipulation thường biểu hiện thế nào?',
      options: ['Giá tăng mạnh ngay từ đầu phiên Á', 'Giá giảm xuống dưới Midnight Open, quét Asian Low hoặc đáy gần nhất trước khi tăng', 'Giá đi ngang cả ngày', 'Giá tăng vượt PDH ngay lập tức'],
      answer: 1, explain: 'Thao túng đi ngược hướng thật: ngày tăng thì giá giảm trước để quét SSL rồi mới tăng.' },
    { level: 2, q: 'Theo Power of 3, một nến ngày tăng điển hình hình thành theo thứ tự nào?',
      options: ['Open → High → Low → Close', 'Open → Low → High → Close', 'Low → Open → Close → High', 'High → Low → Open → Close'],
      answer: 1, explain: 'Ngày tăng: mở cửa, giảm tạo đáy (thao túng), tăng tạo đỉnh (phân phối), đóng cửa gần đỉnh.' },
    { level: 2, q: 'Biểu đồ chia ngày thành 3 vùng. Vùng 2 tương ứng giai đoạn nào?',
      chart: {
        seed: 36, start: 100, height: 290,
        seq: [
          { to: 100.8, n: 3 }, { to: 99.7, n: 3 }, { to: 100.9, n: 3 }, { to: 100.2, n: 3, mark: 'AE' },
          { to: 98.6, n: 4, mark: 'M' }, { big: 1.7 }, { to: 101.6, n: 4, mark: 'LE' }, { to: 100.9, n: 2 }, { to: 104.6, n: 7 }
        ],
        ann: [
          { type: 'vband', x1: 0, x2: 'AE', color: 'navy', label: 'Vùng 1' },
          { type: 'vband', x1: 'AE+1', x2: 'LE', color: 'orange', opacity: 0.06, label: 'Vùng 2' },
          { type: 'vband', x1: 'LE+1', x2: 'end', color: 'green', opacity: 0.06, label: 'Vùng 3' },
          { type: 'line', x1: 0, x2: 'end', y: '0.o', color: 'navy', label: 'Midnight Open', labelPos: 'right' }
        ]
      },
      options: ['Accumulation (Tích lũy)', 'Manipulation (Thao túng)', 'Distribution (Phân phối)', 'Không thuộc PO3'],
      answer: 1, explain: 'Vùng 2: giá giảm dưới giá mở cửa quét đáy phiên Á rồi đảo chiều. Đây là Manipulation (Judas Swing) trước giai đoạn phân phối tăng ở vùng 3.' },
    { level: 3, q: 'Vào mùa đông (NY dùng EST), London Open Killzone tương ứng giờ Việt Nam nào?',
      options: ['13:00 – 16:00', '14:00 – 17:00', '19:00 – 22:00', '08:00 – 11:00'],
      answer: 1, explain: 'Mùa đông chênh 12 giờ: 02:00 + 12 = 14:00; 05:00 + 12 = 17:00.' },
    { level: 3, q: 'Bias ngày giảm. Phiên London giá tăng quét Asian High, sau đó M5 có MSS giảm kèm Bearish FVG. Kế hoạch hợp lý nhất?',
      options: ['Mua vì giá vừa phá đỉnh phiên Á', 'Bán tại Bearish FVG, stop loss trên đỉnh Judas Swing, mục tiêu Asian Low rồi PDL', 'Đứng ngoài cả ngày', 'Bán ngay giữa phiên Á'],
      answer: 1, explain: 'Đây là Manipulation trong ngày giảm. Sau sweep + MSS, vào lệnh bán tại FVG, mục tiêu là thanh khoản phía dưới.' },
    { level: 3, q: 'Vì sao không nên vào lệnh theo chiến lược PO3 ngay giữa phiên Á?',
      options: ['Vì phiên Á luôn có tin tức mạnh', 'Vì đó là giai đoạn tích lũy, biên độ hẹp, chưa có thao túng; vào lệnh sớm dễ bị quét khi London mở cửa', 'Vì sàn đóng cửa', 'Vì spread bằng 0'],
      answer: 1, explain: 'Phiên Á chính là nơi tạo thanh khoản cho London quét. Kiên nhẫn chờ giai đoạn Manipulation hoàn tất.' }
  ]
},

/* ======================================================
   BÀI 9 — PHÂN TÍCH ĐA KHUNG THỜI GIAN
   ====================================================== */
{
  id: 'l9',
  level: 3,
  duration: '40 phút',
  title: 'Phân tích đa khung thời gian (Top-down) & POI',
  summary: 'Kết hợp khung lớn (bias), khung trung (POI) và khung nhỏ (entry), xác định Draw on Liquidity.',
  goals: 'Xây dựng quy trình phân tích từ khung lớn xuống khung nhỏ, chọn POI chất lượng và vào lệnh với stop loss ngắn.',
  theory: `
    <h2>1. Ba vai trò của khung thời gian</h2>
    <div class="def">
      <div>HTF – Khung lớn</div>
      <div>Xác định <b>bias</b> (hướng ưu tiên) và <b>Draw on Liquidity</b> (giá đang hướng tới đâu). Ví dụ: Weekly, Daily, H4.</div>
      <div>MTF – Khung trung</div>
      <div>Xác định <b>POI</b> (Point of Interest): Order Block, FVG, Breaker trong Discount/Premium. Ví dụ: H4, H1.</div>
      <div>LTF – Khung nhỏ</div>
      <div>Tìm <b>điểm vào chính xác</b>: chờ sweep + CHoCH/MSS tại POI. Ví dụ: M15, M5, M1.</div>
    </div>

    <h2>2. Các bộ khung thời gian phổ biến</h2>
    <div class="table-wrap"><table>
      <tr><th>Phong cách</th><th>HTF (Bias)</th><th>MTF (POI)</th><th>LTF (Entry)</th><th>Thời gian giữ lệnh</th></tr>
      <tr><td>Swing</td><td>Weekly / Daily</td><td>H4</td><td>H1 / M15</td><td>Vài ngày – vài tuần</td></tr>
      <tr><td>Intraday</td><td>Daily / H4</td><td>H1 / M15</td><td>M5 / M1</td><td>Vài giờ – trong ngày</td></tr>
      <tr><td>Scalping</td><td>H1</td><td>M15</td><td>M1</td><td>Vài phút – 1 giờ</td></tr>
    </table></div>
    <p>Quy tắc chung: tỉ lệ giữa các khung khoảng <b>1:4 đến 1:6</b>.</p>

    <h2>3. Draw on Liquidity (DOL)</h2>
    <p><b>Draw on Liquidity</b> là "nam châm" mà giá đang hướng tới trên khung lớn. Trả lời câu hỏi: <i>"Giá muốn đi đâu tiếp theo?"</i></p>
    <ul>
      <li>Thanh khoản bên ngoài: PDH/PDL, PWH/PWL, đỉnh/đáy swing H4–D1, Equal Highs/Lows.</li>
      <li>Thanh khoản bên trong: FVG chưa lấp trên D1/H4.</li>
    </ul>
    <p>Xác định DOL giúp bạn biết <b>hướng giao dịch</b> và <b>mục tiêu chốt lời</b>.</p>

    <h2>4. Tiêu chí chọn POI tốt</h2>
    <ul class="checklist">
      <li>Nằm <b>thuận bias</b> HTF.</li>
      <li>Nằm trong <b>Discount</b> (mua) hoặc <b>Premium</b> (bán) của dealing range.</li>
      <li>Là OB/FVG/Breaker <b>hợp lệ</b>, chưa bị mitigate.</li>
      <li>Có <b>thanh khoản đã bị quét</b> trước đó hoặc IDM bị quét khi tiếp cận POI.</li>
      <li>Có <b>hợp lưu</b>: trùng OTE, trùng FVG HTF.</li>
    </ul>

    <h2>5. Khi các khung mâu thuẫn</h2>
    <p>Khung lớn luôn có trọng số cao hơn. Khi HTF tăng mà LTF đang giảm, LTF chỉ là <b>nhịp điều chỉnh</b>. Chỉ vào lệnh khi LTF <b>quay lại đồng thuận</b> với HTF tại POI (CHoCH theo hướng HTF).</p>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>HTF cho hướng và mục tiêu, MTF cho vùng, LTF cho thời điểm.</li>
        <li>Draw on Liquidity: giá đang hướng tới thanh khoản nào?</li>
        <li>Chỉ vào lệnh khi LTF đồng thuận với HTF tại POI.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Quy trình Top-down 6 bước</h2>
    <ol class="steps">
      <li><b>Daily</b>: xác định cấu trúc (tăng/giảm), Strong/Weak high-low, và <b>Draw on Liquidity</b>. Kết luận bias.</li>
      <li><b>H4</b>: xác định dealing range hiện tại, mức 50%, đánh dấu các POI trong Discount/Premium đúng bias.</li>
      <li><b>H1</b>: tinh chỉnh POI, đánh dấu thanh khoản nội bộ (IDM, EQL/EQH) trước POI.</li>
      <li><b>Chờ</b> giá đi vào POI, ưu tiên trong <b>Killzone</b>.</li>
      <li><b>M5/M15</b>: chờ sweep thanh khoản + <b>CHoCH/MSS</b> theo hướng bias, đánh dấu FVG/OB tạo ra MSS.</li>
      <li><b>Vào lệnh</b> tại FVG/OB LTF. SL dưới/trên điểm quét. TP1 tại thanh khoản gần, TP2 tại DOL của HTF.</li>
    </ol>

    <h3>Mẫu kế hoạch giao dịch (điền trước mỗi phiên)</h3>
    <div class="table-wrap"><table>
      <tr><th>Mục</th><th>Nội dung</th></tr>
      <tr><td>Sản phẩm / Ngày</td><td>EUR/USD – Thứ Ba</td></tr>
      <tr><td>Bias Daily</td><td>Tăng. DOL: PWH tại 1.0950</td></tr>
      <tr><td>POI H4</td><td>Bullish FVG 1.0835 – 1.0850 (Discount, trùng OTE)</td></tr>
      <tr><td>Thanh khoản trước POI</td><td>EQL H1 tại 1.0858 (IDM)</td></tr>
      <tr><td>Kịch bản vào lệnh</td><td>London KZ: giá quét EQL, vào FVG H4, M5 có MSS tăng → mua tại FVG M5</td></tr>
      <tr><td>Hủy kịch bản khi</td><td>H4 đóng cửa dưới 1.0820</td></tr>
      <tr><td>SL / TP</td><td>SL dưới đáy quét; TP1 PDH 1.0905; TP2 PWH 1.0950</td></tr>
    </table></div>

    <div class="callout danger">
      <b class="c-title">Những kèo nên BỎ QUA</b>
      <ul>
        <li>POI ngược bias khung lớn.</li>
        <li>POI mua nằm trong Premium (hoặc POI bán nằm trong Discount).</li>
        <li>Giá đã chạm DOL (mục tiêu) trong ngày, phần lớn chuyển động đã xong.</li>
        <li>Không có MSS ở LTF dù giá đã vào POI.</li>
        <li>Ngay trước tin tức mạnh.</li>
      </ul>
    </div>
  `,
  examples: [
    {
      title: 'Khung H4: xác định bias và POI',
      desc: 'Xu hướng tăng với BOS. Nhịp tăng để lại FVG trong vùng Discount, đây là POI.',
      chart: {
        seed: 10, start: 100, height: 360,
        seq: [
          { to: 110, n: 7, mark: 'H1' }, { to: 104, n: 4, mark: 'L1' }, { big: 4, mark: 'D' },
          { to: 116, n: 5, mark: 'H2' }, { to: 107.2, n: 6, mark: 'P' }
        ],
        ann: [
          { type: 'fib', x1: 'L1', x2: 'end', from: 'L1.l', to: 'H2.h', pd: true, levels: [0, 0.5, 1] },
          { type: 'zone', x1: 'D', x2: 'end', y1: 'D-1.h', y2: 'D+1.l', color: 'blue', label: 'POI: FVG H4', labelPos: 'right', labelInside: true },
          { type: 'line', x1: 'H1', x2: 'D+2', y: 'H1.h', color: 'navy', dash: false, label: 'BOS', labelPos: 'mid' },
          { type: 'line', x1: 'H2', x2: 'end', y: 'H2.h', color: 'orange', label: 'DOL: BSL', labelPos: 'left' }
        ]
      },
      legend: [['blue', 'POI (FVG H4)'], ['orange', 'Draw on Liquidity'], ['green', 'Discount']],
      steps: [
        '<b>Bias</b>: H4 tăng với BOS rõ ràng. Draw on Liquidity là BSL phía trên đỉnh gần nhất.',
        '<b>Dealing range</b>: từ đáy L1 đến đỉnh H2. Vùng dưới 50% là Discount.',
        '<b>POI</b>: FVG tạo bởi displacement phá đỉnh, nằm trong Discount, rất lý tưởng.',
        'Giá đang điều chỉnh vào POI. Bước tiếp theo: chuyển xuống M5 tìm điểm vào.'
      ]
    },
    {
      title: 'Khung M5: điểm vào lệnh trong POI H4',
      desc: 'Giá đi vào POI H4, quét đáy nội bộ, tạo MSS tăng và để lại FVG nhỏ để vào lệnh.',
      chart: {
        seed: 13, start: 110, height: 360,
        seq: [
          { to: 108.6, n: 4 }, { to: 109.4, n: 2 }, { to: 106.6, n: 5, mark: 'IL' }, { to: 107.6, n: 2, mark: 'LH2' },
          { to: 105.6, n: 3, mark: 'SW' }, { big: 2.4, mark: 'D' }, { to: 108.8, n: 2 }, { to: 107.0, n: 3, mark: 'E' }, { to: 112, n: 6 }
        ],
        ann: [
          { type: 'zone', x1: 0, x2: 'end', y1: 104.5, y2: 107.5, color: 'blue', opacity: 0.07, dash: true, label: 'POI H4 (FVG)', labelPos: 'left', labelBelow: true },
          { type: 'line', x1: 'IL', x2: 'SW', y: 'IL.l', color: 'orange', label: 'SSL', labelPos: 'left', below: true },
          { type: 'point', at: 'SW.l', text: 'Sweep', color: 'orange' },
          { type: 'line', x1: 'LH2', x2: 'D+1', y: 'LH2.h', color: 'navy', dash: false, label: 'MSS', labelPos: 'left' },
          { type: 'zone', x1: 'D', x2: 'E+1', y1: 'D-1.h', y2: 'D+1.l', color: 'purple', label: 'FVG M5', labelPos: 'mid', labelInside: true },
          { type: 'trade', x1: 'E', x2: 'end', entry: 107.2, sl: 105.0, tp: 112 }
        ]
      },
      legend: [['blue', 'POI H4'], ['orange', 'Thanh khoản bị quét'], ['purple', 'FVG M5 – entry']],
      steps: [
        'Trên M5, giá đang giảm (nhịp điều chỉnh của H4) và đi vào vùng POI H4.',
        'Giá <b>quét SSL</b> của đáy nội bộ gần nhất, bên trong POI.',
        'Displacement tăng phá đỉnh LH gần nhất → <b>MSS tăng</b>, để lại FVG M5.',
        '<b>Entry</b> tại FVG M5, <b>SL</b> dưới đáy quét, <b>TP</b> tại DOL của H4. Stop loss rất ngắn so với nếu vào trên H4, R:R khoảng 1:2 đến 1:3 hoặc hơn.'
      ],
      note: '<p>Khung lớn cho bạn <b>hướng và vùng</b>, khung nhỏ cho bạn <b>thời điểm và stop loss ngắn</b>. Đây là cách tạo R:R cao trong ICT.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'Vai trò chính của khung thời gian lớn (HTF) là gì?',
      options: ['Tìm điểm vào chính xác', 'Xác định bias (hướng ưu tiên) và Draw on Liquidity', 'Đặt stop loss', 'Đếm số nến'],
      answer: 1, explain: 'HTF cho bức tranh tổng thể: hướng giao dịch và mục tiêu thanh khoản.' },
    { level: 1, q: 'Bộ khung thời gian nào phù hợp cho giao dịch intraday?',
      options: ['Monthly → Weekly → Daily', 'Daily/H4 → H1/M15 → M5/M1', 'M1 → M1 → M1', 'Weekly → M1 → Daily'],
      answer: 1, explain: 'Intraday: HTF Daily/H4, MTF H1/M15, LTF M5/M1.' },
    { level: 2, q: '"Draw on Liquidity" là gì?',
      options: ['Vẽ đường xu hướng', 'Mục tiêu thanh khoản mà giá đang hướng tới trên khung lớn', 'Lệnh rút tiền', 'Một loại chỉ báo'],
      answer: 1, explain: 'DOL là thanh khoản "hút" giá: đỉnh/đáy lớn, PDH/PDL, FVG HTF chưa lấp.' },
    { level: 2, q: 'Thứ tự đúng của quy trình phân tích Top-down là gì?',
      options: ['Vào lệnh M1 → Xem Daily → Đặt TP', 'Bias Daily → POI H4/H1 → Chờ giá vào POI → MSS ở M5 → Vào lệnh', 'Chọn POI bất kỳ → Vào lệnh → Xem bias sau', 'Xem M1 → Xem M5 → Vào lệnh'],
      answer: 1, explain: 'Phân tích từ lớn đến nhỏ: hướng → vùng → thời điểm.' },
    { level: 2, q: 'Giá đã đi vào POI H4 nhưng trên M5 chưa có CHoCH/MSS theo hướng bias. Nên làm gì?',
      options: ['Vào lệnh ngay vì đã chạm POI', 'Kiên nhẫn chờ xác nhận MSS ở LTF; nếu giá phá qua POI thì hủy kịch bản', 'Vào lệnh ngược lại', 'Tăng khối lượng gấp đôi'],
      answer: 1, explain: 'POI là vùng, không phải điểm. Chờ LTF xác nhận giúp tránh "bắt dao rơi" khi POI thất bại.' },
    { level: 3, q: 'Trên biểu đồ M5 (giá đang trong POI H4 tăng), điểm vào lệnh nào tối ưu nhất?',
      chart: {
        seed: 13, start: 110, height: 300,
        seq: [
          { to: 108.6, n: 4 }, { to: 109.4, n: 2, mark: 'PD' }, { to: 106.6, n: 5, mark: 'IL' }, { to: 107.6, n: 2, mark: 'LH2' },
          { to: 105.6, n: 3, mark: 'SW' }, { big: 2.4, mark: 'D' }, { to: 108.8, n: 2, mark: 'T' }, { to: 107.0, n: 3, mark: 'E' }, { to: 109, n: 3 }
        ],
        ann: [
          { type: 'zone', x1: 0, x2: 'end', y1: 104.5, y2: 107.5, color: 'blue', opacity: 0.07, dash: true, label: 'POI H4', labelPos: 'left', labelBelow: true },
          { type: 'point', at: 'PD.h', text: 'A', color: 'navy' },
          { type: 'point', at: 'SW.l', text: 'B', color: 'navy' },
          { type: 'point', at: 'T.h', text: 'C', color: 'navy' },
          { type: 'point', at: 'E.l', text: 'D', color: 'navy' }
        ]
      },
      options: ['A – trước khi giá vào POI', 'B – ngay khi giá đang rơi quét đáy, chưa có xác nhận', 'C – mua đuổi tại đỉnh sau displacement', 'D – giá hồi về FVG sau khi đã quét thanh khoản và có MSS tăng'],
      answer: 3, explain: 'D hội tụ đủ: trong POI H4, sau sweep, sau MSS, tại FVG hồi. A quá sớm, B là bắt dao rơi, C là mua đuổi với stop loss xa.' },
    { level: 3, q: 'HTF (H4) đang giảm rõ ràng, LTF (M15) đang tăng mạnh. Trader intraday nên hiểu thế nào?',
      options: ['H4 đã đảo chiều tăng, mua mạnh', 'M15 tăng chỉ là nhịp hồi của H4; chờ giá lên Premium/POI bán của H4 và có CHoCH giảm ở M15 để bán', 'Không bao giờ giao dịch', 'Mua trên M15 với khối lượng lớn'],
      answer: 1, explain: 'HTF có trọng số cao hơn. Nhịp tăng LTF là cơ hội tìm điểm bán giá tốt khi nó kết thúc tại POI HTF.' },
    { level: 3, q: 'Bias Daily tăng, DOL là PDH. Sáng nay giá đã tăng chạm PDH. Hành động hợp lý?',
      options: ['Mua đuổi thêm vì xu hướng tăng', 'Hạn chế mở lệnh mua mới: mục tiêu đã đạt, chờ cấu trúc và DOL mới', 'Bán toàn lực vì chắc chắn đảo chiều', 'Bỏ stop loss'],
      answer: 1, explain: 'Khi DOL đã bị lấy, phần lớn chuyển động đã hoàn thành. Chờ đánh giá lại bức tranh và mục tiêu mới.' },
    { level: 3, q: 'Kèo nào sau đây nên BỎ QUA?',
      options: ['POI mua trong Discount, thuận bias Daily, sau khi quét IDM, có MSS ở M5 trong London KZ', 'POI mua nằm trong Premium của uptrend, không có sweep, 10 phút trước tin CPI', 'Bearish FVG ở Premium của downtrend H4, có MSS giảm ở M5 trong NY KZ', 'Breaker tăng trùng OTE trong uptrend'],
      answer: 1, explain: 'Kèo B vi phạm nhiều tiêu chí: mua giá đắt (Premium), không có sweep, và ngay trước tin mạnh.' }
  ]
},

/* ======================================================
   BÀI 10 — MÔ HÌNH VÀO LỆNH HOÀN CHỈNH & QUẢN TRỊ RỦI RO
   ====================================================== */
{
  id: 'l10',
  level: 3,
  duration: '45 phút',
  title: 'Mô hình vào lệnh hoàn chỉnh & Quản trị rủi ro',
  summary: 'Tổng hợp mô hình ICT 2022, Silver Bullet, công thức tính khối lượng, R:R, kỳ vọng và kỷ luật giao dịch.',
  goals: 'Ghép toàn bộ kiến thức thành một hệ thống giao dịch có quy tắc rõ ràng, kèm quản trị vốn để tồn tại lâu dài.',
  theory: `
    <h2>1. Mô hình ICT 2022 (Mentorship Model)</h2>
    <p>Đây là mô hình vào lệnh tổng hợp, sử dụng gần như mọi khái niệm đã học:</p>
    <ol class="steps">
      <li><b>Bias HTF & Draw on Liquidity</b>: xác định hướng và mục tiêu trên Daily/H4.</li>
      <li><b>Thời gian</b>: chỉ tìm setup trong Killzone (London hoặc New York AM).</li>
      <li><b>Liquidity Sweep</b>: giá quét thanh khoản ngược hướng bias (ví dụ bias tăng → quét SSL).</li>
      <li><b>Displacement + MSS</b>: nến lực phá cấu trúc theo hướng bias, để lại FVG.</li>
      <li><b>Entry</b>: lệnh Limit tại FVG (hoặc OB) vừa tạo. Ưu tiên FVG nằm trong Discount (mua) / Premium (bán) của nhịp displacement.</li>
      <li><b>SL / TP</b>: SL ngoài điểm quét. TP tại thanh khoản đối diện (DOL).</li>
    </ol>

    <h2>2. ICT Silver Bullet</h2>
    <ul>
      <li>Khung giờ: <b>10:00 – 11:00 NY</b> (cũng có 03:00–04:00 và 14:00–15:00).</li>
      <li>Xác định thanh khoản mục tiêu gần nhất (đỉnh/đáy trong phiên).</li>
      <li>Trong khung giờ, chờ <b>FVG đầu tiên</b> hình thành theo hướng thanh khoản mục tiêu (thường sau một cú quét).</li>
      <li>Vào lệnh tại FVG, SL ngoài đỉnh/đáy gần nhất, TP tại thanh khoản mục tiêu.</li>
    </ul>

    <h2>3. Quản trị rủi ro: phần quan trọng nhất</h2>
    <h3>3.1. Rủi ro mỗi lệnh</h3>
    <p>Chỉ rủi ro <b>0.5% – 1% tài khoản</b> cho mỗi lệnh. Với 1%, bạn cần thua 10 lệnh liên tiếp mới mất khoảng 10% tài khoản, đủ thời gian để điều chỉnh.</p>

    <h3>3.2. Công thức tính khối lượng</h3>
    <div class="callout">
      <b class="c-title">Khối lượng (lot) = Số tiền rủi ro ÷ (Khoảng cách SL × Giá trị 1 đơn vị giá của 1 lot)</b>
      <ul>
        <li><b>Forex (cặp USD đứng sau, ví dụ EUR/USD)</b>: 1 pip của 1 lot chuẩn = 10 USD. Lot = Rủi ro USD ÷ (SL pip × 10).</li>
        <li><b>Vàng XAU/USD</b>: 1 lot = 100 oz, giá di chuyển 1 USD = 100 USD/lot. Lot = Rủi ro USD ÷ (Khoảng cách SL theo USD × 100).</li>
      </ul>
    </div>

    <h3>3.3. Tỉ lệ R:R và kỳ vọng</h3>
    <p><b>Kỳ vọng mỗi lệnh (R) = Tỉ lệ thắng × R:R − Tỉ lệ thua × 1</b></p>
    <div class="table-wrap"><table>
      <tr><th>Tỉ lệ thắng</th><th>R:R 1:1</th><th>R:R 1:2</th><th>R:R 1:3</th></tr>
      <tr><td>30%</td><td>−0.4R</td><td>−0.1R</td><td><b>+0.2R</b></td></tr>
      <tr><td>40%</td><td>−0.2R</td><td><b>+0.2R</b></td><td><b>+0.6R</b></td></tr>
      <tr><td>50%</td><td>0</td><td><b>+0.5R</b></td><td><b>+1.0R</b></td></tr>
    </table></div>
    <p>Với R:R từ 1:2 trở lên, bạn <b>không cần thắng quá nửa số lệnh</b> vẫn có lãi.</p>

    <h3>3.4. Quy tắc bảo vệ tài khoản</h3>
    <ul class="checklist">
      <li>Giới hạn lỗ ngày: tối đa <b>2%</b> hoặc <b>2 lệnh thua</b>, sau đó dừng giao dịch trong ngày.</li>
      <li>Giới hạn lỗ tuần: tối đa <b>4–5%</b>.</li>
      <li>Chốt lời một phần (ví dụ 50%) tại TP1, dời SL về điểm hòa vốn.</li>
      <li>Không dời SL ra xa, không gồng lỗ, không gấp thếp (martingale).</li>
      <li>Không "trả thù thị trường" sau lệnh thua.</li>
    </ul>

    <h2>4. Nhật ký giao dịch</h2>
    <p>Mỗi lệnh ghi lại: ngày giờ, sản phẩm, bias, POI, killzone, lý do vào, entry/SL/TP, khối lượng, kết quả (R), ảnh chụp trước và sau, cảm xúc, bài học. Sau mỗi 20–30 lệnh, thống kê để biết setup nào hiệu quả nhất.</p>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Mô hình: Bias → Killzone → Sweep → Displacement/MSS → FVG Entry → TP tại DOL.</li>
        <li>Rủi ro 0.5–1%/lệnh, R:R ≥ 1:2, có giới hạn lỗ ngày/tuần.</li>
        <li>Lợi nhuận đến từ kỳ vọng dương lặp lại nhiều lần và kỷ luật, không phải từ một lệnh.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Checklist trước khi vào lệnh</h2>
    <p>In ra hoặc dán cạnh màn hình. Chỉ vào lệnh khi tích đủ <b>tối thiểu 8/10</b> mục, trong đó các mục có dấu * là bắt buộc.</p>
    <ul class="checklist">
      <li>* Bias HTF rõ ràng và lệnh thuận bias</li>
      <li>* Xác định được Draw on Liquidity (mục tiêu)</li>
      <li>* Giá đang ở POI hợp lệ trong Discount (mua) / Premium (bán)</li>
      <li>Đang trong Killzone (London hoặc NY AM)</li>
      <li>* Đã có cú quét thanh khoản (SSL cho lệnh mua / BSL cho lệnh bán)</li>
      <li>* Có Displacement và MSS ở khung nhỏ</li>
      <li>Entry tại FVG/OB vừa hình thành</li>
      <li>* SL đặt ngoài điểm vô hiệu; R:R tối thiểu 1:2</li>
      <li>Không có tin mạnh trong 30 phút tới</li>
      <li>* Khối lượng đã tính đúng theo rủi ro ≤ 1%</li>
    </ul>

    <h3>Ví dụ tính khối lượng</h3>
    <div class="table-wrap"><table>
      <tr><th>Tình huống</th><th>Tính toán</th><th>Kết quả</th></tr>
      <tr><td>Vốn 10,000 USD, rủi ro 1%, EUR/USD, SL 20 pip</td><td>100 ÷ (20 × 10)</td><td><b>0.50 lot</b></td></tr>
      <tr><td>Vốn 5,000 USD, rủi ro 1%, XAU/USD, SL cách 5 USD</td><td>50 ÷ (5 × 100)</td><td><b>0.10 lot</b></td></tr>
      <tr><td>Vốn 2,000 USD, rủi ro 0.5%, EUR/USD, SL 8 pip</td><td>10 ÷ (8 × 10)</td><td><b>0.12 lot</b> (làm tròn xuống)</td></tr>
    </table></div>

    <h3>Quản lý lệnh sau khi vào</h3>
    <ol class="steps">
      <li>Đặt sẵn SL và TP ngay khi vào lệnh. Không để lệnh "trần".</li>
      <li>Khi giá đạt <b>1R</b> hoặc tạo BOS mới theo hướng lệnh: có thể dời SL về hòa vốn.</li>
      <li>Tại <b>TP1</b> (thanh khoản gần): chốt 50%. Phần còn lại hướng tới DOL.</li>
      <li>Ghi nhật ký ngay sau khi đóng lệnh, kèm ảnh chụp.</li>
    </ol>

    <div class="callout tip">
      <b class="c-title">Lộ trình luyện tập đề xuất</b>
      <ol>
        <li><b>Backtest</b> 50–100 setup trên dữ liệu quá khứ với checklist này.</li>
        <li><b>Demo</b> 1–2 tháng, tuân thủ tuyệt đối quy tắc rủi ro.</li>
        <li><b>Tài khoản thật nhỏ</b>, rủi ro 0.25–0.5%, chỉ tăng khi có thống kê kỳ vọng dương sau ít nhất 30–50 lệnh.</li>
      </ol>
    </div>
  `,
  examples: [
    {
      title: 'Mô hình ICT 2022 – Lệnh MUA hoàn chỉnh',
      desc: 'Bias tăng. Trong NY Killzone: quét SSL → Displacement & MSS → vào lệnh tại FVG → TP tại BSL.',
      chart: {
        seed: 42, start: 104, height: 370,
        seq: [
          { to: 106.5, n: 4, mark: 'EH' }, { to: 103.2, n: 4, mark: 'L1' }, { to: 105.4, n: 3, mark: 'MH' },
          { to: 101.8, n: 3, mark: 'SW' }, { big: 3.2, mark: 'D' }, { to: 106, n: 2, mark: 'T' },
          { to: 104.2, n: 3, mark: 'E' }, { to: 109.5, n: 7 }
        ],
        ann: [
          { type: 'vband', x1: 'MH', x2: 'end', color: 'blue', opacity: 0.05, label: 'New York AM Killzone' },
          { type: 'line', x1: 'EH', x2: 'end', y: 'EH.h', color: 'green', label: '④ TP: BSL (DOL)', labelPos: 'left' },
          { type: 'line', x1: 'L1', x2: 'SW', y: 'L1.l', color: 'orange', label: 'SSL', labelPos: 'left', below: true },
          { type: 'point', at: 'SW.l', text: '① Sweep SSL', color: 'orange' },
          { type: 'line', x1: 'MH', x2: 'D+1', y: 'MH.h', color: 'navy', dash: false, label: '② MSS', labelPos: 'left' },
          { type: 'zone', x1: 'D', x2: 'E+1', y1: 'D-1.h', y2: 'D+1.l', color: 'purple', label: '③ FVG', labelPos: 'left', labelInside: true },
          { type: 'trade', x1: 'E', x2: 'end', entry: 104.4, sl: 101.4, tp: 'EH.h' }
        ]
      },
      legend: [['orange', 'Bước 1: Sweep'], ['navy', 'Bước 2: MSS'], ['purple', 'Bước 3: FVG Entry'], ['green', 'Bước 4: Mục tiêu']],
      steps: [
        '<b>Bối cảnh</b>: bias Daily tăng, DOL là đỉnh phía trên (BSL). Đang trong NY AM Killzone.',
        '<b>① Sweep</b>: giá giảm quét SSL dưới đáy gần nhất, thanh khoản cho Smart Money mua.',
        '<b>② Displacement + MSS</b>: nến tăng mạnh phá đỉnh gần nhất, xác nhận ý định tăng.',
        '<b>③ Entry</b>: Buy Limit tại FVG vừa hình thành. SL dưới đáy quét (+ buffer).',
        '<b>④ TP</b>: tại BSL (DOL). R:R khoảng 1:2 trở lên. Chốt 50% tại đỉnh nội bộ gần, dời SL về hòa vốn.'
      ],
      note: '<p>Khi đủ 4 bước trong đúng bối cảnh (bias + killzone), đây là setup có xác suất và R:R cao nhất trong hệ thống ICT.</p>'
    },
    {
      title: 'Silver Bullet – Lệnh BÁN',
      desc: 'Khung 10:00–11:00 NY, bias giảm. Quét BSL nội phiên, FVG giảm đầu tiên là điểm vào.',
      chart: {
        seed: 48, start: 100, height: 370,
        seq: [
          { to: 97.6, n: 4, mark: 'EL' }, { to: 100.6, n: 4, mark: 'H1' }, { to: 98.8, n: 3, mark: 'ML' },
          { to: 101.2, n: 3, mark: 'SW' }, { big: -2.8, mark: 'D' }, { to: 97.9, n: 2 },
          { to: 99.3, n: 3, mark: 'E' }, { to: 95.2, n: 7 }
        ],
        ann: [
          { type: 'vband', x1: 'ML', x2: 'E+3', color: 'purple', opacity: 0.06, label: 'Silver Bullet 10:00 – 11:00 NY' },
          { type: 'line', x1: 'H1', x2: 'SW', y: 'H1.h', color: 'orange', label: 'BSL', labelPos: 'left' },
          { type: 'point', at: 'SW.h', text: 'Sweep BSL', color: 'orange' },
          { type: 'line', x1: 'ML', x2: 'D+1', y: 'ML.l', color: 'navy', dash: false, label: 'MSS', labelPos: 'left', below: true },
          { type: 'zone', x1: 'D', x2: 'E+1', y1: 'D-1.l', y2: 'D+1.h', color: 'red', label: 'FVG đầu tiên', labelPos: 'left', labelInside: true },
          { type: 'line', x1: 'EL', x2: 'end', y: 'EL.l', color: 'green', label: 'TP: SSL', labelPos: 'left', below: true },
          { type: 'trade', x1: 'E', x2: 'end', entry: 99.2, sl: 101.6, tp: 'EL.l' }
        ]
      },
      legend: [['orange', 'Sweep BSL'], ['red', 'FVG giảm'], ['green', 'Mục tiêu SSL']],
      steps: [
        'Bias giảm. Thanh khoản mục tiêu là SSL dưới đáy gần nhất của phiên.',
        'Trong khung Silver Bullet, giá tăng quét BSL trên đỉnh gần nhất.',
        'Nến giảm mạnh phá đáy nội bộ (MSS) và tạo <b>FVG giảm đầu tiên</b> trong khung giờ.',
        'Sell Limit tại FVG, SL trên đỉnh quét, TP tại SSL. Lệnh đạt mục tiêu trong khung giờ.'
      ]
    },
    {
      title: 'Tính khối lượng và kỳ vọng cho một chuỗi lệnh',
      desc: 'Ví dụ thực tế về cách quản trị vốn biến một hệ thống có tỉ lệ thắng 40% thành có lãi.',
      html: `
        <div class="table-wrap"><table>
          <tr><th>Thông số</th><th>Giá trị</th></tr>
          <tr><td>Vốn ban đầu</td><td>10,000 USD</td></tr>
          <tr><td>Rủi ro mỗi lệnh</td><td>1% = 100 USD (1R)</td></tr>
          <tr><td>Số lệnh trong tháng</td><td>20 lệnh</td></tr>
          <tr><td>Tỉ lệ thắng</td><td>40% → 8 lệnh thắng, 12 lệnh thua</td></tr>
          <tr><td>R:R trung bình</td><td>1:3</td></tr>
          <tr><td>Lợi nhuận từ lệnh thắng</td><td>8 × 3R = +24R = +2,400 USD</td></tr>
          <tr><td>Thua lỗ từ lệnh thua</td><td>12 × 1R = −12R = −1,200 USD</td></tr>
          <tr><td><b>Kết quả ròng</b></td><td><b>+12R = +1,200 USD (+12%)</b></td></tr>
          <tr><td>Kỳ vọng mỗi lệnh</td><td>0.4 × 3 − 0.6 × 1 = <b>+0.6R</b></td></tr>
        </table></div>`,
      steps: [
        'Dù thua nhiều hơn thắng (12 thua / 8 thắng), tài khoản vẫn tăng 12% nhờ R:R 1:3.',
        'Với rủi ro 1%, chuỗi 5 lệnh thua liên tiếp chỉ làm mất khoảng 5%, hoàn toàn có thể phục hồi.',
        'Nếu rủi ro 10%/lệnh, cùng chuỗi 5 lệnh thua sẽ mất khoảng 41% tài khoản, rất khó phục hồi. Đây là lý do quản trị rủi ro quan trọng hơn điểm vào lệnh.'
      ],
      note: '<p>Hãy tập trung vào việc <b>thực hiện đúng quy trình</b> cho mỗi lệnh. Kết quả của từng lệnh là ngẫu nhiên; kết quả của 100 lệnh mới phản ánh hệ thống.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'Mức rủi ro khuyến nghị cho mỗi lệnh là bao nhiêu phần trăm tài khoản?',
      options: ['0.5% – 1%', '5% – 10%', '20%', 'Tùy cảm giác'],
      answer: 0, explain: 'Rủi ro nhỏ giúp tài khoản chịu được chuỗi thua liên tiếp, điều chắc chắn sẽ xảy ra.' },
    { level: 1, q: 'Thứ tự đúng của mô hình ICT 2022 là gì?',
      options: ['Entry → Sweep → MSS → Bias', 'Bias HTF → Killzone → Sweep thanh khoản → Displacement/MSS → Entry tại FVG → TP tại DOL', 'MSS → Bias → Entry → Sweep', 'Entry ngẫu nhiên → Đặt SL sau'],
      answer: 1, explain: 'Mô hình đi từ bối cảnh (bias, thời gian) đến tín hiệu (sweep, MSS) rồi mới đến entry.' },
    { level: 2, q: 'Vốn 10,000 USD, rủi ro 1%, giao dịch EUR/USD với SL 20 pip (1 pip/lot = 10 USD). Khối lượng là bao nhiêu?',
      options: ['0.05 lot', '0.5 lot', '1 lot', '5 lot'],
      answer: 1, explain: 'Rủi ro = 100 USD. Lot = 100 ÷ (20 × 10) = 0.5 lot.' },
    { level: 2, q: 'Vốn 5,000 USD, rủi ro 1%, giao dịch XAU/USD với SL cách entry 5 USD (1 lot = 100 oz). Khối lượng là bao nhiêu?',
      options: ['0.01 lot', '0.1 lot', '0.5 lot', '1 lot'],
      answer: 1, explain: 'Rủi ro = 50 USD. Mỗi lot mất 5 × 100 = 500 USD khi chạm SL. Lot = 50 ÷ 500 = 0.1 lot.' },
    { level: 2, q: 'Khung giờ Silver Bullet phổ biến nhất trong phiên New York (giờ NY) là?',
      options: ['08:00 – 09:00', '10:00 – 11:00', '12:00 – 13:00', '16:00 – 17:00'],
      answer: 1, explain: 'Silver Bullet NY AM: 10:00 – 11:00 giờ New York.' },
    { level: 2, q: 'Entry 1.0800, SL 1.0780, TP 1.0860. Tỉ lệ R:R là bao nhiêu?',
      options: ['1:1', '1:2', '1:3', '1:4'],
      answer: 2, explain: 'Rủi ro 20 pip, lợi nhuận 60 pip → R:R = 1:3.' },
    { level: 3, q: 'Theo biểu đồ (lệnh mua theo mô hình ICT 2022), đặt Stop Loss ở đâu hợp lý nhất?',
      chart: {
        seed: 42, start: 104, height: 300,
        seq: [
          { to: 106.5, n: 4, mark: 'EH' }, { to: 103.2, n: 4, mark: 'L1' }, { to: 105.4, n: 3, mark: 'MH' },
          { to: 101.8, n: 3, mark: 'SW' }, { big: 3.2, mark: 'D' }, { to: 106, n: 2 }, { to: 104.4, n: 3, mark: 'E' }
        ],
        ann: [
          { type: 'point', at: 'SW.l', text: 'Đáy quét', color: 'orange' },
          { type: 'zone', x1: 'D', x2: 'end', y1: 'D-1.h', y2: 'D+1.l', color: 'purple', label: 'FVG (entry)', labelPos: 'right', labelInside: true },
          { type: 'line', x1: 'MH', x2: 'D+1', y: 'MH.h', color: 'navy', dash: false, label: 'MSS', labelPos: 'left' }
        ]
      },
      options: ['Trên đỉnh MSS', 'Dưới đáy quét (cộng buffer nhỏ)', 'Ngay giữa FVG', 'Không cần stop loss vì setup đẹp'],
      answer: 1, explain: 'Đáy quét là điểm vô hiệu của ý tưởng. Nếu giá phá qua đó, cú sweep và MSS không còn giá trị.' },
    { level: 3, q: 'Hệ thống có tỉ lệ thắng 40% và R:R trung bình 1:3. Kỳ vọng mỗi lệnh là bao nhiêu?',
      options: ['−0.2R', '+0.2R', '+0.6R', '+1.2R'],
      answer: 2, explain: 'Kỳ vọng = 0.4 × 3 − 0.6 × 1 = 1.2 − 0.6 = +0.6R mỗi lệnh.' },
    { level: 3, q: 'Bạn đã thua 2 lệnh liên tiếp hôm nay, chạm giới hạn lỗ ngày. Lúc này xuất hiện một setup trông rất đẹp. Bạn nên làm gì?',
      options: ['Vào lệnh với khối lượng gấp đôi để gỡ lại', 'Dừng giao dịch theo quy tắc, ghi lại setup vào nhật ký để đánh giá sau', 'Vào lệnh nhưng không đặt stop loss', 'Vào lệnh ngược hướng setup'],
      answer: 1, explain: 'Kỷ luật quan trọng hơn một cơ hội. Quy tắc giới hạn lỗ ngày bảo vệ bạn khỏi giao dịch theo cảm xúc.' },
    { level: 3, q: 'Tình huống tổng hợp: trường hợp nào ĐỦ điều kiện vào lệnh MUA theo mô hình?',
      options: ['Bias Daily giảm, giá quét BSL trong phiên Á, mua tại đỉnh', 'Bias Daily tăng, trong NY AM Killzone giá quét SSL, displacement tạo MSS tăng và FVG trong Discount; SL dưới đáy quét, TP tại PDH, R:R 1:3, rủi ro 1%', 'Bias tăng, giá đang ở Premium, chưa có sweep, mua ngay vì sợ lỡ', 'Bias tăng, có MSS nhưng SL phải đặt rất xa khiến R:R chỉ 1:0.5'],
      answer: 1, explain: 'Đáp án B hội tụ đủ: bias, killzone, sweep, displacement/MSS, FVG ở Discount, SL hợp lý, R:R tốt và rủi ro chuẩn.' }
  ]
}

]);
