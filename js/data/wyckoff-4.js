/* ==========================================================
   WYCKOFF  |  Bài mới: Biến thể phân phối – có UTAD, không UTAD,
               Ice & Break of Ice (chèn sau bài 6)
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['wyckoff'] = window.TT_EXTRA['wyckoff'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const V = (x, text, color) => ({ type: 'vnote', x, text, color: color || 'navy' });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const W = (seed, start, seq, ann, height) => ({ seed, start, height: height || 320, volume: true, volAvg: true, seq, ann });

  /* ---------- Sơ đồ dùng lại ---------- */
  // Phân phối #1: có UTAD
  const DIST1 = [ { to: 106, n: 5, vol: 1.3 }, { c: [106, 107.2, 105.6, 106.6], vol: 1.8, mark: 'PSY' }, { to: 107.5, n: 1, vol: 1.4 },
    { c: [107.5, 111, 107.4, 109.6], vol: 3.2, mark: 'BC' }, { to: 104.5, n: 3, vol: 1.5, mark: 'AR' }, { to: 110.4, n: 4, vol: 0.9, mark: 'ST' },
    { to: 105, n: 3, vol: 1.0 }, { to: 109.5, n: 3, vol: 0.8 }, { to: 105.4, n: 3, vol: 1.0 }, { to: 109.8, n: 2, vol: 0.9 },
    { c: [110.2, 112.4, 109.6, 109.7], vol: 2.4, mark: 'UT' } ];
  const MARKDOWN1 = [ { to: 107.5, n: 2, vol: 1.2 }, { to: 103.4, n: 4, vol: [1.6, 1.9, 2.1, 2.3], mark: 'SOW' }, { to: 104.6, n: 3, vol: 0.5, mark: 'LPSY' }, { to: 99, n: 5, vol: 1.6 } ];
  // Phân phối #2: không UTAD, đỉnh hạ dần
  const DIST2 = [ { to: 106, n: 5, vol: 1.3 }, { c: [106, 110.6, 105.9, 109.4], vol: 3.1, mark: 'BC' }, { to: 104.5, n: 3, vol: 1.5, mark: 'AR' },
    { to: 110.2, n: 4, vol: 1.0, mark: 'ST' }, { to: 105.2, n: 3, vol: 1.1 }, { to: 109.0, n: 3, vol: 0.7, mark: 'H1' }, { to: 105.4, n: 3, vol: 1.1 },
    { to: 107.9, n: 3, vol: 0.5, mark: 'H2' } ];
  // Ice, Break of Ice & Back-up
  const ICE = [ { to: 104, n: 3, vol: 1.1, mark: 'I1' }, { to: 107.5, n: 3, vol: 0.9 }, { to: 104.2, n: 3, vol: 1.0, mark: 'I2' }, { to: 107, n: 3, vol: 0.7 },
    { to: 104.4, n: 2, vol: 0.8 }, { to: 105.4, n: 1, vol: 0.6 }, { c: [105.4, 105.5, 101.8, 102.0], vol: 2.7, mark: 'BRK' }, { to: 101.2, n: 2, vol: 1.3 },
    { to: 103.4, n: 3, vol: 0.6 }, { c: [103.4, 103.9, 103.2, 103.5], vol: 0.35, mark: 'BU' } ];

  X.lessons.push({
    id: 'l10',
    after: 'l6',
    level: 3,
    duration: '40 phút',
    title: 'Biến thể phân phối: có UTAD, không UTAD & phá "lớp băng"',
    summary: 'So sánh phân phối có UTAD và phân phối đỉnh hạ dần, vẽ đường "lớp băng" (Ice), nhận diện cú phá băng (SOW) và bán ở nhịp quay lại kiểm tra dưới băng.',
    goals: 'Nhận diện hai sơ đồ phân phối phổ biến, vẽ đúng Ice, đánh giá chất lượng SOW, vào lệnh bán ở LPSY/Back-up dưới Ice, và biết khi nào kịch bản phân phối bị hủy (hóa ra là tái tích lũy).',
    theory: `
    <h2>1. Hai sơ đồ phân phối cơ bản</h2>
    <div class="def">
      <div>Sơ đồ #1: có UTAD</div><div>Giá vượt lên trên đỉnh vùng (BC/ST) trong giai đoạn C, hút người mua phá vỡ, rồi nhanh chóng rơi lại vào trong vùng. UTAD là đối xứng của Spring.</div>
      <div>Sơ đồ #2: không UTAD</div><div>Giá <b>không vượt được đỉnh</b> vùng. Các đỉnh nhịp hồi trong giai đoạn C <b>hạ dần</b> (LPSY thấp hơn ST), volume ở các nhịp tăng cạn dần. Cầu đã kiệt sớm.</div>
    </div>

    <h2>2. Ice: "lớp băng" dưới chân vùng</h2>
    <p><b>Ice</b> là đường hỗ trợ nối các đáy nhịp giảm trong vùng phân phối (thường bắt đầu từ đáy AR). Hình ảnh: giá đi trên lớp băng mỏng; khi băng vỡ, giá rơi xuống nước lạnh. Ice là đối xứng của Creek trong tích lũy.</p>

    <h2>3. Phá băng (Break of Ice) = SOW</h2>
    <p>Sign of Weakness phá Ice chất lượng có: spread rộng, <b>đóng cửa gần đáy và hẳn dưới Ice</b>, volume tăng rõ. Phá băng bằng nến volume thấp, đóng ngay dưới Ice rồi hồi lên ngay là tín hiệu đáng ngờ (có thể là Spring của tái tích lũy).</p>

    <h2>4. Back-up dưới Ice: LPSY</h2>
    <p>Sau SOW, giá thường hồi lên kiểm tra Ice từ phía dưới. Nhịp hồi này có <b>volume thấp, spread hẹp</b> và bị chặn tại Ice (nay là kháng cự). Đây là <b>LPSY</b> (Last Point of Supply), điểm bán có xác nhận cao nhất.</p>

    <h2>5. Khi nào kịch bản phân phối bị hủy?</h2>
    <ul>
      <li>Giá vượt đỉnh vùng với spread rộng, volume cao và <b>giữ được</b> trên đỉnh nhiều nến, nhịp điều chỉnh volume thấp.</li>
      <li>Các nhịp giảm trong vùng có volume thấp dần, các đáy nâng dần.</li>
      <li>Khi đó vùng đi ngang là <b>tái tích lũy</b>, xu hướng tăng tiếp diễn.</li>
    </ul>

    <div class="table-wrap"><table>
      <tr><th>Tích lũy</th><th>Phân phối</th></tr>
      <tr><td>SC</td><td>BC</td></tr>
      <tr><td>Spring</td><td>UTAD</td></tr>
      <tr><td>Creek</td><td>Ice</td></tr>
      <tr><td>JAC / SOS</td><td>Break of Ice / SOW</td></tr>
      <tr><td>Back-up / LPS</td><td>Back-up dưới Ice / LPSY</td></tr>
    </table></div>

    <div class="summary-box"><b>Tóm tắt</b>: UTAD là "món quà" cho người bán, không phải điều kiện bắt buộc. Đỉnh hạ dần, SOW phá Ice và LPSY volume thấp đủ để xác nhận phân phối.</div>
  `,
    practice: `
    <h2>Quy trình giao dịch SOW – LPSY</h2>
    <ol class="steps">
      <li>Vẽ <b>Ice</b> nối đáy AR với các đáy nhịp giảm trong vùng.</li>
      <li>Chờ <b>SOW</b> phá Ice: spread rộng, volume cao, đóng gần đáy. Không bán đuổi.</li>
      <li>Chờ <b>LPSY</b>: nhịp hồi về sát Ice với volume thấp, spread hẹp, bị chặn.</li>
      <li><b>Entry</b> dưới đáy nến LPSY. <b>SL</b> trên Ice (hoặc trên đỉnh LPSY nếu cao hơn).</li>
      <li><b>TP</b> theo đếm P&F của vùng phân phối hoặc hỗ trợ lớn phía dưới.</li>
    </ol>
    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Vùng xuất hiện sau xu hướng tăng dài, có BC volume cực đại và AR rõ.</li>
      <li>Có UTAD thất bại, hoặc có đỉnh hạ dần với volume cạn.</li>
      <li>SOW đóng hẳn dưới Ice với volume trên trung bình rõ rệt.</li>
      <li>LPSY có volume thấp hơn SOW nhiều lần.</li>
      <li>Thị trường chung không ở giai đoạn tích lũy hoặc tăng mạnh.</li>
    </ul>
    <div class="callout warn"><b class="c-title">Lưu ý</b> Với cổ phiếu ở thị trường không cho bán khống, kiến thức phân phối dùng để <b>thoát lệnh mua</b> đúng lúc, không phải để bán khống.</div>
  `,
    examples: [
      {
        title: 'Sơ đồ phân phối #1: có UTAD',
        desc: 'Toàn bộ sự kiện từ PSY đến LPSY.',
        chart: W(401, 96, [ ...DIST1, ...MARKDOWN1 ],
          [ P('PSY.h', 'PSY', 'gray'), P('BC.h', 'BC', 'red'), P('AR.l', 'AR', 'gray', 'below'), P('ST.h', 'ST', 'gray'), P('UT.h', 'UTAD', 'red'),
            P('SOW.l', 'SOW', 'red', 'below'), P('LPSY.h', 'LPSY', 'orange'),
            { type: 'line', x1: 'AR', x2: 'LPSY', y: 104.3, color: 'navy', label: 'Ice', labelPos: 'mid', below: true }, V('BC', 'Cực đại', 'red'), V('UT', 'Cao', 'red') ], 460),
        legend: [['red', 'Dấu vết bán'], ['gray', 'Xây dựng nguyên nhân'], ['orange', 'Điểm bán xác nhận']],
        steps: [
          '<b>Giai đoạn A</b>: PSY, BC (volume cực đại), AR và ST xác định biên vùng.',
          '<b>Giai đoạn B</b>: giá dao động, dòng tiền lớn phân phối dần.',
          '<b>Giai đoạn C</b>: UTAD vượt đỉnh vùng rồi đóng lại bên trong, volume cao. Người mua phá vỡ bị kẹt.',
          '<b>Giai đoạn D</b>: SOW phá Ice, LPSY hồi yếu volume thấp. <b>Giai đoạn E</b>: giá rời vùng đi xuống.'
        ]
      },
      {
        title: 'Sơ đồ phân phối #2: không UTAD, đỉnh hạ dần',
        desc: 'Cầu kiệt sớm, giá không còn sức vượt đỉnh.',
        chart: W(402, 96, [ ...DIST2, ...MARKDOWN1 ],
          [ P('BC.h', 'BC', 'red'), P('AR.l', 'AR', 'gray', 'below'), P('ST.h', 'ST', 'gray'), P('H1.h', 'Đỉnh thấp hơn', 'orange'), P('H2.h', 'LPSY', 'orange'),
            { type: 'path', points: [ [ 'ST', 'ST.h' ], [ 'H1', 'H1.h' ], [ 'H2', 'H2.h' ] ], color: 'orange', dash: true }, V('H2', 'Thấp', 'orange') ], 440),
        legend: [['orange', 'Đỉnh hạ dần'], ['red', 'Dấu vết bán']],
        steps: [
          'BC, AR, ST hình thành bình thường.',
          'Trong giai đoạn C, giá <b>không vượt đỉnh BC</b>. Đỉnh sau thấp hơn đỉnh trước: 110.2 → 109.0 → 107.9.',
          'Volume ở mỗi nhịp tăng cạn dần. Người mua không còn đủ sức.',
          'Đỉnh cuối (LPSY) volume thấp là điểm bán của sơ đồ #2. Sau đó SOW phá xuống.'
        ]
      },
      {
        title: 'Ice và cú phá băng (Break of Ice)',
        desc: 'Vẽ Ice nối các đáy, chờ nến phá có volume.',
        chart: W(403, 106, [ ...ICE.slice(0, 8), { to: 98.5, n: 4, vol: 1.4 } ],
          [ { type: 'seg', x1: 'I1', y1: 'I1.l', x2: 'I2', y2: 'I2.l', extendTo: 'BRK', color: 'navy', label: 'Ice' }, B('BRK', 'Phá băng', 'red', true), V('BRK', 'Cao', 'red') ], 400),
        legend: [['navy', 'Ice'], ['red', 'Sign of Weakness']],
        steps: [
          'Nối các đáy nhịp giảm trong vùng để có đường Ice.',
          'Các nhịp tăng trong vùng yếu dần, volume thấp.',
          'Nến phá băng có spread rộng, <b>volume gần gấp 3</b> trung bình, đóng hẳn dưới Ice, gần đáy nến.',
          'Đây là SOW chất lượng. Chưa bán đuổi: chờ nhịp hồi kiểm tra Ice.'
        ]
      },
      {
        title: 'Back-up dưới Ice (LPSY): điểm bán có xác nhận',
        desc: 'Ice đổi vai thành kháng cự, nhịp hồi thiếu cầu.',
        chart: W(404, 106, [ ...ICE, { to: 97.5, n: 5, vol: 1.5 } ],
          [ { type: 'line', x1: 'I1', x2: 'end', y: 103.9, color: 'navy', label: 'Ice', labelPos: 'left' }, B('BRK', 'SOW', 'red', true), B('BU', 'LPSY', 'orange'),
            V('BRK', 'Cao', 'red'), V('BU', 'Rất thấp', 'orange'), { type: 'trade', x1: 'BU+1', x2: 'end', entry: 103.0, sl: 104.3, tp: 98 } ], 420),
        legend: [['navy', 'Ice → kháng cự'], ['red', 'SOW'], ['orange', 'LPSY']],
        steps: [
          'Sau SOW, giá hồi lên về sát Ice từ phía dưới.',
          'Nhịp hồi có volume thấp. Nến LPSY spread hẹp, <b>volume rất thấp</b>, bị chặn dưới Ice.',
          'Entry 103.0 dưới đáy nến LPSY, SL 104.3 trên Ice, TP 98.',
          'R:R ≈ 1:3.8.'
        ]
      },
      {
        title: 'Phân phối bị hủy: hóa ra là tái tích lũy',
        desc: 'Giá vượt đỉnh vùng và giữ được.',
        chart: W(405, 96, [ { to: 106, n: 5, vol: 1.3 }, { c: [106, 109.6, 105.9, 108.4], vol: 2.6, mark: 'BC' }, { to: 105, n: 3, vol: 1.0 },
          { to: 109, n: 3, vol: 1.3 }, { to: 105.6, n: 3, vol: 0.6 }, { to: 108.8, n: 3, vol: 1.3 }, { to: 106.4, n: 2, vol: 0.5, mark: 'L' },
          { big: 4.0, vol: 2.6, mark: 'BO' }, { to: 109.9, n: 2, vol: 0.5, mark: 'BU' }, { to: 115, n: 4, vol: 1.6 } ],
          [ { type: 'line', x1: 'BC', x2: 'end', y: 109.6, color: 'red', label: 'Đỉnh vùng', labelPos: 'left' }, B('BO', 'Vượt và giữ', 'green', true), V('BO', 'Cao', 'green'),
            P('BU.l', 'Điều chỉnh nông', 'green', 'below') ], 420),
        legend: [['green', 'Cầu vẫn mạnh'], ['red', 'Đỉnh vùng bị vượt']],
        steps: [
          'Vùng đi ngang sau xu hướng tăng, ban đầu trông giống phân phối.',
          'Nhưng các nhịp giảm có volume <b>thấp dần</b>, đáy nâng lên.',
          'Giá vượt đỉnh vùng bằng nến spread rộng, volume cao, và <b>giữ được</b> phía trên. Nhịp điều chỉnh sau đó volume thấp.',
          'Đây không phải UTAD mà là SOS của tái tích lũy. Hủy kịch bản bán, chuyển sang tìm điểm mua.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Trong phân phối, "Ice" là gì?',
        options: ['Đường kháng cự đỉnh vùng', 'Đường hỗ trợ nối các đáy nhịp giảm trong vùng phân phối', 'Mức giá có volume cao nhất', 'Đường trung bình 200'], answer: 1,
        explain: 'Ice là "lớp băng" dưới chân vùng phân phối, đối xứng với Creek trong tích lũy.' },
      { level: 1, q: 'Điểm khác biệt chính giữa sơ đồ phân phối #1 và #2?',
        options: ['#1 có UTAD vượt đỉnh vùng, #2 không có UTAD và có đỉnh hạ dần', '#1 không có BC', '#2 không có SOW', 'Không khác nhau'], answer: 0,
        explain: 'Sơ đồ #2 cho thấy cầu kiệt sớm, giá không còn sức để vượt đỉnh vùng.' },
      { level: 1, q: 'Quan sát các đỉnh được đánh dấu. Đây là sơ đồ phân phối nào?',
        chart: W(411, 96, DIST2, [ P('ST.h', '1', 'navy'), P('H1.h', '2', 'navy'), P('H2.h', '3', 'navy'),
          { type: 'line', x1: 'BC', y: 110.6, color: 'red', label: 'Đỉnh BC', labelPos: 'right', dash: true } ]),
        options: ['Sơ đồ #1 có UTAD', 'Sơ đồ #2 không UTAD, đỉnh hạ dần', 'Tích lũy', 'Tái tích lũy'], answer: 1,
        explain: 'Không đỉnh nào vượt BC, các đỉnh hạ dần với volume cạn: sơ đồ phân phối #2.' },
      { level: 1, q: 'Nến X phá đường Ice với spread rộng, volume cao, đóng gần đáy. Đây là gì?',
        chart: W(412, 106, ICE.slice(0, 7), [ { type: 'seg', x1: 'I1', y1: 'I1.l', x2: 'I2', y2: 'I2.l', extendTo: 'BRK', color: 'navy', label: 'Ice' }, B('BRK', 'X', 'navy', true) ]),
        options: ['Spring', 'SOW phá Ice (Break of Ice)', 'UTAD', 'Back-up'], answer: 1,
        explain: 'Nến yếu kém phá lớp băng với nỗ lực lớn và kết quả lớn: Sign of Weakness.' },
      { level: 2, q: 'Sau SOW, nến X hồi về sát Ice với volume rất thấp. Đánh giá?',
        chart: W(413, 106, ICE, [ { type: 'line', x1: 'I1', x2: 'end', y: 103.9, color: 'navy', label: 'Ice', labelPos: 'left' }, B('BRK', 'SOW', 'red', true), B('BU', 'X', 'navy'), V('BU', '?', 'navy') ]),
        options: ['LPSY: điểm bán có xác nhận', 'Spring: điểm mua', 'JAC', 'Selling Climax'], answer: 0,
        explain: 'Nhịp hồi thiếu cầu bị chặn dưới Ice (nay là kháng cự): Last Point of Supply.' },
      { level: 2, q: 'Trong sơ đồ phân phối #1, điểm nào là UTAD?',
        chart: W(414, 96, DIST1, [ P('PSY.h', 'A', 'navy'), P('BC.h', 'B', 'navy'), P('ST.h', 'C', 'navy'), P('UT.h', 'D', 'navy') ]),
        options: ['A', 'B', 'C', 'D'], answer: 3, fixed: true,
        explain: 'D vượt lên trên đỉnh BC trong giai đoạn C rồi đóng lại bên trong vùng với volume cao.' },
      { level: 2, q: 'Nến phá Ice có volume thấp, đóng ngay dưới Ice, nến sau hồi lên lại trên Ice với volume cao. Kết luận?',
        chart: W(415, 106, ICE.slice(0, 6).concat([ { c: [105.4, 105.5, 103.4, 103.7], vol: 0.6, mark: 'X' }, { c: [103.7, 106.4, 103.6, 106.2], vol: 2.4, mark: 'Y' } ]),
          [ { type: 'line', x1: 'I1', x2: 'end', y: 103.9, color: 'navy', label: 'Ice', labelPos: 'left' }, B('X', 'X', 'navy', true), B('Y', 'Y', 'navy') ]),
        options: ['SOW chất lượng, bán mạnh', 'Phá băng đáng ngờ: thiếu volume và bị kéo lên ngay, có thể là Spring của tái tích lũy', 'LPSY', 'UTAD'], answer: 1,
        explain: 'SOW thật cần volume cao và không bị kéo ngược lên ngay. Ở đây cầu mạnh quay lại: kịch bản phân phối yếu đi.' },
      { level: 2, q: 'Vùng đi ngang sau xu hướng tăng, nhịp giảm volume thấp dần, đáy nâng lên, giá vượt đỉnh vùng và giữ được. Đây là gì?',
        options: ['Phân phối sơ đồ #1', 'Tái tích lũy: hủy kịch bản bán', 'Phân phối sơ đồ #2', 'UTAD'], answer: 1,
        explain: 'Đặc điểm cung cạn, cầu mạnh và vượt đỉnh giữ được là của tái tích lũy, không phải phân phối.' },
      { level: 2, q: 'Ở thị trường cổ phiếu không cho bán khống, kiến thức phân phối dùng để làm gì?',
        options: ['Không có tác dụng', 'Thoát lệnh mua đúng lúc và tránh mua mới trong vùng phân phối', 'Mua thêm khi có UTAD', 'Chỉ để đọc tin tức'], answer: 1,
        explain: 'Nhận diện phân phối giúp bảo vệ lợi nhuận và tránh mua đúng lúc dòng tiền lớn đang bán ra.' },
      { level: 2, q: 'Trong phân phối #2, nến X là đỉnh thấp nhất với volume thấp. Hành động hợp lý?',
        chart: W(416, 96, DIST2, [ P('BC.h', 'BC', 'red'), B('H2', 'X', 'navy'), V('H2', 'Thấp', 'navy') ]),
        options: ['Mua vì giá đang tăng', 'Đặt lệnh bán dưới đáy nến X (LPSY), SL trên đỉnh X', 'Chờ UTAD mới bán', 'Không làm gì'], answer: 1,
        explain: 'Đỉnh hạ dần với volume cạn là LPSY của sơ đồ #2. Không cần chờ UTAD.' },
      { level: 3, q: 'Lệnh bán LPSY: Entry 103.0, SL 104.3, TP 98. R:R xấp xỉ?',
        options: ['1:1.8', '1:2.8', '1:3.8', '1:5'], answer: 2,
        explain: 'Rủi ro 1.3, lợi nhuận 5. 5 / 1.3 ≈ 3.85.' },
      { level: 3, q: 'Điểm BÁN có xác nhận cao nhất trên biểu đồ là điểm nào?',
        chart: W(417, 96, [ ...DIST1, ...MARKDOWN1.slice(0, 3), { to: 101, n: 3, vol: 1.5 } ],
          [ P('BC.h', 'A', 'navy'), P('UT.h', 'B', 'navy'), P('SOW.l', 'C', 'navy', 'below'), P('LPSY.h', 'D', 'navy') ]),
        options: ['A: Buying Climax', 'B: UTAD', 'C: đáy SOW', 'D: LPSY sau SOW'], answer: 3,
        explain: 'D có đủ BC, UTAD, SOW phá Ice và nhịp hồi volume thấp. B giá tốt hơn nhưng ít xác nhận. C là bán đuổi.' },
      { level: 3, q: 'SL cho lệnh bán tại LPSY dưới Ice nên đặt ở đâu?',
        chart: W(418, 106, ICE, [ { type: 'line', x1: 'I1', x2: 'end', y: 103.9, color: 'navy', label: 'Ice', labelPos: 'left' },
          P('BU.l', 'A', 'navy', 'below'), P('BU.h', 'B', 'navy'), P('I1.h', 'C', 'navy'), P('BRK.l', 'D', 'navy', 'below') ]),
        options: ['A: dưới đáy LPSY', 'B: trên Ice / đỉnh LPSY', 'C: trên đỉnh vùng phân phối', 'D: đáy SOW'], answer: 1,
        explain: 'Nếu giá quay lại trên Ice, SOW đã thất bại. SL ngay trên Ice hợp logic và cho R:R tốt. C an toàn nhưng R:R kém.' },
      { level: 3, q: 'Đang chờ UTAD để bán, nhưng các đỉnh hạ dần và SOW vừa phá Ice với volume cao. Quyết định?',
        options: ['Tiếp tục chờ UTAD', 'Chuyển sang kịch bản sơ đồ #2: chờ LPSY volume thấp để bán', 'Mua vì giá đã giảm nhiều', 'Bán đuổi ngay nến SOW với khối lượng gấp ba'], answer: 1,
        explain: 'UTAD không bắt buộc. Cấu trúc đỉnh hạ dần + SOW đã đủ, điểm vào là LPSY.' },
      { level: 3, q: 'Tương ứng của "Jump Across the Creek" trong cấu trúc phân phối là gì?',
        options: ['UTAD', 'Break of Ice (SOW phá Ice)', 'Buying Climax', 'Automatic Reaction'], answer: 1,
        explain: 'JAC vượt Creek để rời tích lũy; Break of Ice phá lớp băng để rời phân phối.' }
    ]
  });
})();
