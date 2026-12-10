/* ==========================================================
   ICT – SMC  |  Bài mới: Inducement (IDM) & cấu trúc nội bộ – ngoại vi
               (chèn sau bài 4)
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['ict-smc'] = window.TT_EXTRA['ict-smc'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const C = (seed, start, seq, ann, height) => ({ seed, start, height: height || 320, seq, ann });
  const L = (x1, x2, y, label, color, labelPos, below) => ({ type: 'line', x1, x2, y, label, color: color || 'navy', labelPos: labelPos || 'right', below });
  const Z = (x1, x2, y1, y2, label, color, labelPos) => ({ type: 'zone', x1, x2, y1, y2, label, color: color || 'blue', labelPos: labelPos || 'right' });

  /* ---------- Chuỗi giá dùng lại ---------- */
  // Xu hướng tăng: OB → BOS → IDM → quét IDM → chạm OB
  const IDM_UP = [ { to: 101.2, n: 3 }, { c: [101.2, 101.4, 100.5, 100.7], mark: 'OB' }, { big: 3.6, mark: 'D1' }, { to: 106.2, n: 3, mark: 'H1' },
    { c: [106.2, 106.3, 105.1, 105.3], mark: 'I1' }, { to: 107.4, n: 2, mark: 'H2' }, { to: 105.6, n: 2 }, { c: [105.6, 105.7, 104.6, 104.8], mark: 'SW' },
    { to: 101.8, n: 3 }, { c: [101.8, 101.9, 100.9, 101.6], mark: 'TAP' } ];
  // Xu hướng giảm: OB → BOS → IDM → quét IDM → chạm OB
  const IDM_DN = [ { to: 108.8, n: 3 }, { c: [108.8, 109.5, 108.6, 109.3], mark: 'OB' }, { big: -3.6, mark: 'D1' }, { to: 103.8, n: 3, mark: 'L1' },
    { c: [103.8, 104.9, 103.7, 104.7], mark: 'I1' }, { to: 102.6, n: 2, mark: 'L2' }, { to: 104.4, n: 2 }, { c: [104.4, 105.4, 104.3, 105.2], mark: 'SW' },
    { to: 108.2, n: 3 }, { c: [108.2, 109.1, 108.1, 108.4], mark: 'TAP' } ];
  // POI lộ sớm: chạm OB gần (chưa quét IDM) → thủng → về OB xa (extreme)
  const TRAP = [ { to: 100.6, n: 3 }, { c: [100.6, 100.8, 99.8, 100.0], mark: 'XOB' }, { big: 2.6, mark: 'D0' }, { to: 103.4, n: 2 },
    { c: [103.4, 103.5, 102.8, 103.0], mark: 'NOB' }, { big: 2.4, mark: 'D1' }, { to: 107, n: 3, mark: 'H1' }, { to: 104.6, n: 3 },
    { c: [104.6, 104.8, 103.0, 104.0], mark: 'T1' }, { to: 102.6, n: 3 }, { c: [102.6, 102.7, 100.2, 100.6], mark: 'T2' } ];
  // Cấu trúc nội bộ trong một nhịp giảm của xu hướng tăng
  const INTERNAL = [ { to: 104, n: 4, mark: 'EL' }, { to: 110, n: 6, mark: 'EH' }, { to: 108.6, n: 2, mark: 'il1' }, { to: 109.4, n: 2, mark: 'ih1' },
    { to: 107.6, n: 2, mark: 'il2' }, { to: 108.4, n: 2, mark: 'ih2' }, { to: 106.2, n: 3, mark: 'il3' } ];

  X.lessons.push({
    id: 'l11',
    after: 'l4',
    level: 2,
    duration: '40 phút',
    title: 'Inducement (IDM) & cấu trúc nội bộ – ngoại vi',
    summary: 'Phân biệt cấu trúc ngoại vi (swing lớn) với cấu trúc nội bộ (swing nhỏ bên trong một nhịp), hiểu vì sao giá thường quét một "mồi nhử" thanh khoản (IDM) trước khi chạm vùng POI thật.',
    goals: 'Xác định đúng điểm IDM trong một nhịp sóng, nhận biết POI "lộ sớm" dễ bị phá, chọn POI có xác suất cao (sau khi IDM bị quét), và không nhầm BOS nội bộ với BOS ngoại vi.',
    theory: `
    <h2>1. Cấu trúc ngoại vi và cấu trúc nội bộ</h2>
    <div class="def">
      <div>Cấu trúc ngoại vi (External)</div><div>Các đỉnh/đáy swing lớn tạo nên xu hướng chính. BOS và CHoCH <b>ngoại vi</b> mới xác nhận xu hướng thay đổi hay tiếp diễn.</div>
      <div>Cấu trúc nội bộ (Internal)</div><div>Các đỉnh/đáy nhỏ <b>bên trong</b> một nhịp sóng ngoại vi. Một CHoCH nội bộ chỉ cho biết nhịp điều chỉnh có thể đã kết thúc, chưa phải xu hướng đổi chiều.</div>
    </div>
    <p>Sai lầm phổ biến là xem mọi lần phá đỉnh/đáy nhỏ là "đảo chiều". Hãy luôn hỏi: đỉnh/đáy vừa bị phá là của cấu trúc nào?</p>

    <h2>2. Inducement (IDM) là gì?</h2>
    <p><b>Inducement</b> là thanh khoản "mồi" nằm gần giá hiện tại, thường là <b>đáy điều chỉnh nhỏ đầu tiên</b> sau một BOS tăng (hoặc đỉnh hồi nhỏ đầu tiên sau BOS giảm). Nhiều trader đặt lệnh mua tại đây và SL ngay dưới. Smart Money quét lượng SL đó (lấy thanh khoản) trước khi đưa giá vào POI thật bên dưới.</p>
    <ol class="steps">
      <li>Giá tạo BOS tăng: phá đỉnh swing trước.</li>
      <li>Nhịp điều chỉnh nhỏ đầu tiên tạo đáy nội bộ: đây là <b>IDM</b>.</li>
      <li>Giá tăng tiếp một chút, rồi điều chỉnh sâu, <b>quét IDM</b>.</li>
      <li>Giá tiếp tục đi vào POI (OB/FVG) nằm dưới IDM, phản ứng mạnh, rồi tăng.</li>
    </ol>

    <h2>3. POI "lộ sớm" và POI "cực trị"</h2>
    <p>POI nằm <b>trên</b> IDM (chưa có thanh khoản nào bị quét trước khi chạm) thường là bẫy: giá phản ứng yếu rồi xuyên qua. POI <b>dưới</b> IDM, đặc biệt là POI xa nhất ở gốc của nhịp tăng (<b>extreme POI</b>), có xác suất giữ giá cao hơn.</p>

    <div class="table-wrap"><table>
      <tr><th>Tiêu chí</th><th>POI lộ sớm</th><th>POI sau IDM</th></tr>
      <tr><td>Thanh khoản bị quét trước khi chạm</td><td>Không</td><td>Có (IDM)</td></tr>
      <tr><td>Vị trí</td><td>Giữa nhịp, thường ở vùng Premium</td><td>Gốc nhịp, thường ở vùng Discount</td></tr>
      <tr><td>Phản ứng thường thấy</td><td>Yếu, dễ bị xuyên</td><td>Mạnh, có displacement</td></tr>
    </table></div>

    <div class="callout warn"><b class="c-title">Lưu ý</b> IDM không phải luật bất biến. Trong xu hướng rất mạnh, giá có thể không quay về POI sau IDM. Khi đó, bỏ lỡ lệnh tốt hơn mua đuổi.</div>

    <div class="summary-box"><b>Tóm tắt</b>: Cấu trúc ngoại vi quyết định xu hướng. Cấu trúc nội bộ cho điểm vào. Chờ IDM bị quét rồi mới tin POI bên dưới.</div>
  `,
    practice: `
    <h2>Quy trình giao dịch IDM – POI</h2>
    <ol class="steps">
      <li>Trên HTF, xác định xu hướng bằng <b>cấu trúc ngoại vi</b>.</li>
      <li>Sau BOS ngoại vi, đánh dấu <b>IDM</b>: đáy (hoặc đỉnh) điều chỉnh nội bộ đầu tiên.</li>
      <li>Đánh dấu POI <b>dưới</b> IDM (với xu hướng tăng): OB hoặc FVG gây ra BOS, ưu tiên vùng Discount.</li>
      <li>Chờ giá <b>quét IDM</b> rồi đi vào POI. Xuống LTF tìm CHoCH/MSS xác nhận.</li>
      <li>Entry tại POI hoặc FVG của LTF sau MSS. SL dưới POI. TP đỉnh ngoại vi gần nhất (thanh khoản bên mua).</li>
    </ol>
    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Xác định đúng đỉnh/đáy ngoại vi, không nhầm với nội bộ.</li>
      <li>IDM đã bị quét trước khi giá chạm POI.</li>
      <li>POI nằm trong vùng Discount (mua) hoặc Premium (bán).</li>
      <li>Có MSS trên LTF tại POI.</li>
      <li>R:R tối thiểu 1:3 tới đỉnh/đáy ngoại vi.</li>
    </ul>
  `,
    examples: [
      {
        title: 'IDM trong xu hướng tăng: quét mồi rồi chạm Order Block',
        desc: 'Thanh khoản gần bị lấy trước, POI thật ở bên dưới.',
        chart: C(801, 100, [ ...IDM_UP, { to: 105, n: 3 }, { to: 109, n: 3 } ],
          [ Z('OB', 'TAP+2', 100.5, 101.4, 'Bullish OB (POI)', 'green'), L('I1', 'SW', 105.1, 'IDM', 'orange', 'left', true),
            P('SW.l', 'Quét IDM', 'orange', 'below'), P('TAP.l', 'Chạm POI', 'green', 'below'),
            { type: 'trade', x1: 'TAP+1', x2: 'end', entry: 101.6, sl: 100.3, tp: 107.4 } ], 400),
        legend: [['green', 'POI thật'], ['orange', 'Inducement']],
        steps: [
          'Nến tăng mạnh từ Order Block tạo BOS, phá đỉnh cũ.',
          'Nhịp điều chỉnh nhỏ đầu tiên tạo đáy 105.1: đây là <b>IDM</b>. Nhiều người mua ở đây với SL ngay dưới.',
          'Giá tăng lên 107.4 rồi điều chỉnh, quét IDM, lấy thanh khoản SL bên dưới.',
          'Giá đi tiếp vào Order Block gốc, phản ứng mạnh. Entry 101.6, SL 100.3, TP đỉnh 107.4 (R:R ≈ 1:4.5).'
        ]
      },
      {
        title: 'POI lộ sớm bị xuyên, POI cực trị giữ giá',
        desc: 'Không phải Order Block nào cũng đáng tin.',
        chart: C(802, 99, [ ...TRAP, { to: 103, n: 3 }, { to: 107, n: 3 } ],
          [ Z('NOB', 'T1', 102.8, 103.5, 'OB lộ sớm', 'orange'), Z('XOB', 'end', 99.8, 100.8, 'OB cực trị', 'green'),
            P('T1.l', 'Phản ứng yếu', 'orange', 'below'), P('T2.l', 'Giữ giá', 'green', 'below') ], 400),
        legend: [['orange', 'POI chưa có IDM bị quét'], ['green', 'POI ở gốc nhịp tăng']],
        steps: [
          'Nhịp tăng có hai Order Block: một ở giữa nhịp (gần), một ở gốc (xa).',
          'Giá điều chỉnh chạm OB gần trước, <b>chưa quét thanh khoản nào</b>. Phản ứng yếu.',
          'Giá xuyên qua OB gần, quét luôn lượng SL của người mua ở đó (chính OB gần trở thành IDM).',
          'Giá đi vào OB cực trị ở gốc nhịp và tăng mạnh.'
        ],
        note: '<p>Người mua ở OB gần trở thành thanh khoản cho Smart Money. Hãy tự hỏi: "Trước khi chạm POI này, đã có thanh khoản nào bị quét chưa?"</p>'
      },
      {
        title: 'Cấu trúc nội bộ: CHoCH nhỏ không phải đảo chiều',
        desc: 'Trong nhịp điều chỉnh của xu hướng tăng, các đáy nội bộ bị phá liên tục.',
        chart: C(803, 100, [ ...INTERNAL, { to: 107.2, n: 2 }, { to: 104.6, n: 3, mark: 'PB' }, { to: 111, n: 6 } ],
          [ L('EL', 'end', 104, 'Đáy ngoại vi', 'green', 'left', true), L('EH', 'end', 110, 'Đỉnh ngoại vi', 'red', 'left'),
            P('il2.l', 'BOS nội bộ', 'gray', 'below'), P('il3.l', 'BOS nội bộ', 'gray', 'below'), P('PB.l', 'Giữ đáy ngoại vi', 'green', 'below') ], 400),
        legend: [['green', 'Cấu trúc ngoại vi tăng còn nguyên'], ['gray', 'Cấu trúc nội bộ giảm']],
        steps: [
          'Cấu trúc ngoại vi: đáy 104, đỉnh 110. Xu hướng tăng.',
          'Trong nhịp điều chỉnh, giá tạo các đáy nội bộ thấp dần: các BOS <b>nội bộ</b> giảm.',
          'Nhưng đáy ngoại vi 104 chưa bị phá: xu hướng tăng ngoại vi vẫn còn.',
          'Giá giữ trên 104 và tăng vượt đỉnh 110. Ai bán theo BOS nội bộ đã bán đúng đáy nhịp điều chỉnh.'
        ]
      },
      {
        title: 'IDM trong xu hướng giảm: quét đỉnh hồi rồi chạm OB',
        desc: 'Đối xứng với xu hướng tăng.',
        chart: C(804, 108, [ ...IDM_DN, { to: 104.5, n: 3 }, { to: 101, n: 3 } ],
          [ Z('OB', 'TAP+2', 108.6, 109.5, 'Bearish OB (POI)', 'red'), L('I1', 'SW', 104.9, 'IDM', 'orange', 'left'),
            P('SW.h', 'Quét IDM', 'orange'), P('TAP.h', 'Chạm POI', 'red'), { type: 'trade', x1: 'TAP+1', x2: 'end', entry: 108.4, sl: 109.7, tp: 102.6 } ], 400),
        legend: [['red', 'POI bán'], ['orange', 'Inducement']],
        steps: [
          'Nến giảm mạnh từ Bearish OB tạo BOS giảm.',
          'Nhịp hồi nhỏ đầu tiên tạo đỉnh 104.9: IDM. Người bán sớm đặt SL ngay trên.',
          'Giá giảm thêm rồi hồi lên quét IDM.',
          'Giá đi tiếp vào Bearish OB và đảo chiều. Entry 108.4, SL 109.7, TP đáy 102.6 (R:R ≈ 1:4.5).'
        ]
      },
      {
        title: 'Kế hoạch hoàn chỉnh: bias HTF + IDM + MSS trên LTF',
        desc: 'Ghép các mảnh thành một lệnh có nhiều xác nhận.',
        chart: C(805, 100, [ ...IDM_UP.slice(0, 9), { c: [101.8, 101.9, 100.8, 101.0], mark: 'TAP' }, { to: 101.6, n: 1 }, { to: 101.2, n: 1, mark: 'HL' },
          { big: 1.6, mark: 'MSS' }, { to: 102.4, n: 2 }, { to: 107.6, n: 5 } ],
          [ Z('OB', 'end', 100.5, 101.4, 'POI H1', 'green'), L('I1', 'SW', 105.1, 'IDM', 'orange', 'left', true), P('SW.l', 'Quét IDM', 'orange', 'below'),
            L('TAP+1', 'MSS+1', 101.7, 'MSS', 'navy', 'right'), { type: 'trade', x1: 'MSS+1', x2: 'end', entry: 102.2, sl: 100.6, tp: 107.4 } ], 400),
        legend: [['green', 'POI khung lớn'], ['orange', 'IDM'], ['navy', 'Xác nhận LTF']],
        steps: [
          '<b>H4</b>: xu hướng tăng, BOS ngoại vi vừa xảy ra.',
          '<b>H1</b>: đánh dấu IDM và Order Block gốc dưới IDM.',
          'Giá quét IDM rồi chạm OB. <b>M5</b>: xuất hiện MSS tăng (phá đỉnh nhỏ gần nhất bằng nến lực).',
          'Entry ở nhịp hồi sau MSS, SL dưới đáy OB, TP đỉnh ngoại vi 107.4.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Inducement (IDM) thường là điểm nào trong xu hướng tăng?',
        options: ['Đỉnh cao nhất của xu hướng', 'Đáy điều chỉnh nội bộ đầu tiên sau một BOS tăng', 'Đáy thấp nhất của cả biểu đồ', 'Mức giá mở cửa ngày'], answer: 1,
        explain: 'IDM là thanh khoản "mồi" gần giá: đáy nhỏ đầu tiên sau BOS, nơi nhiều người đặt SL.' },
      { level: 1, q: 'Cấu trúc nội bộ (internal) khác cấu trúc ngoại vi (external) ở điểm nào?',
        options: ['Nội bộ là các swing nhỏ bên trong một nhịp ngoại vi; ngoại vi là các swing lớn quyết định xu hướng', 'Hai khái niệm giống nhau', 'Nội bộ chỉ có trên khung D1', 'Ngoại vi chỉ dùng cho Forex'], answer: 0,
        explain: 'Phá vỡ nội bộ chỉ cho tín hiệu về nhịp hiện tại. Xu hướng chỉ đổi khi cấu trúc ngoại vi bị phá.' },
      { level: 1, q: 'Đường được đánh dấu "?" là gì?',
        chart: C(811, 100, IDM_UP.slice(0, 6), [ L('I1', 'end', 105.1, '?', 'navy', 'left', true) ]),
        options: ['Đỉnh ngoại vi', 'IDM: đáy điều chỉnh nội bộ đầu tiên sau BOS', 'Order Block', 'Equilibrium'], answer: 1,
        explain: 'Sau nến lực tạo BOS, nhịp điều chỉnh nhỏ đầu tiên tạo đáy nội bộ: đó là IDM.' },
      { level: 1, q: 'Tại X, giá vừa làm gì?',
        chart: C(812, 100, IDM_UP.slice(0, 8), [ L('I1', 'end', 105.1, 'IDM', 'orange', 'left', true), P('SW.l', 'X', 'navy', 'below') ]),
        options: ['Phá cấu trúc ngoại vi, xu hướng đảo chiều giảm', 'Quét IDM: lấy thanh khoản SL bên dưới đáy nội bộ', 'Tạo đỉnh mới', 'Chạm Order Block'], answer: 1,
        explain: 'Giá xuyên xuống dưới đáy IDM, kích hoạt lượng SL của người mua sớm.' },
      { level: 2, q: 'Hai Order Block A (giữa nhịp) và B (gốc nhịp). IDM chưa bị quét. Giá đang điều chỉnh về A. Đánh giá?',
        chart: C(813, 99, TRAP.slice(0, 8), [ Z('NOB', 'end', 102.8, 103.5, 'A', 'navy'), Z('XOB', 'end', 99.8, 100.8, 'B', 'navy') ]),
        options: ['A là POI chắc chắn nhất', 'A là POI lộ sớm, dễ bị xuyên; B dưới thanh khoản có xác suất cao hơn', 'Cả hai đều không có giá trị', 'Nên bán tại A'], answer: 1,
        explain: 'Chưa có thanh khoản nào bị quét trước A. Người mua ở A thường trở thành IDM cho giá về B.' },
      { level: 2, q: 'Trong nhịp điều chỉnh của xu hướng tăng, giá phá đáy nội bộ X nhưng đáy ngoại vi vẫn còn. Kết luận?',
        chart: C(814, 100, INTERNAL, [ L('EL', 'end', 104, 'Đáy ngoại vi', 'green', 'left', true), P('il2.l', 'X', 'navy', 'below') ]),
        options: ['Xu hướng đã đảo chiều giảm, bán mạnh', 'Chỉ là BOS nội bộ của nhịp điều chỉnh; xu hướng ngoại vi vẫn tăng', 'Đây là IDM tăng', 'Đây là Order Block'], answer: 1,
        explain: 'Xu hướng chỉ đổi khi đáy ngoại vi 104 bị phá bằng thân nến. Các BOS nội bộ là hành vi bình thường của nhịp điều chỉnh.' },
      { level: 2, q: 'Trong xu hướng giảm, IDM là điểm nào?',
        chart: C(815, 108, IDM_DN.slice(0, 7), [ P('OB.h', 'A', 'navy'), P('L1.l', 'B', 'navy', 'below'), P('I1.h', 'C', 'navy'), P('L2.l', 'D', 'navy', 'below') ]),
        options: ['A: đỉnh Order Block', 'B: đáy BOS', 'C: đỉnh hồi nội bộ đầu tiên sau BOS giảm', 'D: đáy thấp nhất'], answer: 2,
        explain: 'Trong xu hướng giảm, IDM là đỉnh hồi nhỏ đầu tiên sau BOS giảm, nơi người bán sớm đặt SL.' },
      { level: 2, q: 'Vì sao Smart Money thường quét IDM trước khi đưa giá vào POI?',
        options: ['Để tạo tin tức', 'Để lấy thanh khoản (lệnh SL) cần thiết cho việc khớp vị thế lớn tại POI', 'Vì sàn yêu cầu', 'Không có lý do'], answer: 1,
        explain: 'Lệnh lớn cần đối ứng. Lệnh SL bán của người mua sớm chính là đối ứng cho lệnh mua lớn của Smart Money.' },
      { level: 2, q: 'Giá đã quét IDM và đang ở trong Bullish OB vùng Discount. Bước tiếp theo hợp lý?',
        options: ['Mua ngay với khối lượng lớn, không SL', 'Xuống LTF chờ MSS/CHoCH tăng xác nhận rồi vào lệnh', 'Bán vì giá đang giảm', 'Bỏ qua vì đã quét IDM'], answer: 1,
        explain: 'POI là vùng, không phải điểm. MSS trên LTF xác nhận Smart Money đã thật sự phản ứng tại vùng.' },
      { level: 2, q: 'Trong xu hướng giảm, giá vừa quét đỉnh IDM và chạm Bearish OB. Hướng giao dịch?',
        chart: C(816, 108, IDM_DN, [ Z('OB', 'end', 108.6, 109.5, 'Bearish OB', 'red'), L('I1', 'SW', 104.9, 'IDM', 'orange', 'left') ]),
        options: ['Mua vì giá đang tăng mạnh', 'Tìm lệnh bán tại OB sau khi có MSS giảm trên LTF', 'Đứng ngoài vĩnh viễn', 'Mua khi giá vượt OB'], answer: 1,
        explain: 'Đủ điều kiện: xu hướng giảm, IDM đã bị quét, giá ở POI Premium. Chờ MSS giảm để vào lệnh bán.' },
      { level: 3, q: 'Lệnh mua: Entry 101.6, SL 100.3, TP 107.4. R:R xấp xỉ?',
        options: ['1:2.5', '1:3.5', '1:4.5', '1:6'], answer: 2,
        explain: 'Rủi ro 1.3, lợi nhuận 5.8. 5.8 / 1.3 ≈ 4.46.' },
      { level: 3, q: 'Điểm vào lệnh MUA có xác suất cao nhất trên biểu đồ là điểm nào?',
        chart: C(817, 100, [ ...IDM_UP, { to: 105, n: 3 } ], [ P('I1.l', 'A', 'navy', 'below'), P('H2.h', 'B', 'navy'), P('SW.l', 'C', 'navy', 'below'), P('TAP.l', 'D', 'navy', 'below') ]),
        options: ['A: tại IDM', 'B: đỉnh mới', 'C: ngay khi vừa quét IDM', 'D: tại Order Block gốc sau khi IDM đã bị quét'], answer: 3,
        explain: 'A là chính thanh khoản mồi. B mua đuổi. C giá còn đang rơi. D là POI dưới IDM trong vùng Discount.' },
      { level: 3, q: 'SL hợp lý cho lệnh mua tại Order Block gốc nằm ở đâu?',
        chart: C(818, 100, IDM_UP, [ Z('OB', 'end', 100.5, 101.4, 'OB', 'green'), P('OB.l', 'A', 'navy', 'below'), P('I1.l', 'B', 'navy', 'below'), P('SW.l', 'C', 'navy', 'below'), P('H1.h', 'D', 'navy') ]),
        options: ['A: ngay dưới đáy Order Block', 'B: dưới IDM', 'C: dưới đáy quét IDM', 'D: dưới đỉnh BOS'], answer: 0,
        explain: 'Entry tại OB thì SL dưới đáy OB. B, C, D nằm trên giá entry nên không thể là SL của lệnh mua.' },
      { level: 3, q: 'Xu hướng rất mạnh, giá không quay về POI sau IDM mà tăng thẳng. Bạn đã bỏ lỡ. Nên làm gì?',
        options: ['Mua đuổi ở bất kỳ giá nào', 'Chấp nhận bỏ lỡ, chờ cấu trúc mới tạo IDM và POI mới', 'Bán khống vì giá đã tăng quá nhiều', 'Tăng khối lượng lệnh sau gấp ba'], answer: 1,
        explain: 'Bỏ lỡ một lệnh không gây lỗ. Mua đuổi không có POI và SL hợp lý mới là rủi ro.' },
      { level: 3, q: 'Trên M5 xuất hiện CHoCH tăng nội bộ, trong khi H1 vừa có BOS giảm ngoại vi và giá ở vùng Premium. Đánh giá?',
        options: ['Mua mạnh theo CHoCH M5', 'CHoCH nội bộ ngược cấu trúc ngoại vi H1: nhiều khả năng chỉ là nhịp hồi, ưu tiên tìm lệnh bán', 'Xu hướng H1 đã đổi chiều', 'Không thể kết luận gì'], answer: 1,
        explain: 'Cấu trúc ngoại vi khung lớn quyết định bias. CHoCH nội bộ khung nhỏ ngược bias thường chỉ là điều chỉnh.' }
    ]
  });
})();
