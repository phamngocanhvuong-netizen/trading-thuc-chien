/* ==========================================================
   KHÓA HỌC PRICE ACTION KẾT HỢP SÓNG ELLIOTT  |  Phần 2: Bài 5 – 8
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
window.TT_LESSONS['price-action-elliott'] = (window.TT_LESSONS['price-action-elliott'] || []).concat([

/* ======================================================
   BÀI 5 — SÓNG ĐẨY 5 SÓNG
   ====================================================== */
{
  id: 'l5',
  level: 2,
  duration: '40 phút',
  title: 'Nguyên lý Sóng Elliott: Sóng đẩy 5 sóng',
  summary: 'Chu kỳ 5–3, ba quy tắc bất di bất dịch, đặc điểm tâm lý từng sóng, sóng mở rộng và các cấp độ sóng.',
  goals: 'Đếm đúng một sóng đẩy 5 sóng, kiểm tra tính hợp lệ bằng 3 quy tắc và biết thị trường đang ở sóng nào.',
  theory: `
    <h2>1. Lý thuyết Sóng Elliott là gì?</h2>
    <p>Ralph Nelson Elliott (thập niên 1930) phát hiện rằng giá di chuyển theo những <b>mô hình lặp lại</b> phản ánh tâm lý đám đông: lạc quan và bi quan nối tiếp nhau. Một chu kỳ hoàn chỉnh gồm <b>8 sóng</b>:</p>
    <ul>
      <li><b>5 sóng đẩy</b> (1-2-3-4-5) theo hướng xu hướng chính.</li>
      <li><b>3 sóng điều chỉnh</b> (A-B-C) ngược hướng.</li>
    </ul>
    <p>Trong sóng đẩy: sóng <b>1, 3, 5</b> đi theo xu hướng (sóng động lực), sóng <b>2, 4</b> là các nhịp điều chỉnh.</p>

    <h2>2. Ba quy tắc BẤT DI BẤT DỊCH</h2>
    <div class="callout danger">
      <b class="c-title">Vi phạm bất kỳ quy tắc nào → cách đếm sóng SAI, phải đếm lại</b>
      <ol>
        <li><b>Sóng 2 không bao giờ thoái lui quá điểm bắt đầu sóng 1</b> (không quá 100% sóng 1).</li>
        <li><b>Sóng 3 không bao giờ là sóng ngắn nhất</b> trong ba sóng 1, 3, 5.</li>
        <li><b>Sóng 4 không bao giờ đi vào vùng giá của sóng 1</b> (đáy sóng 4 không thấp hơn đỉnh sóng 1 trong uptrend).</li>
      </ol>
    </div>

    <h2>3. Đặc điểm và tâm lý từng sóng</h2>
    <div class="table-wrap"><table>
      <tr><th>Sóng</th><th>Tâm lý thị trường</th><th>Đặc điểm nhận diện</th></tr>
      <tr><td><b>Sóng 1</b></td><td>Số ít nhà đầu tư thông minh bắt đầu mua; đa số vẫn bi quan</td><td>Thường ngắn, khó nhận ra, dễ nhầm là nhịp hồi</td></tr>
      <tr><td><b>Sóng 2</b></td><td>Nghi ngờ, nhiều người nghĩ xu hướng giảm quay lại</td><td>Thoái lui sâu: thường 50% – 61.8% sóng 1</td></tr>
      <tr><td><b>Sóng 3</b></td><td>Đám đông nhận ra xu hướng, lạc quan lan rộng</td><td>Thường <b>dài và mạnh nhất</b>, phá đỉnh sóng 1 dứt khoát, nến thân lớn</td></tr>
      <tr><td><b>Sóng 4</b></td><td>Chốt lời, do dự</td><td>Nông, kéo dài, đi ngang phức tạp: thường 23.6% – 38.2% sóng 3</td></tr>
      <tr><td><b>Sóng 5</b></td><td>Hưng phấn, người đến muộn mua đuổi</td><td>Lực yếu hơn sóng 3, thường kết thúc tại kháng cự hoặc biên kênh</td></tr>
    </table></div>

    <h2>4. Các hướng dẫn (Guidelines) quan trọng</h2>
    <ul>
      <li><b>Nguyên tắc luân phiên (Alternation)</b>: nếu sóng 2 sâu và nhanh (sharp) thì sóng 4 thường nông và đi ngang (sideways), và ngược lại.</li>
      <li><b>Sóng mở rộng (Extension)</b>: thường có một sóng đẩy dài vượt trội; phổ biến nhất là sóng 3.</li>
      <li><b>Kênh sóng</b>: nối đáy sóng 2 và đáy sóng 4, vẽ đường song song qua đỉnh sóng 3 để dự báo vùng kết thúc sóng 5.</li>
      <li>Sóng 4 thường kết thúc gần vùng sóng 4 nhỏ hơn (cấp độ thấp hơn) bên trong sóng 3.</li>
    </ul>

    <h2>5. Cấp độ sóng (Fractal)</h2>
    <p>Mỗi sóng đẩy (1, 3, 5) lại được chia thành 5 sóng nhỏ hơn; mỗi sóng điều chỉnh (2, 4) chia thành 3 sóng nhỏ hơn. Một sóng 3 trên D1 có thể là cả một chu kỳ 5 sóng trên H1. Luôn xác định bạn đang đếm sóng ở <b>cấp độ</b> nào.</p>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Chu kỳ 5–3: 5 sóng đẩy, 3 sóng điều chỉnh.</li>
        <li>3 quy tắc: sóng 2 không quá đáy sóng 1; sóng 3 không ngắn nhất; sóng 4 không chồng lấn sóng 1.</li>
        <li>Sóng 3 thường mạnh nhất, là sóng đáng giao dịch nhất.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Áp dụng đếm sóng vào giao dịch</h2>
    <h3>1. Quy trình đếm sóng</h3>
    <ol class="steps">
      <li>Bắt đầu từ một <b>đáy/đỉnh rõ ràng</b> trên khung lớn (điểm xuất phát của xu hướng).</li>
      <li>Tìm nhịp tăng đầu tiên có cấu trúc 5 sóng nhỏ: sóng 1.</li>
      <li>Đánh dấu nhịp điều chỉnh (sóng 2), kiểm tra quy tắc 1.</li>
      <li>Sóng 3 phải phá đỉnh sóng 1 mạnh mẽ. Tiếp tục đánh dấu sóng 4 (quy tắc 3) và sóng 5 (quy tắc 2).</li>
      <li>Luôn có <b>một cách đếm chính</b> và <b>một cách đếm dự phòng</b>.</li>
    </ol>

    <h3>2. Sóng nào nên giao dịch?</h3>
    <div class="table-wrap"><table>
      <tr><th>Vị trí</th><th>Cơ hội</th><th>Đánh giá</th></tr>
      <tr><td>Cuối sóng 2</td><td>Mua để bắt sóng 3</td><td><b>Tốt nhất</b>: SL rõ (đáy sóng 1), lợi nhuận lớn</td></tr>
      <tr><td>Cuối sóng 4</td><td>Mua để bắt sóng 5</td><td>Tốt: SL tại đỉnh sóng 1 (quy tắc 3)</td></tr>
      <tr><td>Giữa sóng 3</td><td>Mua đuổi</td><td>Rủi ro cao, SL xa</td></tr>
      <tr><td>Cuối sóng 5</td><td>Bán ngược xu hướng</td><td>Khó, cần nhiều xác nhận</td></tr>
    </table></div>

    <h3>3. Dùng quy tắc làm điểm cắt lỗ</h3>
    <p>Đây là ưu điểm lớn nhất của Elliott: <b>quy tắc cho bạn biết khi nào mình sai</b>.</p>
    <ul>
      <li>Mua cuối sóng 2: SL dưới điểm bắt đầu sóng 1 (vi phạm quy tắc 1 thì cách đếm sai).</li>
      <li>Mua cuối sóng 4: SL dưới đỉnh sóng 1 (vi phạm quy tắc 3 thì cách đếm sai).</li>
    </ul>

    <div class="callout warn">
      <b class="c-title">Đừng "ép" sóng</b>
      <p>Nếu phải cố gắng rất nhiều để cách đếm hợp lệ, có thể thị trường đang điều chỉnh phức tạp. Khi không rõ ràng, <b>đứng ngoài</b> là lựa chọn tốt.</p>
    </div>
  `,
  examples: [
    {
      title: 'Chu kỳ hoàn chỉnh: 5 sóng đẩy + 3 sóng điều chỉnh',
      desc: 'Đếm sóng và kiểm tra ba quy tắc.',
      chart: {
        seed: 7, start: 100, height: 360,
        seq: [ { to: 106, n: 5, mark: 'W1' }, { to: 102.5, n: 3, mark: 'W2' }, { to: 113, n: 7, mark: 'W3' }, { to: 109.5, n: 3, mark: 'W4' }, { to: 115, n: 4, mark: 'W5' }, { to: 109, n: 4, mark: 'A' }, { to: 112, n: 3, mark: 'B' }, { to: 106.5, n: 4, mark: 'C' } ],
        ann: [
          { type: 'path', points: [[0, '0.o'], ['W1', 'W1.h'], ['W2', 'W2.l'], ['W3', 'W3.h'], ['W4', 'W4.l'], ['W5', 'W5.h']], color: 'blue' },
          { type: 'path', points: [['W5', 'W5.h'], ['A', 'A.l'], ['B', 'B.h'], ['C', 'C.l']], color: 'red', dash: true },
          { type: 'point', at: 'W1.h', text: '(1)', color: 'blue' }, { type: 'point', at: 'W2.l', text: '(2)', color: 'blue' },
          { type: 'point', at: 'W3.h', text: '(3)', color: 'blue' }, { type: 'point', at: 'W4.l', text: '(4)', color: 'blue' },
          { type: 'point', at: 'W5.h', text: '(5)', color: 'blue' }, { type: 'point', at: 'A.l', text: 'A', color: 'red' },
          { type: 'point', at: 'B.h', text: 'B', color: 'red' }, { type: 'point', at: 'C.l', text: 'C', color: 'red' },
          { type: 'line', x1: 'W1', x2: 'W4+1', y: 'W1.h', color: 'gray', label: 'Đỉnh sóng 1', labelPos: 'right' }
        ]
      },
      legend: [['blue', 'Sóng đẩy 1-2-3-4-5'], ['red', 'Sóng điều chỉnh A-B-C']],
      steps: [
        '<b>Sóng 1</b>: nhịp tăng đầu tiên. <b>Sóng 2</b> thoái lui khoảng 58%, không thủng điểm bắt đầu sóng 1 → quy tắc 1 ✓.',
        '<b>Sóng 3</b>: dài nhất, mạnh nhất, phá đỉnh sóng 1 dứt khoát → quy tắc 2 ✓.',
        '<b>Sóng 4</b>: nông, đáy nằm trên đỉnh sóng 1 (đường xám) → quy tắc 3 ✓.',
        '<b>Sóng 5</b>: tạo đỉnh mới nhưng lực yếu hơn sóng 3. Sau đó là điều chỉnh <b>A-B-C</b> ngược xu hướng.'
      ],
      note: '<p>Ba quy tắc đều thỏa mãn: cách đếm hợp lệ. Hai cơ hội tốt nhất là cuối sóng 2 và cuối sóng 4.</p>'
    },
    {
      title: 'Đếm sai: sóng 4 chồng lấn sóng 1',
      desc: 'Khi một quy tắc bị vi phạm, phải đếm lại.',
      chart: {
        seed: 24, start: 100, height: 340,
        seq: [ { to: 106, n: 5, mark: 'W1' }, { to: 102.5, n: 3, mark: 'W2' }, { to: 111, n: 6, mark: 'W3' }, { to: 104.8, n: 4, mark: 'W4' }, { to: 112, n: 4 } ],
        ann: [
          { type: 'point', at: 'W1.h', text: '1 ?', color: 'navy' }, { type: 'point', at: 'W2.l', text: '2 ?', color: 'navy' },
          { type: 'point', at: 'W3.h', text: '3 ?', color: 'navy' }, { type: 'point', at: 'W4.l', text: '4 ? – chồng lấn!', color: 'red' },
          { type: 'zone', x1: 'W1', x2: 'end', y1: 'W1.h', y2: 105.0, color: 'red', opacity: 0.1, label: 'Vùng giá sóng 1', labelPos: 'right', labelBelow: true }
        ]
      },
      legend: [['red', 'Vi phạm quy tắc 3']],
      steps: [
        'Trader đếm nhịp tăng đầu là sóng 1, điều chỉnh là sóng 2, nhịp tăng tiếp là sóng 3.',
        'Nhưng nhịp giảm tiếp theo <b>đi sâu vào vùng giá của sóng 1</b>: vi phạm quy tắc 3.',
        'Kết luận: đây không phải sóng 4. Có thể toàn bộ cấu trúc là một sóng điều chỉnh phức tạp, hoặc nhịp "3" thực ra mới là sóng 1 cấp nhỏ. Phải đếm lại.'
      ],
      note: '<p>Quy tắc vừa là bộ lọc, vừa là điểm cắt lỗ: khi giá vi phạm, ý tưởng giao dịch dựa trên cách đếm đó không còn giá trị.</p>'
    }
  ],
  exercises: [
    { level: 1, q: 'Một chu kỳ Elliott hoàn chỉnh gồm bao nhiêu sóng?',
      options: ['5 sóng', '8 sóng (5 đẩy + 3 điều chỉnh)', '3 sóng', '13 sóng'], answer: 1,
      explain: 'Chu kỳ cơ bản: 5 sóng đẩy 1-2-3-4-5 và 3 sóng điều chỉnh A-B-C.' },
    { level: 1, q: 'Trong sóng đẩy, những sóng nào đi theo hướng xu hướng chính?',
      options: ['Sóng 2 và 4', 'Sóng 1, 3 và 5', 'Chỉ sóng 3', 'Sóng A và C'], answer: 1,
      explain: 'Sóng 1, 3, 5 là sóng động lực; sóng 2, 4 là điều chỉnh.' },
    { level: 1, q: 'Quy tắc nào sau đây là quy tắc BẤT DI BẤT DỊCH?',
      options: ['Sóng 5 luôn dài nhất', 'Sóng 2 không bao giờ thoái lui quá điểm bắt đầu sóng 1', 'Sóng 4 luôn bằng sóng 2', 'Sóng 1 luôn dài nhất'], answer: 1,
      explain: 'Ba quy tắc: sóng 2 không quá 100% sóng 1; sóng 3 không ngắn nhất; sóng 4 không chồng lấn sóng 1.' },
    { level: 2, q: 'Sóng 1 dài 50 pip, sóng 3 dài 40 pip, sóng 5 dài 60 pip. Cách đếm này có hợp lệ không?',
      options: ['Hợp lệ', 'Không hợp lệ vì sóng 3 là sóng ngắn nhất', 'Hợp lệ vì sóng 5 dài nhất', 'Không xác định'], answer: 1,
      explain: 'Sóng 3 (40) ngắn hơn cả sóng 1 và sóng 5: vi phạm quy tắc 2.' },
    { level: 2, q: 'Uptrend: đỉnh sóng 1 tại 1.1050. Nhịp điều chỉnh được đếm là sóng 4 có đáy tại 1.1040. Kết luận?',
      options: ['Hợp lệ', 'Vi phạm quy tắc 3: sóng 4 đi vào vùng giá sóng 1, cách đếm sai', 'Vi phạm quy tắc 1', 'Sóng 4 rất mạnh'], answer: 1,
      explain: 'Đáy sóng 4 (1.1040) thấp hơn đỉnh sóng 1 (1.1050): chồng lấn, không hợp lệ.' },
    { level: 2, q: 'Sóng nào thường dài và mạnh nhất, là sóng đám đông nhận ra xu hướng?',
      options: ['Sóng 1', 'Sóng 2', 'Sóng 3', 'Sóng 4'], answer: 2,
      explain: 'Sóng 3 thường là sóng mở rộng, mạnh nhất, nến thân lớn liên tục.' },
    { level: 2, q: 'Quan sát biểu đồ. Điểm X đang có khả năng là kết thúc của sóng nào?',
      chart: { seed: 7, start: 100, height: 280,
        seq: [ { to: 106, n: 5, mark: 'W1' }, { to: 102.5, n: 3, mark: 'X' }, { to: 104, n: 2 } ],
        ann: [ { type: 'point', at: 'W1.h', text: '1', color: 'blue' }, { type: 'point', at: 'X.l', text: 'X', color: 'navy' } ] },
      options: ['Sóng 2 – điều chỉnh sau sóng 1, cơ hội mua để bắt sóng 3', 'Sóng 5', 'Sóng B', 'Sóng 3'], answer: 0,
      explain: 'Sau nhịp tăng đầu (sóng 1), nhịp giảm thoái lui khoảng 60% chưa thủng điểm bắt đầu: sóng 2 tiềm năng.' },
    { level: 3, q: 'Theo nguyên tắc luân phiên, nếu sóng 2 là nhịp điều chỉnh sâu và nhanh thì sóng 4 thường thế nào?',
      options: ['Cũng sâu và nhanh', 'Nông và đi ngang, kéo dài thời gian', 'Không tồn tại', 'Dài hơn sóng 3'], answer: 1,
      explain: 'Alternation: sóng 2 và sóng 4 thường khác nhau về hình thái (sharp vs sideways).' },
    { level: 3, q: 'Bạn mua ở cuối sóng 2 (đáy 1.0920), sóng 1 bắt đầu từ 1.0880. Đặt SL theo nguyên lý Elliott ở đâu?',
      options: ['1.0930', 'Dưới 1.0880 (điểm bắt đầu sóng 1)', '1.1000', 'Không cần SL'], answer: 1,
      explain: 'Nếu giá xuống dưới điểm bắt đầu sóng 1, quy tắc 1 bị vi phạm, cách đếm sai. Đó là điểm vô hiệu.' },
    { level: 3, q: 'Vì sao vào lệnh ở cuối sóng 2 được xem là cơ hội tốt nhất?',
      options: ['Vì sóng 2 luôn ngắn', 'Vì mục tiêu là sóng 3 (thường mạnh nhất) trong khi điểm vô hiệu (đáy sóng 1) rất rõ ràng, cho R:R cao', 'Vì không cần SL', 'Vì sóng 2 luôn là 50%'], answer: 1,
      explain: 'Rủi ro được xác định rõ bằng quy tắc 1, lợi nhuận tiềm năng là sóng mạnh nhất.' }
  ]
},

