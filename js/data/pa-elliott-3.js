/* ==========================================================
   KHÓA HỌC PRICE ACTION + ELLIOTT  |  Phần 3 (Chuyên sâu): Bài 9 – 10
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};
window.TT_LESSONS['price-action-elliott'] = (window.TT_LESSONS['price-action-elliott'] || []).concat([

/* ======================================================
   BÀI 9 — DIAGONAL, EXTENSION & TRUNCATION
   ====================================================== */
{
  id: 'l9',
  level: 4,
  duration: '50 phút',
  title: 'Sóng chéo (Diagonal), sóng mở rộng & sóng cụt',
  summary: 'Ba biến thể của sóng đẩy mà trader hay đếm sai: Leading/Ending Diagonal, sóng mở rộng (Extension) và sóng 5 cụt (Truncation), cùng cách giao dịch từng loại.',
  goals: 'Nhận diện đúng các biến thể sóng đẩy để không bị "gãy số đếm", và biết dùng Ending Diagonal để bắt điểm đảo chiều mạnh.',
  theory: `
    <h2>1. Khi sóng đẩy không "chuẩn sách giáo khoa"</h2>
    <p>Mô hình 5 sóng cơ bản (sóng 3 dài, sóng 4 không chồng lấn sóng 1) chiếm đa số, nhưng có ba biến thể quan trọng. Nếu không biết chúng, bạn sẽ nghĩ số đếm sai trong khi thị trường vẫn đang đi đúng cấu trúc.</p>

    <h2>2. Sóng chéo (Diagonal)</h2>
    <div class="def"><b>Diagonal</b>: sóng đẩy 5 sóng nằm gọn giữa <b>hai đường hội tụ</b> (hình nêm). Đây là trường hợp <b>duy nhất</b> sóng 4 được phép chồng lấn vùng giá sóng 1.</div>
    <div class="table-wrap"><table>
      <tr><th></th><th>Leading Diagonal</th><th>Ending Diagonal</th></tr>
      <tr><td>Vị trí</td><td>Sóng 1 hoặc sóng A</td><td>Sóng 5 hoặc sóng C</td></tr>
      <tr><td>Cấu trúc con</td><td>5-3-5-3-5 (đôi khi 3-3-3-3-3)</td><td>3-3-3-3-3</td></tr>
      <tr><td>Ý nghĩa</td><td>Xu hướng mới bắt đầu, còn do dự</td><td>Xu hướng cạn sức, sắp đảo chiều</td></tr>
      <tr><td>Sau mô hình</td><td>Sóng 2 hồi sâu (thường 0.618 – 0.786)</td><td>Đảo chiều nhanh, về điểm bắt đầu nêm</td></tr>
    </table></div>
    <ul class="checklist">
      <li>Sóng 3 ngắn hơn sóng 1, sóng 5 ngắn hơn sóng 3 (nêm thu hẹp).</li>
      <li>Sóng 4 chồng lấn sóng 1.</li>
      <li>Thường có <b>throw-over</b>: sóng 5 vượt nhẹ đường biên trên rồi đảo chiều mạnh.</li>
    </ul>

    <h2>3. Sóng mở rộng (Extension)</h2>
    <p>Trong mỗi sóng đẩy, thường có <b>một</b> sóng dài vượt trội (mở rộng), và các sóng con của nó nhìn rõ như 5 sóng riêng. Phổ biến nhất là <b>sóng 3 mở rộng</b> (cổ phiếu, FX). Ở hàng hóa, <b>sóng 5 mở rộng</b> khá thường gặp.</p>
    <div class="callout"><b class="c-title">Hướng dẫn quan trọng</b><p>Nếu sóng 1 và sóng 3 gần bằng nhau, sóng 5 có khả năng mở rộng. Nếu sóng 3 đã mở rộng, sóng 5 thường bằng sóng 1 (hoặc 0.618 sóng 1).</p></div>

    <h2>4. Sóng 5 cụt (Truncation)</h2>
    <p>Sóng 5 <b>không vượt được</b> đỉnh sóng 3. Thường xảy ra khi sóng 3 quá mạnh. Sóng 5 cụt vẫn phải có cấu trúc 5 sóng con. Đây là dấu hiệu lực xu hướng đã cạn hoàn toàn.</p>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Diagonal: nêm hội tụ, sóng 4 được chồng lấn sóng 1. Leading ở sóng 1/A, Ending ở sóng 5/C.</li>
        <li>Ending Diagonal báo hiệu đảo chiều nhanh, mục tiêu điểm bắt đầu của nêm.</li>
        <li>Thường chỉ một sóng mở rộng; sóng 3 mở rộng → sóng 5 ≈ sóng 1.</li>
        <li>Sóng 5 cụt: không vượt đỉnh sóng 3, báo hiệu xu hướng rất yếu.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Giao dịch Ending Diagonal</h2>
    <ol class="steps">
      <li><b>Bối cảnh</b>: đã có sóng 1 – 4 rõ ràng, giá đang ở sóng 5 (hoặc sóng C của điều chỉnh).</li>
      <li><b>Vẽ nêm</b>: nối đỉnh sóng 1–3 (con) và đáy sóng 2–4 (con). Hai đường phải hội tụ.</li>
      <li><b>Chờ phá</b>: giá phá đường biên dưới nêm (với nêm tăng) bằng thân nến.</li>
      <li><b>Vào lệnh</b>: bán khi giá hồi lại đường biên vừa phá, hoặc bán ngay khi nến phá đóng cửa.</li>
      <li><b>SL</b>: trên đỉnh sóng 5 (đỉnh throw-over nếu có).</li>
      <li><b>TP</b>: điểm bắt đầu của nêm (đáy sóng 4 lớn), thường đạt rất nhanh.</li>
    </ol>

    <h2>Giao dịch sau Leading Diagonal</h2>
    <p>Leading Diagonal ở sóng 1 cho biết xu hướng mới vừa bắt đầu. Đừng mua ở cuối nêm; hãy chờ <b>sóng 2 hồi sâu</b> (0.618 – 0.786 của nêm) rồi mua với tín hiệu nến, mục tiêu sóng 3 = 1.618 – 2.618 × chiều dài nêm.</p>

    <h3>Bảng xử lý khi số đếm có vẻ "sai"</h3>
    <div class="table-wrap"><table>
      <tr><th>Hiện tượng</th><th>Có thể là</th><th>Kiểm tra</th></tr>
      <tr><td>Sóng 4 chồng lấn sóng 1</td><td>Diagonal (nếu ở sóng 1/5), hoặc số đếm sai</td><td>Hai đường biên có hội tụ không?</td></tr>
      <tr><td>Sóng 5 không vượt sóng 3</td><td>Sóng 5 cụt</td><td>Sóng 5 có đủ 5 sóng con không?</td></tr>
      <tr><td>"Sóng 3" có quá nhiều nhịp</td><td>Sóng 3 mở rộng</td><td>Đếm lại sóng con 1-2-3-4-5 bên trong</td></tr>
    </table></div>

    <div class="callout warn">
      <b class="c-title">Đừng lạm dụng "Diagonal"</b>
      <p>Diagonal chỉ được phép ở vị trí sóng 1/A (leading) hoặc sóng 5/C (ending). Thấy sóng 4 chồng lấn sóng 1 ở giữa xu hướng mà gọi là Diagonal để "cứu" số đếm là sai.</p>
    </div>
  `,
  examples: [
    {
      title: 'Ending Diagonal ở sóng 5 và cú đảo chiều',
      desc: 'Nêm tăng hội tụ, sóng 4 chồng lấn sóng 1, throw-over rồi đảo chiều mạnh.',
      chart: {
        seed: 901, start: 100, height: 420, wick: 0.3,
        seq: [
          { to: 103.6, n: 4, v: 0.3, mark: 'S' }, { to: 106.4, n: 3, v: 0.3, mark: 'D1' }, { to: 104.7, n: 2, v: 0.3, mark: 'D2' }, { to: 107.4, n: 3, v: 0.3, mark: 'D3' },
          { to: 105.9, n: 2, v: 0.3, mark: 'D4' }, { to: 108.2, n: 3, v: 0.3, mark: 'D5' }, { big: -1.8, mark: 'BRK' }, { to: 103.8, n: 4, v: 0.3, mark: 'T' }
        ],
        ann: [
          { type: 'seg', x1: 'D1', y1: 'D1.h', x2: 'D3', y2: 'D3.h', extendTo: 'D5', color: 'navy' },
          { type: 'seg', x1: 'D2', y1: 'D2.l', x2: 'D4', y2: 'D4.l', extendTo: 'BRK', color: 'navy' },
          { type: 'point', at: 'D1.h', text: '1', color: 'blue' }, { type: 'point', at: 'D2.l', text: '2', color: 'blue' },
          { type: 'point', at: 'D3.h', text: '3', color: 'blue' }, { type: 'point', at: 'D4.l', text: '4', color: 'blue' },
          { type: 'point', at: 'D5.h', text: '5', color: 'blue' },
          { type: 'line', x1: 'D1', x2: 'D4+1', y: 'D1.h', color: 'red', label: 'Sóng 4 chồng lấn sóng 1', labelPos: 'right', below: true },
          { type: 'trade', x1: 'BRK+1', x2: 'end', entry: 106.3, sl: 108.5, tp: 103.8 }
        ]
      },
      legend: [['navy', 'Hai đường biên hội tụ'], ['red', 'Vùng giá sóng 1']],
      steps: [
        'Sau sóng 4 lớn (S), giá đi lên thành 5 nhịp nhỏ, mỗi nhịp ngắn dần, nằm trong nêm hội tụ.',
        'Sóng 4 chồng lấn đỉnh sóng 1: đặc điểm cho phép duy nhất ở Diagonal.',
        'Nến BRK phá mạnh đường biên dưới: Ending Diagonal hoàn tất.',
        'Bán khi giá hồi nhẹ, SL trên đỉnh sóng 5, TP điểm bắt đầu của nêm.'
      ]
    },
    {
      title: 'Sóng 3 mở rộng: 5 sóng con nhìn rõ',
      desc: 'Sóng 3 dài vượt trội, bên trong có đủ 5 sóng con (i)–(v).',
      chart: {
        seed: 902, start: 100, height: 420, wick: 0.3,
        seq: [
          { to: 103, n: 3, v: 0.3, mark: 'W1' }, { to: 101.4, n: 2, v: 0.3, mark: 'W2' },
          { to: 104, n: 2, v: 0.3, mark: 'i' }, { to: 103, n: 2, v: 0.3, mark: 'ii' }, { to: 108.5, n: 3, v: 0.3, mark: 'iii' }, { to: 107.2, n: 2, v: 0.3, mark: 'iv' }, { to: 110, n: 2, v: 0.3, mark: 'W3' },
          { to: 108, n: 3, v: 0.3, mark: 'W4' }, { to: 111.2, n: 3, v: 0.3, mark: 'W5' }
        ],
        ann: [
          { type: 'path', points: [[0, '0.o'], ['W1', 'W1.h'], ['W2', 'W2.l'], ['W3', 'W3.h'], ['W4', 'W4.l'], ['W5', 'W5.h']], color: 'blue', dash: true },
          { type: 'point', at: 'W1.h', text: '(1)', color: 'blue' }, { type: 'point', at: 'W2.l', text: '(2)', color: 'blue' },
          { type: 'point', at: 'W3.h', text: '(3)', color: 'blue' }, { type: 'point', at: 'W4.l', text: '(4)', color: 'blue' }, { type: 'point', at: 'W5.h', text: '(5)', color: 'blue' },
          { type: 'point', at: 'i.h', text: 'i', color: 'purple', size: 11 }, { type: 'point', at: 'ii.l', text: 'ii', color: 'purple', size: 11 },
          { type: 'point', at: 'iii.h', text: 'iii', color: 'purple', size: 11, dx: -10 }, { type: 'point', at: 'iv.l', text: 'iv', color: 'purple', size: 11 }
        ]
      },
      legend: [['blue', 'Sóng cấp lớn'], ['purple', 'Sóng con trong sóng 3']],
      steps: [
        'Sóng (1) và (5) ngắn, gần bằng nhau. Sóng (3) dài gấp khoảng 2.6 lần sóng (1).',
        'Bên trong sóng (3) có thể đếm rõ i – ii – iii – iv – v.',
        'Vì sóng (3) đã mở rộng, kỳ vọng sóng (5) ≈ sóng (1): đặt mục tiêu khiêm tốn cho sóng (5).'
      ]
    },
    {
      title: 'Sóng 5 cụt: không vượt được đỉnh sóng 3',
      desc: 'Sóng 3 rất mạnh, sóng 5 yếu ớt dừng dưới đỉnh sóng 3, rồi giá giảm sâu.',
      chart: {
        seed: 903, start: 100, height: 400, wick: 0.3,
        seq: [
          { to: 103, n: 3, v: 0.3, mark: 'W1' }, { to: 101.5, n: 2, v: 0.3, mark: 'W2' }, { to: 110, n: 5, v: 0.4, mark: 'W3' },
          { to: 106.8, n: 3, v: 0.3, mark: 'W4' }, { to: 109.4, n: 3, v: 0.3, mark: 'W5' }, { to: 103.5, n: 5, v: 0.4 }
        ],
        ann: [
          { type: 'line', x1: 'W3', x2: 'W5+2', y: 'W3.h', color: 'red', label: 'Đỉnh sóng 3', labelPos: 'right' },
          { type: 'point', at: 'W3.h', text: '(3)', color: 'blue' }, { type: 'point', at: 'W4.l', text: '(4)', color: 'blue' },
          { type: 'point', at: 'W5.h', text: '(5) cụt', color: 'orange' }, { type: 'point', at: 'W1.h', text: '(1)', color: 'blue' }, { type: 'point', at: 'W2.l', text: '(2)', color: 'blue' }
        ]
      },
      legend: [['orange', 'Sóng 5 cụt'], ['red', 'Mức không vượt được']],
      steps: [
        'Sóng 3 tăng thẳng đứng, gần như hút hết lực mua.',
        'Sóng 5 có 5 nhịp con nhưng không vượt được đỉnh sóng 3: truncation.',
        'Dấu hiệu lực mua cạn kiệt; nhịp giảm sau đó thường mạnh và sâu.'
      ]
    }
  ],
  exercises: TT_MIX([
    { level: 2, q: 'Trong Diagonal, quy tắc nào được phép "phá lệ"?',
      options: ['Sóng 2 vượt quá điểm bắt đầu sóng 1', 'Sóng 4 chồng lấn vùng giá sóng 1', 'Sóng 3 ngắn nhất', 'Sóng 5 có 3 sóng con ở sóng đẩy thường'],
      answer: 1, explain: 'Diagonal là trường hợp duy nhất sóng 4 được chồng lấn sóng 1. Các quy tắc khác vẫn giữ nguyên.' },
    { level: 2, q: 'Ending Diagonal thường xuất hiện ở vị trí nào?',
      options: ['Sóng 1 hoặc sóng A', 'Sóng 5 hoặc sóng C', 'Sóng 2', 'Sóng B'],
      answer: 1, explain: 'Ending Diagonal là sóng kết thúc: sóng 5 của sóng đẩy hoặc sóng C của điều chỉnh.' },
    { level: 2, q: 'Hình dạng đặc trưng của Diagonal là gì?',
      options: ['Kênh song song', 'Nêm với hai đường biên hội tụ', 'Hình chữ nhật', 'Tam giác mở rộng'],
      answer: 1, explain: 'Các sóng ngắn dần, nằm giữa hai đường hội tụ tạo hình nêm.' },
    { level: 2, q: 'Sóng 5 cụt (truncation) là gì?',
      options: ['Sóng 5 dài nhất', 'Sóng 5 không vượt được đỉnh sóng 3', 'Sóng 5 có 3 sóng con', 'Sóng 5 chồng lấn sóng 4'],
      answer: 1, explain: 'Truncation: sóng 5 kết thúc dưới đỉnh sóng 3 (xu hướng tăng), báo hiệu lực đã cạn.' },
    { level: 3, q: 'Sóng 3 đã mở rộng (dài 2.6 lần sóng 1). Theo hướng dẫn Elliott, sóng 5 thường có độ dài như thế nào?',
      options: ['Dài hơn sóng 3', 'Xấp xỉ bằng sóng 1 (hoặc 0.618 sóng 1)', 'Gấp 4 lần sóng 1', 'Không thể ước lượng'],
      answer: 1, explain: 'Thường chỉ một sóng mở rộng. Khi sóng 3 đã mở rộng, sóng 1 và 5 có xu hướng cân bằng.' },
    { level: 3, q: 'Sóng 1 = 300 pip, sóng 3 = 310 pip. Khả năng nào cao hơn cho sóng 5?',
      options: ['Sóng 5 cụt', 'Sóng 5 mở rộng', 'Không có sóng 5', 'Sóng 5 bằng 0.382 sóng 1'],
      answer: 1, explain: 'Sóng 1 và 3 gần bằng nhau → chưa có sóng nào mở rộng → sóng 5 có khả năng mở rộng.' },
    { level: 3, q: 'Quan sát biểu đồ. Nhận định đúng về cấu trúc 5 nhịp được đánh số?',
      chart: {
        seed: 904, start: 100, height: 300, wick: 0.3,
        seq: [ { to: 103, n: 3, v: 0.3 }, { to: 105.6, n: 3, v: 0.3, mark: 'a' }, { to: 104.1, n: 2, v: 0.3, mark: 'b' }, { to: 106.6, n: 3, v: 0.3, mark: 'c' }, { to: 105.3, n: 2, v: 0.3, mark: 'd' }, { to: 107.3, n: 3, v: 0.3, mark: 'e' }, { to: 103.4, n: 4, v: 0.3 } ],
        ann: [
          { type: 'seg', x1: 'a', y1: 'a.h', x2: 'c', y2: 'c.h', extendTo: 'e', color: 'gray' }, { type: 'seg', x1: 'b', y1: 'b.l', x2: 'd', y2: 'd.l', extendTo: 'e', color: 'gray' },
          { type: 'point', at: 'a.h', text: '1', color: 'navy' }, { type: 'point', at: 'b.l', text: '2', color: 'navy' }, { type: 'point', at: 'c.h', text: '3', color: 'navy' }, { type: 'point', at: 'd.l', text: '4', color: 'navy' }, { type: 'point', at: 'e.h', text: '5', color: 'navy' }
        ]
      },
      options: ['Sóng đẩy thường, xu hướng tăng còn mạnh', 'Ending Diagonal: nêm hội tụ, sóng 4 chồng lấn sóng 1, báo hiệu đảo chiều', 'Tam giác điều chỉnh ở sóng B', 'Kênh giá song song'],
      answer: 1, explain: 'Các nhịp ngắn dần trong nêm hội tụ, đáy 4 thấp hơn đỉnh 1, sau đó giá giảm mạnh: Ending Diagonal.' },
    { level: 3, q: 'Sau một Leading Diagonal ở sóng 1, sóng 2 thường hồi về đâu?',
      options: ['0.236', '0.382', '0.618 – 0.786 của nêm', 'Vượt quá điểm bắt đầu nêm'],
      answer: 2, explain: 'Sóng 2 sau Leading Diagonal thường hồi sâu. Không được vượt điểm bắt đầu (quy tắc 1).' },
    { level: 4, q: 'Ending Diagonal tăng từ 1.2000 lên 1.2240, đỉnh sóng 5 (throw-over) 1.2252. Giá phá biên dưới tại 1.2195. Kế hoạch bán hợp lý?',
      options: ['Bán 1.2195, SL 1.2260, TP 1.2000', 'Mua 1.2195, SL 1.2150, TP 1.2300', 'Bán 1.2195, SL 1.2350, TP 1.2190', 'Không giao dịch vì Diagonal không có ý nghĩa'],
      answer: 0, explain: 'SL trên đỉnh throw-over, TP điểm bắt đầu nêm. Rủi ro 65 pip, lợi nhuận 195 pip ≈ 1:3.' },
    { level: 4, q: 'Bạn đếm: sóng 1 = 100 pip, sóng 3 = 260 pip. Giờ sóng 4 vừa chồng lấn vào vùng giá sóng 1 khoảng 20 pip. Không có đường biên hội tụ. Kết luận hợp lý nhất?',
      options: ['Đây là Diagonal, giữ số đếm', 'Số đếm sai: sóng 3 dài rõ rệt, không phải nêm, nên không thể là Diagonal. Cần đếm lại (ví dụ: (1)-(2) vẫn chưa xong, hoặc đây là điều chỉnh)', 'Sóng 4 được phép chồng lấn trong mọi trường hợp', 'Mua thêm vì sắp có sóng 5'],
      answer: 1, explain: 'Diagonal cần nêm hội tụ với sóng 3 ngắn hơn sóng 1. Sóng 3 dài 2.6 lần không phù hợp → vi phạm quy tắc 3 → đếm lại.' },
    { level: 4, q: 'Sóng 5 có vẻ đang hình thành dưới đỉnh sóng 3, nến xuất hiện Bearish Engulfing, nhưng bạn chỉ đếm được 3 nhịp con trong sóng 5. Hành động phù hợp?',
      options: ['Bán mạnh vì chắc chắn là sóng 5 cụt', 'Thận trọng: sóng 5 cụt vẫn cần 5 sóng con; có thể đây mới là sóng (iii) hoặc sóng 4 phức hợp. Chờ phá đáy sóng 4 rồi mới xác nhận', 'Mua vì sóng 5 sẽ vượt đỉnh', 'Bỏ hẳn Elliott'],
      answer: 1, explain: 'Thiếu cấu trúc 5 sóng con thì chưa thể kết luận truncation. Mức xác nhận là phá đáy sóng 4.' }
  ])
},

