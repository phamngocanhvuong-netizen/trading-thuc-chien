/* ==========================================================
   ICT – SMC  |  Bài mới: Inversion FVG & Balanced Price Range (BPR)
               (chèn sau bài 7)
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['ict-smc'] = window.TT_EXTRA['ict-smc'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const C = (seed, start, seq, ann, height) => ({ seed, start, height: height || 320, seq, ann });
  const Z = (x1, x2, y1, y2, label, color, labelPos, dash) => ({ type: 'zone', x1, x2, y1, y2, label, color: color || 'blue', labelPos: labelPos || 'right', dash });

  /* ---------- Chuỗi giá dùng lại ---------- */
  // Bullish FVG bị phá xuống → Bearish IFVG
  const IFVG_BEAR = [ { to: 102, n: 3 }, { c: [102, 102.4, 101.8, 102.2], mark: 'F1' }, { big: 2.6, mark: 'F2' }, { c: [104.8, 105.6, 103.4, 105.2], mark: 'F3' },
    { to: 106, n: 2, mark: 'TOP' }, { to: 104, n: 3 }, { big: -2.8, mark: 'BRK' }, { to: 100.6, n: 2, mark: 'LO' }, { to: 102.9, n: 3, mark: 'RT' } ];
  // Bearish FVG bị phá lên → Bullish IFVG
  const IFVG_BULL = [ { to: 104, n: 3 }, { c: [104, 104.2, 103.6, 103.8], mark: 'F1' }, { big: -2.6, mark: 'F2' }, { c: [101.2, 102.6, 100.4, 100.8], mark: 'F3' },
    { to: 100, n: 2, mark: 'LOW' }, { to: 101.8, n: 3 }, { big: 2.8, mark: 'BRK' }, { to: 105.4, n: 2 }, { to: 103.2, n: 3, mark: 'RT' } ];
  // Balanced Price Range: Bearish FVG chồng lên Bullish FVG
  const BPR = [ { to: 105, n: 2 }, { c: [105, 105.3, 104.6, 104.8], mark: 'A1' }, { big: -2.4, mark: 'A2' }, { c: [102.4, 103.6, 101.8, 102.0], mark: 'A3' },
    { to: 101.2, n: 2, mark: 'LOW' }, { to: 103.5, n: 2 }, { c: [103.5, 103.8, 103.2, 103.6], mark: 'B1' }, { big: 2.4, mark: 'B2' },
    { c: [105.9, 106.6, 104.4, 106.2], mark: 'B3' }, { to: 107, n: 2, mark: 'HI' }, { to: 104.2, n: 3, mark: 'RT' } ];
  // Quét đỉnh bằng nhau + IFVG: mô hình đảo chiều
  const SWEEP = [ { to: 104, n: 3, mark: 'H0' }, { to: 102, n: 3 }, { to: 103.95, n: 2, mark: 'H1' }, { to: 103, n: 2 },
    { c: [103, 103.3, 102.8, 103.2], mark: 'F1' }, { big: 1.6, mark: 'F2' }, { c: [104.8, 105.2, 103.8, 104.4], mark: 'F3' },
    { big: -2.2, mark: 'BRK' }, { to: 101.8, n: 1 }, { to: 103.5, n: 2, mark: 'RT' } ];

  X.lessons.push({
    id: 'l12',
    after: 'l7',
    level: 3,
    duration: '40 phút',
    title: 'Inversion FVG & Balanced Price Range (BPR)',
    summary: 'Khi một FVG bị phá, nó không biến mất mà đổi vai thành Inversion FVG. Khi hai FVG ngược chiều chồng lên nhau, phần giao là Balanced Price Range. Bài này dạy cách vẽ, đánh giá và giao dịch hai cấu trúc này.',
    goals: 'Nhận diện đúng IFVG và BPR, phân biệt IFVG hợp lệ với FVG chỉ bị chạm, kết hợp IFVG với quét thanh khoản thành mô hình đảo chiều, và đặt entry/SL/TP hợp lý.',
    theory: `
    <h2>1. Inversion FVG (IFVG)</h2>
    <p>Một Bullish FVG bình thường là vùng hỗ trợ. Nếu giá <b>đóng cửa bằng thân nến xuyên qua toàn bộ</b> FVG đó theo chiều giảm, vùng này đã thất bại trong vai trò hỗ trợ và <b>đổi vai thành kháng cự</b>: Bearish Inversion FVG. Ngược lại, Bearish FVG bị phá lên trở thành Bullish IFVG.</p>
    <div class="def">
      <div>Điều kiện hình thành</div><div>Thân nến đóng cửa vượt hẳn qua biên xa của FVG (không chỉ râu nến), lý tưởng là bằng một nến lực (displacement).</div>
      <div>Cách dùng</div><div>Chờ giá quay lại vùng IFVG và phản ứng theo hướng mới. Entry ở biên gần hoặc 50% của IFVG, SL ngoài biên xa.</div>
      <div>Mất hiệu lực</div><div>Giá đóng cửa ngược lại qua IFVG một lần nữa.</div>
    </div>

    <h2>2. IFVG kết hợp quét thanh khoản</h2>
    <p>Mô hình đảo chiều mạnh: giá quét thanh khoản (ví dụ Equal Highs) bằng một nhịp tăng tạo Bullish FVG, sau đó một nến giảm lực phá xuyên FVG vừa tạo. Bullish FVG trở thành Bearish IFVG ngay tại vùng vừa quét. Người mua phá vỡ bị kẹt, Smart Money đã lấy thanh khoản bên mua.</p>

    <h2>3. Balanced Price Range (BPR)</h2>
    <p>BPR hình thành khi giá đi qua một vùng hai lần theo hai hướng ngược nhau bằng nến lực, để lại một <b>Bearish FVG</b> và một <b>Bullish FVG</b> chồng lên nhau. <b>Phần giao nhau</b> của hai FVG là BPR. Vùng này đã được "cân bằng" hai lần, thường cho phản ứng rất mạnh khi giá quay lại.</p>
    <ul>
      <li>BPR theo hướng của FVG <b>hình thành sau cùng</b> (nhịp gần nhất cho biết ai đang thắng).</li>
      <li>BPR càng hẹp, phản ứng thường càng chính xác.</li>
      <li>BPR nằm trong vùng Discount (mua) hoặc Premium (bán) có chất lượng cao hơn.</li>
    </ul>

    <div class="table-wrap"><table>
      <tr><th>Cấu trúc</th><th>Hình thành</th><th>Vai trò</th></tr>
      <tr><td>Bullish FVG</td><td>Nhịp tăng lực</td><td>Hỗ trợ</td></tr>
      <tr><td>Bearish IFVG</td><td>Bullish FVG bị đóng cửa xuyên xuống</td><td>Kháng cự</td></tr>
      <tr><td>Bullish IFVG</td><td>Bearish FVG bị đóng cửa xuyên lên</td><td>Hỗ trợ</td></tr>
      <tr><td>BPR</td><td>Hai FVG ngược chiều chồng lên nhau</td><td>Theo hướng FVG sau cùng</td></tr>
    </table></div>

    <div class="callout warn"><b class="c-title">Sai lầm hay gặp</b> Gọi FVG chỉ bị râu nến chọc qua là IFVG. Chỉ thân nến đóng cửa xuyên qua biên xa mới tạo IFVG. Râu xuyên rồi đóng lại bên trong thường chỉ là FVG được lấp (mitigated).</div>

    <div class="summary-box"><b>Tóm tắt</b>: FVG bị phá thì đổi vai (IFVG). Hai FVG ngược chiều chồng nhau thì phần giao là BPR. Cả hai đều là POI mạnh khi nằm đúng bias và đúng vùng Premium/Discount.</div>
  `,
    practice: `
    <h2>Quy trình giao dịch IFVG sau quét thanh khoản</h2>
    <ol class="steps">
      <li>Xác định bias HTF và thanh khoản mục tiêu (EQH/EQL, PDH/PDL).</li>
      <li>Chờ giá quét thanh khoản bằng nhịp tạo FVG.</li>
      <li>Chờ nến lực đóng cửa xuyên FVG đó: IFVG hình thành.</li>
      <li>Đặt lệnh chờ tại biên gần của IFVG (hoặc 50%). SL ngoài đỉnh/đáy quét thanh khoản.</li>
      <li>TP tại thanh khoản đối diện gần nhất. Dời SL về hòa vốn khi đạt 1R.</li>
    </ol>
    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Thân nến (không phải râu) đóng xuyên qua biên xa của FVG.</li>
      <li>IFVG/BPR cùng chiều bias HTF.</li>
      <li>Vị trí đúng vùng Premium (bán) hoặc Discount (mua).</li>
      <li>Có thanh khoản bị quét trước đó.</li>
      <li>R:R tối thiểu 1:3.</li>
    </ul>
  `,
    examples: [
      {
        title: 'Giải phẫu Bearish Inversion FVG',
        desc: 'Hỗ trợ thất bại trở thành kháng cự.',
        chart: C(901, 100, [ ...IFVG_BEAR, { to: 97.5, n: 5 } ],
          [ Z('F1', 'BRK-1', 'F1.h', 'F3.l', 'Bullish FVG', 'blue', 'right'), Z('BRK', 'end', 'F1.h', 'F3.l', 'Bearish IFVG', 'red', 'right'),
            B('BRK', 'Đóng xuyên FVG', 'red', true), P('RT.h', 'Quay lại', 'red'), { type: 'trade', x1: 'RT+1', x2: 'end', entry: 102.8, sl: 103.7, tp: 98 } ], 400),
        legend: [['blue', 'Vai trò ban đầu: hỗ trợ'], ['red', 'Vai trò mới: kháng cự']],
        steps: [
          'Nhịp tăng lực để lại Bullish FVG từ 102.4 đến 103.4.',
          'Giá đi lên rồi quay đầu. Một nến giảm lực <b>đóng cửa dưới 102.4</b>, xuyên qua toàn bộ FVG.',
          'Bullish FVG thất bại, trở thành <b>Bearish IFVG</b>.',
          'Giá hồi lên chạm IFVG và bị đẩy xuống. Entry 102.8, SL 103.7, TP 98 (R:R ≈ 1:5).'
        ]
      },
      {
        title: 'Bullish Inversion FVG',
        desc: 'Kháng cự bị phá trở thành hỗ trợ.',
        chart: C(902, 106, [ ...IFVG_BULL, { to: 108, n: 5 } ],
          [ Z('F1', 'BRK-1', 'F3.h', 'F1.l', 'Bearish FVG', 'red', 'right'), Z('BRK', 'end', 'F3.h', 'F1.l', 'Bullish IFVG', 'green', 'right'),
            B('BRK', 'Đóng xuyên FVG', 'green'), P('RT.l', 'Quay lại', 'green', 'below'), { type: 'trade', x1: 'RT+1', x2: 'end', entry: 103.2, sl: 102.3, tp: 107.8 } ], 400),
        legend: [['red', 'Vai trò ban đầu: kháng cự'], ['green', 'Vai trò mới: hỗ trợ']],
        steps: [
          'Nhịp giảm lực để lại Bearish FVG từ 102.6 đến 103.6.',
          'Giá tạo đáy rồi tăng. Nến tăng lực <b>đóng cửa trên 103.6</b>, xuyên qua toàn bộ FVG.',
          'Bearish FVG trở thành <b>Bullish IFVG</b>.',
          'Giá điều chỉnh về IFVG và bật lên. Entry 103.2, SL 102.3, TP 107.8.'
        ]
      },
      {
        title: 'Giải phẫu Balanced Price Range',
        desc: 'Phần giao của hai FVG ngược chiều.',
        chart: C(903, 106, [ ...BPR, { to: 109.5, n: 5 } ],
          [ Z('A1', 'end', 'A3.h', 'A1.l', 'Bearish FVG', 'red', 'left', true), Z('B1', 'end', 'B1.h', 'B3.l', 'Bullish FVG', 'green', 'left', true),
            Z('B3', 'end', 'B1.h', 'B3.l', 'BPR', 'purple', 'right'), P('RT.l', 'Chạm BPR', 'purple', 'below') ], 420),
        legend: [['red', 'Bearish FVG (nhịp giảm)'], ['green', 'Bullish FVG (nhịp tăng)'], ['purple', 'Phần giao: BPR']],
        steps: [
          'Nhịp giảm lực để lại Bearish FVG 103.6 – 104.6.',
          'Giá tạo đáy, rồi nhịp tăng lực quay lại qua cùng vùng giá, để lại Bullish FVG 103.8 – 104.4.',
          'Phần giao của hai FVG là <b>103.8 – 104.4</b>: Balanced Price Range.',
          'FVG sau cùng là Bullish nên BPR mang vai trò hỗ trợ. Giá quay về BPR và tăng mạnh.'
        ]
      },
      {
        title: 'Giao dịch BPR trong vùng Discount',
        desc: 'Entry, SL và TP khi giá quay lại BPR.',
        chart: C(904, 106, [ ...BPR, { to: 109.5, n: 5 } ],
          [ Z('B3', 'end', 'B1.h', 'B3.l', 'BPR', 'purple', 'left'), { type: 'line', x1: 'LOW', x2: 'end', y: 104.1, color: 'gray', label: 'EQ của nhịp', labelPos: 'left', dash: true },
            { type: 'trade', x1: 'RT+1', x2: 'end', entry: 104.4, sl: 103.5, tp: 109 } ], 420),
        legend: [['purple', 'BPR'], ['gray', 'Equilibrium']],
        steps: [
          'Nhịp tăng từ đáy 101.2 lên 107: EQ (50%) quanh 104.1. BPR 103.8 – 104.4 nằm ngay quanh EQ, sát vùng Discount.',
          'Đặt lệnh mua chờ tại biên trên BPR 104.4.',
          'SL 103.5, dưới biên dưới của cả hai FVG.',
          'TP 109 (thanh khoản trên đỉnh mới). R:R ≈ 1:5.'
        ]
      },
      {
        title: 'Quét Equal Highs + IFVG: mô hình đảo chiều',
        desc: 'FVG vừa tạo để quét thanh khoản bị phá ngay lập tức.',
        chart: C(905, 100, [ ...SWEEP, { to: 99, n: 5 } ],
          [ { type: 'line', x1: 'H0', x2: 'F3', y: 104.0, color: 'orange', label: 'EQH (BSL)', labelPos: 'left' }, P('F2.h', 'Quét BSL', 'orange'),
            Z('BRK', 'end', 'F1.h', 'F3.l', 'Bearish IFVG', 'red', 'right'), { type: 'trade', x1: 'RT+1', x2: 'end', entry: 103.3, sl: 105.4, tp: 99.4 } ], 400),
        legend: [['orange', 'Thanh khoản bên mua'], ['red', 'IFVG']],
        steps: [
          'Hai đỉnh bằng nhau quanh 104: thanh khoản bên mua (BSL).',
          'Nhịp tăng lực quét qua 104, để lại Bullish FVG 103.3 – 103.8.',
          'Ngay sau đó, nến giảm lực đóng cửa dưới 103.3: FVG bị phá, thành Bearish IFVG. Người mua phá vỡ bị kẹt.',
          'Giá hồi vào IFVG: entry 103.3, SL 105.4 trên đỉnh quét, TP 99.4 (R:R ≈ 1:1.9 tới đáy gần, xa hơn nếu giữ).'
        ],
        note: '<p>R:R của mô hình này phụ thuộc vào thanh khoản đối diện. Nếu đáy gần quá sát, hãy chờ entry tốt hơn ở 50% IFVG hoặc bỏ qua.</p>'
      }
    ],
    exercises: [
      { level: 1, q: 'Inversion FVG hình thành khi nào?',
        options: ['Khi râu nến chạm vào FVG', 'Khi thân nến đóng cửa xuyên qua toàn bộ FVG theo chiều ngược lại', 'Khi FVG được tạo ra', 'Khi giá đi ngang trong FVG'], answer: 1,
        explain: 'Chỉ thân nến đóng cửa xuyên qua biên xa mới chứng tỏ FVG đã thất bại và đổi vai.' },
      { level: 1, q: 'Bullish FVG bị phá xuống trở thành gì?',
        options: ['Bullish IFVG (hỗ trợ)', 'Bearish IFVG (kháng cự)', 'BPR', 'Order Block'], answer: 1,
        explain: 'Hỗ trợ thất bại đổi vai thành kháng cự: Bearish Inversion FVG.' },
      { level: 1, q: 'Balanced Price Range (BPR) là gì?',
        options: ['Vùng giữa đỉnh và đáy ngày', 'Phần giao nhau của một Bearish FVG và một Bullish FVG', 'Vùng có volume cao nhất', 'Mức 50% của nhịp sóng'], answer: 1,
        explain: 'Giá đi qua vùng đó hai lần theo hai hướng bằng nến lực, để lại hai FVG chồng nhau.' },
      { level: 1, q: 'Vùng đỏ trên biểu đồ là gì?',
        chart: C(911, 100, IFVG_BEAR, [ Z('BRK', 'end', 'F1.h', 'F3.l', '?', 'red', 'right'), B('BRK', 'Nến phá', 'navy', true) ]),
        options: ['Bullish FVG còn hiệu lực', 'Bearish IFVG: Bullish FVG cũ đã bị thân nến đóng cửa xuyên xuống', 'BPR', 'Order Block tăng'], answer: 1,
        explain: 'Vùng này vốn là Bullish FVG. Nến phá đóng cửa dưới biên dưới, nên vùng đổi vai thành kháng cự.' },
      { level: 2, q: 'Giá quay lại chạm vùng IFVG tại X. Hướng giao dịch hợp lý?',
        chart: C(912, 100, IFVG_BEAR, [ Z('BRK', 'end', 'F1.h', 'F3.l', 'Bearish IFVG', 'red', 'right'), P('RT.h', 'X', 'navy') ]),
        options: ['Mua vì đây là FVG tăng', 'Bán: IFVG giờ là kháng cự', 'Đứng ngoài vì FVG đã hỏng', 'Mua khi giá chạm biên dưới'], answer: 1,
        explain: 'Sau khi bị phá, vùng FVG đổi vai. Phản ứng giảm tại IFVG là điểm bán.' },
      { level: 2, q: 'Nến X có râu xuyên xuống dưới Bullish FVG nhưng thân đóng cửa lại bên trong FVG. Có tạo IFVG không?',
        chart: C(913, 100, IFVG_BEAR.slice(0, 6).concat([ { c: [104, 104.1, 101.9, 103.0], mark: 'X' }, { to: 106, n: 3 } ]),
          [ Z('F1', 'end', 'F1.h', 'F3.l', 'Bullish FVG', 'blue', 'right'), B('X', 'X', 'navy', true) ]),
        options: ['Có, IFVG chắc chắn', 'Không: chỉ là râu xuyên, FVG được lấp (mitigated) và vẫn giữ vai trò hỗ trợ', 'Có, và là BPR', 'Không có ý nghĩa'], answer: 1,
        explain: 'Râu xuyên rồi đóng lại bên trong là hành vi lấp FVG bình thường. Không có thân nến đóng xuyên nên không có IFVG.' },
      { level: 2, q: 'Vùng tím (BPR) đóng vai trò gì khi giá quay lại?',
        chart: C(914, 106, BPR, [ Z('A1', 'end', 'A3.h', 'A1.l', 'Bear FVG', 'red', 'left', true), Z('B1', 'end', 'B1.h', 'B3.l', 'Bull FVG', 'green', 'left', true), Z('B3', 'end', 'B1.h', 'B3.l', 'BPR', 'purple', 'right') ]),
        options: ['Kháng cự, vì Bearish FVG hình thành trước', 'Hỗ trợ, vì FVG hình thành sau cùng là Bullish', 'Không có vai trò', 'Vừa hỗ trợ vừa kháng cự cùng lúc'], answer: 1,
        explain: 'BPR mang hướng của FVG gần nhất. Nhịp tăng lực sau cùng cho thấy bên mua đang thắng.' },
      { level: 2, q: 'Bearish FVG từ 102.6 đến 103.6. Nến tăng đóng cửa tại 104.6. Vùng 102.6 – 103.6 giờ là gì?',
        chart: C(915, 106, IFVG_BULL.slice(0, 8), [ Z('F1', 'end', 'F3.h', 'F1.l', 'Bearish FVG cũ', 'red', 'right'), B('BRK', 'Đóng 104.6', 'navy') ]),
        options: ['Vẫn là kháng cự', 'Bullish IFVG: hỗ trợ khi giá quay lại', 'BPR', 'Không còn ý nghĩa'], answer: 1,
        explain: 'Thân nến đóng cửa trên biên trên 103.6: kháng cự đã bị phá và đổi vai thành hỗ trợ.' },
      { level: 2, q: 'Bearish FVG 103.6 – 104.6 và Bullish FVG 103.8 – 104.4. BPR nằm ở đâu?',
        options: ['103.6 – 104.6', '103.8 – 104.4', '103.6 – 103.8', '104.4 – 104.6'], answer: 1,
        explain: 'BPR là phần giao: từ max(103.6, 103.8) = 103.8 đến min(104.6, 104.4) = 104.4.' },
      { level: 2, q: 'Tại X, giá vừa làm gì và vùng nào sẽ thành POI bán?',
        chart: C(916, 100, SWEEP.slice(0, 7), [ { type: 'line', x1: 'H0', x2: 'end', y: 104.0, color: 'orange', label: 'EQH', labelPos: 'left' }, P('F2.h', 'X', 'navy') ]),
        options: ['Phá vỡ thật, mua theo', 'Quét thanh khoản EQH; nếu FVG vừa tạo bị phá xuống, nó thành Bearish IFVG để bán', 'Tạo BPR', 'Không có gì xảy ra'], answer: 1,
        explain: 'Nhịp tăng vượt EQH là quét BSL. Chờ xác nhận bằng nến giảm lực đóng xuyên FVG vừa tạo.' },
      { level: 3, q: 'Lệnh bán tại Bearish IFVG: Entry 102.8, SL 103.7, TP 98. R:R xấp xỉ?',
        options: ['1:3', '1:4', '1:5.3', '1:7'], answer: 2,
        explain: 'Rủi ro 0.9, lợi nhuận 4.8. 4.8 / 0.9 ≈ 5.3.' },
      { level: 3, q: 'Điểm vào lệnh MUA hợp lý nhất trên biểu đồ là điểm nào?',
        chart: C(917, 106, [ ...BPR, { to: 109, n: 4 } ], [ P('LOW.l', 'A', 'navy', 'below'), P('B2.h', 'B', 'navy'), P('HI.h', 'C', 'navy'), P('RT.l', 'D', 'navy', 'below') ]),
        options: ['A: đáy thấp nhất', 'B: nến tăng lực', 'C: đỉnh mới', 'D: khi giá quay lại BPR'], answer: 3,
        explain: 'A là bắt đáy chưa xác nhận. B, C là mua đuổi. D là POI BPR sau khi nhịp tăng lực đã xác nhận hướng.' },
      { level: 3, q: 'SL hợp lý cho lệnh bán ở mô hình quét EQH + IFVG là ở đâu?',
        chart: C(918, 100, SWEEP, [ Z('BRK', 'end', 'F1.h', 'F3.l', 'IFVG', 'red', 'right'), P('F2.h', 'A', 'navy'), P('F3.l', 'B', 'navy', 'below'), P('H1.h', 'C', 'navy'), P('BRK.l', 'D', 'navy', 'below') ]),
        options: ['A: trên đỉnh quét thanh khoản', 'B: ngay trên biên dưới IFVG', 'C: đỉnh EQH cũ', 'D: đáy nến phá'], answer: 0,
        explain: 'Nếu giá vượt lại đỉnh vừa quét, kịch bản đảo chiều sai. B và C quá sát, dễ bị quét. D nằm dưới entry nên không phải SL lệnh bán.' },
      { level: 3, q: 'Một Bearish IFVG đã hình thành, giá quay lại và đóng cửa xuyên lên trên toàn bộ vùng bằng nến lực. Kết luận?',
        options: ['IFVG vẫn còn hiệu lực, bán thêm', 'IFVG mất hiệu lực: bên mua đã lấy lại vùng, hủy ý tưởng bán', 'Đây là BPR', 'Không có ý nghĩa'], answer: 1,
        explain: 'IFVG mất hiệu lực khi bị đóng cửa ngược lại qua vùng. Không cố giữ lệnh theo vùng đã hỏng.' },
      { level: 3, q: 'Bias H4 tăng. Trên M15 có Bearish IFVG nằm trong vùng Discount, ngay trên một Bullish OB H4. Nên làm gì?',
        options: ['Bán mạnh theo IFVG', 'Thận trọng: IFVG ngược bias và nằm sát POI mua HTF, ưu tiên chờ tín hiệu mua tại OB H4', 'Mua ngay không cần xác nhận', 'Bỏ qua bias H4'], answer: 1,
        explain: 'Cấu trúc ngược bias ở vùng Discount sát POI HTF có xác suất thấp. Bias HTF và vị trí Premium/Discount được ưu tiên.' }
    ]
  });
})();