/* ======================================================
   BÀI 6 — SÓNG ĐIỀU CHỈNH
   ====================================================== */
{
  id: 'l6',
  level: 2,
  duration: '35 phút',
  title: 'Sóng điều chỉnh: Zigzag, Flat, Triangle',
  summary: 'Ba dạng điều chỉnh chính, cấu trúc bên trong (5-3-5, 3-3-5, 3-3-3-3-3), cách nhận diện và giao dịch khi điều chỉnh kết thúc.',
  goals: 'Nhận biết loại sóng điều chỉnh đang diễn ra để dự đoán điểm kết thúc và chuẩn bị vào lệnh theo xu hướng chính.',
  theory: `
    <h2>1. Đặc điểm chung của sóng điều chỉnh</h2>
    <p>Sóng điều chỉnh đi <b>ngược xu hướng chính</b>, ký hiệu bằng chữ cái (A-B-C hoặc A-B-C-D-E). So với sóng đẩy, sóng điều chỉnh <b>phức tạp, chồng chéo và khó đếm hơn</b>. Mục tiêu của người giao dịch không phải đếm hoàn hảo mà là <b>nhận ra khi nào điều chỉnh có khả năng kết thúc</b>.</p>

    <h2>2. Zigzag (5-3-5)</h2>
    <ul>
      <li>Sóng A: 5 sóng nhỏ; sóng B: 3 sóng nhỏ; sóng C: 5 sóng nhỏ.</li>
      <li>Hình dạng <b>sắc nét, dốc</b>. Sóng B thường thoái lui 38.2% – 78.6% sóng A.</li>
      <li>Sóng C thường <b>bằng sóng A</b> (1.0) hoặc 1.618 lần sóng A, và <b>vượt qua điểm cuối sóng A</b>.</li>
      <li>Thường xuất hiện ở <b>sóng 2</b>.</li>
    </ul>

    <h2>3. Flat (3-3-5)</h2>
    <ul>
      <li>Sóng A: 3 sóng; sóng B: 3 sóng; sóng C: 5 sóng.</li>
      <li>Hình dạng <b>đi ngang</b>. Sóng B hồi rất sâu (≥ 90% sóng A).</li>
      <li><b>Regular Flat</b>: B ≈ điểm bắt đầu A, C ≈ điểm cuối A.</li>
      <li><b>Expanded Flat</b> (phổ biến nhất): B <b>vượt quá</b> điểm bắt đầu A, C vượt xa điểm cuối A (thường 1.618 A). Dạng này hay "lừa" trader vì sóng B tạo đỉnh mới.</li>
      <li>Thường xuất hiện ở <b>sóng 4</b>.</li>
    </ul>

    <h2>4. Triangle – Tam giác (3-3-3-3-3)</h2>
    <ul>
      <li>Năm sóng A-B-C-D-E, mỗi sóng có 3 sóng nhỏ, biên độ <b>thu hẹp dần</b> giữa hai đường hội tụ.</li>
      <li>Hầu như chỉ xuất hiện ở <b>sóng 4</b> hoặc <b>sóng B</b>, tức là ngay <b>trước sóng cuối cùng</b> của một chu kỳ.</li>
      <li>Sau tam giác là một cú <b>bứt phá (thrust)</b> mạnh theo xu hướng chính, độ dài thường ≈ phần rộng nhất của tam giác.</li>
    </ul>

    <div class="table-wrap"><table>
      <tr><th></th><th>Zigzag</th><th>Flat</th><th>Triangle</th></tr>
      <tr><td>Cấu trúc</td><td>5-3-5</td><td>3-3-5</td><td>3-3-3-3-3</td></tr>
      <tr><td>Hình dạng</td><td>Dốc, sắc</td><td>Đi ngang</td><td>Thu hẹp dần</td></tr>
      <tr><td>Sóng B</td><td>38–79% của A</td><td>≥ 90% của A, có thể vượt A</td><td>—</td></tr>
      <tr><td>Hay gặp ở</td><td>Sóng 2</td><td>Sóng 4</td><td>Sóng 4, sóng B</td></tr>
      <tr><td>Sau đó</td><td>Sóng 3 mạnh</td><td>Sóng 5</td><td>Bứt phá mạnh (sóng 5 / sóng C)</td></tr>
    </table></div>

    <h2>5. Sóng điều chỉnh phức hợp</h2>
    <p>Đôi khi hai hoặc ba dạng điều chỉnh nối nhau bằng một sóng X: <b>W-X-Y</b> (Double Three) hoặc <b>W-X-Y-X-Z</b>. Dấu hiệu: điều chỉnh kéo dài lâu bất thường, chồng chéo nhiều. Khi gặp, <b>kiên nhẫn chờ</b> giá phá cấu trúc theo xu hướng chính.</p>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Zigzag 5-3-5 sắc nét (hay ở sóng 2); Flat 3-3-5 đi ngang (hay ở sóng 4); Triangle 3-3-3-3-3 thu hẹp (trước sóng cuối).</li>
        <li>Sóng C thường = A hoặc 1.618 A.</li>
        <li>Điều chỉnh khó đếm: tập trung vào vùng kết thúc và tín hiệu xác nhận.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Giao dịch khi điều chỉnh kết thúc</h2>
    <h3>1. Xác định vùng kết thúc sóng C</h3>
    <ol class="steps">
      <li>Đo độ dài sóng A.</li>
      <li>Từ điểm cuối sóng B, chiếu ra <b>1.0 × A</b> và <b>1.618 × A</b>: đây là vùng mục tiêu của sóng C.</li>
      <li>Tìm <b>hợp lưu</b>: vùng mục tiêu trùng hỗ trợ cũ, Fibonacci thoái lui 50–61.8% của sóng trước, trendline.</li>
      <li>Chờ <b>tín hiệu Price Action</b> (pin bar, engulfing) và phá cấu trúc nhỏ theo xu hướng chính.</li>
    </ol>

    <h3>2. Giao dịch tam giác</h3>
    <ul>
      <li>Không giao dịch bên trong tam giác (biên độ hẹp, nhiễu).</li>
      <li>Vào lệnh khi giá <b>phá vỡ</b> đường biên theo hướng xu hướng chính sau khi sóng E kết thúc.</li>
      <li>SL dưới đáy sóng E (uptrend). Mục tiêu ≈ chiều rộng phần mở nhất của tam giác.</li>
    </ul>

    <h3>3. Cẩn thận với Expanded Flat</h3>
    <div class="callout warn">
      <b class="c-title">Bẫy kinh điển</b>
      <p>Trong uptrend, sóng B của Expanded Flat tạo <b>đỉnh mới cao hơn</b> khiến nhiều trader nghĩ xu hướng tiếp diễn và mua đuổi. Sau đó sóng C giảm mạnh, quét qua đáy sóng A. Vì vậy: sau một nhịp giảm 3 sóng, nếu giá vọt lên đỉnh mới yếu ớt, hãy nghĩ tới khả năng sóng B.</p>
    </div>
  `,
  examples: [
    {
      title: 'Zigzag A-B-C sau sóng đẩy',
      desc: 'Điều chỉnh sắc nét, sóng C bằng khoảng sóng A.',
      chart: {
        seed: 31, start: 100, height: 340,
        seq: [ { to: 112, n: 8, mark: 'T' }, { to: 106, n: 5, mark: 'A' }, { to: 109.5, n: 3, mark: 'B' }, { to: 103.3, n: 5, mark: 'C' }, { to: 111, n: 5 } ],
        ann: [
          { type: 'path', points: [['T', 'T.h'], ['A', 'A.l'], ['B', 'B.h'], ['C', 'C.l']], color: 'red' },
          { type: 'point', at: 'T.h', text: 'Đỉnh sóng đẩy', color: 'blue' },
          { type: 'point', at: 'A.l', text: 'A', color: 'red' }, { type: 'point', at: 'B.h', text: 'B', color: 'red' }, { type: 'point', at: 'C.l', text: 'C ≈ A', color: 'red' },
          { type: 'line', x1: 'A', x2: 'C+2', y: 'A.l', color: 'gray', label: 'Đáy sóng A', labelPos: 'right' }
        ]
      },
      legend: [['red', 'Zigzag A-B-C']],
      steps: [
        'Sau đỉnh sóng đẩy, giá giảm dốc tạo <b>sóng A</b>.',
        '<b>Sóng B</b> hồi khoảng 58% sóng A, không vượt đỉnh: đặc trưng Zigzag.',
        '<b>Sóng C</b> giảm tiếp, vượt qua đáy sóng A và có độ dài xấp xỉ sóng A. Tại đây điều chỉnh có khả năng kết thúc; giá bật tăng theo xu hướng chính.'
      ]
    },
    {
      title: 'Expanded Flat: sóng B vượt đỉnh',
      desc: 'Dạng điều chỉnh hay đánh lừa trader nhất.',
      chart: {
        seed: 34, start: 100, height: 340,
        seq: [ { to: 110, n: 6, mark: 'T' }, { to: 105, n: 4, mark: 'A' }, { to: 111.2, n: 4, mark: 'B' }, { to: 103.2, n: 5, mark: 'C' }, { to: 112, n: 6 } ],
        ann: [
          { type: 'path', points: [['T', 'T.h'], ['A', 'A.l'], ['B', 'B.h'], ['C', 'C.l']], color: 'purple' },
          { type: 'line', x1: 'T', x2: 'B+2', y: 'T.h', color: 'gray', label: 'Đỉnh trước', labelPos: 'left' },
          { type: 'line', x1: 'A', x2: 'C+2', y: 'A.l', color: 'gray', label: 'Đáy A', labelPos: 'right', below: true },
          { type: 'point', at: 'A.l', text: 'A', color: 'purple' }, { type: 'point', at: 'B.h', text: 'B (vượt đỉnh)', color: 'purple' }, { type: 'point', at: 'C.l', text: 'C', color: 'purple' }
        ]
      },
      legend: [['purple', 'Expanded Flat']],
      steps: [
        'Sóng A giảm 3 sóng từ đỉnh.',
        'Sóng B tăng mạnh, <b>vượt cả đỉnh trước</b>: nhiều người tưởng xu hướng tăng tiếp và mua đuổi.',
        'Sóng C giảm mạnh, <b>xuyên qua đáy sóng A</b>, quét stop loss của người mua. Sau đó xu hướng tăng chính mới tiếp diễn.'
      ],
      note: '<p>Expanded Flat thường xuất hiện ở sóng 4. Điểm mua tốt nằm ở cuối sóng C, không phải đỉnh sóng B.</p>'
    },
    {
      title: 'Tam giác ở sóng 4 và cú bứt phá sóng 5',
      desc: 'Biên độ thu hẹp dần qua 5 sóng A-B-C-D-E.',
      chart: {
        seed: 37, start: 100, height: 340,
        seq: [ { to: 110, n: 6, mark: 'W3' }, { to: 106, n: 3, mark: 'A' }, { to: 109, n: 3, mark: 'B' }, { to: 106.8, n: 3, mark: 'C' }, { to: 108.4, n: 2, mark: 'D' }, { to: 107.3, n: 2, mark: 'E' }, { to: 114.5, n: 5 } ],
        ann: [
          { type: 'seg', x1: 'A', y1: 106, x2: 'C', y2: 106.8, extendTo: 'E+1', color: 'navy', dash: true },
          { type: 'seg', x1: 'B', y1: 109, x2: 'D', y2: 108.4, extendTo: 'E+1', color: 'navy', dash: true },
          { type: 'point', at: 'W3.h', text: '(3)', color: 'blue' },
          { type: 'point', at: 'A.l', text: 'A', color: 'navy' }, { type: 'point', at: 'B.h', text: 'B', color: 'navy' }, { type: 'point', at: 'C.l', text: 'C', color: 'navy' },
          { type: 'point', at: 'D.h', text: 'D', color: 'navy' }, { type: 'point', at: 'E.l', text: 'E', color: 'navy' },
          { type: 'label', x: 'end', y: 'end.h', text: '(5) bứt phá', color: 'green', dy: -12, anchor: 'end' }
        ]
      },
      legend: [['navy', 'Tam giác A-B-C-D-E']],
      steps: [
        'Sau sóng 3 mạnh, giá đi vào vùng tích lũy: các đỉnh thấp dần, các đáy cao dần.',
        'Năm sóng A-B-C-D-E nằm giữa hai đường hội tụ: <b>tam giác thu hẹp</b>, điển hình của sóng 4.',
        'Sau sóng E, giá <b>bứt phá</b> lên trên đường biên: sóng 5. Vào lệnh khi phá biên, SL dưới đáy E.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Sóng điều chỉnh được ký hiệu bằng gì?',
      options: ['Số 1-2-3-4-5', 'Chữ cái A-B-C (hoặc A-B-C-D-E)', 'Màu sắc', 'Không ký hiệu'], answer: 1,
      explain: 'Sóng đẩy dùng số, sóng điều chỉnh dùng chữ cái.' },
    { level: 1, q: 'Cấu trúc bên trong của Zigzag là gì?',
      options: ['3-3-5', '5-3-5', '3-3-3-3-3', '5-5-5'], answer: 1,
      explain: 'Zigzag: A có 5 sóng, B có 3 sóng, C có 5 sóng.' },
    { level: 1, q: 'Tam giác (Triangle) thường xuất hiện ở vị trí nào?',
      options: ['Sóng 1', 'Sóng 3', 'Sóng 4 hoặc sóng B', 'Sóng 5'], answer: 2,
      explain: 'Tam giác xuất hiện trước sóng cuối cùng của chu kỳ: sóng 4 hoặc sóng B.' },
    { level: 2, q: 'Đặc điểm của Expanded Flat là gì?',
      options: ['Sóng B nông, chỉ 30% sóng A', 'Sóng B vượt quá điểm bắt đầu sóng A, sóng C vượt xa điểm cuối sóng A', 'Không có sóng C', 'Giống hệt Zigzag'], answer: 1,
      explain: 'Expanded Flat có sóng B tạo đỉnh/đáy mới và sóng C kéo dài thường 1.618 A.' },
    { level: 2, q: 'Sóng A dài 80 pip, kết thúc tại 1.1000; sóng B kết thúc tại 1.1050 (trong điều chỉnh giảm). Mục tiêu sóng C với tỉ lệ C = A là bao nhiêu?',
      options: ['1.0920', '1.0970', '1.1000', '1.1130'], answer: 1,
      explain: 'C = A = 80 pip, tính từ cuối sóng B: 1.1050 − 0.0080 = 1.0970.' },
    { level: 2, q: 'Quan sát biểu đồ. Cấu trúc điều chỉnh này có khả năng là dạng nào?',
      chart: { seed: 34, start: 100, height: 280,
        seq: [ { to: 110, n: 6, mark: 'T' }, { to: 105, n: 4, mark: 'A' }, { to: 111.2, n: 4, mark: 'B' }, { to: 103.2, n: 5, mark: 'C' } ],
        ann: [ { type: 'point', at: 'A.l', text: 'A', color: 'navy' }, { type: 'point', at: 'B.h', text: 'B', color: 'navy' }, { type: 'point', at: 'C.l', text: 'C', color: 'navy' }, { type: 'line', x1: 'T', x2: 'end', y: 'T.h', color: 'gray', label: 'Đỉnh trước', labelPos: 'left' } ] },
      options: ['Zigzag', 'Expanded Flat', 'Tam giác', 'Sóng đẩy 5 sóng'], answer: 1,
      explain: 'Sóng B vượt đỉnh trước (điểm bắt đầu A), sóng C vượt xa đáy A: đặc trưng Expanded Flat.' },
    { level: 2, q: 'Theo nguyên tắc luân phiên, nếu sóng 2 là Zigzag sắc nét thì sóng 4 thường là?',
      options: ['Cũng là Zigzag', 'Flat hoặc Triangle (đi ngang)', 'Không có sóng 4', 'Sóng mở rộng'], answer: 1,
      explain: 'Sóng 2 sharp thì sóng 4 thường sideways (Flat, Triangle) và ngược lại.' },
    { level: 3, q: 'Cách giao dịch an toàn nhất với tam giác ở sóng 4 trong xu hướng tăng là gì?',
      options: ['Mua bán liên tục trong tam giác', 'Chờ sóng E hoàn tất và giá phá vỡ biên trên, mua theo hướng xu hướng chính, SL dưới đáy E', 'Bán khi giá chạm biên trên', 'Không bao giờ giao dịch'], answer: 1,
      explain: 'Bên trong tam giác biên độ hẹp và nhiễu. Bứt phá sau sóng E theo xu hướng chính có xác suất cao.' },
    { level: 3, q: 'Trong uptrend, sau một nhịp giảm 3 sóng, giá vọt lên đỉnh mới một cách yếu ớt rồi giảm mạnh xuyên qua đáy nhịp giảm trước. Đây có khả năng là gì?',
      options: ['Xu hướng tăng mới mạnh mẽ', 'Expanded Flat: đỉnh mới là sóng B, nhịp giảm mạnh là sóng C', 'Sóng 3', 'Tam giác'], answer: 1,
      explain: 'Mô tả đúng hành vi Expanded Flat: B vượt đỉnh, C phá đáy A.' },
    { level: 3, q: 'Một điều chỉnh kéo dài bất thường, chồng chéo, có nhiều cấu trúc 3 sóng nối nhau. Bạn nên làm gì?',
      options: ['Ép đếm thành Zigzag để vào lệnh', 'Nhận định có thể là điều chỉnh phức hợp (W-X-Y); kiên nhẫn chờ giá phá cấu trúc theo xu hướng chính', 'Vào lệnh ngược xu hướng chính', 'Tăng khối lượng'], answer: 1,
      explain: 'Điều chỉnh phức hợp rất khó dự đoán điểm kết thúc. Chờ xác nhận giúp tránh thua lỗ liên tục.' }
  ]
},

/* ======================================================
   BÀI 7 — FIBONACCI TRONG SÓNG ELLIOTT
   ====================================================== */
{
  id: 'l7',
  level: 3,
  duration: '40 phút',
  title: 'Fibonacci trong Sóng Elliott',
  summary: 'Tỉ lệ Fibonacci cho từng sóng: thoái lui sóng 2, sóng 4; mở rộng sóng 3, sóng 5; mục tiêu sóng C và cách tìm vùng hợp lưu.',
  goals: 'Dùng Fibonacci để dự báo vùng kết thúc của từng sóng, đặt điểm vào lệnh và mục tiêu chốt lời có cơ sở.',
  theory: `
    <h2>1. Vì sao Fibonacci gắn liền với Elliott?</h2>
    <p>Số lượng sóng trong Elliott (1, 2, 3, 5, 8, 13, 21…) chính là dãy Fibonacci. Các tỉ lệ <b>0.382, 0.5, 0.618, 1.0, 1.618, 2.618</b> xuất hiện lặp đi lặp lại giữa độ dài các sóng. Fibonacci biến Elliott từ "đếm sóng" thành <b>công cụ dự báo vùng giá</b>.</p>

    <h2>2. Fibonacci thoái lui (Retracement)</h2>
    <div class="table-wrap"><table>
      <tr><th>Sóng</th><th>Thoái lui phổ biến</th><th>Ghi chú</th></tr>
      <tr><td><b>Sóng 2</b></td><td>50% – 61.8% sóng 1 (có thể tới 78.6%)</td><td>Sâu, không quá 100%</td></tr>
      <tr><td><b>Sóng 4</b></td><td>23.6% – 38.2% sóng 3</td><td>Nông; không chồng lấn sóng 1</td></tr>
      <tr><td><b>Sóng B</b> (Zigzag)</td><td>38.2% – 78.6% sóng A</td><td></td></tr>
      <tr><td><b>Sóng B</b> (Flat)</td><td>90% – 138.2% sóng A</td><td>Có thể vượt điểm bắt đầu A</td></tr>
    </table></div>

    <h2>3. Fibonacci mở rộng (Extension / Projection)</h2>
    <div class="table-wrap"><table>
      <tr><th>Sóng</th><th>Tỉ lệ mục tiêu</th><th>Cách đo</th></tr>
      <tr><td><b>Sóng 3</b></td><td><b>1.618</b> × sóng 1 (phổ biến nhất), 2.618 khi mở rộng mạnh</td><td>Đo độ dài sóng 1, chiếu từ đáy sóng 2</td></tr>
      <tr><td><b>Sóng 5</b></td><td>1.0 × sóng 1, hoặc 0.618 × (từ đầu sóng 1 đến đỉnh sóng 3)</td><td>Chiếu từ đáy sóng 4</td></tr>
      <tr><td><b>Sóng C</b></td><td>1.0 × sóng A, hoặc 1.618 × sóng A</td><td>Chiếu từ cuối sóng B</td></tr>
    </table></div>

    <div class="callout">
      <b class="c-title">Công thức tính nhanh (uptrend)</b>
      <ul>
        <li>Mục tiêu sóng 3 = Đáy sóng 2 + 1.618 × (Đỉnh sóng 1 − Đáy sóng 1)</li>
        <li>Mục tiêu sóng 5 = Đáy sóng 4 + 1.0 × (Đỉnh sóng 1 − Đáy sóng 1)</li>
        <li>Mục tiêu sóng C (điều chỉnh giảm) = Đỉnh sóng B − 1.0 × (Đỉnh A − Đáy A)</li>
      </ul>
    </div>

    <h2>4. Vùng hợp lưu (Confluence zone)</h2>
    <p>Fibonacci mạnh nhất khi <b>nhiều tỉ lệ cùng chỉ vào một vùng giá</b>. Ví dụ: vùng 61.8% thoái lui sóng 1 trùng với vùng C = A và trùng hỗ trợ cũ. Đây là nơi xác suất đảo chiều cao nhất.</p>

    <h2>5. Lưu ý khi dùng Fibonacci</h2>
    <ul>
      <li>Fibonacci cho <b>vùng</b>, không cho điểm chính xác. Luôn chờ tín hiệu Price Action tại vùng.</li>
      <li>Đo từ <b>râu đến râu</b> (đỉnh/đáy thực sự) và thống nhất cách đo.</li>
      <li>Không có tỉ lệ nào "bắt buộc": đây là hướng dẫn xác suất, chỉ 3 quy tắc Elliott là tuyệt đối.</li>
    </ul>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Sóng 2: 50–61.8%; Sóng 4: 23.6–38.2%.</li>
        <li>Sóng 3 ≈ 1.618 × sóng 1; Sóng 5 ≈ 1.0 × sóng 1; Sóng C ≈ 1.0 × sóng A.</li>
        <li>Tìm vùng hợp lưu nhiều tỉ lệ + vùng giá + nến xác nhận.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Lập kế hoạch giao dịch bằng Fibonacci – Elliott</h2>
    <h3>Ví dụ tính toán (EUR/USD uptrend)</h3>
    <div class="table-wrap"><table>
      <tr><th>Dữ liệu</th><th>Giá trị</th></tr>
      <tr><td>Sóng 1: từ 1.0800 lên 1.0900</td><td>Dài 100 pip</td></tr>
      <tr><td>Vùng kết thúc sóng 2 (50% – 61.8%)</td><td>1.0850 – 1.0838</td></tr>
      <tr><td>Giả sử sóng 2 kết thúc tại 1.0840</td><td></td></tr>
      <tr><td>Mục tiêu sóng 3 (1.618 × 100 pip từ 1.0840)</td><td>1.0840 + 0.0162 = <b>1.1002</b></td></tr>
      <tr><td>Kế hoạch</td><td>Mua 1.0845 (có nến xác nhận), SL 1.0795 (dưới đáy sóng 1), TP 1.1000 → R:R ≈ 1:3</td></tr>
    </table></div>

    <h3>Quy trình 5 bước</h3>
    <ol class="steps">
      <li>Xác định sóng vừa hoàn thành (ví dụ sóng 1) và đo độ dài.</li>
      <li>Kẻ vùng thoái lui kỳ vọng cho sóng tiếp theo (sóng 2: 50–61.8%).</li>
      <li>Tìm hợp lưu với hỗ trợ/kháng cự, trendline, vùng cầu.</li>
      <li>Chờ nến tín hiệu tại vùng, vào lệnh; SL tại điểm vô hiệu theo quy tắc Elliott.</li>
      <li>Đặt TP theo tỉ lệ mở rộng (sóng 3 = 1.618 × sóng 1). Chốt một phần tại 1.0 ×, phần còn lại tại 1.618 ×.</li>
    </ol>

    <div class="callout tip">
      <b class="c-title">Thiết lập Fibonacci trên TradingView</b>
      <p><b>Fib Retracement</b>: 0, 0.236, 0.382, 0.5, 0.618, 0.786, 1. <b>Trend-Based Fib Extension</b> (3 điểm: đầu sóng 1 → đỉnh sóng 1 → đáy sóng 2): 0.618, 1, 1.618, 2.618.</p>
    </div>
  `,
  examples: [
    {
      title: 'Sóng 2 kết thúc tại vùng 50% – 61.8%',
      desc: 'Kéo Fibonacci thoái lui trên sóng 1 để tìm vùng mua cho sóng 3.',
      chart: {
        seed: 40, start: 100, height: 360,
        seq: [ { to: 106, n: 5, mark: 'W1' }, { to: 102.4, n: 4, mark: 'W2' }, { to: 115, n: 8 } ],
        ann: [
          { type: 'fib', x1: 0, x2: 'end', from: '0.l', to: 'W1.h', levels: [0, 0.382, 0.5, 0.618, 1] },
          { type: 'zone', x1: 'W1', x2: 'W2+3', y1: 103.0, y2: 102.2, color: 'green', label: 'Vùng sóng 2', labelPos: 'left', labelBelow: true },
          { type: 'point', at: 'W1.h', text: '(1)', color: 'blue' }, { type: 'point', at: 'W2.l', text: '(2)', color: 'blue', dx: 16 }
        ]
      },
      legend: [['green', 'Vùng kết thúc sóng 2 (50–61.8%)']],
      steps: [
        'Kéo Fibonacci từ đáy sóng 1 (mức 1) lên đỉnh sóng 1 (mức 0).',
        'Sóng 2 điều chỉnh và dừng trong vùng <b>50% – 61.8%</b>, đúng vùng thoái lui phổ biến nhất.',
        'Đây là điểm mua lý tưởng để bắt sóng 3. SL dưới mức 1 (đáy sóng 1, quy tắc 1).'
      ]
    },
    {
      title: 'Mục tiêu sóng 3 = 1.618 × sóng 1',
      desc: 'Chiếu độ dài sóng 1 từ đáy sóng 2 để dự báo vùng kết thúc sóng 3.',
      chart: {
        seed: 43, start: 100, height: 360,
        seq: [ { to: 106, n: 5, mark: 'W1' }, { to: 102.3, n: 4, mark: 'W2' }, { to: 112.1, n: 8, mark: 'W3' }, { to: 109, n: 4 } ],
        ann: [
          { type: 'line', x1: 'W2', x2: 'end', y: 108.3, color: 'gray', label: '1.0 × sóng 1', labelPos: 'right' },
          { type: 'line', x1: 'W2', x2: 'end', y: 112.0, color: 'green', dash: false, label: '1.618 × sóng 1 – mục tiêu', labelPos: 'left' },
          { type: 'seg', x1: 0, y1: 100, x2: 'W1', y2: 106, color: 'blue', label: 'Sóng 1 = 6.0', dx: -10 },
          { type: 'point', at: 'W2.l', text: '(2)', color: 'blue' }, { type: 'point', at: 'W3.h', text: '(3)', color: 'blue' }
        ]
      },
      legend: [['blue', 'Độ dài sóng 1'], ['green', 'Mục tiêu sóng 3']],
      steps: [
        'Sóng 1 từ 100 lên 106: dài 6.0.',
        'Sóng 2 kết thúc tại 102.3. Mục tiêu sóng 3 = 102.3 + 1.618 × 6.0 ≈ <b>112.0</b>. Mức 1.0 × = 108.3 là mục tiêu tối thiểu.',
        'Sóng 3 chạm đúng vùng 1.618 rồi điều chỉnh (sóng 4). Đây là vùng chốt lời hợp lý cho lệnh mua từ cuối sóng 2.'
      ]
    },
    {
      title: 'Sóng 4 thoái lui 38.2% và mục tiêu sóng 5',
      desc: 'Sóng 4 nông; sóng 5 thường bằng sóng 1.',
      chart: {
        seed: 46, start: 100, height: 360,
        seq: [ { to: 105, n: 4, mark: 'W1' }, { to: 102, n: 3, mark: 'W2' }, { to: 112, n: 7, mark: 'W3' }, { to: 108.2, n: 4, mark: 'W4' }, { to: 113.2, n: 5, mark: 'W5' }, { to: 110, n: 3 } ],
        ann: [
          { type: 'fib', x1: 'W2', x2: 'end', from: 'W2.l', to: 'W3.h', levels: [0, 0.236, 0.382, 0.5, 1] },
          { type: 'line', x1: 'W4', x2: 'end', y: 113.2, color: 'green', dash: false, label: 'Sóng 5 = sóng 1', labelPos: 'left' },
          { type: 'line', x1: 'W1', x2: 'W4+2', y: 'W1.h', color: 'red', label: 'Đỉnh sóng 1 (SL)', labelPos: 'left', below: true },
          { type: 'point', at: 'W3.h', text: '(3)', color: 'blue' }, { type: 'point', at: 'W4.l', text: '(4)', color: 'blue' }, { type: 'point', at: 'W5.h', text: '(5)', color: 'blue', dx: 12 }
        ]
      },
      legend: [['green', 'Mục tiêu sóng 5'], ['red', 'Điểm vô hiệu']],
      steps: [
        'Kéo Fibonacci trên sóng 3 (từ đáy sóng 2 đến đỉnh sóng 3). Sóng 4 dừng gần mức <b>38.2%</b>.',
        'Mua cuối sóng 4, SL dưới đỉnh sóng 1 (quy tắc 3: sóng 4 không được chồng lấn sóng 1).',
        'Mục tiêu sóng 5 = đáy sóng 4 + độ dài sóng 1 (5.0) = 113.2. Giá chạm mục tiêu và kết thúc chu kỳ 5 sóng.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Sóng 2 thường thoái lui bao nhiêu phần trăm sóng 1?',
      options: ['10% – 20%', '50% – 61.8%', '120% – 150%', 'Đúng 100%'], answer: 1,
      explain: 'Sóng 2 thường sâu: 50% – 61.8%, có thể tới 78.6%, không quá 100%.' },
    { level: 1, q: 'Sóng 4 thường thoái lui bao nhiêu phần trăm sóng 3?',
      options: ['23.6% – 38.2%', '61.8% – 78.6%', '100%', '161.8%'], answer: 0,
      explain: 'Sóng 4 thường nông: 23.6% – 38.2% sóng 3.' },
    { level: 1, q: 'Tỉ lệ mở rộng phổ biến nhất của sóng 3 so với sóng 1 là?',
      options: ['0.382', '0.618', '1.618', '4.236'], answer: 2,
      explain: 'Sóng 3 thường bằng 1.618 lần sóng 1, khi mở rộng mạnh có thể là 2.618.' },
    { level: 2, q: 'Sóng 1 từ 1.2000 lên 1.2100. Vùng 50% – 61.8% cho sóng 2 là?',
      options: ['1.2050 – 1.2038', '1.2080 – 1.2090', '1.1950 – 1.1900', '1.2100 – 1.2150'], answer: 0,
      explain: '50%: 1.2100 − 0.0050 = 1.2050. 61.8%: 1.2100 − 0.00618 ≈ 1.2038.' },
    { level: 2, q: 'Sóng 1 dài 100 pip, sóng 2 kết thúc tại 1.3000. Mục tiêu sóng 3 theo tỉ lệ 1.618 là?',
      options: ['1.3100', '1.3162', '1.3262', '1.2838'], answer: 1,
      explain: '1.3000 + 1.618 × 0.0100 = 1.3162.' },
    { level: 2, q: 'Sóng 1 dài 60 pip. Sóng 4 kết thúc tại 1.1500. Mục tiêu sóng 5 theo tỉ lệ sóng 5 = sóng 1 là?',
      options: ['1.1440', '1.1560', '1.1597', '1.1650'], answer: 1,
      explain: '1.1500 + 0.0060 = 1.1560.' },
    { level: 2, q: 'Quan sát biểu đồ. Sóng hồi dừng tại vùng Fibonacci nào của sóng 1?',
      chart: { seed: 40, start: 100, height: 290,
        seq: [ { to: 106, n: 5, mark: 'W1' }, { to: 102.4, n: 4, mark: 'X' }, { to: 104.5, n: 3 } ],
        ann: [ { type: 'fib', x1: 0, x2: 'end', from: '0.l', to: 'W1.h', levels: [0, 0.382, 0.5, 0.618, 1] }, { type: 'point', at: 'X.l', text: 'X', color: 'navy' } ] },
      options: ['23.6%', 'Khoảng 61.8%', '100%', 'Không thoái lui'], answer: 1,
      explain: 'Đáy X nằm gần mức 0.618, vùng kết thúc sóng 2 điển hình.' },
    { level: 3, q: 'Điều chỉnh giảm: sóng A từ 1.1200 xuống 1.1100, sóng B hồi lên 1.1160. Vùng mục tiêu sóng C (C = 1.0A và 1.618A) là?',
      options: ['1.1060 và 1.0998', '1.1100 và 1.1000', '1.1260 và 1.1322', '1.1160 và 1.1200'], answer: 0,
      explain: 'A = 100 pip. C = 1.0A: 1.1160 − 0.0100 = 1.1060. C = 1.618A: 1.1160 − 0.0162 = 1.0998.' },
    { level: 3, q: 'Vùng nào có xác suất kết thúc sóng 2 cao nhất?',
      options: ['Vùng 61.8% của sóng 1 trùng hỗ trợ cũ và vùng C = A của điều chỉnh A-B-C bên trong sóng 2', 'Vùng 23.6% không có hợp lưu', 'Vùng 110% của sóng 1', 'Ngẫu nhiên'], answer: 0,
      explain: 'Nhiều yếu tố hợp lưu tại một vùng làm tăng xác suất. Vùng 110% vi phạm quy tắc 1.' },
    { level: 3, q: 'Mua cuối sóng 2 tại 1.0845, SL 1.0795, mục tiêu sóng 3 tại 1.1000. Bạn muốn chốt 50% tại mục tiêu 1.0 × sóng 1 (1.0940). R:R của phần chốt sớm là?',
      options: ['1:1', 'Khoảng 1:1.9', '1:3', '1:5'], answer: 1,
      explain: 'Rủi ro 50 pip. Phần chốt sớm lời 95 pip → R:R ≈ 1:1.9. Phần còn lại lời 155 pip ≈ 1:3.1.' }
  ]
},

/* ======================================================
   BÀI 8 — KẾT HỢP PRICE ACTION + ELLIOTT
   ====================================================== */
{
  id: 'l8',
  level: 3,
  duration: '45 phút',
  title: 'Kết hợp Price Action + Elliott để vào lệnh',
  summary: 'Ba setup chủ lực: bắt sóng 3, bắt sóng 5, bắt điểm kết thúc sóng C; checklist, quản lý lệnh và quản trị rủi ro.',
  goals: 'Ghép toàn bộ kiến thức thành hệ thống: Elliott cho bản đồ, Fibonacci cho vùng giá, Price Action cho thời điểm vào lệnh.',
  theory: `
    <h2>1. Vai trò của từng công cụ</h2>
    <div class="def">
      <div>Sóng Elliott</div><div><b>Bản đồ</b>: thị trường đang ở đâu trong chu kỳ? Sóng tiếp theo là gì? Điểm nào làm cách đếm sai?</div>
      <div>Fibonacci</div><div><b>Vùng giá</b>: sóng hiện tại có khả năng kết thúc ở đâu? Mục tiêu chốt lời ở đâu?</div>
      <div>Price Action</div><div><b>Thời điểm</b>: tín hiệu nến tại vùng giá xác nhận sóng đã kết thúc, cho điểm vào và SL chính xác.</div>
    </div>

    <h2>2. Setup 1: Bắt sóng 3 (setup tốt nhất)</h2>
    <ul class="checklist">
      <li>Nhận diện sóng 1 rõ ràng (phá cấu trúc giảm trước đó / thoát khỏi vùng tích lũy).</li>
      <li>Sóng 2 điều chỉnh về vùng 50–61.8%, thường là Zigzag.</li>
      <li>Tại vùng này có hỗ trợ/vùng cầu và xuất hiện <b>nến đảo chiều tăng</b>.</li>
      <li>Entry khi nến xác nhận đóng cửa. SL dưới điểm bắt đầu sóng 1. TP: 1.618 × sóng 1.</li>
    </ul>

    <h2>3. Setup 2: Bắt sóng 5</h2>
    <ul class="checklist">
      <li>Sóng 3 đã hoàn thành, sóng 4 điều chỉnh nông (23.6–38.2%), thường đi ngang (Flat/Triangle).</li>
      <li>Có tín hiệu Price Action tại vùng 38.2% hoặc khi phá vỡ tam giác.</li>
      <li>SL dưới đỉnh sóng 1. TP: sóng 5 = sóng 1, hoặc biên trên kênh sóng.</li>
      <li>Lưu ý: sóng 5 có thể yếu (truncation), nên chốt lời sớm hơn setup 1.</li>
    </ul>

    <h2>4. Setup 3: Kết thúc điều chỉnh A-B-C</h2>
    <ul class="checklist">
      <li>Xu hướng lớn tăng; giá đang điều chỉnh A-B-C.</li>
      <li>Sóng C đi vào vùng hợp lưu: C = A, 61.8% của sóng đẩy trước, hỗ trợ khung lớn.</li>
      <li>Nến đảo chiều tăng + phá cấu trúc nhỏ của sóng C.</li>
      <li>SL dưới đáy sóng C. TP: đỉnh sóng đẩy trước, rồi mục tiêu sóng mới.</li>
    </ul>

    <h2>5. Không giao dịch khi nào?</h2>
    <ul>
      <li>Không thể đếm sóng rõ ràng (thị trường đi ngang phức tạp).</li>
      <li>Có hơn 2 cách đếm hợp lệ dẫn đến kịch bản ngược nhau.</li>
      <li>Giá đang ở giữa sóng 3 (mua đuổi) hoặc cuối sóng 5 (rủi ro đảo chiều).</li>
      <li>R:R dưới 1:2.</li>
    </ul>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Elliott = bản đồ; Fibonacci = vùng; Price Action = thời điểm.</li>
        <li>Ba setup: bắt sóng 3, bắt sóng 5, kết thúc sóng C.</li>
        <li>SL đặt tại điểm vô hiệu của cách đếm; rủi ro tối đa 1%/lệnh.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Checklist trước khi vào lệnh</h2>
    <ul class="checklist">
      <li>Xu hướng khung lớn (D1/H4) rõ ràng</li>
      <li>Cách đếm sóng chính hợp lệ với cả 3 quy tắc</li>
      <li>Có cách đếm dự phòng và biết điểm vô hiệu</li>
      <li>Giá nằm trong vùng Fibonacci kỳ vọng của sóng hiện tại</li>
      <li>Vùng Fibonacci trùng hỗ trợ/kháng cự hoặc vùng cung cầu</li>
      <li>Có nến tín hiệu Price Action đã đóng cửa</li>
      <li>SL tại điểm vô hiệu, TP theo Fibonacci mở rộng, R:R ≥ 1:2</li>
      <li>Khối lượng tính theo rủi ro tối đa 1% tài khoản</li>
    </ul>

    <h3>Quản lý lệnh theo sóng</h3>
    <div class="table-wrap"><table>
      <tr><th>Diễn biến</th><th>Hành động</th></tr>
      <tr><td>Giá vượt đỉnh sóng 1 (sóng 3 được xác nhận)</td><td>Dời SL về hòa vốn</td></tr>
      <tr><td>Giá chạm 1.0 × sóng 1</td><td>Chốt 30–50%</td></tr>
      <tr><td>Giá chạm 1.618 × sóng 1</td><td>Chốt phần lớn; giữ phần nhỏ nếu sóng 3 mở rộng</td></tr>
      <tr><td>Sóng 4 bắt đầu</td><td>Đóng phần còn lại hoặc dời SL lên đáy sóng nhỏ gần nhất</td></tr>
    </table></div>

    <h3>Mẫu nhật ký giao dịch</h3>
    <p>Ghi lại: cặp tiền, khung, <b>cách đếm sóng (ảnh chụp)</b>, setup (1/2/3), vùng Fibonacci, tín hiệu nến, entry/SL/TP, kết quả (R), bài học. Sau 30 lệnh, thống kê setup nào cho kỳ vọng cao nhất.</p>
  `,
  examples: [
    {
      title: 'Setup 1: Bắt sóng 3 với Bullish Engulfing tại vùng 61.8%',
      desc: 'Sóng 2 về vùng cầu, trùng Fibonacci 61.8%, nến nhấn chìm tăng xác nhận.',
      chart: {
        seed: 50, start: 100, height: 370,
        seq: [ { to: 108, n: 5, mark: 'W1' }, { to: 103.6, n: 4 }, { c: [103.6, 103.8, 102.8, 103.1], mark: 'E1' }, { c: [103.0, 105.2, 102.9, 105.0], mark: 'E2' }, { to: 117, n: 8 } ],
        ann: [
          { type: 'fib', x1: 0, x2: 'E2+3', from: '0.l', to: 'W1.h', levels: [0, 0.5, 0.618, 1] },
          { type: 'box', x1: 'E1', x2: 'E2', label: 'Engulfing', color: 'green', below: true },
          { type: 'trade', x1: 'E2+1', x2: 'end', entry: 105.0, sl: 99.4, tp: 116.0, tpLabel: 'TP: 1.618 × sóng 1' },
          { type: 'point', at: 'W1.h', text: '(1)', color: 'blue' }
        ]
      },
      legend: [['green', 'Tín hiệu & lợi nhuận'], ['red', 'SL dưới điểm bắt đầu sóng 1']],
      steps: [
        '<b>Elliott</b>: nhịp tăng đầu tiên là sóng 1. Nhịp giảm hiện tại là sóng 2.',
        '<b>Fibonacci</b>: sóng 2 về vùng 50–61.8%.',
        '<b>Price Action</b>: xuất hiện <b>Bullish Engulfing</b> ngay tại vùng 61.8%.',
        '<b>Kế hoạch</b>: Entry khi nến engulfing đóng cửa; SL dưới điểm bắt đầu sóng 1; TP = đáy sóng 2 + 1.618 × sóng 1 (≈ 102.8 + 1.618 × 8 ≈ 116). Rủi ro 5.6, lợi nhuận 11: R:R ≈ 1:2.'
      ],
      note: '<p>Ba công cụ cùng xác nhận một vùng giá: đó là lúc bạn có lợi thế thực sự.</p>'
    },
    {
      title: 'Setup 3: Kết thúc Zigzag với Pin bar tại hỗ trợ',
      desc: 'Xu hướng tăng lớn, điều chỉnh A-B-C về vùng hợp lưu.',
      chart: {
        seed: 53, start: 100, height: 370,
        seq: [ { to: 112, n: 8, mark: 'T' }, { to: 107, n: 4, mark: 'A' }, { to: 109.8, n: 3, mark: 'B' }, { to: 105.6, n: 3 }, { c: [105.6, 106, 103.9, 105.8], mark: 'P' }, { to: 114, n: 7 } ],
        ann: [
          { type: 'zone', x1: 0, x2: 'end', y1: 104.4, y2: 105.6, color: 'blue', label: 'Hỗ trợ + C = A', labelPos: 'mid', labelBelow: true },
          { type: 'point', at: 'A.l', text: 'A', color: 'red' }, { type: 'point', at: 'B.h', text: 'B', color: 'red' },
          { type: 'box', x1: 'P', label: 'C + Pin bar', color: 'green', below: true },
          { type: 'trade', x1: 'P+1', x2: 'end', entry: 106.1, sl: 103.5, tp: 113.5 }
        ]
      },
      legend: [['blue', 'Vùng hợp lưu'], ['green', 'Tín hiệu & lợi nhuận']],
      steps: [
        'Sau sóng đẩy tăng, giá điều chỉnh: sóng A giảm, sóng B hồi khoảng 55%.',
        'Sóng C giảm về vùng có hai yếu tố: <b>hỗ trợ cũ</b> và <b>C = A</b> (đo từ đỉnh B).',
        'Pin bar tăng với râu dài đâm vào vùng rồi bị đẩy ngược: điều chỉnh kết thúc.',
        'Entry trên đỉnh pin bar, SL dưới râu pin bar (đáy sóng C), TP đỉnh sóng đẩy trước và xa hơn. R:R khoảng 1:2.8.'
      ]
    },
    {
      title: 'Cảnh giác cuối sóng 5: bán tại kháng cự',
      desc: 'Sóng 5 chạm mục tiêu và kháng cự lớn, xuất hiện Bearish Engulfing.',
      chart: {
        seed: 56, start: 100, height: 370,
        seq: [ { to: 105, n: 4, mark: 'W1' }, { to: 102, n: 3, mark: 'W2' }, { to: 112, n: 7, mark: 'W3' }, { to: 108.5, n: 4, mark: 'W4' }, { to: 113.2, n: 4 },
          { c: [113.2, 113.9, 112.9, 113.7], mark: 'E1' }, { c: [113.8, 114.0, 111.6, 111.9], mark: 'E2' }, { to: 107.5, n: 6 } ],
        ann: [
          { type: 'zone', x1: 'W3', x2: 'end', y1: 113.2, y2: 114.3, color: 'red', label: 'Kháng cự + mục tiêu sóng 5', labelPos: 'left' },
          { type: 'point', at: 'W1.h', text: '(1)', color: 'blue' }, { type: 'point', at: 'W2.l', text: '(2)', color: 'blue' },
          { type: 'point', at: 'W3.h', text: '(3)', color: 'blue' }, { type: 'point', at: 'W4.l', text: '(4)', color: 'blue' },
          { type: 'box', x1: 'E1', x2: 'E2', label: '(5) + Engulfing giảm', color: 'red', below: true },
          { type: 'line', x1: 'W4', x2: 'end', y: 'W4.l', color: 'green', label: 'Mục tiêu: đáy sóng 4', labelPos: 'right', below: true }
        ]
      },
      legend: [['red', 'Vùng kết thúc sóng 5'], ['green', 'Mục tiêu sau sóng 5']],
      steps: [
        'Chu kỳ 5 sóng gần hoàn tất. Sóng 5 đi vào vùng mục tiêu (sóng 5 = sóng 1) trùng kháng cự khung lớn.',
        'Bearish Engulfing xuất hiện: phe bán lấy lại quyền kiểm soát.',
        'Sau sóng 5, thường có điều chỉnh A-B-C về <b>vùng đáy sóng 4</b>. Đây là mục tiêu hợp lý cho lệnh bán ngắn hạn.',
        'Đây là giao dịch ngược xu hướng: nên dùng khối lượng nhỏ hơn và chốt lời nhanh.'
      ]
    }
  ],
  exercises: [
    { level: 1, q: 'Trong hệ thống kết hợp, Price Action đóng vai trò gì?',
      options: ['Xác định chu kỳ sóng', 'Xác định thời điểm vào lệnh (tín hiệu nến tại vùng giá)', 'Tính mục tiêu Fibonacci', 'Không có vai trò'], answer: 1,
      explain: 'Elliott là bản đồ, Fibonacci là vùng giá, Price Action là thời điểm.' },
    { level: 1, q: 'Setup nào được xem là có R:R tốt nhất trong Elliott?',
      options: ['Bán cuối sóng 3', 'Mua cuối sóng 2 để bắt sóng 3', 'Mua giữa sóng 5', 'Mua đỉnh sóng B'], answer: 1,
      explain: 'Bắt sóng 3: rủi ro rõ (đáy sóng 1), lợi nhuận là sóng mạnh nhất.' },
    { level: 2, q: 'Mua để bắt sóng 5 (cuối sóng 4), SL nên đặt ở đâu?',
      options: ['Dưới đỉnh sóng 1 (quy tắc sóng 4 không chồng lấn sóng 1)', 'Trên đỉnh sóng 3', 'Dưới đáy sóng 2 cộng 100 pip', 'Không cần SL'], answer: 0,
      explain: 'Nếu giá xuống dưới đỉnh sóng 1, nhịp điều chỉnh không phải sóng 4, cách đếm sai.' },
    { level: 2, q: 'Vì sao nên chốt lời sớm hơn khi giao dịch sóng 5 so với sóng 3?',
      options: ['Vì sóng 5 luôn dài nhất', 'Vì sóng 5 thường yếu hơn, có thể bị cắt cụt (truncation), và là sóng cuối trước điều chỉnh lớn', 'Vì sóng 5 không tồn tại', 'Không cần chốt sớm'], answer: 1,
      explain: 'Sóng 5 có động lượng yếu, rủi ro đảo chiều cao hơn.' },
    { level: 2, q: 'Quan sát biểu đồ (xu hướng lớn tăng). Nến khoanh X là tín hiệu gì trong bối cảnh Elliott?',
      chart: { seed: 53, start: 100, height: 290,
        seq: [ { to: 112, n: 8 }, { to: 107, n: 4, mark: 'A' }, { to: 109.8, n: 3, mark: 'B' }, { to: 105.6, n: 3 }, { c: [105.6, 106, 103.9, 105.8], mark: 'X' }, { to: 108, n: 3 } ],
        ann: [ { type: 'point', at: 'A.l', text: 'A', color: 'red' }, { type: 'point', at: 'B.h', text: 'B', color: 'red' }, { type: 'box', x1: 'X', label: 'X', color: 'navy', below: true }, { type: 'zone', x1: 0, x2: 'end', y1: 104.4, y2: 105.6, color: 'blue' } ] },
      options: ['Bắt đầu sóng C giảm mạnh', 'Pin bar tăng tại cuối sóng C ở vùng hỗ trợ: tín hiệu điều chỉnh A-B-C kết thúc', 'Đỉnh sóng 5', 'Không có ý nghĩa'], answer: 1,
      explain: 'Sau A-B-C về vùng hỗ trợ, pin bar tăng xác nhận sóng C có khả năng kết thúc.' },
    { level: 2, q: 'Trường hợp nào bạn nên đứng ngoài?',
      options: ['Cách đếm rõ ràng, giá ở vùng 61.8% sóng 2 với pin bar', 'Có 2 cách đếm hợp lệ cho kịch bản trái ngược nhau và không có vùng hợp lưu', 'Sóng 4 về 38.2% trùng hỗ trợ', 'Sóng C = A tại vùng cầu'], answer: 1,
      explain: 'Khi bản đồ không rõ ràng, lợi thế không tồn tại. Đứng ngoài là quyết định đúng.' },
    { level: 3, q: 'Sóng 1: 1.0800 → 1.0900. Sóng 2 kết thúc 1.0840 với Bullish Engulfing. Entry 1.0850, SL 1.0795. TP tại 1.618 × sóng 1. R:R xấp xỉ?',
      options: ['1:1', '1:2', '1:2.75', '1:5'], answer: 2,
      explain: 'TP = 1.0840 + 0.0162 = 1.1002. Lời ≈ 152 pip, rủi ro 55 pip → R:R ≈ 1:2.75.' },
    { level: 3, q: 'Giá vừa vượt đỉnh sóng 1 khi bạn đang giữ lệnh mua từ cuối sóng 2. Quản lý lệnh hợp lý?',
      options: ['Đóng toàn bộ lệnh ngay', 'Dời SL về hòa vốn vì sóng 3 đã được xác nhận', 'Dời SL ra xa hơn', 'Mở thêm lệnh không SL'], answer: 1,
      explain: 'Vượt đỉnh sóng 1 xác nhận cách đếm, dời SL về hòa vốn để giao dịch không rủi ro.' },
    { level: 3, q: 'Sau khi chu kỳ 5 sóng tăng hoàn tất, mục tiêu điều chỉnh phổ biến của sóng A-B-C là?',
      options: ['Đỉnh sóng 5', 'Vùng đáy sóng 4 (của cấp độ thấp hơn)', 'Điểm bắt đầu sóng 1 luôn luôn', 'Không có mục tiêu'], answer: 1,
      explain: 'Sau sóng 5, điều chỉnh thường quay về vùng sóng 4 trước đó.' },
    { level: 3, q: 'Hệ thống bắt sóng 3 của bạn có tỉ lệ thắng 45%, R:R trung bình 1:2.5. Kỳ vọng mỗi lệnh là?',
      options: ['−0.1R', '+0.575R', '+1.125R', '+2.5R'], answer: 1,
      explain: 'Kỳ vọng = 0.45 × 2.5 − 0.55 × 1 = 1.125 − 0.55 = +0.575R.' }
  ]
}

]);