/* ======================================================
   BÀI 10 — ĐIỀU CHỈNH PHỨC HỢP & KỊCH BẢN THAY THẾ
   ====================================================== */
{
  id: 'l10',
  level: 4,
  duration: '55 phút',
  title: 'Điều chỉnh phức hợp, Running Flat & kịch bản thay thế',
  summary: 'Đọc các điều chỉnh khó: Double/Triple Three (W-X-Y), Running Flat; xây dựng số đếm chính – số đếm thay thế với mức vô hiệu rõ ràng để quản lý lệnh.',
  goals: 'Không bị cuốn vào các nhịp điều chỉnh kéo dài, biết khi nào số đếm sai và chuyển kịch bản kịp thời.',
  theory: `
    <h2>1. Vì sao điều chỉnh khó đếm?</h2>
    <p>Sóng đẩy đi theo hướng xu hướng và khá "gọn". Điều chỉnh đi ngược xu hướng, nhiều người tham gia giằng co, nên có rất nhiều biến thể. Theo kinh nghiệm thực tế, phần lớn thua lỗ của trader Elliott đến từ việc <b>đoán điều chỉnh đã kết thúc quá sớm</b>.</p>

    <h2>2. Double Three và Triple Three (W-X-Y, W-X-Y-X-Z)</h2>
    <div class="def"><b>Double Three</b>: hai mô hình điều chỉnh đơn giản (W và Y, mỗi cái là Zigzag, Flat hoặc Triangle) nối với nhau bằng một sóng điều chỉnh ngược chiều <b>X</b> (thường là Zigzag nhỏ).</div>
    <ul class="checklist">
      <li>Thường đi <b>ngang</b> (sideways) chứ không sâu: mục đích là "tiêu tốn thời gian".</li>
      <li>Y thường xấp xỉ bằng W về độ dài, hoặc 0.618 / 1.0 / 1.618 W.</li>
      <li>Tối đa 3 mô hình đơn (Triple Three: W-X-Y-X-Z). Không có "Quadruple".</li>
      <li>Triangle, nếu xuất hiện, luôn là mô hình <b>cuối cùng</b> (Y hoặc Z).</li>
    </ul>

    <h2>3. Running Flat</h2>
    <p>Flat 3-3-5 trong đó sóng B vượt điểm bắt đầu sóng A (giống Expanded Flat), nhưng sóng C <b>không về được</b> đáy sóng A. Đây là dấu hiệu xu hướng chính <b>cực mạnh</b>: phe xu hướng không cho giá điều chỉnh sâu.</p>
    <div class="table-wrap"><table>
      <tr><th>Loại Flat</th><th>Sóng B so với đầu sóng A</th><th>Sóng C so với đáy sóng A</th></tr>
      <tr><td>Regular</td><td>≈ 100%</td><td>≈ ngang hoặc vượt nhẹ</td></tr>
      <tr><td>Expanded</td><td>Vượt (≈ 123% – 138%)</td><td>Vượt rõ (≈ 1.618 A)</td></tr>
      <tr><td>Running</td><td>Vượt</td><td><b>Không tới</b></td></tr>
    </table></div>

    <h2>4. Số đếm chính và số đếm thay thế</h2>
    <p>Chuyên gia Elliott luôn có ít nhất hai kịch bản:</p>
    <ul>
      <li><b>Số đếm chính (Primary)</b>: xác suất cao nhất, dùng để lập kế hoạch giao dịch.</li>
      <li><b>Số đếm thay thế (Alternate)</b>: xảy ra khi số đếm chính bị vô hiệu.</li>
      <li><b>Mức vô hiệu (Invalidation level)</b>: mức giá mà nếu bị phá thì số đếm chính vi phạm quy tắc. Đây chính là <b>vị trí stop loss tự nhiên</b>.</li>
    </ul>

    <div class="summary-box">
      <h4>Tóm tắt bài học</h4>
      <ul>
        <li>Double/Triple Three: các mô hình đơn nối bằng sóng X, thường đi ngang, Triangle luôn ở cuối.</li>
        <li>Running Flat: B vượt đầu A, C không về tới đáy A → xu hướng chính rất mạnh.</li>
        <li>Luôn có số đếm chính, số đếm thay thế và mức vô hiệu. Mức vô hiệu = vị trí stop loss.</li>
      </ul>
    </div>
  `,
  practice: `
    <h2>Lập bảng kịch bản trước khi vào lệnh</h2>
    <div class="table-wrap"><table>
      <tr><th></th><th>Kịch bản chính</th><th>Kịch bản thay thế</th></tr>
      <tr><td>Số đếm</td><td>Sóng (2) Zigzag đã xong tại 1.0820</td><td>Sóng (2) là Double Three, còn sóng Y xuống 1.0790</td></tr>
      <tr><td>Hành động</td><td>Mua 1.0835, mục tiêu sóng (3)</td><td>Chờ Y hoàn tất tại 1.0785 – 1.0795</td></tr>
      <tr><td>Xác nhận</td><td>Phá đỉnh sóng (1) 1.0880</td><td>Giá phá xuống dưới 1.0820</td></tr>
      <tr><td>Vô hiệu</td><td>Dưới 1.0820 (đáy sóng 2)</td><td>Dưới 1.0750 (đầu sóng 1)</td></tr>
    </table></div>
    <ol class="steps">
      <li>Vào lệnh theo kịch bản chính với SL tại mức vô hiệu.</li>
      <li>Nếu SL bị chạm: <b>không gỡ ngay</b>. Chuyển sang kịch bản thay thế, chờ cấu trúc của nó hoàn tất.</li>
      <li>Nếu cả kịch bản thay thế cũng bị vô hiệu (dưới 1.0750): xu hướng tăng giả định đã sai, đứng ngoài và đếm lại từ đầu.</li>
    </ol>

    <h3>Dấu hiệu điều chỉnh đang biến thành phức hợp</h3>
    <ul class="checklist">
      <li>Sau "sóng C", giá bật lên nhưng chỉ 3 sóng và yếu (có thể là X).</li>
      <li>Nhịp bật không phá được đỉnh sóng B / không phá cấu trúc khung lớn.</li>
      <li>Thời gian điều chỉnh mới bằng 1/3 – 1/2 thời gian sóng đẩy trước đó (sóng điều chỉnh lớn thường kéo dài hơn).</li>
    </ul>

    <div class="callout tip">
      <b class="c-title">Quy tắc "3 sóng thì chưa xong"</b>
      <p>Nhịp đi ngược xu hướng có cấu trúc 3 sóng là điều chỉnh. Nếu nhịp "đảo chiều" bạn vừa thấy chỉ có 3 sóng, rất có thể đó là sóng X hoặc B, chưa phải sóng đẩy mới.</p>
    </div>
  `,
  examples: [
    {
      title: 'Double Three (W-X-Y) trong sóng 4',
      desc: 'Điều chỉnh đi ngang lâu: Zigzag W, sóng X hồi lên, rồi Zigzag Y.',
      chart: {
        seed: 1001, start: 100, height: 420, wick: 0.3,
        seq: [
          { to: 108, n: 5, v: 0.3, mark: 'W3' }, { to: 105.6, n: 3, v: 0.3, mark: 'W' }, { to: 107.2, n: 3, v: 0.3, mark: 'X' },
          { to: 105.0, n: 3, v: 0.3, mark: 'Y' }, { to: 111, n: 5, v: 0.3, mark: 'W5' }
        ],
        ann: [
          { type: 'point', at: 'W3.h', text: '(3)', color: 'blue' },
          { type: 'point', at: 'W.l', text: 'W', color: 'red' }, { type: 'point', at: 'X.h', text: 'X', color: 'orange' }, { type: 'point', at: 'Y.l', text: 'Y = (4)', color: 'red' },
          { type: 'point', at: 'W5.h', text: '(5)', color: 'blue' },
          { type: 'zone', x1: 'W3', x2: 'Y', y1: 104.8, y2: 108.2, color: 'gray', opacity: 0.06, label: 'Điều chỉnh đi ngang', labelPos: 'left', labelBelow: true }
        ]
      },
      legend: [['red', 'Hai mô hình đơn W và Y'], ['orange', 'Sóng nối X']],
      steps: [
        'Sau sóng (3), giá giảm 3 sóng tới W. Nhiều người mua vì nghĩ sóng (4) đã xong.',
        'Nhịp bật lên X chỉ có 3 sóng và yếu, không vượt đỉnh (3).',
        'Giá giảm tiếp tạo Y, xấp xỉ bằng W. Sóng (4) thực sự kết thúc tại Y, sau đó sóng (5) bắt đầu.'
      ],
      note: '<p>Người mua tại W bị quét SL nếu đặt SL ngay dưới W. Mua sau khi Y hoàn tất an toàn hơn nhiều.</p>'
    },
    {
      title: 'Running Flat: sóng C không về tới đáy sóng A',
      desc: 'Phe mua quá mạnh, điều chỉnh "chạy" lên trên.',
      chart: {
        seed: 1002, start: 100, height: 400, wick: 0.3,
        seq: [
          { to: 106, n: 5, v: 0.3, mark: 'S' }, { to: 103.8, n: 3, v: 0.3, mark: 'A' }, { to: 106.8, n: 3, v: 0.3, mark: 'B' },
          { to: 104.6, n: 3, v: 0.3, mark: 'C' }, { to: 111, n: 5, v: 0.3 }
        ],
        ann: [
          { type: 'line', x1: 'A', x2: 'C+2', y: 'A.l', color: 'red', label: 'Đáy sóng A', labelPos: 'right', below: true },
          { type: 'line', x1: 'S', x2: 'B+1', y: 'S.h', color: 'gray', label: 'Đầu sóng A', labelPos: 'left' },
          { type: 'point', at: 'A.l', text: 'A', color: 'red' }, { type: 'point', at: 'B.h', text: 'B', color: 'red' }, { type: 'point', at: 'C.l', text: 'C', color: 'red' }
        ]
      },
      legend: [['red', 'Mức C không chạm tới'], ['gray', 'Mức B vượt qua']],
      steps: [
        'Sóng A giảm 3 sóng; sóng B tăng vượt đỉnh bắt đầu sóng A.',
        'Sóng C giảm 5 sóng nhưng dừng trên đáy sóng A.',
        'Dấu hiệu xu hướng tăng rất mạnh: sau Running Flat, nhịp tăng tiếp theo thường dốc.'
      ]
    },
    {
      title: 'Số đếm chính bị vô hiệu, chuyển sang số đếm thay thế',
      desc: 'Mua sau "sóng 2" theo kịch bản chính, SL bị chạm; kịch bản Double Three cho điểm mua tốt hơn.',
      chart: {
        seed: 1003, start: 100, height: 420, wick: 0.3,
        seq: [
          { to: 106, n: 5, v: 0.3, mark: 'W1' }, { to: 103.2, n: 3, v: 0.3, mark: 'P2' }, { to: 104.6, n: 3, v: 0.3, mark: 'X' },
          { to: 101.8, n: 3, v: 0.3, mark: 'Y' }, { to: 110.5, n: 6, v: 0.3 }
        ],
        ann: [
          { type: 'point', at: 'W1.h', text: '(1)', color: 'blue' },
          { type: 'point', at: 'P2.l', text: '(2)? chính', color: 'orange' },
          { type: 'line', x1: 'P2', x2: 'Y+1', y: 'P2.l', color: 'orange', label: 'Vô hiệu số đếm chính', labelPos: 'right', below: true },
          { type: 'point', at: 'Y.l', text: '(2) = Y', color: 'green' },
          { type: 'line', x1: 0, x2: 'end', y: 100, color: 'red', label: 'Vô hiệu cả hai (đầu sóng 1)', labelPos: 'right', below: true }
        ]
      },
      legend: [['orange', 'Kịch bản chính'], ['green', 'Kịch bản thay thế']],
      steps: [
        'Kịch bản chính: sóng (2) Zigzag kết thúc ở P2, mua với SL dưới P2.',
        'Nhịp bật chỉ 3 sóng (X), rồi giá thủng P2: số đếm chính vô hiệu, SL khớp, lỗ nhỏ.',
        'Kịch bản thay thế: sóng (2) là W-X-Y. Y hoàn tất trên đầu sóng 1 → mua lại, sóng (3) bùng nổ.'
      ]
    }
  ],
  exercises: TT_MIX([
    { level: 2, q: 'Trong Double Three, sóng nối hai mô hình đơn gọi là gì?',
      options: ['Sóng B', 'Sóng X', 'Sóng Z', 'Sóng 4'],
      answer: 1, explain: 'W và Y là hai mô hình đơn, nối với nhau bằng sóng X.' },
    { level: 2, q: 'Điều chỉnh phức hợp (Double/Triple Three) thường có hình dạng nào?',
      options: ['Rất dốc, sâu', 'Đi ngang, kéo dài thời gian', 'Luôn là tam giác', 'Hình nêm'],
      answer: 1, explain: 'Mục đích là tiêu tốn thời gian hơn là đi xa về giá.' },
    { level: 2, q: 'Đặc điểm nhận diện Running Flat?',
      options: ['Sóng C vượt rất xa đáy sóng A', 'Sóng B vượt đầu sóng A, sóng C không về tới đáy sóng A', 'Sóng B rất ngắn', 'Có 5 sóng A-B-C-D-E'],
      answer: 1, explain: 'Running Flat: B vượt, C ngắn. Báo hiệu xu hướng chính rất mạnh.' },
    { level: 2, q: 'Mức vô hiệu (invalidation level) của một số đếm dùng để làm gì?',
      options: ['Chốt lời', 'Làm vị trí stop loss tự nhiên và tín hiệu đổi kịch bản', 'Tính khối lượng giao dịch', 'Không có tác dụng'],
      answer: 1, explain: 'Khi giá phá mức vô hiệu, số đếm vi phạm quy tắc → thoát lệnh và chuyển kịch bản.' },
    { level: 3, q: 'Triangle có thể xuất hiện ở vị trí nào trong Double Three?',
      options: ['Chỉ ở W', 'Chỉ ở vị trí cuối cùng (Y, hoặc Z trong Triple Three)', 'Ở X', 'Ở bất kỳ vị trí nào'],
      answer: 1, explain: 'Triangle luôn là mô hình cuối của một điều chỉnh phức hợp.' },
    { level: 3, q: 'Sau sóng (3), giá giảm 3 sóng (W). Nhịp bật lên có 3 sóng, yếu và không vượt đỉnh (3). Kịch bản ưu tiên?',
      options: ['Sóng (5) đã bắt đầu, mua mạnh', 'Nhịp bật có thể là sóng X; sóng (4) có thể còn nhịp Y', 'Xu hướng đã đảo chiều giảm', 'Không có thông tin'],
      answer: 1, explain: 'Nhịp 3 sóng yếu sau một Zigzag thường là X, báo trước nhịp Y.' },
    { level: 3, q: 'Sóng W dài 120 pip. Theo hướng dẫn, sóng Y thường dài khoảng?',
      options: ['20 pip', '≈ 120 pip (hoặc 74 / 194 pip)', '500 pip', 'Luôn ngắn hơn 30 pip'],
      answer: 1, explain: 'Y thường bằng W, hoặc tỉ lệ 0.618 / 1.618 W (74 / 194 pip).' },
    { level: 3, q: 'Quan sát biểu đồ. Điều chỉnh A-B-C được đánh dấu là loại nào?',
      chart: {
        seed: 1004, start: 100, height: 300, wick: 0.3,
        seq: [ { to: 105, n: 4, v: 0.3, mark: 'S' }, { to: 103, n: 3, v: 0.3, mark: 'A' }, { to: 105.8, n: 3, v: 0.3, mark: 'B' }, { to: 103.7, n: 3, v: 0.3, mark: 'C' }, { to: 108.5, n: 4, v: 0.3 } ],
        ann: [ { type: 'point', at: 'A.l', text: 'A', color: 'red' }, { type: 'point', at: 'B.h', text: 'B', color: 'red' }, { type: 'point', at: 'C.l', text: 'C', color: 'red' }, { type: 'line', x1: 'A', x2: 'C+1', y: 'A.l', color: 'gray' }, { type: 'line', x1: 'S', x2: 'B+1', y: 'S.h', color: 'gray' } ]
      },
      options: ['Zigzag', 'Expanded Flat', 'Running Flat', 'Triangle'],
      answer: 2, explain: 'B vượt đầu sóng A, C dừng trên đáy sóng A: Running Flat.' },
    { level: 4, q: 'Kịch bản chính: sóng (2) xong tại 1.0820, mua 1.0835 SL 1.0815. Kịch bản thay thế: Double Three về 1.0790. Giá thủng 1.0815, khớp SL. Hành động tiếp?',
      options: ['Mua ngay lập tức để gỡ', 'Chuyển sang kịch bản thay thế: chờ Y hoàn tất quanh 1.0790 với tín hiệu đảo chiều, mức vô hiệu mới là đầu sóng (1)', 'Bán khống vì xu hướng đã đảo', 'Bỏ giao dịch cả tháng'],
      answer: 1, explain: 'Thua lệnh theo kịch bản chính là bình thường. Kịch bản thay thế đã chuẩn bị sẵn điểm vào mới và mức vô hiệu mới.' },
    { level: 4, q: 'Mua 1.0835, SL 1.0815 (−20 pip). Lần hai mua tại Y 1.0795, SL 1.0745 (dưới đầu sóng 1), TP 1.0990 (sóng 3). Nếu lần hai thắng, tổng kết quả của cả hai lệnh với cùng rủi ro 1%/lệnh?',
      options: ['−1% + 3.9% = +2.9%', '−1% + 1% = 0%', '+4.9%', '−2%'],
      answer: 0, explain: 'Lệnh 2: rủi ro 50 pip, lợi nhuận 195 pip = 3.9R. Tổng: −1R + 3.9R = +2.9R ≈ +2.9%.' },
    { level: 4, q: 'Sóng (4) đã kéo dài gấp 3 lần thời gian sóng (2), hình thành W-X-Y-X và đang có nhịp giảm thứ ba. Nhận định nào hợp lý?',
      options: ['Có thể còn thêm W-X-Y-X-Z-X-Q', 'Đây là Z, mô hình cuối của Triple Three; sau Z sóng (5) phải bắt đầu, nếu không số đếm sai', 'Sóng (4) không bao giờ kết thúc', 'Đây chắc chắn là sóng (5) giảm'],
      answer: 1, explain: 'Tối đa ba mô hình đơn (W, Y, Z). Sau Z, điều chỉnh phải kết thúc; nếu giá tiếp tục giảm theo cấu trúc mới, cần đếm lại.' },
    { level: 4, q: 'Bạn thấy Running Flat ở sóng (2) trên H4. Điều này nói gì về sóng (3) sắp tới và cách quản lý lệnh?',
      options: ['Sóng (3) sẽ yếu, chốt lời sớm', 'Xu hướng chính rất mạnh; sóng (3) có thể mở rộng, nên giữ một phần lệnh với trailing stop thay vì chốt hết ở 1.618', 'Không liên quan', 'Nên bán vì sóng C ngắn'],
      answer: 1, explain: 'Running Flat cho thấy phe xu hướng áp đảo. Giữ một phần lệnh để hưởng sóng (3) mở rộng.' }
  ])
}

]);
