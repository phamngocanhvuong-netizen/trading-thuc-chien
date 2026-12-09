/* ==========================================================
   KHÓA HỌC PRICE ACTION + ELLIOTT  |  Nâng cấp chuyên sâu cho Bài 1 – 8
   ========================================================== */
(function () {
  const E = (lid, add) => TT_EXTEND('price-action-elliott', lid, add);

  /* ---------------- BÀI 1 ---------------- */
  E('l1', {
    theory: `
      <h2>Mở rộng: Đọc chuỗi nến thay vì từng cây nến</h2>
      <p>Một cây nến đơn lẻ ít thông tin. Một <b>chuỗi</b> nến kể câu chuyện về động lượng. Bốn thứ cần quan sát:</p>
      <div class="table-wrap"><table>
        <tr><th>Yếu tố</th><th>Lực mạnh</th><th>Lực yếu dần</th></tr>
        <tr><td>Kích thước thân</td><td>Thân lớn dần hoặc giữ đều</td><td>Thân nhỏ dần</td></tr>
        <tr><td>Râu nến</td><td>Râu ngắn theo hướng đi</td><td>Râu dài ngược hướng đi</td></tr>
        <tr><td>Độ chồng lấn (overlap)</td><td>Nến sau mở/đóng xa nến trước</td><td>Nến sau chồng lên phần lớn nến trước</td></tr>
        <tr><td>Giá đóng cửa</td><td>Đóng gần đỉnh (xu hướng tăng)</td><td>Đóng giữa hoặc gần đáy</td></tr>
      </table></div>
      <div class="def"><b>Nến so sánh</b>: luôn so một cây nến với khoảng 10–20 nến trước. "Nến lớn" chỉ có nghĩa khi nó lớn hơn hẳn các nến xung quanh.</div>
    `,
    practice: `
      <h2>Tình huống vận dụng: chấm điểm động lượng</h2>
      <p>Trước khi vào lệnh theo xu hướng, chấm nhanh 5 nến gần nhất theo hướng đi:</p>
      <ol class="steps">
        <li>Thân nến lớn dần hoặc giữ đều: +1, nhỏ dần: −1.</li>
        <li>Râu ngược hướng ngắn: +1, dài: −1.</li>
        <li>Ít chồng lấn: +1, chồng lấn nhiều: −1.</li>
        <li>Đóng cửa gần cực trị theo hướng đi: +1, ngược lại: −1.</li>
      </ol>
      <p><b>Tổng ≥ +2</b>: động lượng tốt, vào theo xu hướng khi có nhịp hồi. <b>Tổng ≤ −2</b>: lực đang cạn, không mua đuổi; chuẩn bị cho nhịp điều chỉnh hoặc đảo chiều.</p>
    `,
    examples: [
      {
        title: 'Động lượng tăng suy yếu qua chuỗi nến',
        desc: 'Thân nhỏ dần, râu trên dài dần, nến chồng lấn nhiều: báo trước nhịp giảm.',
        chart: {
          seed: 1101, start: 100, height: 360,
          seq: [ { c: [100, 101.8, 99.9, 101.7] }, { c: [101.7, 103.6, 101.6, 103.5], mark: 'S1' }, { c: [103.5, 104.9, 103.3, 104.8] },
            { c: [104.8, 105.9, 104.5, 105.5], mark: 'W1' }, { c: [105.5, 106.6, 105.1, 105.8] }, { c: [105.8, 106.9, 105.5, 105.9], mark: 'W3' }, { c: [105.9, 106.2, 104.2, 104.4] }, { to: 102.2, n: 3 } ],
          ann: [
            { type: 'box', x1: 'S1-1', x2: 'S1+1', label: 'Thân lớn, râu ngắn', color: 'green', below: true },
            { type: 'box', x1: 'W1', x2: 'W3', label: 'Thân nhỏ, râu trên dài', color: 'orange' }
          ]
        },
        legend: [['green', 'Động lượng mạnh'], ['orange', 'Động lượng yếu']],
        steps: [
          'Ba nến đầu: thân lớn, đóng gần đỉnh, ít chồng lấn: phe mua kiểm soát.',
          'Ba nến sau: thân thu nhỏ, râu trên dài dần, chồng lấn nhiều: phe bán bắt đầu chặn giá.',
          'Không cần mô hình nến đặc biệt nào, chuỗi nến đã cảnh báo trước nhịp giảm.'
        ]
      },
      {
        title: 'Nhiều râu trên tại một vùng giá: lực bán tích lũy',
        desc: 'Ba lần giá lên vùng 106 đều bị đẩy xuống bằng râu dài.',
        chart: {
          seed: 1102, start: 101, height: 360,
          seq: [ { to: 104.5, n: 4 }, { c: [104.5, 106.3, 104.4, 104.9], mark: 'R1' }, { to: 104, n: 2 }, { c: [104.0, 106.2, 103.9, 104.6], mark: 'R2' }, { to: 104.8, n: 2 }, { c: [104.8, 106.1, 104.6, 104.7], mark: 'R3' }, { to: 101.2, n: 4 } ],
          ann: [
            { type: 'zone', x1: 'R1', x2: 'end', y1: 105.6, y2: 106.4, color: 'red', label: 'Vùng bị từ chối', labelPos: 'right', labelInside: true },
            { type: 'point', at: 'R1.h', text: '1', color: 'red' }, { type: 'point', at: 'R2.h', text: '2', color: 'red' }, { type: 'point', at: 'R3.h', text: '3', color: 'red' }
          ]
        },
        legend: [['red', 'Vùng phe bán phòng thủ']],
        steps: [
          'Mỗi lần giá lên vùng 106, phe bán đẩy giá xuống và để lại râu trên dài.',
          'Đỉnh râu thấp dần (106.3 → 106.2 → 106.1): phe mua yếu dần.',
          'Sau lần thứ ba, giá giảm mạnh. Vùng râu là kháng cự có chất lượng cao.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Dấu hiệu nào cho thấy động lượng tăng đang yếu dần?',
        options: ['Thân nến tăng lớn dần, đóng cửa gần đỉnh', 'Thân nến nhỏ dần, râu trên dài dần, nến chồng lấn nhiều', 'Nến mở cửa cao hơn đóng cửa nến trước', 'Volume tăng mạnh'],
        answer: 1, explain: 'Thân nhỏ, râu ngược hướng dài, chồng lấn nhiều = lực mua suy giảm.' },
      { level: 3, q: 'Một nến tăng dài 50 pip. Các nến trước đó trung bình 60 pip. Đây có phải là "nến lớn"?',
        options: ['Có, 50 pip là lớn', 'Không, nó nhỏ hơn trung bình các nến xung quanh', 'Luôn là nến lớn nếu là nến xanh', 'Không đánh giá được'],
        answer: 1, explain: 'Kích thước nến chỉ có ý nghĩa khi so với các nến xung quanh.' },
      { level: 4, q: 'Chấm điểm 5 nến tăng gần nhất: thân nhỏ dần (−1), râu trên dài (−1), chồng lấn nhiều (−1), đóng giữa nến (−1). Kết luận?',
        options: ['Tổng −4: lực mua cạn, không mua đuổi; chờ điều chỉnh', 'Tổng +4: mua mạnh', 'Tổng 0: trung tính', 'Không có ý nghĩa'],
        answer: 0, explain: 'Điểm âm rõ rệt cho thấy xu hướng tăng đang mất động lượng.' },
      { level: 4, q: 'Giá chạm vùng 106 ba lần, lần nào cũng để râu trên dài và đỉnh râu thấp dần. Kế hoạch hợp lý?',
        options: ['Mua breakout ở 106.5', 'Tìm bán tại vùng râu với SL trên đỉnh râu cao nhất', 'Mua khi giá chạm 106 lần thứ tư', 'Không có thông tin'],
        answer: 1, explain: 'Vùng râu bị từ chối nhiều lần là kháng cự mạnh; đỉnh thấp dần xác nhận lực mua yếu.' },
      { level: 4, q: 'Xu hướng giảm. Năm nến giảm gần nhất: thân lớn dần, râu dưới ngắn, đóng gần đáy, ít chồng lấn. Một nến Pin bar tăng nhỏ xuất hiện. Đánh giá?',
        options: ['Đảo chiều tăng chắc chắn', 'Pin bar đơn lẻ yếu so với chuỗi động lượng giảm mạnh; chưa nên mua', 'Mua với khối lượng lớn', 'Bán ngay với SL rất xa'],
        answer: 1, explain: 'Bối cảnh động lượng mạnh quan trọng hơn một tín hiệu đảo chiều đơn lẻ.' }
    ])
  });

  /* ---------------- BÀI 2 ---------------- */
  E('l2', {
    theory: `
      <h2>Mở rộng: Phá vỡ giả (False Break) và vùng "tươi"</h2>
      <div class="def"><b>False Break</b>: giá phá qua hỗ trợ/kháng cự nhưng không đóng cửa giữ được bên ngoài, sau đó quay lại mạnh. Người giao dịch breakout bị kẹt, lệnh cắt lỗ của họ đẩy giá đi theo hướng ngược lại.</div>
      <div class="table-wrap"><table>
        <tr><th></th><th>Breakout thật</th><th>False Break</th></tr>
        <tr><td>Nến phá</td><td>Thân dài, đóng xa vùng</td><td>Râu dài, đóng lại trong vùng</td></tr>
        <tr><td>Nến sau</td><td>Tiếp diễn hoặc retest giữ được</td><td>Quay ngược mạnh</td></tr>
        <tr><td>Bối cảnh</td><td>Thuận xu hướng khung lớn</td><td>Thường ngược xu hướng khung lớn</td></tr>
      </table></div>
      <h3>Vùng "tươi" và vùng đã dùng</h3>
      <p>Vùng cung/cầu <b>chưa được test lại</b> (fresh) còn nhiều lệnh chờ của tổ chức. Mỗi lần giá quay lại, một phần lệnh được khớp. Sau 2–3 lần test, vùng suy yếu và dễ bị phá.</p>
    `,
    practice: `
      <h2>Tình huống vận dụng: chấm điểm vùng giá</h2>
      <div class="table-wrap"><table>
        <tr><th>Tiêu chí</th><th>Điểm</th></tr>
        <tr><td>Giá rời vùng bằng nến mạnh (Rally/Drop dài)</td><td>+2</td></tr>
        <tr><td>Thời gian nằm trong vùng (Base) ngắn, 1–3 nến</td><td>+1</td></tr>
        <tr><td>Vùng chưa bị test lại</td><td>+2</td></tr>
        <tr><td>Thuận xu hướng khung lớn hơn</td><td>+2</td></tr>
        <tr><td>Khoảng cách tới vùng đối diện ≥ 3 lần độ rộng vùng</td><td>+1</td></tr>
        <tr><td>Đã bị test từ 2 lần trở lên</td><td>−2</td></tr>
      </table></div>
      <p>Chỉ đặt lệnh chờ trực tiếp tại vùng đạt <b>≥ 6 điểm</b>. Vùng 3–5 điểm: chờ tín hiệu nến tại vùng. Dưới 3: bỏ qua.</p>
    `,
    examples: [
      {
        title: 'False Break dưới hỗ trợ rồi đảo chiều',
        desc: 'Giá thủng hỗ trợ bằng râu, đóng cửa trở lại trong vùng và tăng mạnh.',
        chart: {
          seed: 1201, start: 104, height: 360,
          seq: [ { to: 101.2, n: 3, mark: 'S1' }, { to: 104, n: 3 }, { to: 101.4, n: 3, mark: 'S2' }, { to: 103.2, n: 2 }, { to: 101.6, n: 2 }, { c: [101.6, 101.8, 99.6, 101.5], mark: 'FB' }, { big: 1.8 }, { to: 105.5, n: 4 } ],
          ann: [
            { type: 'zone', x1: 'S1', x2: 'end', y1: 100.9, y2: 101.6, color: 'green', label: 'Hỗ trợ', labelPos: 'left', labelBelow: true },
            { type: 'box', x1: 'FB', label: 'False Break', color: 'orange', below: true },
            { type: 'trade', x1: 'FB+1', x2: 'end', entry: 102.0, sl: 99.4, tp: 105.2 }
          ]
        },
        legend: [['green', 'Vùng hỗ trợ'], ['orange', 'Phá vỡ giả']],
        steps: [
          'Hỗ trợ 101 được test nhiều lần; nhiều người đặt lệnh bán breakout ngay dưới.',
          'Nến FB thủng xuống 99.6 nhưng đóng cửa 101.5, quay lại trong vùng.',
          'Người bán breakout bị kẹt; nến tăng mạnh tiếp theo xác nhận. Mua, SL dưới đáy râu.'
        ]
      },
      {
        title: 'Vùng cung Rally – Base – Drop',
        desc: 'Tăng lên, đi ngang ngắn, rồi giảm mạnh: vùng Base là vùng cung.',
        chart: {
          seed: 1202, start: 100, height: 360,
          seq: [ { to: 104, n: 4 }, { c: [104, 104.6, 103.7, 104.2], mark: 'B1' }, { c: [104.2, 104.7, 103.8, 104.0], mark: 'B2' }, { big: -3.2 }, { to: 99.5, n: 3 }, { to: 103.6, n: 4, mark: 'RT' }, { to: 99.8, n: 3 } ],
          ann: [
            { type: 'zone', x1: 'B1', x2: 'end', y1: 103.7, y2: 104.7, color: 'red', label: 'Vùng cung (Base)', labelPos: 'right', labelInside: true },
            { type: 'box', x1: 'RT', label: 'Test lần 1', color: 'red', below: true }
          ]
        },
        legend: [['red', 'Vùng cung tươi']],
        steps: [
          'Rally: giá tăng lên. Base: hai nến đi ngang ngắn. Drop: nến giảm dài.',
          'Vùng Base là nơi tổ chức bán; còn lệnh chưa khớp.',
          'Lần test đầu tiên vào vùng "tươi" cho phản ứng giảm mạnh.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Đặc điểm của False Break dưới hỗ trợ?',
        options: ['Nến đóng cửa xa dưới hỗ trợ, các nến sau tiếp tục giảm', 'Râu thủng hỗ trợ nhưng nến đóng cửa trở lại trong vùng, sau đó tăng mạnh', 'Giá không chạm hỗ trợ', 'Volume bằng 0'],
        answer: 1, explain: 'False Break: không giữ được bên ngoài vùng, quay lại nhanh.' },
      { level: 3, q: 'Vì sao vùng cung/cầu "tươi" (chưa test lại) đáng tin hơn?',
        options: ['Vì màu sắc đẹp hơn', 'Vì còn nhiều lệnh chờ chưa khớp của tổ chức', 'Vì nằm gần giá hơn', 'Không đáng tin hơn'],
        answer: 1, explain: 'Mỗi lần test khớp bớt lệnh; vùng chưa test còn nguyên lực.' },
      { level: 3, q: 'Mô hình Rally – Base – Drop tạo ra vùng gì?',
        options: ['Vùng cầu', 'Vùng cung', 'Vùng trung tính', 'Gap'],
        answer: 1, explain: 'Giá rời vùng Base bằng nhịp giảm mạnh → vùng cung (kháng cự).' },
      { level: 4, q: 'Chấm điểm vùng cầu: rời vùng mạnh (+2), base 2 nến (+1), chưa test (+2), ngược xu hướng H4 (0), dư địa 4 lần độ rộng (+1). Tổng và cách vào lệnh?',
        options: ['6 điểm: được đặt lệnh chờ trực tiếp', '4 điểm: chỉ vào khi có tín hiệu nến', '8 điểm: gấp đôi khối lượng', '2 điểm: bỏ qua'],
        answer: 0, explain: '2 + 1 + 2 + 0 + 1 = 6 điểm, đạt ngưỡng đặt lệnh chờ (dù thiếu điểm thuận xu hướng).' },
      { level: 4, q: 'Hỗ trợ đã bị test 3 lần, mỗi lần bật lên yếu hơn. Xu hướng khung lớn giảm. Giá lại tiến về hỗ trợ. Kịch bản xác suất cao hơn?',
        options: ['Hỗ trợ giữ vững, mua mạnh', 'Hỗ trợ suy yếu, khả năng bị phá thật; tìm bán khi giá phá và retest', 'Giá sẽ đi ngang mãi', 'Không thể đánh giá'],
        answer: 1, explain: 'Vùng bị test nhiều lần, phản ứng yếu dần, ngược xu hướng lớn → dễ bị phá.' }
    ])
  });

  /* ---------------- BÀI 3 ---------------- */
  E('l3', {
    theory: `
      <h2>Mở rộng: Đo sức khỏe xu hướng</h2>
      <p>Xu hướng không kết thúc đột ngột; nó thường "yếu đi" theo những cách đo được:</p>
      <div class="table-wrap"><table>
        <tr><th>Đo lường</th><th>Xu hướng khỏe</th><th>Xu hướng yếu</th></tr>
        <tr><td>Độ dài nhịp đẩy</td><td>Bằng hoặc dài hơn nhịp trước</td><td>Ngắn dần</td></tr>
        <tr><td>Độ sâu nhịp hồi</td><td>Nông (≤ 38.2 – 50%)</td><td>Sâu dần (≥ 61.8%)</td></tr>
        <tr><td>Độ dốc</td><td>Ổn định hoặc tăng</td><td>Thoải dần</td></tr>
        <tr><td>Vị trí so với kênh</td><td>Chạm biên trên kênh</td><td>Không tới biên trên kênh</td></tr>
      </table></div>
      <div class="callout"><b class="c-title">Ba giai đoạn xu hướng</b><p><b>Khởi đầu</b>: nhịp đẩy mạnh từ đáy, ít người tin. <b>Phát triển</b>: nhịp đẩy dài, hồi nông, dễ giao dịch nhất. <b>Kiệt sức</b>: nhịp đẩy ngắn, hồi sâu, nến chồng lấn.</p></div>
    `,
    practice: `
      <h2>Tình huống vận dụng: giao dịch theo kênh giá</h2>
      <ol class="steps">
        <li>Vẽ trendline nối 2 đáy (HL) gần nhất. Vẽ đường song song qua đỉnh giữa hai đáy.</li>
        <li><b>Mua</b> khi giá chạm biên dưới kênh và có tín hiệu nến (Pin bar, Engulfing).</li>
        <li>SL dưới đáy tín hiệu; TP1 giữa kênh, TP2 biên trên kênh.</li>
        <li>Nếu giá <b>không tới</b> được biên trên kênh trong nhịp đẩy → cảnh báo xu hướng yếu; chốt sớm và không mua lần tiếp theo ở biên dưới.</li>
        <li>Giá đóng cửa dưới biên dưới kênh + phá HL gần nhất → kết thúc xu hướng, dừng mua.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Xu hướng kiệt sức: nhịp đẩy ngắn dần, hồi sâu dần',
        desc: 'Ba nhịp tăng, mỗi nhịp ngắn hơn; nhịp hồi cuối sâu, rồi phá cấu trúc.',
        chart: {
          seed: 1301, start: 100, height: 380, wick: 0.35,
          seq: [ { to: 106, n: 5, v: 0.4, mark: 'P1' }, { to: 104.4, n: 2, v: 0.3, mark: 'H1' }, { to: 108.4, n: 4, v: 0.4, mark: 'P2' }, { to: 106.2, n: 3, v: 0.3, mark: 'H2' }, { to: 109.4, n: 3, v: 0.3, mark: 'P3' }, { to: 106.8, n: 3, v: 0.3, mark: 'H3' }, { to: 107.6, n: 2, v: 0.3 }, { to: 104.8, n: 3, v: 0.3, mark: 'BRK' } ],
          ann: [
            { type: 'label', x: 'P1', y: 'P1.h', dy: -12, text: 'Đẩy +6', color: 'green', size: 11.5 },
            { type: 'label', x: 'P2', y: 'P2.h', dy: -12, text: 'Đẩy +4', color: 'green', size: 11.5 },
            { type: 'label', x: 'P3', y: 'P3.h', dy: -12, text: 'Đẩy +3', color: 'orange', size: 11.5 },
            { type: 'line', x1: 'H3', x2: 'end', y: 'H3.l', color: 'red', label: 'HL cuối', labelPos: 'left', below: true }
          ]
        },
        legend: [['green', 'Nhịp đẩy mạnh'], ['orange', 'Nhịp đẩy yếu'], ['red', 'Mức phá cấu trúc']],
        steps: [
          'Ba nhịp đẩy dài +6, +4, +3: ngắn dần.',
          'Nhịp hồi cuối sâu hơn các nhịp trước; nhịp tăng sau đó không tạo được đỉnh mới.',
          'Giá phá HL cuối: xu hướng tăng kết thúc. Người đọc được sự suy yếu đã chốt lời từ trước.'
        ]
      },
      {
        title: 'Mua tại biên dưới kênh giá',
        desc: 'Kênh tăng song song, Pin bar tại biên dưới là điểm vào lệnh.',
        chart: {
          seed: 1302, start: 100, height: 380, wick: 0.35,
          seq: [ { to: 103, n: 3, v: 0.3, mark: 'T1' }, { to: 101.6, n: 2, v: 0.3, mark: 'L1' }, { to: 105, n: 3, v: 0.3, mark: 'T2' }, { to: 103.4, n: 2, v: 0.3, mark: 'L2' }, { to: 106.6, n: 3, v: 0.3 }, { to: 105.6, n: 2, v: 0.3 }, { c: [105.6, 105.8, 104.6, 105.6], mark: 'PB' }, { to: 108.6, n: 3, v: 0.3 } ],
          ann: [
            { type: 'seg', x1: 'L1', y1: 'L1.l', x2: 'L2', y2: 'L2.l', extendTo: 'end', color: 'navy' },
            { type: 'seg', x1: 'T1', y1: 'T1.h', x2: 'T2', y2: 'T2.h', extendTo: 'end', color: 'navy', dash: true },
            { type: 'box', x1: 'PB', label: 'Pin bar', color: 'green', below: true },
            { type: 'trade', x1: 'PB+1', x2: 'end', entry: 105.9, sl: 104.4, tp: 108.4 }
          ]
        },
        legend: [['navy', 'Kênh tăng']],
        steps: [
          'Kênh được vẽ từ hai đáy L1, L2 và đường song song qua đỉnh.',
          'Giá về biên dưới kênh, xuất hiện Pin bar tăng.',
          'Mua trên đỉnh Pin bar, SL dưới râu, TP tại biên trên kênh.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Dấu hiệu nào cho thấy xu hướng tăng đang khỏe?',
        options: ['Nhịp đẩy ngắn dần, hồi sâu dần', 'Nhịp đẩy bằng hoặc dài hơn nhịp trước, hồi nông', 'Giá không chạm biên trên kênh', 'Nến chồng lấn nhiều'],
        answer: 1, explain: 'Nhịp đẩy dài, hồi nông là đặc điểm giai đoạn phát triển của xu hướng.' },
      { level: 3, q: 'Kênh giá tăng được vẽ như thế nào?',
        options: ['Nối hai đỉnh, rồi vẽ đường song song qua đáy giữa chúng', 'Nối hai đáy (HL), rồi vẽ đường song song qua đỉnh giữa chúng', 'Vẽ đường ngang tại giá đóng cửa', 'Nối đáy đầu tiên với đỉnh cuối cùng'],
        answer: 1, explain: 'Trong xu hướng tăng, trendline nối các đáy; đường kênh song song đi qua đỉnh.' },
      { level: 3, q: 'Giá trong kênh tăng nhưng nhịp đẩy mới không tới được biên trên kênh. Ý nghĩa?',
        options: ['Xu hướng mạnh hơn', 'Cảnh báo xu hướng yếu đi; chốt sớm, thận trọng với lệnh mua tiếp', 'Phải mua thêm', 'Không có ý nghĩa'],
        answer: 1, explain: 'Không tới biên trên là dấu hiệu lực mua suy yếu.' },
      { level: 4, q: 'Ba nhịp đẩy tăng dài lần lượt 120, 80, 50 pip; nhịp hồi lần lượt 30%, 45%, 70%. Bạn đang cầm lệnh mua. Hành động?',
        options: ['Mua thêm vì xu hướng vẫn tăng', 'Xu hướng kiệt sức: chốt phần lớn lệnh, dời SL lên dưới HL gần nhất', 'Bỏ SL', 'Bán khống ngay với khối lượng lớn'],
        answer: 1, explain: 'Nhịp đẩy ngắn dần và hồi sâu dần là dấu hiệu rõ của giai đoạn kiệt sức.' },
      { level: 4, q: 'Mua tại biên dưới kênh 105.9, SL 104.4, TP biên trên kênh 108.4. R:R xấp xỉ?',
        options: ['1:0.6', '1:1.7', '1:3', '1:5'],
        answer: 1, explain: 'Rủi ro 1.5, lợi nhuận 2.5 → 1:1.67.' }
    ])
  });

  /* ---------------- BÀI 4 ---------------- */
  E('l4', {
    theory: `
      <h2>Mở rộng: Fakey, Tweezer và Three Soldiers</h2>
      <div class="table-wrap"><table>
        <tr><th>Mô hình</th><th>Cấu tạo</th><th>Ý nghĩa</th></tr>
        <tr><td>Fakey (Inside bar false break)</td><td>Inside bar, nến sau phá ra một phía rồi đóng cửa trở lại trong nến mẹ</td><td>Bẫy breakout, giá đi theo hướng ngược lại</td></tr>
        <tr><td>Tweezer Top / Bottom</td><td>Hai nến liền nhau có đỉnh (đáy) gần bằng nhau, màu ngược nhau</td><td>Mức giá bị từ chối hai lần liên tiếp</td></tr>
        <tr><td>Three White Soldiers / Black Crows</td><td>Ba nến cùng màu thân dài, mỗi nến đóng cửa gần cực trị</td><td>Động lượng mạnh, thường mở đầu hoặc tiếp diễn xu hướng</td></tr>
      </table></div>
      <div class="callout warn"><b class="c-title">Vị trí quyết định chất lượng</b><p>Fakey giữa vùng đi ngang là nhiễu. Fakey tại hỗ trợ/kháng cự quan trọng, thuận xu hướng khung lớn mới là tín hiệu giao dịch.</p></div>
    `,
    practice: `
      <h2>Tình huống vận dụng: giao dịch Fakey</h2>
      <ol class="steps">
        <li>Xác định xu hướng khung lớn (ví dụ: tăng trên Daily).</li>
        <li>Tại hỗ trợ, xuất hiện Inside bar (nến con nằm trong nến mẹ).</li>
        <li>Nến tiếp theo phá đáy nến mẹ (bẫy người bán) nhưng đóng cửa trở lại trong nến mẹ: Fakey tăng.</li>
        <li><b>Entry</b>: Buy Stop trên đỉnh nến mẹ. <b>SL</b>: dưới râu nến Fakey. <b>TP</b>: kháng cự gần nhất, tối thiểu 2R.</li>
      </ol>
      <div class="table-wrap"><table>
        <tr><th>Kiểm tra</th><th>Có</th><th>Không</th></tr>
        <tr><td>Tại vùng giá quan trọng?</td><td>Tiếp tục</td><td>Bỏ qua</td></tr>
        <tr><td>Thuận xu hướng khung lớn?</td><td>Khối lượng đầy đủ</td><td>Giảm nửa khối lượng</td></tr>
        <tr><td>Dư địa tới kháng cự ≥ 2R?</td><td>Vào lệnh</td><td>Bỏ qua</td></tr>
      </table></div>
    `,
    examples: [
      {
        title: 'Fakey tăng tại hỗ trợ',
        desc: 'Inside bar, cú phá xuống giả, rồi giá tăng vượt nến mẹ.',
        chart: {
          seed: 1401, start: 105, height: 360,
          seq: [ { to: 102, n: 4 }, { c: [102.4, 103.6, 101.6, 102.2], mark: 'M' }, { c: [102.2, 103.0, 102.0, 102.6], mark: 'I' }, { c: [102.6, 102.8, 101.0, 102.5], mark: 'F' }, { c: [102.5, 104.2, 102.4, 104.0] }, { to: 106.5, n: 3 } ],
          ann: [
            { type: 'zone', x1: 0, x2: 'end', y1: 101.2, y2: 101.8, color: 'green', label: 'Hỗ trợ', labelPos: 'left', labelBelow: true },
            { type: 'box', x1: 'M', x2: 'I', label: 'Mẹ + Inside', color: 'gray' },
            { type: 'box', x1: 'F', label: 'Fakey', color: 'orange', below: true },
            { type: 'trade', x1: 'F+1', x2: 'end', entry: 103.7, sl: 100.8, tp: 106.3 }
          ]
        },
        legend: [['green', 'Hỗ trợ'], ['orange', 'Phá giả']],
        steps: [
          'Inside bar hình thành tại hỗ trợ: thị trường tạm cân bằng.',
          'Nến F phá đáy nến mẹ, kích hoạt lệnh bán breakout, nhưng đóng cửa trở lại trong nến mẹ.',
          'Buy Stop trên đỉnh nến mẹ được khớp khi giá tăng; SL dưới râu Fakey.'
        ]
      },
      {
        title: 'Tweezer Top tại kháng cự',
        desc: 'Hai nến liền nhau có đỉnh bằng nhau: mức giá bị từ chối hai lần.',
        chart: {
          seed: 1402, start: 100, height: 360,
          seq: [ { to: 104.2, n: 5 }, { c: [104.2, 105.6, 104.0, 105.3], mark: 'T1' }, { c: [105.3, 105.62, 103.8, 104.0], mark: 'T2' }, { to: 101.5, n: 4 } ],
          ann: [
            { type: 'line', x1: 'T1-2', x2: 'end', y: 105.62, color: 'red', label: 'Kháng cự', labelPos: 'right' },
            { type: 'box', x1: 'T1', x2: 'T2', label: 'Tweezer Top', color: 'red', below: true }
          ]
        },
        legend: [['red', 'Mức bị từ chối']],
        steps: [
          'Nến T1 tăng lên kháng cự 105.6.',
          'Nến T2 thử lại đúng mức đó nhưng bị đẩy xuống, đóng cửa gần đáy.',
          'Hai đỉnh bằng nhau + màu ngược nhau = Tweezer Top. Bán dưới đáy T2, SL trên đỉnh.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Fakey tăng được xác nhận khi nào?',
        options: ['Khi nến phá đỉnh nến mẹ và đóng cửa trên đó', 'Khi nến phá đáy nến mẹ nhưng đóng cửa trở lại trong nến mẹ', 'Khi có ba nến xanh liên tiếp', 'Khi giá đi ngang'],
        answer: 1, explain: 'Fakey là cú phá giả khỏi nến mẹ, đóng cửa trở lại bên trong.' },
      { level: 3, q: 'Tweezer Bottom gồm những gì?',
        options: ['Hai nến liền nhau có đáy gần bằng nhau, màu ngược nhau, tại hỗ trợ', 'Ba nến tăng liên tiếp', 'Một nến Doji', 'Hai nến cùng màu có đỉnh bằng nhau'],
        answer: 0, explain: 'Hai đáy bằng nhau cho thấy mức giá bị từ chối hai lần liên tiếp.' },
      { level: 3, q: 'Three White Soldiers xuất hiện sau xu hướng giảm dài tại hỗ trợ lớn. Ý nghĩa?',
        options: ['Tiếp diễn giảm', 'Động lượng mua mạnh, có thể mở đầu xu hướng tăng', 'Không có ý nghĩa', 'Báo hiệu đi ngang'],
        answer: 1, explain: 'Ba nến tăng thân dài, đóng gần đỉnh cho thấy phe mua kiểm soát.' },
      { level: 4, q: 'Fakey tăng: nến mẹ đỉnh 103.6, râu Fakey đáy 101.0. Entry 103.7, SL 100.9. Kháng cự gần nhất 106.3. Có nên vào lệnh?',
        options: ['Có, thuận xu hướng là đủ', 'Có, R:R ≈ 1:2', 'Không, R:R chỉ ≈ 1:0.93, dưới chuẩn 2R', 'Có, vì Fakey luôn thắng'],
        answer: 2, explain: 'Rủi ro 2.8, lợi nhuận 2.6 → R:R ≈ 1:0.93, không đạt chuẩn tối thiểu 2R.' },
      { level: 4, q: 'Fakey giảm xuất hiện giữa vùng đi ngang, cách cả hỗ trợ và kháng cự xa. Xu hướng Daily không rõ. Xử lý?',
        options: ['Bán với khối lượng đầy đủ', 'Bỏ qua: không có vị trí quan trọng và bối cảnh khung lớn', 'Mua ngược lại', 'Gấp đôi khối lượng'],
        answer: 1, explain: 'Mô hình nến chỉ có giá trị tại vị trí quan trọng và thuận bối cảnh.' }
    ])
  });

  /* ---------------- BÀI 5 ---------------- */
  E('l5', {
    theory: `
      <h2>Mở rộng: Kỹ thuật vẽ kênh Elliott và nguyên tắc luân phiên</h2>
      <h3>Kênh Elliott (Channeling)</h3>
      <ol class="steps">
        <li><b>Sau sóng 2</b>: nối điểm bắt đầu sóng 1 với đáy sóng 2; vẽ đường song song qua đỉnh sóng 1 → dự báo vùng kết thúc sóng 3.</li>
        <li><b>Sau sóng 3</b>: nối đỉnh sóng 1 với đỉnh sóng 3; vẽ song song qua đáy sóng 2 → dự báo vùng kết thúc sóng 4.</li>
        <li><b>Sau sóng 4</b>: nối đáy sóng 2 với đáy sóng 4; vẽ song song qua đỉnh sóng 3 → dự báo vùng kết thúc sóng 5.</li>
      </ol>
      <h3>Nguyên tắc luân phiên (Alternation)</h3>
      <p>Sóng 2 và sóng 4 thường <b>khác nhau</b> về hình dạng: nếu sóng 2 nhanh và sâu (Zigzag), sóng 4 thường đi ngang và nông (Flat, Triangle), và ngược lại. Biết sóng 2 đã thế nào giúp dự đoán sóng 4 sẽ thế nào.</p>
    `,
    practice: `
      <h2>Tình huống vận dụng: dự báo sóng 4 bằng luân phiên + kênh</h2>
      <ol class="steps">
        <li>Sóng 2 là Zigzag sâu (hồi 61.8%), diễn ra nhanh.</li>
        <li>→ Kỳ vọng sóng 4: đi ngang, nông (khoảng 23.6 – 38.2%), có thể là Triangle hoặc Flat, kéo dài thời gian.</li>
        <li>Vẽ kênh sau sóng 3: vùng biên dưới kênh trùng 38.2% sóng 3 là vùng mua sóng 5.</li>
        <li>Không vội mua ở nhịp giảm đầu tiên của sóng 4: điều chỉnh đi ngang thường có nhiều nhịp.</li>
        <li>Mức vô hiệu: đỉnh sóng 1 (sóng 4 không được chồng lấn).</li>
      </ol>
    `,
    examples: [
      {
        title: 'Kênh Elliott dự báo vùng kết thúc sóng 4',
        desc: 'Nối đỉnh 1 và đỉnh 3, kéo song song qua đáy 2.',
        chart: {
          seed: 1501, start: 100, height: 420, wick: 0.3,
          seq: [ { to: 104, n: 4, v: 0.3, mark: 'W1' }, { to: 102, n: 3, v: 0.3, mark: 'W2' }, { to: 110, n: 6, v: 0.3, mark: 'W3' }, { to: 107.6, n: 4, v: 0.3, mark: 'W4' }, { to: 112, n: 4, v: 0.3, mark: 'W5' } ],
          ann: [
            { type: 'seg', x1: 'W1', y1: 'W1.h', x2: 'W3', y2: 'W3.h', extendTo: 'W5', color: 'navy', dash: true },
            { type: 'seg', x1: 'W2', y1: 'W2.l', x2: 'W4', y2: 107.7, extendTo: 'W5', color: 'navy' },
            { type: 'point', at: 'W1.h', text: '1', color: 'blue' }, { type: 'point', at: 'W2.l', text: '2', color: 'blue' }, { type: 'point', at: 'W3.h', text: '3', color: 'blue' },
            { type: 'point', at: 'W4.l', text: '4', color: 'green' }, { type: 'point', at: 'W5.h', text: '5', color: 'blue' }
          ]
        },
        legend: [['navy', 'Kênh Elliott'], ['green', 'Sóng 4 chạm biên dưới']],
        steps: [
          'Sau sóng 3, nối đỉnh 1 và đỉnh 3 (đường đứt).',
          'Kéo đường song song qua đáy sóng 2: biên dưới kênh.',
          'Sóng 4 kết thúc gần biên dưới kênh: vùng mua cho sóng 5.'
        ]
      },
      {
        title: 'Luân phiên: sóng 2 sâu và nhanh, sóng 4 nông và đi ngang',
        desc: 'Hai sóng điều chỉnh khác nhau về hình dạng và thời gian.',
        chart: {
          seed: 1502, start: 100, height: 400, wick: 0.3,
          seq: [ { to: 104, n: 4, v: 0.3, mark: 'W1' }, { to: 101.6, n: 2, v: 0.3, mark: 'W2' }, { to: 110, n: 6, v: 0.3, mark: 'W3' },
            { to: 108.4, n: 2, v: 0.3 }, { to: 109.6, n: 2, v: 0.3 }, { to: 108.2, n: 2, v: 0.3 }, { to: 109.3, n: 2, v: 0.3 }, { to: 108.6, n: 1, v: 0.3, mark: 'W4' }, { to: 113, n: 4, v: 0.3 } ],
          ann: [
            { type: 'vband', x1: 'W1+1', x2: 'W2', color: 'red', label: 'Sóng 2: sâu, nhanh' },
            { type: 'vband', x1: 'W3+1', x2: 'W4', color: 'blue', label: 'Sóng 4: nông, đi ngang' },
            { type: 'point', at: 'W1.h', text: '1', color: 'navy' }, { type: 'point', at: 'W3.h', text: '3', color: 'navy' }
          ]
        },
        legend: [['red', 'Điều chỉnh sắc nét'], ['blue', 'Điều chỉnh đi ngang']],
        steps: [
          'Sóng 2 hồi khoảng 60% sóng 1 chỉ trong 2 nến: Zigzag sắc nét.',
          'Sóng 4 chỉ hồi khoảng 20% sóng 3 nhưng kéo dài 9 nến: đi ngang, kiểu Triangle/Flat.',
          'Biết trước tính luân phiên, bạn không vội mua ở nhịp giảm đầu tiên của sóng 4.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Sau sóng 3, kênh Elliott dự báo sóng 4 được vẽ thế nào?',
        options: ['Nối đáy 2 và đáy 4', 'Nối đỉnh 1 với đỉnh 3, kéo song song qua đáy sóng 2', 'Nối điểm đầu sóng 1 với đỉnh sóng 3', 'Vẽ đường ngang qua đỉnh 1'],
        answer: 1, explain: 'Đường qua đỉnh 1–3, song song qua đáy 2 tạo biên dưới dự báo sóng 4.' },
      { level: 3, q: 'Nguyên tắc luân phiên nói gì về sóng 2 và sóng 4?',
        options: ['Luôn giống hệt nhau', 'Thường khác nhau về hình dạng: một sắc nét, một đi ngang', 'Sóng 4 luôn sâu hơn sóng 2', 'Không liên quan'],
        answer: 1, explain: 'Sóng 2 Zigzag sâu → sóng 4 thường đi ngang nông, và ngược lại.' },
      { level: 3, q: 'Sóng 2 là Flat đi ngang, hồi nông 38%. Theo luân phiên, sóng 4 nhiều khả năng là?',
        options: ['Flat đi ngang', 'Zigzag sắc nét, sâu hơn', 'Không có sóng 4', 'Triangle mở rộng'],
        answer: 1, explain: 'Luân phiên: sóng 2 đi ngang → sóng 4 thường sắc nét (Zigzag).' },
      { level: 4, q: 'Sóng 1: 1.1000 → 1.1100. Sóng 3 đỉnh 1.1350. Sóng 4 đang giảm tới 1.1095. Đánh giá?',
        options: ['Sóng 4 bình thường, mua', 'Sóng 4 đã chồng lấn đỉnh sóng 1 (1.1100): số đếm vô hiệu (trừ khi là Diagonal)', 'Sóng 4 quá nông', 'Sóng 5 đã bắt đầu'],
        answer: 1, explain: 'Quy tắc 3: sóng 4 không được đi vào vùng giá sóng 1. 1.1095 < 1.1100 → vi phạm.' },
      { level: 4, q: 'Sóng 2 là Zigzag nhanh, sâu 65%. Sóng 4 vừa giảm 3 nhịp xuống 23.6% của sóng 3 rồi bật lên yếu. Kế hoạch tốt?',
        options: ['Mua toàn bộ ngay vì sóng 4 đã xong', 'Kỳ vọng sóng 4 đi ngang, còn kéo dài; chờ cấu trúc hoàn tất (ví dụ Triangle) hoặc vùng 38.2% + biên kênh', 'Bán vì xu hướng đã đảo', 'Không giao dịch sóng 5'],
        answer: 1, explain: 'Luân phiên gợi ý sóng 4 đi ngang và lâu hơn; nhịp giảm đầu tiên hiếm khi là điểm kết thúc.' }
    ])
  });

  /* ---------------- BÀI 6 ---------------- */
  E('l6', {
    theory: `
      <h2>Mở rộng: Mục tiêu giá cho sóng C và sóng E</h2>
      <div class="table-wrap"><table>
        <tr><th>Mô hình</th><th>Mục tiêu sóng C phổ biến</th></tr>
        <tr><td>Zigzag</td><td>C = A (phổ biến nhất), C = 1.618 A, hoặc C = 0.618 A</td></tr>
        <tr><td>Regular Flat</td><td>C ≈ A, kết thúc gần đáy sóng A</td></tr>
        <tr><td>Expanded Flat</td><td>C = 1.618 A, vượt rõ đáy sóng A</td></tr>
      </table></div>
      <h3>Tam giác: đo cú bứt phá (thrust)</h3>
      <p>Sau tam giác co (A-B-C-D-E), giá thường bứt phá theo hướng xu hướng trước đó. <b>Mục tiêu</b>: lấy độ rộng phần miệng tam giác (khoảng cách giữa A và B), cộng vào điểm kết thúc sóng E.</p>
      <div class="callout tip"><b class="c-title">Sóng C luôn có 5 sóng con</b><p>Trong Zigzag và Flat, sóng C có cấu trúc 5 sóng. Đếm được 5 sóng con trong C, cộng với C chạm vùng mục tiêu Fibonacci, là xác nhận mạnh cho điểm kết thúc điều chỉnh.</p></div>
    `,
    practice: `
      <h2>Tình huống vận dụng: bắt đáy Zigzag tại C = A</h2>
      <ol class="steps">
        <li>Xu hướng tăng. Điều chỉnh: sóng A giảm từ 1.2200 về 1.2100 (100 pip). Sóng B hồi lên 1.2160.</li>
        <li>Mục tiêu C = A: 1.2160 − 100 = <b>1.2060</b>. C = 1.618A: 1.2160 − 162 = 1.1998.</li>
        <li>Kiểm tra hợp lưu: 1.2060 có trùng hỗ trợ hoặc Fib 61.8% của sóng đẩy trước không?</li>
        <li>Chờ tín hiệu nến tại 1.2060 (Pin bar/Engulfing) và đếm được 5 sóng con trong C.</li>
        <li>Mua, SL dưới 1.2040 (hoặc dưới mục tiêu 1.618 nếu muốn an toàn hơn). TP: vượt đỉnh 1.2200.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Zigzag: sóng C = sóng A tại vùng hỗ trợ',
        desc: 'Hai sóng giảm A và C bằng nhau, giao với hỗ trợ: điểm mua đẹp.',
        chart: {
          seed: 1601, start: 104, height: 400, wick: 0.3,
          seq: [ { to: 110, n: 5, v: 0.3, mark: 'S' }, { to: 106, n: 4, v: 0.3, mark: 'A' }, { to: 108.4, n: 3, v: 0.3, mark: 'B' }, { to: 104.4, n: 4, v: 0.3, mark: 'C' }, { c: [104.4, 105.6, 104.2, 105.5], mark: 'SIG' }, { to: 110.6, n: 5, v: 0.3 } ],
          ann: [
            { type: 'point', at: 'A.l', text: 'A', color: 'red' }, { type: 'point', at: 'B.h', text: 'B', color: 'red' }, { type: 'point', at: 'C.l', text: 'C', color: 'red' },
            { type: 'line', x1: 'B', x2: 'end', y: 104.4, color: 'purple', label: 'C = A', labelPos: 'right', below: true },
            { type: 'trade', x1: 'SIG+1', x2: 'end', entry: 105.6, sl: 103.8, tp: 110.2 }
          ]
        },
        legend: [['purple', 'Mục tiêu C = A']],
        steps: [
          'Sóng A giảm 4 điểm (110 → 106). Sóng B hồi lên 108.4.',
          'Mục tiêu C = A: 108.4 − 4 = 104.4.',
          'Giá chạm 104.4 và xuất hiện Engulfing tăng: mua, SL dưới đáy C, TP vượt đỉnh cũ.'
        ]
      },
      {
        title: 'Bứt phá sau tam giác: đo bằng miệng tam giác',
        desc: 'Tam giác co A-B-C-D-E trong sóng 4, sau đó sóng 5 bứt phá.',
        chart: {
          seed: 1602, start: 100, height: 400, wick: 0.3,
          seq: [ { to: 108, n: 5, v: 0.3, mark: 'S' }, { to: 104, n: 3, v: 0.3, mark: 'A' }, { to: 107.2, n: 3, v: 0.3, mark: 'B' }, { to: 104.8, n: 2, v: 0.3, mark: 'C' }, { to: 106.5, n: 2, v: 0.3, mark: 'D' }, { to: 105.3, n: 2, v: 0.3, mark: 'E' }, { to: 109.2, n: 4, v: 0.3, mark: 'T' } ],
          ann: [
            { type: 'seg', x1: 'B', y1: 'B.h', x2: 'D', y2: 'D.h', extendTo: 'E+1', color: 'navy' },
            { type: 'seg', x1: 'A', y1: 'A.l', x2: 'C', y2: 'C.l', extendTo: 'E+1', color: 'navy' },
            { type: 'point', at: 'A.l', text: 'A', color: 'red' }, { type: 'point', at: 'B.h', text: 'B', color: 'red' }, { type: 'point', at: 'C.l', text: 'C', color: 'red' }, { type: 'point', at: 'D.h', text: 'D', color: 'red' }, { type: 'point', at: 'E.l', text: 'E', color: 'red' },
            { type: 'line', x1: 'E', x2: 'end', y: 108.5, color: 'green', label: 'E + (B − A)', labelPos: 'left' }
          ]
        },
        legend: [['navy', 'Tam giác co'], ['green', 'Mục tiêu bứt phá']],
        steps: [
          'Năm sóng A-B-C-D-E thu hẹp dần giữa hai đường hội tụ.',
          'Độ rộng miệng tam giác: B − A ≈ 3.2.',
          'Mục tiêu bứt phá: E + 3.2 ≈ 108.5. Bứt phá sau tam giác thường nhanh và ngắn gọn.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Trong Zigzag, mục tiêu phổ biến nhất của sóng C là?',
        options: ['C = 0.236 A', 'C = A', 'C = 4.236 A', 'C luôn ngắn hơn B'],
        answer: 1, explain: 'C = A là tỉ lệ thường gặp nhất trong Zigzag.' },
      { level: 3, q: 'Sóng A: 1.2200 → 1.2100. Sóng B lên 1.2160. Mục tiêu C = A?',
        options: ['1.2000', '1.2060', '1.2100', '1.2260'],
        answer: 1, explain: '1.2160 − 0.0100 = 1.2060.' },
      { level: 3, q: 'Sóng C trong Zigzag/Flat có cấu trúc mấy sóng con?',
        options: ['3', '5', '7', '9'],
        answer: 1, explain: 'Sóng C luôn là cấu trúc 5 sóng.' },
      { level: 4, q: 'Tam giác: đáy A 104.0, đỉnh B 107.2, kết thúc E tại 105.3. Mục tiêu bứt phá tăng?',
        options: ['107.2', '108.5', '110.4', '105.3'],
        answer: 1, explain: 'Miệng tam giác = 107.2 − 104.0 = 3.2 → 105.3 + 3.2 = 108.5.' },
      { level: 4, q: 'Giá chạm C = A tại 1.2060, có Pin bar tăng nhưng bạn chỉ đếm được 3 sóng con trong C. Mục tiêu C = 1.618A ở 1.1998 trùng hỗ trợ Daily. Kế hoạch?',
        options: ['Mua toàn bộ tại 1.2060', 'Chia lệnh: mua nhỏ tại 1.2060 với SL dưới 1.1990, phần lớn chờ ở vùng 1.1998 khi C đủ 5 sóng', 'Bán vì C chưa xong', 'Không giao dịch'],
        answer: 1, explain: 'Cấu trúc C chưa đủ 5 sóng → C có thể kéo dài tới 1.618A. Chia lệnh giúp không bỏ lỡ và không mua quá sớm.' }
    ])
  });

  /* ---------------- BÀI 7 ---------------- */
  E('l7', {
    theory: `
      <h2>Mở rộng: Cụm Fibonacci (Fibonacci Cluster)</h2>
      <p>Một mức Fibonacci đơn lẻ có độ tin cậy thấp. Khi <b>nhiều phép đo khác nhau</b> cùng chỉ về một vùng hẹp, vùng đó trở thành vùng phản ứng mạnh.</p>
      <div class="table-wrap"><table>
        <tr><th>Phép đo cho vùng kết thúc sóng 4</th><th>Ví dụ</th></tr>
        <tr><td>Thoái lui 38.2% sóng 3</td><td>1.1250</td></tr>
        <tr><td>Đỉnh sóng 4 con của sóng 3 (sóng iv)</td><td>1.1245</td></tr>
        <tr><td>Sóng c = sóng a trong sóng 4</td><td>1.1255</td></tr>
        <tr><td>Biên dưới kênh Elliott</td><td>1.1248</td></tr>
      </table></div>
      <p>Bốn phép đo nằm trong vùng 10 pip (1.1245 – 1.1255) → vùng hợp lưu mạnh.</p>
      <h3>Mục tiêu sóng 5</h3>
      <ul>
        <li>Sóng 5 = sóng 1 (khi sóng 3 mở rộng).</li>
        <li>Sóng 5 = 0.618 × (khoảng cách từ đầu sóng 1 tới đỉnh sóng 3), đo từ đáy sóng 4.</li>
        <li>Sóng 5 = 1.618 × sóng 1 (khi sóng 5 mở rộng).</li>
      </ul>
    `,
    practice: `
      <h2>Tình huống vận dụng: lập cụm Fibonacci cho sóng 5</h2>
      <ol class="steps">
        <li>Sóng 1: 1.1000 → 1.1100 (100 pip). Sóng 3 đỉnh 1.1380. Sóng 4 đáy 1.1270.</li>
        <li>Sóng 5 = sóng 1: 1.1270 + 100 = <b>1.1370</b>.</li>
        <li>Sóng 5 = 0.618 × (1.1000 → 1.1380 = 380 pip) = 235 pip: 1.1270 + 235 = <b>1.1505</b>.</li>
        <li>Sóng 3 đã mở rộng (2.8 lần sóng 1) → ưu tiên mục tiêu sóng 5 = sóng 1, nhưng 1.1370 thấp hơn đỉnh sóng 3 (sóng 5 cụt) nên chọn mục tiêu tối thiểu là <b>vượt 1.1380</b>.</li>
        <li>Kế hoạch: chốt 50% tại 1.1390, phần còn lại trailing hướng tới 1.1505.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Cụm Fibonacci cho đáy sóng 4',
        desc: 'Thoái lui 38.2% sóng 3 trùng với đáy sóng iv con: vùng mua mạnh.',
        chart: {
          seed: 1701, start: 100, height: 420, wick: 0.3,
          seq: [ { to: 103, n: 3, v: 0.3, mark: 'W1' }, { to: 101.4, n: 2, v: 0.3, mark: 'W2' }, { to: 106, n: 3, v: 0.3 }, { to: 105.1, n: 2, v: 0.3, mark: 'iv' }, { to: 109, n: 3, v: 0.3, mark: 'W3' },
            { to: 105.2, n: 4, v: 0.3, mark: 'W4' }, { to: 110.6, n: 5, v: 0.3 } ],
          ann: [
            { type: 'fib', from: 'W2.l', to: 'W3.h', x1: 'W3', x2: 'end', levels: [0.382, 0.5, 0.618] },
            { type: 'line', x1: 'iv', x2: 'end', y: 'iv.l', color: 'purple', label: 'Đáy sóng iv', labelPos: 'left', below: true },
            { type: 'point', at: 'W3.h', text: '3', color: 'blue' }, { type: 'point', at: 'W4.l', text: '4', color: 'green' }
          ]
        },
        legend: [['purple', 'Đáy sóng con iv'], ['green', 'Đáy sóng 4']],
        steps: [
          'Kéo Fibonacci thoái lui cho sóng 3 (từ đáy 2 tới đỉnh 3).',
          'Mức 38.2% và đáy sóng iv (sóng con thứ tư trong sóng 3) nằm gần nhau.',
          'Sóng 4 kết thúc đúng tại cụm này. Mua với SL dưới mức 50%.'
        ]
      },
      {
        title: 'Mục tiêu sóng 5 = 0.618 × (đầu sóng 1 → đỉnh sóng 3)',
        desc: 'Đo từ đáy sóng 4 để ước lượng đỉnh sóng 5.',
        chart: {
          seed: 1702, start: 100, height: 420, wick: 0.3,
          seq: [ { to: 103, n: 3, v: 0.3, mark: 'W1' }, { to: 101.5, n: 2, v: 0.3, mark: 'W2' }, { to: 108, n: 5, v: 0.3, mark: 'W3' }, { to: 105.6, n: 3, v: 0.3, mark: 'W4' }, { to: 110.5, n: 4, v: 0.3, mark: 'W5' }, { to: 108, n: 3, v: 0.3 } ],
          ann: [
            { type: 'arrow', x1: 0, y1: 100, x2: 'W3', y2: 108, color: 'gray', label: 'Đầu sóng 1 → đỉnh sóng 3 = 8.0', dx: 95, dy: -125, dash: true },
            { type: 'line', x1: 'W4', x2: 'end', y: 110.55, color: 'green', label: 'Đáy 4 + 0.618 × 8 ≈ 110.5', labelPos: 'left' },
            { type: 'point', at: 'W4.l', text: '4', color: 'blue' }, { type: 'point', at: 'W5.h', text: '5', color: 'blue', dx: 22 }
          ]
        },
        legend: [['green', 'Mục tiêu sóng 5']],
        steps: [
          'Khoảng cách từ đầu sóng 1 (100) tới đỉnh sóng 3 (108) = 8.',
          'Mục tiêu sóng 5: 105.6 + 0.618 × 8 ≈ 110.5.',
          'Giá đạt mục tiêu rồi đảo chiều: điểm chốt lời lệnh mua và chuẩn bị cho điều chỉnh A-B-C.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Fibonacci Cluster là gì?',
        options: ['Một mức Fibonacci duy nhất', 'Vùng hẹp nơi nhiều phép đo Fibonacci và cấu trúc khác nhau hội tụ', 'Đường trung bình động', 'Mức giá tròn'],
        answer: 1, explain: 'Càng nhiều phép đo độc lập hội tụ, vùng càng đáng tin.' },
      { level: 3, q: 'Sóng 4 thường kết thúc gần đáy sóng con nào của sóng 3?',
        options: ['Sóng ii', 'Sóng iv', 'Sóng i', 'Sóng v'],
        answer: 1, explain: 'Hướng dẫn: sóng 4 thường kết thúc gần vùng sóng iv của sóng 3.' },
      { level: 4, q: 'Sóng 1: 1.1000 → 1.1100. Sóng 3 đỉnh 1.1380. Sóng 4 đáy 1.1270. Mục tiêu sóng 5 = 0.618 × (đầu sóng 1 → đỉnh sóng 3)?',
        options: ['1.1370', '1.1505', '1.1650', '1.1380'],
        answer: 1, explain: '0.618 × 380 ≈ 235 pip → 1.1270 + 235 = 1.1505.' },
      { level: 4, q: 'Bốn phép đo cho sóng 4: 1.1250, 1.1245, 1.1255, 1.1248. Thêm một phép đo 1.1180. Vùng ưu tiên đặt lệnh mua?',
        options: ['1.1180', '1.1245 – 1.1255', '1.1300', 'Trung bình tất cả: 1.1236'],
        answer: 1, explain: 'Bốn phép đo hội tụ trong 10 pip; 1.1180 là phép đo đơn lẻ, ít trọng số.' },
      { level: 4, q: 'Sóng 3 dài gấp 2.8 lần sóng 1. Mục tiêu "sóng 5 = sóng 1" nằm dưới đỉnh sóng 3. Diễn giải hợp lý?',
        options: ['Sóng 5 chắc chắn sẽ cụt', 'Sóng 5 có thể cụt hoặc vượt nhẹ đỉnh 3; chốt phần lớn quanh đỉnh 3, không kỳ vọng mục tiêu xa', 'Sóng 5 sẽ mở rộng gấp 3 lần', 'Bỏ qua sóng 5'],
        answer: 1, explain: 'Sau sóng 3 mở rộng, sóng 5 thường ngắn. Mục tiêu thận trọng quanh đỉnh sóng 3.' }
    ])
  });

  /* ---------------- BÀI 8 ---------------- */
  E('l8', {
    theory: `
      <h2>Mở rộng: Quản lý lệnh theo cấu trúc sóng</h2>
      <div class="table-wrap"><table>
        <tr><th>Giai đoạn</th><th>Hành động với lệnh mua sóng 3</th></tr>
        <tr><td>Giá vượt đỉnh sóng 1</td><td>Dời SL về hòa vốn (sóng 3 đã xác nhận)</td></tr>
        <tr><td>Sóng 3 đạt 1.618 × sóng 1</td><td>Chốt 50%</td></tr>
        <tr><td>Sóng iv con hình thành</td><td>Dời SL lên ngay dưới đáy sóng iv con</td></tr>
        <tr><td>Sóng 3 đạt 2.618 hoặc có tín hiệu đảo chiều</td><td>Chốt tiếp hoặc giữ phần nhỏ cho sóng 5</td></tr>
        <tr><td>Giá phá đáy sóng iv con</td><td>Thoát toàn bộ: sóng 3 đã xong, sóng 4 bắt đầu</td></tr>
      </table></div>
      <div class="callout"><b class="c-title">Không giao dịch trong sóng 4</b><p>Sóng 4 thường đi ngang, phức tạp, nhiều tín hiệu giả. Trader Elliott giỏi thường đứng ngoài trong sóng 4 và chỉ quay lại khi sóng 4 có cấu trúc hoàn chỉnh.</p></div>
    `,
    practice: `
      <h2>Tình huống vận dụng: một lệnh sóng 3 từ đầu đến cuối</h2>
      <ol class="steps">
        <li>Sóng 1: 1.2500 → 1.2600. Sóng 2 kết thúc 1.2540 (61.8%), có Engulfing tăng.</li>
        <li>Mua 1.2550, SL 1.2490 (dưới đầu sóng 1 = mức vô hiệu). Rủi ro 60 pip.</li>
        <li>Giá vượt 1.2600 → dời SL về 1.2550.</li>
        <li>Mục tiêu 1.618 × sóng 1 từ đáy sóng 2: 1.2540 + 162 = 1.2702 → chốt 50% (+152 pip ≈ 2.5R trên nửa lệnh).</li>
        <li>Sóng iv con đáy 1.2690 → SL lên 1.2685. Giá lên 1.2780 rồi phá 1.2685 → thoát nửa còn lại (+135 pip ≈ 2.25R).</li>
        <li>Tổng: 0.5 × 2.53 + 0.5 × 2.25 ≈ <b>+2.4R</b>, và bạn đứng ngoài trong sóng 4.</li>
      </ol>
    `,
    examples: [
      {
        title: 'Quản lý lệnh sóng 3: hòa vốn, chốt một phần, thoát khi phá sóng iv',
        desc: 'Mỗi mốc cấu trúc sóng tương ứng một hành động quản lý lệnh.',
        chart: {
          seed: 1801, start: 100, height: 420, wick: 0.3,
          seq: [ { to: 103, n: 3, v: 0.3, mark: 'W1' }, { to: 101.2, n: 2, v: 0.3, mark: 'W2' }, { c: [101.2, 102.2, 101.0, 102.1], mark: 'EN' }, { to: 104, n: 2, v: 0.3, mark: 'BE' },
            { to: 106.2, n: 2, v: 0.3, mark: 'TP1' }, { to: 105.4, n: 2, v: 0.3, mark: 'iv' }, { to: 107.6, n: 2, v: 0.3, mark: 'W3' }, { to: 105, n: 3, v: 0.3, mark: 'OUT' }, { to: 105.8, n: 2, v: 0.3 } ],
          ann: [
            { type: 'line', x1: 'W1', x2: 'TP1', y: 'W1.h', color: 'gray', label: 'Đỉnh sóng 1', labelPos: 'left' },
            { type: 'point', at: 'BE.h', text: '① Hòa vốn', color: 'blue' },
            { type: 'point', at: 'TP1.h', text: '② Chốt 50%', color: 'green' },
            { type: 'line', x1: 'iv', x2: 'OUT+1', y: 'iv.l', color: 'orange', label: 'SL dưới sóng iv', labelPos: 'left', below: true },
            { type: 'box', x1: 'OUT', label: '③ Thoát', color: 'orange', below: true }
          ]
        },
        legend: [['green', 'Chốt lời'], ['orange', 'Trailing theo sóng iv']],
        steps: [
          'Mua sau Engulfing ở cuối sóng 2.',
          '① Giá vượt đỉnh sóng 1: sóng 3 xác nhận, dời SL về hòa vốn.',
          '② Đạt mục tiêu 1.618: chốt một nửa.',
          '③ Giá phá đáy sóng iv: sóng 3 kết thúc, thoát toàn bộ và đứng ngoài sóng 4.'
        ]
      },
      {
        title: 'Bán tại cuối sóng C của nhịp hồi trong xu hướng giảm',
        desc: 'Xu hướng giảm; nhịp hồi A-B-C chạm kháng cự và Fib 61.8%.',
        chart: {
          seed: 1802, start: 110, height: 400, wick: 0.3,
          seq: [ { to: 103, n: 6, v: 0.3, mark: 'L' }, { to: 105.6, n: 3, v: 0.3, mark: 'A' }, { to: 104.2, n: 2, v: 0.3, mark: 'B' }, { to: 107.4, n: 3, v: 0.3, mark: 'C' }, { c: [107.4, 107.6, 105.8, 106.0], mark: 'SIG' }, { to: 101, n: 5, v: 0.3 } ],
          ann: [
            { type: 'fib', from: '0.h', to: 'L.l', x1: 'L', x2: 'C', levels: [0.382, 0.5, 0.618] },
            { type: 'point', at: 'A.h', text: 'A', color: 'red' }, { type: 'point', at: 'B.l', text: 'B', color: 'red' }, { type: 'point', at: 'C.h', text: 'C', color: 'red' },
            { type: 'trade', x1: 'SIG+1', x2: 'end', entry: 105.8, sl: 108.0, tp: 101.4 }
          ]
        },
        legend: [['red', 'Điều chỉnh A-B-C']],
        steps: [
          'Xu hướng giảm từ 110 về 103; nhịp hồi có cấu trúc 3 sóng A-B-C.',
          'Sóng C chạm vùng 50% – 61.8% của nhịp giảm.',
          'Bearish Engulfing tại cuối C: bán, SL trên đỉnh C, TP dưới đáy cũ.'
        ]
      }
    ],
    exercises: TT_MIX([
      { level: 3, q: 'Khi cầm lệnh mua sóng 3, nên dời SL về hòa vốn lúc nào?',
        options: ['Ngay khi vào lệnh', 'Khi giá vượt đỉnh sóng 1, xác nhận sóng 3', 'Khi sóng 4 bắt đầu', 'Không bao giờ'],
        answer: 1, explain: 'Vượt đỉnh sóng 1 xác nhận số đếm; đó là mốc hợp lý để loại bỏ rủi ro.' },
      { level: 3, q: 'Tín hiệu nào cho biết sóng 3 đã kết thúc?',
        options: ['Giá phá đáy sóng iv con của sóng 3', 'Một nến đỏ nhỏ bất kỳ', 'Giá vượt đỉnh sóng 1', 'Sóng 2 kết thúc'],
        answer: 0, explain: 'Phá đáy sóng iv con nghĩa là sóng v con đã xong → sóng 3 xong.' },
      { level: 3, q: 'Vì sao trader Elliott thường đứng ngoài trong sóng 4?',
        options: ['Vì sóng 4 không bao giờ có lợi nhuận', 'Vì sóng 4 thường đi ngang, phức tạp, nhiều tín hiệu giả', 'Vì sàn đóng cửa', 'Vì sóng 4 luôn rất ngắn'],
        answer: 1, explain: 'Cấu trúc sóng 4 khó đoán, R:R thấp; chờ nó hoàn tất rồi giao dịch sóng 5.' },
      { level: 4, q: 'Mua 1.2550, SL 1.2490. Chốt 50% tại 1.2702, 50% thoát tại 1.2685. Tổng R?',
        options: ['+1.5R', '+2.4R', '+3.5R', '+5R'],
        answer: 1, explain: 'R = 60 pip. Nửa 1: 152/60 ≈ 2.53R; nửa 2: 135/60 = 2.25R. Trung bình ≈ 2.4R.' },
      { level: 4, q: 'Xu hướng giảm. Nhịp hồi lên 3 sóng chạm 61.8% và kháng cự, có Bearish Engulfing. Nhưng sóng C mới chỉ có 3 sóng con. Hành động hợp lý?',
        options: ['Bán đủ khối lượng ngay', 'Bán một phần nhỏ, SL trên mức 78.6%; thêm vị thế khi C có đủ 5 sóng hoặc khi giá phá đáy sóng B', 'Mua theo nhịp hồi', 'Bỏ qua hoàn toàn'],
        answer: 1, explain: 'Thiếu cấu trúc 5 sóng của C → có rủi ro C kéo dài. Chia vị thế và có mức xác nhận rõ ràng.' }
    ])
  });
})();
