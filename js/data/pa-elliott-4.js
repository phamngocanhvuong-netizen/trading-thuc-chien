/* ==========================================================
   PA – ELLIOTT  |  Bài mới: Sóng mở rộng, Diagonal & sóng 5 cắt cụt (chèn sau bài 6)
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  // Các chuỗi giá dùng lại nhiều lần
  const EXT3 = [ { to: 104, n: 4, mark: 'W1' }, { to: 102, n: 3, mark: 'W2' }, { to: 105.5, n: 3, mark: 'i' }, { to: 104.2, n: 2, mark: 'ii' },
    { to: 112, n: 5, mark: 'iii' }, { to: 110.6, n: 2, mark: 'iv' }, { to: 114, n: 3, mark: 'W3' }, { to: 111, n: 3, mark: 'W4' }, { to: 115.5, n: 4, mark: 'W5' } ];
  const ED = [ { to: 108, n: 6, mark: 'W3' }, { to: 105, n: 3, mark: 'W4' }, { to: 108.5, n: 3, mark: 'D1' }, { to: 106.6, n: 2, mark: 'D2' },
    { to: 109.6, n: 3, mark: 'D3' }, { to: 107.9, n: 2, mark: 'D4' }, { to: 110.1, n: 2, mark: 'D5' } ];
  const EDlines = [
    { type: 'seg', x1: 'D1', y1: 'D1.h', x2: 'D3', y2: 'D3.h', extendTo: 'D5+1', color: 'purple', width: 1.8 },
    { type: 'seg', x1: 'D2', y1: 'D2.l', x2: 'D4', y2: 'D4.l', extendTo: 'D5+2', color: 'purple', width: 1.8 }
  ];
  const TRUNC = [ { to: 104, n: 4, mark: 'W1' }, { to: 101.8, n: 3, mark: 'W2' }, { to: 112, n: 7, mark: 'W3' }, { to: 108.4, n: 3, mark: 'W4' },
    { to: 111.2, n: 3, mark: 'W5' } ];
  // Kênh: các điểm xoay đặt bằng nến tự định nghĩa để biết chính xác giá
  const CHAN = [ { to: 105, n: 4, mark: 'W1' }, { to: 102.6, n: 2 }, { c: [102.6, 102.8, 101.8, 102.4], mark: 'W2' }, { to: 110.5, n: 5 },
    { c: [110.5, 111.2, 110.2, 110.8], mark: 'W3' }, { to: 108.4, n: 2 }, { c: [108.4, 108.6, 107.6, 108.0], mark: 'W4' }, { to: 114.5, n: 4 } ];
  const P = (m, t, c, pos) => ({ type: 'point', at: m, text: t, color: c || 'blue', pos });

  const lesson = {
    id: 'l10',
    after: 'l6',
    level: 3,
    duration: '40 phút',
    title: 'Sóng mở rộng, Diagonal & sóng 5 bị cắt cụt',
    summary: 'Các biến thể của sóng đẩy mà trader Elliott gặp hằng ngày: sóng mở rộng, tam giác chéo mở đầu / kết thúc, sóng 5 cắt cụt, nguyên tắc luân phiên và kỹ thuật vẽ kênh.',
    goals: 'Nhận diện được sóng mở rộng và hai loại diagonal, biết khi nào chồng lấn sóng 1 – 4 là hợp lệ, dùng kênh 2 – 4 để ước lượng đích sóng 5 và giao dịch cú phá nêm kết thúc.',
    theory: `
      <h2>1. Sóng mở rộng (Extension)</h2>
      <p>Trong ba sóng động lực 1, 3, 5 thường có <b>một sóng kéo dài</b> bất thường, bên trong chia rõ thành 5 sóng con. Khi đó toàn bộ sóng đẩy trông như có 9 sóng thay vì 5.</p>
      <ul>
        <li>Với cổ phiếu và forex, sóng mở rộng thường là <b>sóng 3</b>.</li>
        <li>Nếu sóng 1 và sóng 3 dài gần bằng nhau, khả năng <b>sóng 5 mở rộng</b> tăng lên (thường gặp ở hàng hóa).</li>
        <li>Thường chỉ một sóng mở rộng: nếu sóng 3 đã mở rộng, sóng 5 hay bằng sóng 1.</li>
      </ul>

      <h2>2. Tam giác chéo (Diagonal)</h2>
      <p>Diagonal là sóng đẩy dạng <b>nêm</b>: hai đường biên hội tụ, mỗi nhịp bên trong thường có cấu trúc 3 sóng (3-3-3-3-3). Đây là trường hợp duy nhất của sóng đẩy cho phép <b>sóng 4 chồng lấn vùng giá sóng 1</b>.</p>
      <div class="def">
        <div>Diagonal kết thúc (Ending)</div><div>Xuất hiện ở <b>sóng 5</b> hoặc sóng C. Báo hiệu xu hướng cạn kiệt. Sau khi phá đường 2 – 4, giá thường quay về nhanh <b>điểm bắt đầu nêm</b>.</div>
        <div>Diagonal mở đầu (Leading)</div><div>Xuất hiện ở <b>sóng 1</b> hoặc sóng A. Thường theo sau là sóng 2 điều chỉnh <b>sâu</b> (61.8% – 78.6%).</div>
        <div>Vượt biên (Throw-over)</div><div>Sóng 5 của nêm đâm nhẹ ra ngoài đường 1 – 3 rồi quay vào: dấu hiệu kiệt sức cuối cùng.</div>
      </div>

      <h2>3. Sóng 5 bị cắt cụt (Truncation)</h2>
      <p>Sóng 5 <b>không vượt được</b> đỉnh sóng 3 (trong uptrend). Đây là dấu hiệu lực mua đã cạn kiệt, cú đảo chiều sau đó thường mạnh. Sóng 5 cắt cụt vẫn phải có đủ 5 sóng con bên trong.</p>

      <h2>4. Nguyên tắc luân phiên (Alternation)</h2>
      <p>Sóng 2 và sóng 4 thường <b>khác nhau</b> về hình thái: sóng 2 sắc, sâu (zigzag) thì sóng 4 thường đi ngang, nông (flat, tam giác) và ngược lại. Nguyên tắc này giúp dự đoán hình dạng sóng 4 khi đã thấy sóng 2.</p>

      <h2>5. Kỹ thuật vẽ kênh (Channeling)</h2>
      <ol class="steps">
        <li>Nối đáy sóng 2 và đáy sóng 4: được <b>đường 2 – 4</b>.</li>
        <li>Vẽ đường song song đi qua đỉnh sóng 3: vùng giá sóng 5 thường kết thúc quanh đường này.</li>
        <li>Khi sóng 5 hoàn tất, giá <b>phá xuống đường 2 – 4</b> là xác nhận sóng đẩy đã kết thúc.</li>
      </ol>

      <div class="callout warn">
        <b class="c-title">Đừng dùng "diagonal" để chữa cháy cách đếm</b>
        <p>Chồng lấn sóng 1 – 4 chỉ hợp lệ khi toàn bộ cấu trúc là nêm hội tụ rõ ràng, ở đúng vị trí sóng 1/A hoặc 5/C. Mọi trường hợp khác vẫn là vi phạm quy tắc.</p>
      </div>

      <div class="summary-box">
        <h4>Tóm tắt bài học</h4>
        <ul>
          <li>Sóng mở rộng: một sóng động lực kéo dài, chia rõ 5 sóng con; thường là sóng 3.</li>
          <li>Diagonal: nêm hội tụ, cho phép chồng lấn 1 – 4. Ending ở sóng 5/C, Leading ở sóng 1/A.</li>
          <li>Sóng 5 cắt cụt (không vượt đỉnh 3) báo hiệu đảo chiều mạnh.</li>
          <li>Luân phiên: sóng 2 và 4 thường khác hình thái. Kênh 2 – 4 ước lượng đích sóng 5.</li>
        </ul>
      </div>
    `,
    practice: `
      <h2>Giao dịch với các biến thể sóng</h2>
      <h3>1. Giao dịch phá nêm kết thúc (Ending Diagonal)</h3>
      <ol class="steps">
        <li>Xác định nêm hội tụ ở vị trí sóng 5 (hoặc C), đếm đủ 5 nhịp bên trong.</li>
        <li>Chờ nến <b>đóng cửa phá đường 2 – 4</b>. Không bán khi nêm chưa bị phá.</li>
        <li>Vào lệnh khi phá, hoặc khi giá hồi lại chạm đường 2 – 4 từ phía dưới.</li>
        <li>SL trên đỉnh sóng 5 của nêm. Mục tiêu 1: <b>điểm bắt đầu nêm</b>.</li>
      </ol>

      <h3>2. Sau diagonal mở đầu: chờ sóng 2 sâu</h3>
      <p>Đừng mua ngay khi nêm mở đầu hoàn tất. Chờ sóng 2 thoái lui vào vùng <b>61.8% – 78.6%</b>, có nến đảo chiều, rồi mới mua cho sóng 3. SL dưới điểm bắt đầu sóng 1.</p>

      <h3>3. Dùng kênh để quản lý lệnh sóng 5</h3>
      <ul class="checklist">
        <li>Đang giữ lệnh mua sóng 3: chốt phần lớn khi giá chạm đường song song qua đỉnh sóng 3 ở sóng 5.</li>
        <li>Sóng 5 không chạm được kênh và không vượt đỉnh 3 → nghi ngờ cắt cụt, thoát sớm.</li>
        <li>Giá đóng cửa dưới đường 2 – 4 → thoát toàn bộ lệnh mua, tìm cơ hội bán.</li>
      </ul>

      <div class="callout tip">
        <b class="c-title">Mẹo thực chiến</b>
        <p>Sóng mở rộng là nơi kiếm tiền nhiều nhất. Khi thấy sóng 3 bắt đầu chia 5 sóng con rõ ràng, đừng chốt lời sớm ở sóng con iii; hãy để lệnh chạy tới khi kết thúc sóng con v.</p>
      </div>
    `,
    examples: [
      {
        title: 'Sóng 3 mở rộng: 5 sóng con bên trong sóng 3',
        desc: 'Toàn bộ sóng đẩy trông như 9 sóng.',
        chart: { seed: 41, start: 100, height: 380, seq: EXT3,
          ann: [
            { type: 'path', points: [[0, '0.o'], ['W1', 'W1.h'], ['W2', 'W2.l'], ['W3', 'W3.h'], ['W4', 'W4.l'], ['W5', 'W5.h']], color: 'blue', width: 2.4 },
            { type: 'path', points: [['W2', 'W2.l'], ['i', 'i.h'], ['ii', 'ii.l'], ['iii', 'iii.h'], ['iv', 'iv.l'], ['W3', 'W3.h']], color: 'orange', dash: true },
            P('W1.h', '(1)'), P('W2.l', '(2)'), P('W3.h', '(3)'), P('W4.l', '(4)'), P('W5.h', '(5)'),
            P('i.h', 'i', 'orange'), P('ii.l', 'ii', 'orange'), P('iii.h', 'iii', 'orange', 'below'), P('iv.l', 'iv', 'orange')
          ] },
        legend: [['blue', 'Sóng cấp lớn 1 – 5'], ['orange', 'Sóng con i – v trong sóng 3']],
        steps: [
          'Sóng 1 và 2 bình thường, ngắn.',
          'Sóng 3 kéo dài gấp gần 3 lần sóng 1 và chia rõ 5 sóng con i – ii – iii – iv – v.',
          'Sóng con iii là đoạn mạnh nhất của cả chu kỳ (sóng "3 của 3").',
          'Vì sóng 3 đã mở rộng, sóng 5 ngắn, xấp xỉ sóng 1.'
        ],
        note: '<p>Nếu chỉ đếm các đỉnh đáy lớn, bạn dễ nhầm sóng con i, ii là sóng 1, 2 cấp lớn. Hãy so độ dài: sóng mở rộng dài vượt trội so với hai sóng động lực còn lại.</p>'
      },
      {
        title: 'Diagonal kết thúc ở sóng 5 và cú phá đường 2 – 4',
        desc: 'Nêm tăng hội tụ, phá xuống và quay về điểm bắt đầu nêm.',
        chart: { seed: 52, start: 100, height: 380, seq: ED.concat([ { to: 107.4, n: 2, mark: 'BRK' }, { to: 104.8, n: 4 } ]),
          ann: EDlines.concat([
            P('W3.h', '(3)'), P('W4.l', '(4)'),
            P('D1.h', '1', 'purple'), P('D2.l', '2', 'purple'), P('D3.h', '3', 'purple'), P('D4.l', '4', 'purple'), P('D5.h', '5', 'purple'),
            { type: 'box', x1: 'BRK', label: 'Phá 2 – 4', color: 'red', below: true },
            { type: 'line', x1: 'W4', y: 'W4.l', color: 'green', label: 'Mục tiêu: điểm bắt đầu nêm' }
          ]) },
        legend: [['purple', 'Nêm hội tụ (diagonal)'], ['green', 'Mục tiêu sau khi phá nêm']],
        steps: [
          'Sau sóng 4, sóng 5 không đi thẳng mà tạo nêm: các nhịp ngắn dần, hai đường biên hội tụ.',
          'Nhịp 4 của nêm đi vào vùng giá nhịp 1: <b>được phép</b> vì đây là diagonal.',
          'Lực mua cạn dần. Nến đóng cửa dưới đường 2 – 4 xác nhận sóng 5 kết thúc.',
          'Mục tiêu đầu tiên là điểm bắt đầu nêm (đáy sóng 4). Giá về đó rất nhanh.'
        ],
        note: '<p>Nêm kết thúc là mô hình cho tín hiệu đảo chiều sớm nhất của Elliott. Điểm mấu chốt là chờ phá đường 2 – 4.</p>'
      },
      {
        title: 'Diagonal mở đầu ở sóng 1 và sóng 2 sâu',
        desc: 'Kiên nhẫn chờ sóng 2 thoái lui sâu để mua sóng 3.',
        chart: { seed: 63, start: 100, height: 370,
          seq: [ { to: 102.5, n: 3, mark: 'D1' }, { to: 101.2, n: 2, mark: 'D2' }, { to: 103.6, n: 3, mark: 'D3' }, { to: 102.7, n: 2, mark: 'D4' }, { to: 104.1, n: 2, mark: 'W1' },
                 { to: 101.1, n: 4, mark: 'W2' }, { to: 110, n: 6, mark: 'W3' } ],
          ann: [
            { type: 'seg', x1: 'D1', y1: 'D1.h', x2: 'D3', y2: 'D3.h', extendTo: 'W1+1', color: 'purple', width: 1.8 },
            { type: 'seg', x1: 'D2', y1: 'D2.l', x2: 'D4', y2: 'D4.l', extendTo: 'W1+1', color: 'purple', width: 1.8 },
            { type: 'fib', from: '0.o', to: 'W1.h', x1: 'W1', x2: 'W2+3', levels: [0, 0.5, 0.618, 0.786, 1] },
            P('W1.h', '(1) nêm mở đầu', 'purple'), P('W2.l', '(2) sâu', 'blue'),
            { type: 'trade', x1: 'W2+1', x2: 'W2+5', entry: 101.6, sl: 99.6, tp: 108 }
          ] },
        legend: [['purple', 'Diagonal mở đầu'], ['blue', 'Mua cuối sóng 2']],
        steps: [
          'Sóng 1 có dạng nêm tăng hội tụ, các nhịp chồng lấn nhau.',
          'Sau nêm mở đầu, sóng 2 thường rất sâu: ở đây thoái lui gần 78.6%.',
          'Người mua sớm hoảng sợ thoát lệnh, nhưng cấu trúc vẫn hợp lệ vì chưa thủng điểm bắt đầu sóng 1.',
          'Mua khi có nến đảo chiều trong vùng 61.8% – 78.6%, SL dưới điểm bắt đầu sóng 1.'
        ]
      },
      {
        title: 'Sóng 5 bị cắt cụt: không vượt được đỉnh sóng 3',
        desc: 'Dấu hiệu cạn kiệt, cú đảo chiều sau đó rất mạnh.',
        chart: { seed: 74, start: 100, height: 370, seq: TRUNC.concat([ { to: 103, n: 6 } ]),
          ann: [
            { type: 'path', points: [[0, '0.o'], ['W1', 'W1.h'], ['W2', 'W2.l'], ['W3', 'W3.h'], ['W4', 'W4.l'], ['W5', 'W5.h']], color: 'blue' },
            P('W1.h', '(1)'), P('W2.l', '(2)'), P('W3.h', '(3)'), P('W4.l', '(4)'), P('W5.h', '(5) cắt cụt', 'red'),
            { type: 'line', x1: 'W3', y: 'W3.h', color: 'gray', label: 'Đỉnh sóng 3', labelPos: 'right', below: true }
          ] },
        legend: [['red', 'Sóng 5 không vượt đỉnh 3']],
        steps: [
          'Sóng 3 rất mạnh, đẩy giá lên 112.',
          'Sóng 5 tăng yếu ớt và dừng ở 111.2, thấp hơn đỉnh sóng 3: sóng 5 cắt cụt.',
          'Người mua không đủ lực tạo đỉnh mới. Phe bán chiếm ưu thế ngay sau đó.',
          'Giá giảm mạnh, phá đáy sóng 4: xác nhận chu kỳ tăng đã kết thúc.'
        ]
      },
      {
        title: 'Kỹ thuật kênh: ước lượng đích sóng 5',
        desc: 'Đường 2 – 4 và đường song song qua đỉnh sóng 3.',
        chart: { seed: 85, start: 100, height: 380, seq: CHAN.concat([ { to: 116.2, n: 1, mark: 'W5' }, { to: 112.6, n: 3, mark: 'X' } ]),
          ann: [
            { type: 'seg', x1: 'W2', y1: 101.8, x2: 'W4', y2: 107.6, extendTo: 'X', color: 'blue', width: 2, label: 'Đường 2 – 4', dx: -40, dy: 18 },
            { type: 'seg', x1: 'W3', y1: 111.2, x2: 'W4', y2: 113.13, extendTo: 'X', color: 'green', width: 2, dash: true, label: 'Song song qua đỉnh 3', dx: -30, dy: -12 },
            P('W1.h', '(1)'), P('W2.l', '(2)'), P('W3.h', '(3)'), P('W4.l', '(4)'), P('W5.h', '(5)', 'green')
          ] },
        legend: [['blue', 'Đường 2 – 4'], ['green', 'Vùng đích sóng 5']],
        steps: [
          'Nối đáy sóng 2 (101.8) và đáy sóng 4 (107.6) thành đường 2 – 4.',
          'Vẽ đường song song đi qua đỉnh sóng 3 (111.2).',
          'Sóng 5 tăng lên chạm đường song song quanh 116: vùng chốt lời lý tưởng.',
          'Khi giá quay xuống phá đường 2 – 4, sóng đẩy được xác nhận kết thúc.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Với cổ phiếu và forex, sóng nào thường là sóng mở rộng (kéo dài)?',
        options: ['Sóng 1', 'Sóng 2', 'Sóng 3', 'Sóng 4'], answer: 2,
        explain: 'Sóng 3 thường là sóng mở rộng, mạnh và dài nhất.' },
      { level: 1, q: 'Sóng 3 (cấp lớn) trong hình được chia thành bao nhiêu sóng con?',
        chart: { seed: 41, start: 100, height: 300, seq: EXT3,
          ann: [ P('W2.l', '(2)'), P('W3.h', '(3)'), { type: 'vband', x1: 'W2+1', x2: 'W3', color: 'orange', label: 'Sóng 3' } ] },
        options: ['3 sóng con', '5 sóng con', '7 sóng con', 'Không chia nhỏ được'], answer: 1,
        explain: 'Sóng đẩy mở rộng chia rõ 5 sóng con i – ii – iii – iv – v.' },
      { level: 1, q: 'Hình dạng đặc trưng của một tam giác chéo (diagonal) là gì?',
        options: ['Hai đường biên song song', 'Nêm: hai đường biên hội tụ, các nhịp ngắn dần', 'Hình chữ nhật đi ngang', 'Hình chữ V'], answer: 1,
        explain: 'Diagonal là sóng đẩy dạng nêm, hai biên hội tụ.' },
      { level: 1, q: '"Sóng 5 bị cắt cụt" nghĩa là gì?',
        options: ['Sóng 5 dài hơn sóng 3', 'Sóng 5 không vượt được đỉnh sóng 3 (trong uptrend)', 'Sóng 5 bị bỏ qua', 'Sóng 5 chỉ có 3 sóng con'], answer: 1,
        explain: 'Truncation: sóng 5 kết thúc mà không vượt điểm cuối sóng 3, dấu hiệu lực đẩy cạn kiệt.' },

      { level: 2, q: 'Nêm tăng như hình xuất hiện ở vị trí sóng 5. Kịch bản có xác suất cao nhất sau khi nêm hoàn tất?',
        chart: { seed: 52, start: 100, height: 310, seq: ED, ann: EDlines.concat([ P('W4.l', '(4)') ]) },
        options: ['Giá tăng mạnh tiếp', 'Giá phá đường 2 – 4 và quay nhanh về điểm bắt đầu nêm', 'Đi ngang vô thời hạn', 'Không thể đoán'], answer: 1,
        explain: 'Ending diagonal báo hiệu cạn kiệt. Sau khi phá 2 – 4, giá thường quay về điểm bắt đầu nêm.' },
      { level: 2, q: 'Trong nêm ở sóng 5 (hình), nhịp 4 đi vào vùng giá của nhịp 1. Cách đếm có vi phạm quy tắc không?',
        chart: { seed: 52, start: 100, height: 310, seq: ED,
          ann: EDlines.concat([ P('D1.h', '1', 'purple'), P('D4.l', '4', 'purple'), { type: 'zone', x1: 'D1', x2: 'D5', y1: 'D4.l', y2: 'D1.h', color: 'red', opacity: 0.1 } ]) },
        options: ['Vi phạm, phải đếm lại', 'Không vi phạm: diagonal là ngoại lệ duy nhất cho phép chồng lấn 1 – 4', 'Chỉ vi phạm nếu là sóng 3', 'Quy tắc chồng lấn không tồn tại'], answer: 1,
        explain: 'Trong diagonal, sóng 4 được phép đi vào vùng giá sóng 1.' },
      { level: 2, q: 'Sóng 1 vừa hoàn tất dưới dạng diagonal mở đầu. Bạn nên kỳ vọng sóng 2 như thế nào?',
        chart: { seed: 63, start: 100, height: 300,
          seq: [ { to: 102.5, n: 3, mark: 'D1' }, { to: 101.2, n: 2, mark: 'D2' }, { to: 103.6, n: 3, mark: 'D3' }, { to: 102.7, n: 2, mark: 'D4' }, { to: 104.1, n: 2, mark: 'W1' } ],
          ann: [ { type: 'seg', x1: 'D1', y1: 'D1.h', x2: 'D3', y2: 'D3.h', extendTo: 'W1+1', color: 'purple' }, { type: 'seg', x1: 'D2', y1: 'D2.l', x2: 'D4', y2: 'D4.l', extendTo: 'W1+1', color: 'purple' }, P('W1.h', '(1)?', 'purple') ] },
        options: ['Rất nông, khoảng 23.6%', 'Sâu, thường 61.8% – 78.6%', 'Không có sóng 2', 'Luôn vượt điểm bắt đầu sóng 1'], answer: 1,
        explain: 'Sau diagonal mở đầu, sóng 2 thường thoái lui sâu. Kiên nhẫn chờ vùng 61.8 – 78.6%.' },
      { level: 2, q: 'Quan sát điểm (5). Đây là tín hiệu gì?',
        chart: { seed: 74, start: 100, height: 300, seq: TRUNC,
          ann: [ P('W3.h', '(3)'), P('W4.l', '(4)'), P('W5.h', '(5)', 'red'), { type: 'line', x1: 'W3', y: 'W3.h', color: 'gray' } ] },
        options: ['Sóng 5 mở rộng, mua thêm', 'Sóng 5 cắt cụt: không vượt đỉnh 3, lực mua cạn kiệt, cảnh báo đảo chiều', 'Sóng 3 chưa kết thúc', 'Sóng 4 sẽ kéo dài'], answer: 1,
        explain: 'Sóng 5 dừng dưới đỉnh sóng 3 là truncation: dấu hiệu yếu, chuẩn bị đảo chiều.' },
      { level: 2, q: 'Sóng 2 vừa qua là một zigzag sắc và sâu. Theo nguyên tắc luân phiên, sóng 4 nhiều khả năng sẽ:',
        options: ['Cũng là zigzag sắc và sâu', 'Đi ngang, nông (flat hoặc tam giác)', 'Không xuất hiện', 'Dài hơn sóng 3'], answer: 1,
        explain: 'Sóng 2 và 4 thường khác hình thái: sắc – ngang, sâu – nông.' },
      { level: 2, q: 'Dùng kỹ thuật kênh, vùng đích của sóng 5 nằm ở đâu?',
        chart: { seed: 85, start: 100, height: 310, seq: CHAN,
          ann: [ { type: 'seg', x1: 'W2', y1: 101.8, x2: 'W4', y2: 107.6, extendTo: 'end', color: 'blue', width: 2 }, P('W2.l', '(2)'), P('W3.h', '(3)'), P('W4.l', '(4)') ] },
        options: ['Tại đường 2 – 4', 'Quanh đường song song với đường 2 – 4 đi qua đỉnh sóng 3', 'Tại đáy sóng 2', 'Không thể ước lượng'], answer: 1,
        explain: 'Đường song song qua đỉnh sóng 3 là vùng đích thường gặp của sóng 5.' },

      { level: 3, q: 'Nêm kết thúc vừa bị phá ở nến B. Phương án giao dịch hợp lý nhất?',
        chart: { seed: 52, start: 100, height: 320, seq: ED.concat([ { to: 107.4, n: 2, mark: 'B' } ]),
          ann: EDlines.concat([ P('W4.l', '(4)'), P('D5.h', '5', 'purple'), { type: 'box', x1: 'B', label: 'B', color: 'navy', below: true } ]) },
        options: ['Mua vì giá đang rẻ', 'Bán khi B đóng cửa (hoặc khi hồi lên chạm đường 2 – 4), SL trên đỉnh nêm, mục tiêu đáy sóng 4', 'Bán với SL ngay trên giá vào 0.1 điểm', 'Chờ giá vượt đỉnh nêm rồi bán'], answer: 1,
        explain: 'Phá đường 2 – 4 là xác nhận. SL đặt trên đỉnh nêm (điểm vô hiệu hóa), mục tiêu là điểm bắt đầu nêm.' },
      { level: 3, q: 'Sóng 1 đi từ 1000 lên 1400. Sóng 2 kết thúc tại 1200. Nếu sóng 3 mở rộng bằng 1.618 lần sóng 1, đích sóng 3 khoảng bao nhiêu?',
        chart: { seed: 96, start: 1000, height: 300, decimals: 0, minVol: 20,
          seq: [ { to: 1400, n: 5, mark: 'W1' }, { to: 1200, n: 3, mark: 'W2' }, { to: 1450, n: 3 } ],
          ann: [ P('W1.h', '(1) 1400'), P('W2.l', '(2) 1200'), { type: 'label', x: 'end', y: 1500, text: '(3) = ?', color: 'navy' } ] },
        options: ['1600', '1847', '2047', '1647'], answer: 1,
        explain: 'Sóng 1 = 400. 1.618 × 400 = 647. Đích = 1200 + 647 ≈ 1847.' },
      { level: 3, q: 'Sóng 1 và sóng 3 dài gần bằng nhau, không sóng nào kéo dài. Theo lý thuyết sóng mở rộng, bạn nên chuẩn bị cho điều gì?',
        options: ['Sóng 5 có khả năng mở rộng', 'Sóng 5 chắc chắn bị cắt cụt', 'Sóng 4 sẽ vượt đỉnh 3', 'Không có kỳ vọng gì'], answer: 0,
        explain: 'Thường có một sóng mở rộng. Nếu 1 và 3 bằng nhau, sóng 5 dễ là sóng mở rộng.' },
      { level: 3, q: 'Nhịp cuối của nêm đâm nhẹ ra ngoài đường 1 – 3 rồi quay ngược vào trong (điểm T). Ý nghĩa?',
        chart: { seed: 52, start: 100, height: 310,
          seq: ED.slice(0, 6).concat([ { to: 110.9, n: 2, mark: 'T' }, { to: 109.2, n: 1 } ]),
          ann: [ { type: 'seg', x1: 'D1', y1: 'D1.h', x2: 'D3', y2: 'D3.h', extendTo: 'end', color: 'purple' }, { type: 'seg', x1: 'D2', y1: 'D2.l', x2: 'D4', y2: 'D4.l', extendTo: 'end', color: 'purple' }, P('T.h', 'T', 'red') ] },
        options: ['Phá vỡ tăng hợp lệ, mua đuổi', 'Vượt biên (throw-over): cú kiệt sức cuối cùng, cảnh báo đảo chiều', 'Nêm bị vô hiệu', 'Bắt đầu sóng 3 mới'], answer: 1,
        explain: 'Throw-over là dấu hiệu kiệt sức điển hình ở cuối diagonal kết thúc.' },
      { level: 3, q: 'Bạn đang giữ lệnh mua từ sóng 3. Giá đóng cửa dưới đường 2 – 4 sau khi sóng 5 hoàn tất. Nên làm gì?',
        options: ['Mua thêm vì giá giảm', 'Thoát toàn bộ lệnh mua: sóng đẩy đã kết thúc, chuẩn bị cho điều chỉnh A-B-C', 'Dời dừng lỗ xuống thấp hơn', 'Không làm gì'], answer: 1,
        explain: 'Phá đường 2 – 4 xác nhận sóng đẩy hoàn tất. Giữ lệnh mua lúc này là chống lại thị trường.' }
    ]
  };
  (window.TT_EXTRA['price-action-elliott'] = window.TT_EXTRA['price-action-elliott'] || { lessons: [], add: {} }).lessons.push(lesson);
})();
