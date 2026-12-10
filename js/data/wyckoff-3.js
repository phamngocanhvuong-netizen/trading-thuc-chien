/* ==========================================================
   WYCKOFF  |  Bài mới: Biến thể tích lũy – có Spring, không Spring,
               Creek, JAC & Back-up (chèn sau bài 5)
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['wyckoff'] = window.TT_EXTRA['wyckoff'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const V = (x, text, color) => ({ type: 'vnote', x, text, color: color || 'navy' });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const W = (seed, start, seq, ann, height) => ({ seed, start, height: height || 320, volume: true, volAvg: true, seq, ann });

  /* ---------- Sơ đồ dùng lại ---------- */
  // Tích lũy #1: có Spring
  const ACC1 = [ { to: 104, n: 5, vol: 1.2 }, { c: [104, 104.4, 102.6, 103.2], vol: 1.8, mark: 'PS' }, { to: 102.5, n: 1, vol: 1.2 },
    { c: [102.5, 102.7, 99.0, 100.8], vol: 3.2, mark: 'SC' }, { to: 106, n: 3, vol: 1.5, mark: 'AR' }, { to: 100.6, n: 4, vol: 0.9, mark: 'ST' },
    { to: 105, n: 3, vol: 0.9 }, { to: 101.5, n: 3, vol: 0.7 }, { to: 105.5, n: 3, vol: 0.8 }, { to: 101, n: 2, vol: 0.7 },
    { c: [101, 101.2, 98.4, 100.6], vol: 0.6, mark: 'SP' }, { to: 102.2, n: 2, vol: 0.8 }, { c: [102.2, 102.4, 100.5, 102.0], vol: 0.4, mark: 'TS' } ];
  const MARKUP1 = [ { to: 107.4, n: 4, vol: [1.5, 1.8, 2.0, 2.2], mark: 'SOS' }, { to: 106.4, n: 3, vol: 0.6, mark: 'LPS' }, { to: 111, n: 5, vol: 1.5 } ];
  // Tích lũy #2: không Spring, đáy nâng dần
  const ACC2 = [ { to: 104, n: 5, vol: 1.2 }, { c: [104, 104.2, 99.4, 101.0], vol: 3.1, mark: 'SC' }, { to: 106, n: 3, vol: 1.5, mark: 'AR' },
    { to: 100.4, n: 4, vol: 1.0, mark: 'ST' }, { to: 105.2, n: 3, vol: 0.9 }, { to: 101.6, n: 3, vol: 0.7, mark: 'L1' }, { to: 105.6, n: 3, vol: 0.9 },
    { to: 102.8, n: 3, vol: 0.5, mark: 'L2' } ];
  // Creek, JAC & Back-up
  const JAC = [ { to: 106, n: 3, vol: 1.1, mark: 'C1' }, { to: 102.5, n: 3, vol: 0.9 }, { to: 105.8, n: 3, vol: 1.0, mark: 'C2' }, { to: 103, n: 3, vol: 0.7 },
    { to: 105.6, n: 2, vol: 0.8 }, { to: 104.6, n: 1, vol: 0.6 }, { c: [104.6, 108.2, 104.5, 108.0], vol: 2.7, mark: 'JAC' }, { to: 108.8, n: 2, vol: 1.3 },
    { to: 106.6, n: 3, vol: 0.6 }, { c: [106.6, 106.9, 106.1, 106.8], vol: 0.35, mark: 'BU' } ];

  X.lessons.push({
    id: 'l9',
    after: 'l5',
    level: 2,
    duration: '40 phút',
    title: 'Biến thể tích lũy: có Spring, không Spring, JAC & Back-up',
    summary: 'Không phải vùng tích lũy nào cũng giống sơ đồ sách giáo khoa. Bài này so sánh tích lũy có Spring và không Spring, giới thiệu "con lạch" (Creek), cú nhảy qua lạch (JAC) và nhịp quay lại kiểm tra (Back-up).',
    goals: 'Nhận diện được hai sơ đồ tích lũy phổ biến, vẽ đúng đường Creek, đánh giá chất lượng JAC, vào lệnh ở Back-up, và biết khi nào một vùng tưởng là tích lũy đang thất bại.',
    theory: `
    <h2>1. Hai sơ đồ tích lũy cơ bản</h2>
    <div class="def">
      <div>Sơ đồ #1: có Spring</div><div>Giá xuyên xuống dưới đáy vùng (SC/ST) trong giai đoạn C rồi nhanh chóng quay lại. Spring rũ bỏ người nắm giữ yếu và kiểm tra nguồn cung lần cuối.</div>
      <div>Sơ đồ #2: không Spring</div><div>Giá <b>không thủng đáy</b> vùng. Thay vào đó, các đáy trong giai đoạn C <b>nâng dần</b> (LPS cao hơn ST). Nguồn cung đã cạn sớm, dòng tiền lớn không cần rũ bỏ thêm. Đây thường là dấu hiệu cầu mạnh.</div>
    </div>
    <p>Nhiều người chỉ chờ Spring nên bỏ lỡ sơ đồ #2. Trong thực tế, sơ đồ #2 xuất hiện thường xuyên, nhất là ở tài sản có <b>sức mạnh tương đối</b> tốt hơn thị trường chung.</p>

    <h2>2. Creek: "con lạch" của vùng tích lũy</h2>
    <p><b>Creek</b> là đường kháng cự nối các đỉnh nhịp hồi trong vùng tích lũy (thường bắt đầu từ đỉnh AR). Wyckoff hình dung giá như người đi bộ phải "nhảy qua con lạch" để thoát khỏi vùng. Creek không nhất thiết nằm ngang; nó có thể hơi dốc theo các đỉnh.</p>

    <h2>3. JAC: nhảy qua lạch</h2>
    <p><b>Jump Across the Creek (JAC)</b> là nến hoặc chuỗi nến Sign of Strength vượt hẳn Creek. JAC chất lượng có:</p>
    <ul>
      <li>Spread rộng, đóng cửa gần đỉnh, đóng hẳn trên Creek.</li>
      <li>Volume tăng rõ rệt so với các nhịp trong vùng.</li>
      <li>Không bị kéo ngược vào trong vùng ngay ở nến sau.</li>
    </ul>

    <h2>4. Back-up (BU): quay lại kiểm tra</h2>
    <p>Sau JAC, giá thường <b>quay lại kiểm tra Creek</b> (nay đóng vai trò hỗ trợ). Wyckoff gọi đây là Back-up to the edge of the creek, hay LPS của giai đoạn D. Back-up chất lượng có <b>volume thấp, spread hẹp</b> và giữ được trên Creek. Đây là điểm mua có xác nhận cao nhất, đổi lại giá vào kém hơn Spring.</p>

    <h2>5. Khi nào tích lũy thất bại?</h2>
    <ul>
      <li>Giá thủng đáy vùng với <b>spread rộng, volume cao, đóng gần đáy</b>, và nhịp hồi sau đó không quay lại được vào vùng.</li>
      <li>Các nhịp tăng trong vùng có volume thấp dần, các nhịp giảm có volume cao dần (cung chiếm ưu thế).</li>
      <li>Vùng đi ngang khi đó thực chất là <b>tái phân phối</b> trong xu hướng giảm.</li>
    </ul>

    <div class="table-wrap"><table>
      <tr><th>Điểm mua</th><th>Giai đoạn</th><th>Ưu điểm</th><th>Nhược điểm</th></tr>
      <tr><td>Test sau Spring</td><td>C</td><td>Giá tốt nhất, SL ngắn</td><td>Xác nhận ít nhất</td></tr>
      <tr><td>LPS nâng đáy (sơ đồ #2)</td><td>C – D</td><td>Có cấu trúc đáy cao dần</td><td>Dễ nhầm với nhịp hồi thường</td></tr>
      <tr><td>Back-up sau JAC</td><td>D</td><td>Xác nhận cao nhất</td><td>Giá vào cao hơn, có thể không quay lại</td></tr>
    </table></div>

    <div class="summary-box"><b>Tóm tắt</b>: Spring là "món quà", không phải điều kiện bắt buộc. Đáy nâng dần, JAC volume cao và Back-up volume thấp cũng đủ để xác nhận tích lũy.</div>
  `,
    practice: `
    <h2>Quy trình giao dịch JAC – Back-up</h2>
    <ol class="steps">
      <li>Vẽ <b>Creek</b> nối đỉnh AR với các đỉnh nhịp hồi trong vùng.</li>
      <li>Chờ <b>JAC</b>: nến spread rộng, volume cao, đóng hẳn trên Creek. Không mua đuổi ở nến này.</li>
      <li>Chờ <b>Back-up</b>: giá quay về gần Creek với volume thấp, spread hẹp.</li>
      <li><b>Entry</b> trên đỉnh nến Back-up. <b>SL</b> dưới Creek (hoặc dưới đáy Back-up nếu đáy này thấp hơn).</li>
      <li><b>TP</b> theo mục tiêu Nhân – Quả (đếm P&F) hoặc kháng cự lớn tiếp theo.</li>
    </ol>
    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Vùng xuất hiện sau xu hướng giảm, có SC và AR rõ.</li>
      <li>Hoặc có Spring + Test, hoặc có đáy nâng dần trong giai đoạn C.</li>
      <li>JAC đóng hẳn trên Creek với volume trên trung bình rõ rệt.</li>
      <li>Back-up có volume thấp hơn JAC nhiều lần.</li>
      <li>Thị trường chung không ở giai đoạn phân phối hoặc giảm giá.</li>
    </ul>
    <div class="callout warn"><b class="c-title">Lưu ý</b> Nếu Back-up đóng cửa sâu dưới Creek với volume cao, JAC đã thất bại. Thoát lệnh, không "gồng" chờ Spring.</div>
  `,
    examples: [
      {
        title: 'Sơ đồ tích lũy #1: có Spring',
        desc: 'Toàn bộ sự kiện từ PS đến LPS.',
        chart: W(301, 112, [ ...ACC1, ...MARKUP1 ],
          [ P('PS.l', 'PS', 'gray', 'below'), P('SC.l', 'SC', 'teal', 'below'), P('AR.h', 'AR', 'gray'), P('ST.l', 'ST', 'gray', 'below'),
            P('SP.l', 'Spring', 'green', 'below'), P('TS.l', 'Test', 'green', 'below'), P('SOS.h', 'SOS', 'green'), P('LPS.l', 'LPS', 'green', 'below'),
            { type: 'line', x1: 'SC', x2: 'SOS', y: 99, color: 'teal', dash: true },
            { type: 'line', x1: 'AR', x2: 'LPS', y: 106.2, color: 'navy', label: 'Creek', labelPos: 'mid' }, V('SC', 'Cực đại', 'teal'), V('SP', 'Thấp', 'green') ], 460),
        legend: [['teal', 'Dừng xu hướng giảm'], ['gray', 'Xây dựng nguyên nhân'], ['green', 'Kiểm tra và bứt phá']],
        steps: [
          '<b>Giai đoạn A</b>: PS, SC (volume cực đại), AR và ST xác định biên vùng.',
          '<b>Giai đoạn B</b>: giá dao động trong biên, volume giảm dần.',
          '<b>Giai đoạn C</b>: Spring xuyên nhẹ dưới đáy vùng với volume thấp, rồi Test volume rất thấp.',
          '<b>Giai đoạn D</b>: SOS vượt Creek, LPS điều chỉnh nông volume thấp. <b>Giai đoạn E</b>: giá rời vùng.'
        ]
      },
      {
        title: 'Sơ đồ tích lũy #2: không Spring, đáy nâng dần',
        desc: 'Nguồn cung cạn sớm, không cần rũ bỏ.',
        chart: W(302, 112, [ ...ACC2, ...MARKUP1 ],
          [ P('SC.l', 'SC', 'teal', 'below'), P('AR.h', 'AR', 'gray'), P('ST.l', 'ST', 'gray', 'below'), P('L1.l', 'Đáy cao hơn', 'green', 'below'), P('L2.l', 'LPS', 'green', 'below'),
            { type: 'path', points: [ [ 'ST', 'ST.l' ], [ 'L1', 'L1.l' ], [ 'L2', 'L2.l' ] ], color: 'green', dash: true },
            { type: 'line', x1: 'SC', x2: 'L2', y: 99.4, color: 'teal', label: 'Đáy SC', labelPos: 'right', below: true, dash: true }, V('L2', 'Thấp', 'green') ], 440),
        legend: [['green', 'Đáy nâng dần'], ['teal', 'Đáy vùng không bị phá']],
        steps: [
          'SC, AR, ST hình thành bình thường.',
          'Trong giai đoạn C, giá <b>không thủng đáy SC</b>. Đáy sau cao hơn đáy trước: 100.4 → 101.6 → 102.8.',
          'Volume ở mỗi đáy giảm dần. Người bán không còn đủ sức đẩy giá về đáy cũ.',
          'Đáy cuối (LPS) với volume thấp là điểm mua của sơ đồ #2. Sau đó SOS bứt phá.'
        ],
        note: '<p>Không có Spring không có nghĩa là tích lũy yếu. Ngược lại, thường là cầu mạnh hơn.</p>'
      },
      {
        title: 'Creek và cú nhảy qua lạch (JAC)',
        desc: 'Vẽ Creek nối các đỉnh nhịp hồi, chờ nến vượt có volume.',
        chart: W(303, 103, [ ...JAC.slice(0, 8), { to: 111, n: 4, vol: 1.4 } ],
          [ { type: 'seg', x1: 'C1', y1: 'C1.h', x2: 'C2', y2: 'C2.h', extendTo: 'JAC', color: 'navy', label: 'Creek' }, B('JAC', 'JAC', 'green', true), V('JAC', 'Cao', 'green') ], 400),
        legend: [['navy', 'Creek'], ['green', 'Nhảy qua lạch']],
        steps: [
          'Nối các đỉnh nhịp hồi trong vùng để có đường Creek.',
          'Các lần tiếp cận Creek trước đó có volume thấp và bị đẩy lại.',
          'Nến JAC có spread rộng, <b>volume gần gấp 3</b> trung bình, đóng hẳn trên Creek và gần đỉnh nến.',
          'Đây là SOS chất lượng. Nhưng chưa mua đuổi: chờ Back-up.'
        ]
      },
      {
        title: 'Back-up về Creek: điểm mua có xác nhận cao nhất',
        desc: 'Creek đổi vai thành hỗ trợ, volume cạn khi quay lại.',
        chart: W(304, 103, [ ...JAC, { to: 112, n: 5, vol: 1.5 } ],
          [ { type: 'line', x1: 'C1', x2: 'end', y: 106.1, color: 'navy', label: 'Creek', labelPos: 'left' }, B('JAC', 'JAC', 'green'), B('BU', 'Back-up', 'green', true),
            V('JAC', 'Cao', 'green'), V('BU', 'Rất thấp', 'green'), { type: 'trade', x1: 'BU+1', x2: 'end', entry: 107.1, sl: 105.7, tp: 111.6 } ], 420),
        legend: [['navy', 'Creek → hỗ trợ'], ['green', 'JAC và Back-up']],
        steps: [
          'Sau JAC, giá tăng thêm một chút rồi điều chỉnh về Creek.',
          'Nhịp điều chỉnh có volume thấp. Nến Back-up spread hẹp, <b>volume rất thấp</b>, giữ trên Creek.',
          'Entry 107.1 trên đỉnh nến Back-up, SL 105.7 dưới Creek, TP 111.6.',
          'R:R ≈ 1:3.2. Đây là điểm vào có nhiều xác nhận nhất của cả cấu trúc.'
        ]
      },
      {
        title: 'Tích lũy thất bại: vùng đi ngang hóa ra là tái phân phối',
        desc: 'Dấu hiệu nhận biết sớm để không mua nhầm.',
        chart: W(305, 112, [ { to: 104, n: 5, vol: 1.2 }, { c: [104, 104.3, 100.2, 101.4], vol: 2.6, mark: 'SC' }, { to: 105, n: 3, vol: 1.0, mark: 'AR' },
          { to: 101.2, n: 3, vol: 1.5 }, { to: 104.2, n: 3, vol: 0.7 }, { to: 101.0, n: 3, vol: 1.7 }, { to: 103.2, n: 3, vol: 0.6, mark: 'H' },
          { big: -3.2, vol: 2.8, mark: 'BRK' }, { to: 99.4, n: 2, vol: 0.6, mark: 'RB' }, { to: 95, n: 4, vol: 1.6 } ],
          [ { type: 'line', x1: 'SC', x2: 'end', y: 100.2, color: 'red', label: 'Đáy vùng', labelPos: 'left' }, B('BRK', 'Phá xuống', 'red', true), V('BRK', 'Cao', 'red'),
            P('H.h', 'Đỉnh thấp dần', 'orange'), P('RB.h', 'Hồi yếu', 'orange') ], 420),
        legend: [['orange', 'Cầu yếu dần'], ['red', 'Cung thắng']],
        steps: [
          'Vùng đi ngang sau nhịp giảm, trông giống tích lũy.',
          'Nhưng các nhịp giảm trong vùng có <b>volume cao</b>, các nhịp tăng volume thấp và đỉnh thấp dần.',
          'Giá phá đáy vùng bằng nến spread rộng, volume cao, đóng gần đáy. Không có nhịp quay lại vào vùng.',
          'Nhịp hồi yếu dưới đáy vùng xác nhận đây là tái phân phối. Kịch bản tích lũy bị hủy.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Điểm khác biệt chính giữa sơ đồ tích lũy #1 và #2 là gì?',
        options: ['#1 có Spring xuyên đáy vùng, #2 không có Spring và có đáy nâng dần', '#1 không có SC', '#2 không có AR', 'Hai sơ đồ giống hệt nhau'], answer: 0,
        explain: 'Sơ đồ #2 cho thấy nguồn cung cạn sớm, giá không cần thủng đáy vùng để rũ bỏ.' },
      { level: 1, q: '"Creek" trong phương pháp Wyckoff là gì?',
        options: ['Đường hỗ trợ đáy vùng', 'Đường kháng cự nối các đỉnh nhịp hồi trong vùng tích lũy', 'Đường trung bình động 20', 'Vùng giá có volume thấp nhất'], answer: 1,
        explain: 'Creek là "con lạch" giá phải nhảy qua để rời vùng tích lũy, thường bắt đầu từ đỉnh AR.' },
      { level: 1, q: 'Quan sát các đáy được đánh dấu trong vùng. Đây là sơ đồ tích lũy nào?',
        chart: W(311, 112, ACC2, [ P('ST.l', '1', 'navy', 'below'), P('L1.l', '2', 'navy', 'below'), P('L2.l', '3', 'navy', 'below'),
          { type: 'line', x1: 'SC', y: 99.4, color: 'teal', label: 'Đáy SC', labelPos: 'right', below: true, dash: true } ]),
        options: ['Sơ đồ #1 có Spring', 'Sơ đồ #2 không Spring, đáy nâng dần', 'Phân phối', 'Không phải tích lũy'], answer: 1,
        explain: 'Không đáy nào thủng đáy SC, các đáy cao dần với volume giảm dần: sơ đồ #2.' },
      { level: 1, q: 'Nến X vượt đường Creek. Theo Wyckoff, nến này gọi là gì?',
        chart: W(312, 103, JAC.slice(0, 7), [ { type: 'seg', x1: 'C1', y1: 'C1.h', x2: 'C2', y2: 'C2.h', extendTo: 'JAC', color: 'navy', label: 'Creek' }, B('JAC', 'X', 'navy', true) ]),
        options: ['Spring', 'JAC (Jump Across the Creek)', 'UTAD', 'Secondary Test'], answer: 1,
        explain: 'Nến spread rộng, volume cao, đóng hẳn trên Creek: cú nhảy qua lạch, một dạng SOS.' },
      { level: 2, q: 'Sau JAC, nến BU quay về gần Creek. Đánh giá nến này?',
        chart: W(313, 103, JAC, [ { type: 'line', x1: 'C1', x2: 'end', y: 106.1, color: 'navy', label: 'Creek', labelPos: 'left' }, B('JAC', 'JAC', 'green'), B('BU', 'BU', 'navy', true), V('BU', '?', 'navy') ]),
        options: ['Back-up chất lượng: volume rất thấp, giữ trên Creek, điểm mua', 'JAC thất bại, bán', 'UTAD', 'Selling Climax'], answer: 0,
        explain: 'Volume cạn, spread hẹp, giá giữ trên Creek đã đổi vai thành hỗ trợ: Back-up thành công.' },
      { level: 2, q: 'JAC chất lượng cần có đặc điểm nào?',
        options: ['Volume thấp, râu trên dài', 'Spread rộng, volume tăng rõ, đóng cửa hẳn trên Creek gần đỉnh nến', 'Đóng cửa ngay dưới Creek', 'Xuất hiện trước Selling Climax'], answer: 1,
        explain: 'JAC là Sign of Strength: cần cả nỗ lực (volume) lẫn kết quả (vượt và đóng trên Creek).' },
      { level: 2, q: 'Sau JAC, nến X quay lại, đóng cửa sâu dưới Creek với spread rộng và volume cao. Kết luận?',
        chart: W(314, 103, JAC.slice(0, 9).concat([ { big: -2.6, vol: 2.4, mark: 'X' } ]),
          [ { type: 'line', x1: 'C1', x2: 'end', y: 106.1, color: 'navy', label: 'Creek', labelPos: 'left' }, B('JAC', 'JAC', 'green'), B('X', 'X', 'navy', true), V('X', 'Cao', 'navy') ]),
        options: ['Back-up thành công, mua thêm', 'JAC thất bại: thoát lệnh mua', 'Spring, mua mạnh', 'Không có ý nghĩa'], answer: 1,
        explain: 'Back-up phải có volume thấp và giữ được Creek. Đóng sâu dưới Creek với volume cao là cung đã quay lại.' },
      { level: 2, q: 'Trong sơ đồ tích lũy #1, điểm nào là Spring?',
        chart: W(315, 112, ACC1, [ P('SC.l', 'A', 'navy', 'below'), P('AR.h', 'B', 'navy'), P('ST.l', 'C', 'navy', 'below'), P('SP.l', 'D', 'navy', 'below') ]),
        options: ['A', 'B', 'C', 'D'], answer: 3, fixed: true,
        explain: 'D xuyên xuống dưới đáy SC/ST trong giai đoạn C rồi đóng cửa lại gần vùng, với volume thấp.' },
      { level: 2, q: 'Vùng đi ngang có các nhịp giảm volume cao, nhịp tăng volume thấp, đỉnh thấp dần. Kết luận?',
        chart: W(316, 112, [ { to: 104, n: 5, vol: 1.2 }, { c: [104, 104.3, 100.2, 101.4], vol: 2.6, mark: 'SC' }, { to: 105, n: 3, vol: 1.0 },
          { to: 101.2, n: 3, vol: 1.5 }, { to: 104.2, n: 3, vol: 0.7 }, { to: 101.0, n: 3, vol: 1.7 }, { to: 103.2, n: 3, vol: 0.6 } ], []),
        options: ['Tích lũy mạnh, mua ngay', 'Cung chiếm ưu thế: nhiều khả năng là tái phân phối, không mua', 'Sơ đồ tích lũy #2', 'JAC sắp xảy ra'], answer: 1,
        explain: 'Trong tích lũy thật, nhịp giảm phải có volume thấp dần. Ở đây ngược lại: người bán vẫn đang tích cực.' },
      { level: 2, q: 'Vì sao sơ đồ #2 (không Spring) thường xuất hiện ở cổ phiếu mạnh hơn thị trường chung?',
        options: ['Vì cổ phiếu mạnh không có người bán', 'Vì cầu đủ mạnh để hấp thụ cung sớm, dòng tiền lớn không cần rũ bỏ thêm', 'Vì cổ phiếu mạnh luôn tăng', 'Không có lý do'], answer: 1,
        explain: 'Khi thị trường chung tạo đáy mới mà cổ phiếu vẫn giữ đáy cao dần, cầu đối với cổ phiếu đó rất mạnh.' },
      { level: 3, q: 'Lệnh mua tại Back-up: Entry 107.1, SL 105.7, TP 111.6. R:R xấp xỉ?',
        options: ['1:1.5', '1:2.2', '1:3.2', '1:4.5'], answer: 2,
        explain: 'Rủi ro 1.4, lợi nhuận 4.5. 4.5 / 1.4 ≈ 3.2.' },
      { level: 3, q: 'Điểm mua có xác nhận cao nhất trên biểu đồ là điểm nào?',
        chart: W(317, 112, [ ...ACC1, { to: 107.4, n: 4, vol: [1.5, 1.8, 2.0, 2.2], mark: 'SOS' }, { to: 106.4, n: 3, vol: 0.6, mark: 'LPS' }, { to: 110, n: 3, vol: 1.5 } ],
          [ P('SC.l', 'A', 'navy', 'below'), P('SP.l', 'B', 'navy', 'below'), P('SOS.h', 'C', 'navy'), P('LPS.l', 'D', 'navy', 'below') ]),
        options: ['A: Selling Climax', 'B: Spring', 'C: đỉnh SOS', 'D: LPS / Back-up sau SOS'], answer: 3,
        explain: 'D có đủ chuỗi xác nhận: Spring, Test, SOS vượt Creek và nhịp hồi volume thấp. B giá tốt hơn nhưng ít xác nhận hơn. C là mua đuổi.' },
      { level: 3, q: 'Đặt SL cho lệnh mua tại Back-up về Creek. Vị trí hợp lý nhất?',
        chart: W(318, 103, JAC, [ { type: 'line', x1: 'C1', x2: 'end', y: 106.1, color: 'navy', label: 'Creek', labelPos: 'left' },
          P('BU.h', 'A', 'navy'), P('BU.l', 'B', 'navy', 'below'), P('C2.l', 'C', 'navy', 'below'), P('0.o', 'D', 'navy', 'below') ]),
        options: ['A: trên đỉnh nến Back-up', 'B: dưới Creek / đáy nến Back-up', 'C: giữa vùng tích lũy', 'D: đáy đầu biểu đồ'], answer: 1,
        explain: 'Nếu giá đóng dưới Creek, JAC đã thất bại. SL ngay dưới Creek vừa hợp logic vừa cho R:R tốt.' },
      { level: 3, q: 'Đang chờ Spring trong một vùng tích lũy, nhưng các đáy nâng dần và giá vừa có JAC volume cao. Quyết định hợp lý?',
        options: ['Tiếp tục chờ Spring, không mua', 'Chuyển sang kịch bản sơ đồ #2: chờ Back-up volume thấp để mua', 'Bán khống vì không có Spring', 'Mua đuổi ngay nến JAC với khối lượng gấp ba'], answer: 1,
        explain: 'Spring không bắt buộc. Khi cấu trúc cho thấy sơ đồ #2, điểm mua hợp lý là Back-up sau JAC.' },
      { level: 3, q: 'Một vùng có Spring nhưng Spring có spread rộng, volume rất cao, đóng sát đáy và nến sau tiếp tục giảm. Đây là gì?',
        options: ['Spring #3 hoàn hảo', 'Không phải Spring: là phá vỡ thật, tích lũy thất bại', 'JAC', 'Back-up'], answer: 1,
        explain: 'Spring phải quay lại vào vùng nhanh chóng. Đóng sát đáy với volume cao và không hồi lại nghĩa là cung đã thắng.' }
    ]
  });
})();
