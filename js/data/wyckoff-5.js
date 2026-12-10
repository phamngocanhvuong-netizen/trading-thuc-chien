/* ==========================================================
   WYCKOFF  |  Bài mới: Sức mạnh tương đối & case study trọn cấu trúc
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['wyckoff'] = window.TT_EXTRA['wyckoff'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const V = (x, text, color) => ({ type: 'vnote', x, text, color: color || 'navy' });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const W = (seed, start, seq, ann, height) => ({ seed, start, height: height || 320, volume: true, volAvg: true, seq, ann });

  /* ---------- Một chu kỳ hoàn chỉnh ---------- */
  const ACC = [ { to: 104, n: 5, vol: 1.2 }, { c: [104, 104.4, 102.6, 103.2], vol: 1.8, mark: 'PS' }, { to: 102.5, n: 1, vol: 1.2 },
    { c: [102.5, 102.7, 99.0, 100.8], vol: 3.2, mark: 'SC' }, { to: 106, n: 3, vol: 1.5, mark: 'AR' }, { to: 100.6, n: 4, vol: 0.9, mark: 'ST' },
    { to: 105, n: 3, vol: 0.9 }, { to: 101.5, n: 3, vol: 0.7 }, { to: 105.5, n: 3, vol: 0.8 }, { to: 101, n: 2, vol: 0.7 },
    { c: [101, 101.2, 98.4, 100.6], vol: 0.6, mark: 'SP' }, { to: 102.2, n: 2, vol: 0.8 }, { c: [102.2, 102.4, 100.5, 102.0], vol: 0.4, mark: 'TS' } ];
  const UP = [ { to: 107.4, n: 4, vol: [1.5, 1.8, 2.0, 2.2], mark: 'SOS' }, { to: 106.4, n: 3, vol: 0.6, mark: 'LPS' }, { to: 116, n: 8, vol: 1.4 } ];
  const DIST = [ { c: [116, 119.5, 115.9, 118], vol: 3.2, mark: 'BC' }, { to: 113.5, n: 3, vol: 1.5, mark: 'DAR' }, { to: 118.6, n: 3, vol: 0.9, mark: 'DST' },
    { to: 113.8, n: 3, vol: 1.0 }, { to: 118.2, n: 3, vol: 0.8 }, { c: [118.5, 120.4, 118.0, 118.1], vol: 2.3, mark: 'UT' },
    { to: 112.4, n: 4, vol: [1.6, 1.9, 2.1, 2.2], mark: 'SOW' }, { to: 114, n: 2, vol: 0.5, mark: 'LPSY' }, { to: 108, n: 4, vol: 1.6 } ];
  const CYCLE = [ ...ACC, ...UP, ...DIST ];
  const RS = [ { to: 104, n: 5, vol: 1.2 }, { c: [104, 104.2, 99.4, 101.0], vol: 3.1, mark: 'SC' }, { to: 106, n: 3, vol: 1.5, mark: 'AR' },
    { to: 100.4, n: 4, vol: 1.0, mark: 'ST' }, { to: 105.2, n: 3, vol: 0.9 }, { to: 101.6, n: 3, vol: 0.7, mark: 'L1' }, { to: 105.6, n: 3, vol: 0.9 },
    { to: 102.8, n: 3, vol: 0.5, mark: 'L2' }, { to: 108, n: 4, vol: [1.6, 1.9, 2.1, 2.2], mark: 'SOS' } ];

  X.lessons.push({
    id: 'l11',
    level: 3,
    duration: '45 phút',
    title: 'Sức mạnh tương đối & case study trọn cấu trúc Wyckoff',
    summary: 'Chọn đúng tài sản bằng sức mạnh tương đối, rồi theo dõi một chu kỳ Wyckoff từ tích lũy, tăng giá đến phân phối: vào lệnh nhiều lớp, đo mục tiêu Nhân – Quả và thoát lệnh có kế hoạch.',
    goals: 'Đánh giá được sức mạnh tương đối của một cổ phiếu so với chỉ số, lập kế hoạch vào lệnh theo từng giai đoạn A – E, ước tính mục tiêu bằng đếm P&F và quản lý vị thế đến khi phân phối xuất hiện.',
    theory: `
    <h2>1. Sức mạnh tương đối (Relative Strength)</h2>
    <p>Wyckoff chỉ mua tài sản <b>mạnh hơn thị trường chung</b> và chỉ bán tài sản <b>yếu hơn</b>. Cách đơn giản nhất để đo là so sánh đáy và đỉnh của tài sản với chỉ số trong cùng thời điểm:</p>
    <div class="table-wrap"><table>
      <tr><th>Chỉ số</th><th>Cổ phiếu</th><th>Kết luận</th></tr>
      <tr><td>Tạo đáy mới</td><td>Không tạo đáy mới, đáy nâng dần</td><td><b>Mạnh hơn</b>: ứng viên mua tốt nhất</td></tr>
      <tr><td>Tạo đáy mới</td><td>Tạo đáy mới sâu hơn</td><td>Yếu hơn: tránh mua</td></tr>
      <tr><td>Tạo đỉnh mới</td><td>Không vượt đỉnh cũ</td><td><b>Yếu hơn</b>: ứng viên bán / thoát trước</td></tr>
      <tr><td>Tạo đỉnh mới</td><td>Vượt đỉnh mạnh hơn</td><td>Mạnh hơn: giữ lệnh</td></tr>
    </table></div>
    <p>Có thể vẽ thêm đường <b>tỷ số giá cổ phiếu / chỉ số</b>. Đường này đi lên nghĩa là cổ phiếu đang mạnh hơn thị trường.</p>

    <h2>2. Năm bước, áp dụng cho một cấu trúc</h2>
    <ol class="steps">
      <li><b>Thị trường chung</b> đang ở giai đoạn nào? Chỉ tìm mua khi thị trường chung đang tích lũy hoặc tăng.</li>
      <li><b>Sức mạnh tương đối</b>: lọc ra tài sản giữ đáy tốt hơn chỉ số.</li>
      <li><b>Nguyên nhân đủ lớn</b>: vùng tích lũy đủ rộng và đủ lâu, đếm P&F cho mục tiêu xứng đáng với rủi ro.</li>
      <li><b>Sẵn sàng di chuyển</b>: đã có Spring/Test hoặc đáy nâng dần, đã có SOS.</li>
      <li><b>Thời điểm</b>: vào lệnh khi chỉ số cũng đang ở điểm thuận lợi (ví dụ chỉ số vừa test thành công).</li>
    </ol>

    <h2>3. Quản lý vị thế nhiều lớp</h2>
    <div class="def">
      <div>Lớp 1 (thăm dò)</div><div>Test sau Spring hoặc đáy nâng dần cuối cùng. Khối lượng nhỏ, SL dưới đáy vùng.</div>
      <div>Lớp 2 (xác nhận)</div><div>LPS / Back-up sau SOS. Khối lượng lớn hơn. Dời SL lớp 1 lên dưới LPS.</div>
      <div>Chốt lời</div><div>Một phần tại mục tiêu P&F thận trọng. Phần còn lại giữ đến khi có BC, UTAD hoặc SOW.</div>
    </div>

    <h2>4. Đếm P&F nhanh (nhắc lại)</h2>
    <p>Mục tiêu ≈ <b>số cột ngang của vùng × kích thước ô × số ô đảo chiều</b>, cộng vào đáy vùng (thận trọng) hoặc vào LPS (mở rộng). Đối chiếu với kháng cự lớn phía trước trước khi đặt TP.</p>

    <div class="callout warn"><b class="c-title">Sai lầm hay gặp</b> Mua cổ phiếu có cấu trúc tích lũy đẹp nhưng thị trường chung đang phân phối. Khi thị trường chung giảm, phần lớn cổ phiếu sẽ giảm theo dù cấu trúc riêng tốt đến đâu.</div>

    <div class="summary-box"><b>Tóm tắt</b>: Chọn đúng tài sản (mạnh hơn thị trường), vào đúng giai đoạn (C – D), đặt mục tiêu theo nguyên nhân (P&F), và thoát khi dòng tiền lớn bắt đầu phân phối.</div>
  `,
    practice: `
    <h2>Mẫu kế hoạch cho một cấu trúc</h2>
    <div class="table-wrap"><table>
      <tr><th>Mục</th><th>Ghi chép</th></tr>
      <tr><td>Thị trường chung</td><td>Giai đoạn hiện tại của chỉ số, sự kiện gần nhất</td></tr>
      <tr><td>Sức mạnh tương đối</td><td>So sánh đáy/đỉnh gần nhất với chỉ số</td></tr>
      <tr><td>Cấu trúc</td><td>Sơ đồ #1 hay #2, đang ở giai đoạn nào, sự kiện gần nhất</td></tr>
      <tr><td>Nguyên nhân</td><td>Số cột P&F, mục tiêu thận trọng và mở rộng</td></tr>
      <tr><td>Lệnh</td><td>Lớp 1, lớp 2: entry, SL, khối lượng theo tổng rủi ro 1%</td></tr>
      <tr><td>Điều kiện thoát</td><td>Mục tiêu P&F, BC, UTAD, SOW hoặc thị trường chung chuyển sang phân phối</td></tr>
    </table></div>
    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Thị trường chung không ở giai đoạn phân phối / giảm giá.</li>
      <li>Tài sản mạnh hơn chỉ số trong nhịp giảm gần nhất.</li>
      <li>Mục tiêu P&F cho R:R tối thiểu 1:3 tính từ lớp 1.</li>
      <li>Tổng rủi ro các lớp không vượt quá 1% tài khoản.</li>
      <li>Đã viết sẵn điều kiện thoát trước khi vào lệnh.</li>
    </ul>
  `,
    examples: [
      {
        title: 'Toàn cảnh: tích lũy → tăng giá → phân phối',
        desc: 'Một chu kỳ Wyckoff đầy đủ trên cùng một biểu đồ.',
        chart: W(501, 112, CYCLE,
          [ { type: 'vband', x1: 'SC', x2: 'TS', label: 'Tích lũy', color: 'teal' }, { type: 'vband', x1: 'BC', x2: 'LPSY', label: 'Phân phối', color: 'red' },
            P('SC.l', 'SC', 'teal', 'below'), P('SP.l', 'Spring', 'green', 'below'), P('SOS.h', 'SOS', 'green'), P('LPS.l', 'LPS', 'green', 'below'),
            P('BC.h', 'BC', 'red'), P('UT.h', 'UTAD', 'red'), P('SOW.l', 'SOW', 'red', 'below'), P('LPSY.h', 'LPSY', 'orange'),
            V('SC', 'Cực đại', 'teal'), V('BC', 'Cực đại', 'red') ], 480),
        legend: [['teal', 'Tích lũy'], ['green', 'Xác nhận tăng'], ['red', 'Phân phối'], ['orange', 'Điểm bán']],
        steps: [
          '<b>Tích lũy</b>: SC volume cực đại, AR, ST, Spring volume thấp và Test.',
          '<b>Tăng giá</b>: SOS vượt Creek, LPS điều chỉnh nông, giá rời vùng.',
          '<b>Phân phối</b>: BC volume cực đại, AR, ST, UTAD.',
          '<b>Giảm giá</b>: SOW phá Ice, LPSY hồi yếu volume thấp.'
        ]
      },
      {
        title: 'Sức mạnh tương đối: cổ phiếu giữ đáy khi chỉ số thủng đáy',
        desc: 'Lọc tài sản mạnh hơn thị trường trước khi tìm điểm vào.',
        chart: W(502, 112, RS,
          [ P('SC.l', 'SC', 'teal', 'below'), P('ST.l', 'ST', 'gray', 'below'), B('L1', 'Chỉ số tạo đáy mới', 'orange', true), B('L2', 'Chỉ số test đáy', 'orange', true),
            { type: 'line', x1: 'SC', x2: 'L2', y: 99.4, color: 'teal', label: 'Đáy SC', labelPos: 'right', below: true, dash: true }, P('SOS.h', 'SOS', 'green') ], 440),
        legend: [['orange', 'Sự kiện của chỉ số'], ['teal', 'Đáy của cổ phiếu']],
        steps: [
          'Cùng thời điểm L1, <b>chỉ số tạo đáy mới</b> thấp hơn đáy SC của chỉ số.',
          'Cổ phiếu này lại <b>không thủng đáy</b>, đáy L1 cao hơn ST. Cầu đối với cổ phiếu mạnh hơn thị trường.',
          'Ở L2, chỉ số test đáy; cổ phiếu tạo đáy còn cao hơn với volume thấp.',
          'Khi thị trường chung bật lên, cổ phiếu mạnh hơn thường tăng nhanh và xa hơn (SOS).'
        ],
        note: '<p>Cổ phiếu dẫn đầu thường là cổ phiếu có tích lũy sơ đồ #2 trong lúc thị trường chung đang tạo Spring.</p>'
      },
      {
        title: 'Vào lệnh nhiều lớp: Test và LPS',
        desc: 'Lớp nhỏ ở giai đoạn C, lớp lớn ở giai đoạn D.',
        chart: W(503, 112, [ ...ACC, ...UP.slice(0, 2), { to: 111, n: 4, vol: 1.5 } ],
          [ P('SP.l', 'Spring', 'green', 'below'), B('TS', 'Lớp 1', 'teal', true), B('LPS', 'Lớp 2', 'green'), V('TS', 'Thấp', 'teal'), V('LPS', 'Thấp', 'green'),
            { type: 'line', x1: 'TS', x2: 'LPS', y: 98.2, color: 'red', dash: true },
            { type: 'line', x1: 'LPS', x2: 'end', y: 105.6, color: 'orange', dash: true },
            { type: 'line', x1: 'AR', x2: 'end', y: 106.2, color: 'navy', label: 'Creek', labelPos: 'left' } ], 440),
        legend: [['teal', 'Lớp thăm dò'], ['green', 'Lớp xác nhận'], ['red', 'SL ban đầu'], ['orange', 'SL sau khi có LPS']],
        steps: [
          '<b>Lớp 1</b>: mua 1/3 khối lượng trên đỉnh nến Test sau Spring, SL dưới đáy Spring (98.2).',
          'SOS vượt Creek xác nhận tích lũy.',
          '<b>Lớp 2</b>: mua 2/3 còn lại ở LPS volume thấp, SL dưới LPS (105.6).',
          'Dời SL lớp 1 lên cùng 105.6: lớp 1 đã khóa lời, rủi ro tổng chỉ còn nằm ở lớp 2.'
        ]
      },
      {
        title: 'Đo mục tiêu Nhân – Quả bằng đếm ngang',
        desc: 'Độ rộng vùng tích lũy cho biết xu hướng có thể đi bao xa.',
        chart: W(504, 112, [ ...ACC, ...UP ],
          [ { type: 'zone', x1: 'SC', x2: 'LPS', y1: 98.4, y2: 106.2, color: 'blue', opacity: 0.08, label: 'Nguyên nhân: ~7 cột P&F', labelPos: 'left', labelBelow: true },
            { type: 'line', x1: 'LPS', x2: 'end', y: 116.9, color: 'green', label: 'Mục tiêu ≈ 116.9', labelPos: 'left', dash: true },
            { type: 'arrow', x1: 'LPS', y1: 106.4, x2: 'end', y2: 116.4, color: 'green' } ], 440),
        legend: [['blue', 'Vùng tích lũy (nguyên nhân)'], ['green', 'Mục tiêu (kết quả)']],
        steps: [
          'Biểu đồ P&F với ô 0.5, đảo chiều 3 ô. Đếm dọc theo dòng LPS được khoảng <b>7 cột</b>.',
          'Độ lớn nguyên nhân: 7 × 0.5 × 3 = <b>10.5 điểm</b>.',
          'Mục tiêu mở rộng: LPS 106.4 + 10.5 ≈ <b>116.9</b>. Mục tiêu thận trọng: đáy vùng 98.4 + 10.5 ≈ 108.9.',
          'Giá đạt vùng 116 – 117 thì chốt phần lớn, phần còn lại theo dõi dấu hiệu phân phối.'
        ]
      },
      {
        title: 'Thoát lệnh khi phân phối xuất hiện',
        desc: 'BC chốt bớt, UTAD chốt hết, LPSY là điểm bán.',
        chart: W(505, 108, [ { to: 116, n: 6, vol: 1.4 }, ...DIST ],
          [ B('BC', 'Chốt 1/2', 'orange'), B('UT', 'Chốt hết', 'red'), B('LPSY', 'Bán', 'red'), V('BC', 'Cực đại', 'orange'), V('UT', 'Cao', 'red'),
            { type: 'line', x1: 'DAR', x2: 'end', y: 113.4, color: 'navy', label: 'Ice', labelPos: 'right', below: true } ], 440),
        legend: [['orange', 'Bảo vệ lợi nhuận'], ['red', 'Thoát hoàn toàn / đảo vị thế'], ['navy', 'Ice']],
        steps: [
          '<b>BC</b> volume cực đại: chốt một nửa vị thế, dời SL phần còn lại dưới đáy AR.',
          '<b>UTAD</b> vượt đỉnh rồi đóng lại trong vùng với volume cao: chốt nốt.',
          'SOW phá Ice với volume cao xác nhận phân phối.',
          '<b>LPSY</b> hồi yếu dưới Ice: nếu thị trường cho phép, đây là điểm bán khống.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Theo Wyckoff, nên chọn mua tài sản nào khi thị trường chung đang tích lũy?',
        options: ['Tài sản yếu hơn chỉ số để "bắt đáy"', 'Tài sản mạnh hơn chỉ số: giữ đáy tốt hơn khi chỉ số giảm', 'Bất kỳ tài sản nào rẻ nhất', 'Tài sản có tin tức tốt nhất'], answer: 1,
        explain: 'Tài sản mạnh hơn thị trường thường dẫn đầu khi thị trường chung bắt đầu tăng.' },
      { level: 1, q: 'Chỉ số tạo đáy mới, nhưng cổ phiếu A không tạo đáy mới và đáy nâng dần. Điều này cho thấy gì?',
        options: ['Cổ phiếu A yếu hơn thị trường', 'Cổ phiếu A mạnh hơn thị trường: ứng viên mua', 'Không có ý nghĩa', 'Cổ phiếu A sắp phân phối'], answer: 1,
        explain: 'Cổ phiếu chống chịu tốt trong lúc chỉ số giảm cho thấy có dòng tiền lớn đang đỡ giá.' },
      { level: 1, q: 'Trên biểu đồ toàn chu kỳ, vùng A là giai đoạn nào?',
        chart: W(511, 112, CYCLE, [ { type: 'vband', x1: 'SC', x2: 'TS', label: 'A', color: 'navy' } ]),
        options: ['Tích lũy', 'Tăng giá', 'Phân phối', 'Giảm giá'], answer: 0, fixed: true,
        explain: 'Vùng A bắt đầu bằng Selling Climax sau xu hướng giảm, có Spring và Test: tích lũy.' },
      { level: 1, q: 'Trên cùng biểu đồ, vùng B là giai đoạn nào?',
        chart: W(512, 112, CYCLE, [ { type: 'vband', x1: 'BC', x2: 'LPSY', label: 'B', color: 'navy' } ]),
        options: ['Tích lũy', 'Tăng giá', 'Phân phối', 'Giảm giá'], answer: 2, fixed: true,
        explain: 'Vùng B bắt đầu bằng Buying Climax sau xu hướng tăng dài, có UTAD và SOW: phân phối.' },
      { level: 2, q: 'Điểm nào phù hợp cho lớp vào lệnh thứ nhất (thăm dò)?',
        chart: W(513, 112, [ ...ACC, ...UP.slice(0, 2) ], [ P('SC.l', 'A', 'navy', 'below'), P('AR.h', 'B', 'navy'), P('TS.l', 'C', 'navy', 'below'), P('SOS.h', 'D', 'navy') ]),
        options: ['A: Selling Climax', 'B: đỉnh AR', 'C: Test sau Spring', 'D: đỉnh SOS'], answer: 2,
        explain: 'Lớp 1 vào ở giai đoạn C (Test sau Spring) với khối lượng nhỏ, SL dưới đáy Spring.' },
      { level: 2, q: 'Điểm nào phù hợp cho lớp vào lệnh thứ hai (xác nhận)?',
        chart: W(514, 112, [ ...ACC, ...UP.slice(0, 2), { to: 110, n: 3, vol: 1.4 } ], [ P('SP.l', 'A', 'navy', 'below'), P('SOS.h', 'B', 'navy'), P('LPS.l', 'C', 'navy', 'below'), P('end.h', 'D', 'navy') ]),
        options: ['A: Spring', 'B: đỉnh SOS', 'C: LPS sau SOS', 'D: sau khi giá đã tăng xa'], answer: 2,
        explain: 'Lớp 2 vào ở giai đoạn D, tại LPS volume thấp sau SOS, khi tích lũy đã được xác nhận.' },
      { level: 2, q: 'Sau khi mua lớp 2 ở LPS, SL của lớp 1 (mua ở Test) nên xử lý thế nào?',
        options: ['Giữ nguyên dưới đáy Spring', 'Dời lên cùng mức SL của lớp 2 (dưới LPS) để khóa lời lớp 1', 'Bỏ SL', 'Dời xuống thấp hơn'], answer: 1,
        explain: 'Lớp 1 đã có lãi. Dời SL lên dưới LPS để rủi ro tổng chỉ còn ở lớp 2.' },
      { level: 2, q: 'Đang giữ lệnh mua có lãi lớn, xuất hiện nến X. Hành động hợp lý?',
        chart: W(515, 108, [ { to: 116, n: 6, vol: 1.4 }, DIST[0] ], [ B('BC', 'X', 'navy'), V('BC', 'Cực đại', 'navy') ]),
        options: ['Mua thêm', 'Chốt một phần, siết SL phần còn lại: X là Buying Climax', 'Bán khống toàn bộ ngay', 'Không làm gì'], answer: 1,
        explain: 'Nến tăng volume cực đại sau xu hướng dài, đóng xa đỉnh: dòng tiền lớn bắt đầu bán.' },
      { level: 2, q: 'Cổ phiếu có tích lũy rất đẹp, nhưng chỉ số đang ở giai đoạn phân phối với SOW vừa xuất hiện. Quyết định?',
        options: ['Mua mạnh vì cấu trúc đẹp', 'Đứng ngoài hoặc giảm mạnh khối lượng: thị trường chung bất lợi', 'Bán khống cổ phiếu', 'Mua gấp đôi để tận dụng'], answer: 1,
        explain: 'Bước 1 của Wyckoff: thị trường chung quyết định xu hướng của đa số cổ phiếu.' },
      { level: 2, q: 'Chỉ số tạo đỉnh mới, nhưng cổ phiếu B không vượt được đỉnh cũ và volume nhịp tăng thấp. Kết luận?',
        options: ['B mạnh hơn thị trường', 'B yếu hơn thị trường: ứng viên thoát trước / bán', 'Không có ý nghĩa', 'B đang tích lũy'], answer: 1,
        explain: 'Không theo kịp chỉ số ở nhịp tăng cho thấy cầu đối với B đã yếu: dấu hiệu phân phối sớm.' },
      { level: 3, q: 'Đếm P&F: ô 0.5, đảo chiều 3 ô, 7 cột. LPS tại 106.4. Mục tiêu mở rộng xấp xỉ?',
        options: ['108.9', '113.9', '116.9', '127.4'], answer: 2,
        explain: '7 × 0.5 × 3 = 10.5. LPS 106.4 + 10.5 = 116.9.' },
      { level: 3, q: 'Tiếp câu trên: đáy vùng tại 98.4. Mục tiêu thận trọng xấp xỉ?',
        options: ['104.9', '108.9', '112.4', '116.9'], answer: 1,
        explain: 'Mục tiêu thận trọng tính từ đáy vùng: 98.4 + 10.5 = 108.9.' },
      { level: 3, q: 'Vốn 500 triệu, tổng rủi ro 1% cho cả ý tưởng. Lớp 1 chiếm 1/3 rủi ro. Số tiền rủi ro tối đa cho lớp 1?',
        options: ['1.67 triệu', '5 triệu', '3.33 triệu', '15 triệu'], answer: 0,
        explain: 'Tổng rủi ro 5 triệu. Lớp 1 chiếm 1/3: khoảng 1.67 triệu.' },
      { level: 3, q: 'Điểm nào là thời điểm hợp lý để chốt NỐT vị thế mua?',
        chart: W(516, 108, [ { to: 116, n: 6, vol: 1.4 }, ...DIST ], [ P('BC.h', 'A', 'navy'), P('DAR.l', 'B', 'navy', 'below'), P('UT.h', 'C', 'navy'), P('end.l', 'D', 'navy', 'below') ]),
        options: ['A: Buying Climax', 'B: đáy AR', 'C: UTAD thất bại', 'D: sau khi giá đã giảm sâu'], answer: 2,
        explain: 'A chỉ chốt một phần. B bán ở hỗ trợ. D quá muộn. UTAD thất bại xác nhận phân phối: chốt nốt.' },
      { level: 3, q: 'Thứ tự đúng của năm bước Wyckoff khi chọn lệnh mua là gì?',
        options: ['Thị trường chung → Sức mạnh tương đối → Nguyên nhân đủ lớn → Sẵn sàng di chuyển → Thời điểm', 'Thời điểm → Thị trường chung → Nguyên nhân → Sức mạnh tương đối → Sẵn sàng', 'Nguyên nhân → Thời điểm → Thị trường chung → Sẵn sàng → Sức mạnh', 'Sẵn sàng → Thời điểm → Nguyên nhân → Sức mạnh → Thị trường chung'], answer: 0, fixed: true,
        explain: 'Đi từ bức tranh lớn (thị trường chung) xuống tài sản cụ thể, rồi mới tới thời điểm vào lệnh.' }
    ]
  });
})();
