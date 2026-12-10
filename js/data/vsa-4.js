/* ==========================================================
   VSA  |  Bài mới: Tín hiệu nâng cao – đảo chiều hai nến, Pseudo Upthrust,
           bẫy giá & Bag Holding (chèn sau bài 6)
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['vsa'] = window.TT_EXTRA['vsa'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const V = (x, text, color) => ({ type: 'vnote', x, text, color: color || 'navy' });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });

  /* ---------- Chuỗi giá dùng lại ---------- */
  const TOPREV = [ { to: 106, n: 6, vol: 1.2 }, { c: [106, 108, 105.9, 107.9], vol: 2.2, mark: 'R1' }, { c: [107.9, 108.2, 105.4, 105.5], vol: 2.6, mark: 'R2' } ];
  const BOTREV = [ { to: 104, n: 6, vol: 1.2 }, { c: [104, 104.1, 101.9, 102.1], vol: 2.3, mark: 'R1' }, { c: [102.1, 104.6, 101.8, 104.5], vol: 2.6, mark: 'R2' } ];
  const PSEUDO = [ { to: 100, n: 4, vol: 1.3 }, { c: [100, 100.4, 98.6, 100.1], vol: 2.8, mark: 'SV' }, { to: 103, n: 4, vol: 1.4 },
    { to: 102, n: 2, vol: 0.6 }, { to: 103.8, n: 2, vol: 1.0, mark: 'H' }, { c: [103.6, 104.6, 103.4, 103.5], vol: 0.5, mark: 'PU' }, { to: 103.1, n: 1, vol: 0.5 } ];
  const TRAPUP = [ { to: 104, n: 4, vol: 1.2, mark: 'R' }, { to: 101.5, n: 3, vol: 1.0 }, { to: 103.8, n: 3, vol: 1.1 },
    { to: 105, n: 2, vol: [0.6, 0.5], mark: 'BO' }, { c: [105, 105.2, 103.4, 103.5], vol: 1.9, mark: 'REV' } ];
  const BAG = [ { to: 108, n: 5, vol: 1.1 }, { c: [108, 108.2, 106.2, 106.5], vol: 2.4, mark: 'G1' }, { c: [106.5, 106.9, 105.3, 105.8], vol: 2.8 },
    { c: [105.8, 106.1, 104.6, 105.3], vol: 3.0 }, { c: [105.3, 105.6, 104.4, 105.2], vol: 3.1, mark: 'G4' }, { to: 105.8, n: 2, vol: 1.0 },
    { c: [105.6, 105.8, 104.7, 105.5], vol: 0.4, mark: 'T' } ];

  X.lessons.push({
    id: 'l10',
    after: 'l6',
    level: 3,
    duration: '40 phút',
    title: 'Tín hiệu nâng cao: đảo chiều hai nến, Pseudo Upthrust & bẫy giá',
    summary: 'Đọc các tổ hợp nhiều nến cho thấy rõ ý đồ của dòng tiền lớn: đảo chiều hai nến, Upthrust giả volume thấp, bẫy tăng/bẫy giảm và hiện tượng "ôm hàng" (Bag Holding) cuối xu hướng giảm.',
    goals: 'Nhận diện đúng bốn tổ hợp nâng cao, hiểu vì sao cùng một hình dáng nến có thể mang ý nghĩa ngược nhau tùy volume và bối cảnh, và biết cách đặt lệnh cho từng tổ hợp.',
    theory: `
    <h2>1. Vì sao cần tín hiệu tổ hợp?</h2>
    <p>Một nến đơn lẻ dễ bị nhiễu. Khi hai hoặc nhiều nến liên tiếp cùng kể một câu chuyện, ý đồ của dòng tiền lớn hiện ra rõ hơn nhiều. Bài này tập trung vào bốn tổ hợp mà người giao dịch VSA có kinh nghiệm hay dùng.</p>

    <h2>2. Đảo chiều hai nến (Two-bar Reversal)</h2>
    <div class="def">
      <div>Đảo chiều đỉnh</div><div>Nến 1 tăng spread rộng, volume cao: đám đông hào hứng mua. Nến 2 giảm, volume cao, <b>đóng cửa dưới đáy nến 1</b>. Toàn bộ người mua ở nến 1 lập tức bị lỗ và bị kẹt.</div>
      <div>Đảo chiều đáy</div><div>Nến 1 giảm spread rộng, volume cao: đám đông hoảng loạn bán. Nến 2 tăng, volume cao, <b>đóng cửa trên đỉnh nến 1</b>. Người bán ở nến 1 bị kẹt.</div>
    </div>
    <p><b>Điều kiện</b>: cả hai nến có volume trên trung bình; nến 2 đóng cửa vượt cực trị của nến 1; tổ hợp xuất hiện sau một nhịp đi dài hoặc tại vùng cung/cầu cũ.</p>

    <h2>3. Pseudo Upthrust: Upthrust "giả"</h2>
    <p>Hình dáng giống hệt Upthrust: râu trên dài, đóng cửa gần đáy. Khác biệt nằm ở <b>volume thấp</b> và <b>bối cảnh nền mạnh</b> (vừa có Stopping Volume, Test thành công, xu hướng tăng hài hòa). Volume thấp nghĩa là không có lượng bán thật. Mục đích của nến này là dụ người bán khống và làm người mua hoảng sợ thoát lệnh. Sau Pseudo Upthrust, giá thường <b>tăng tiếp</b>.</p>
    <div class="callout warn"><b class="c-title">Cùng hình, khác nghĩa</b> Upthrust volume cao trong bối cảnh yếu là tín hiệu bán. Upthrust volume thấp trong bối cảnh mạnh thường là cái bẫy. Volume và bối cảnh quyết định, không phải hình dáng nến.</div>

    <h2>4. Bẫy tăng và bẫy giảm (Trap Move)</h2>
    <p><b>Bẫy tăng</b>: giá phá lên trên kháng cự nhưng <b>volume thấp</b> (không có cầu thật), sau đó một nến giảm volume cao đóng lại bên trong vùng. Người mua phá vỡ bị kẹt phía trên. <b>Bẫy giảm</b> là hình ảnh đối xứng dưới hỗ trợ. Có thể xem đây là Upthrust/Shakeout trải dài qua nhiều nến.</p>

    <h2>5. Bag Holding: dòng tiền lớn "ôm hàng"</h2>
    <p>Cuối một xu hướng giảm dài, xuất hiện <b>chuỗi nhiều nến giảm với volume cực lớn</b> trong vài phiên, nhưng mỗi nến giảm được ít hơn nến trước và giá dần ngừng giảm. Dòng tiền chuyên nghiệp đang nhận toàn bộ hàng bán tháo qua nhiều phiên, chứ không chỉ trong một nến như Selling Climax. Sau Bag Holding thường có Test volume thấp.</p>

    <div class="table-wrap"><table>
      <tr><th>Tổ hợp</th><th>Volume</th><th>Bối cảnh</th><th>Hướng giao dịch</th></tr>
      <tr><td>Đảo chiều đỉnh</td><td>Cao ở cả hai nến</td><td>Sau nhịp tăng dài / tại kháng cự</td><td>Bán</td></tr>
      <tr><td>Đảo chiều đáy</td><td>Cao ở cả hai nến</td><td>Sau nhịp giảm dài / tại hỗ trợ</td><td>Mua</td></tr>
      <tr><td>Pseudo Upthrust</td><td>Thấp</td><td>Nền mạnh</td><td>Mua (bẫy người bán)</td></tr>
      <tr><td>Bẫy tăng</td><td>Phá vỡ thấp, đảo chiều cao</td><td>Tại kháng cự</td><td>Bán</td></tr>
      <tr><td>Bag Holding</td><td>Cực cao nhiều nến</td><td>Cuối xu hướng giảm</td><td>Chờ Test rồi mua</td></tr>
    </table></div>

    <div class="summary-box"><b>Tóm tắt</b>: Hãy hỏi "ai đang bị kẹt?". Đảo chiều hai nến kẹt người theo nến 1. Pseudo Upthrust kẹt người bán khống. Bẫy tăng kẹt người mua phá vỡ. Bag Holding kẹt người bán tháo muộn.</div>
  `,
    practice: `
    <h2>Lập lệnh cho từng tổ hợp</h2>
    <div class="table-wrap"><table>
      <tr><th>Tổ hợp</th><th>Entry</th><th>Stop loss</th></tr>
      <tr><td>Đảo chiều đỉnh</td><td>Dưới đáy nến 2, hoặc chờ nhịp hồi volume thấp</td><td>Trên đỉnh cao nhất của hai nến</td></tr>
      <tr><td>Đảo chiều đáy</td><td>Trên đỉnh nến 2, hoặc chờ Test</td><td>Dưới đáy thấp nhất của hai nến</td></tr>
      <tr><td>Pseudo Upthrust</td><td>Trên đỉnh nến kế tiếp khi giá tăng lại</td><td>Dưới đáy nhịp điều chỉnh gần nhất</td></tr>
      <tr><td>Bẫy tăng</td><td>Dưới đáy nến đảo chiều</td><td>Trên đỉnh nhịp phá vỡ giả</td></tr>
      <tr><td>Bag Holding</td><td>Trên đỉnh nến Test volume thấp</td><td>Dưới đáy vùng ôm hàng</td></tr>
    </table></div>

    <h3>Checklist</h3>
    <ul class="checklist">
      <li>Xác định bối cảnh nền trước: mạnh, yếu hay trung tính.</li>
      <li>So volume từng nến với đường trung bình, không chỉ nhìn hình dáng.</li>
      <li>Tổ hợp xuất hiện tại vùng giá có ý nghĩa (cung/cầu cũ, biên vùng đi ngang).</li>
      <li>Trả lời được câu hỏi "ai đang bị kẹt?" trước khi vào lệnh.</li>
      <li>R:R tối thiểu 1:2 tới vùng cản kế tiếp.</li>
    </ul>
    <div class="callout tip"><b class="c-title">Mẹo</b> Khi phân vân giữa Upthrust thật và Pseudo Upthrust, hãy chờ thêm một nến. Nến sau giảm với volume tăng: Upthrust thật. Nến sau giảm nhẹ volume thấp rồi tăng lại: Pseudo Upthrust.</div>
  `,
    examples: [
      {
        title: 'Đảo chiều hai nến ở đỉnh',
        desc: 'Nến tăng hào hứng bị nến giảm "nuốt" ngay phiên sau.',
        chart: { seed: 61, start: 100, height: 400, volume: true, volAvg: true,
          seq: [ ...TOPREV, { to: 102, n: 5, vol: 1.4 } ],
          ann: [ B('R1', 'Nến 1', 'green'), B('R2', 'Nến 2', 'red', true),
            V('R1', 'Cao', 'green'), V('R2', 'Cao', 'red'),
            { type: 'trade', x1: 'R2+1', x2: 'end', entry: 105.3, sl: 108.4, tp: 99.5 } ] },
        legend: [['green', 'Đám đông mua'], ['red', 'Người mua bị kẹt']],
        steps: [
          'Sau nhịp tăng dài, nến 1 tăng spread rộng, volume cao: đám đông mua đuổi.',
          'Nến 2 giảm, volume còn cao hơn, <b>đóng cửa dưới đáy nến 1</b> (105.9).',
          'Mọi người mua ở nến 1 đều đang lỗ. Khi họ cắt lỗ, áp lực bán tăng thêm.',
          'Entry dưới đáy nến 2, SL trên đỉnh cao nhất 108.2, TP vùng hỗ trợ phía dưới.'
        ],
        note: '<p>Nếu SL quá xa so với mục tiêu, chờ nhịp hồi volume thấp (No Demand) để vào với SL ngắn hơn.</p>'
      },
      {
        title: 'Đảo chiều hai nến ở đáy',
        desc: 'Nến bán tháo bị nến tăng mạnh "nuốt" ngay phiên sau.',
        chart: { seed: 62, start: 110, height: 400, volume: true, volAvg: true,
          seq: [ ...BOTREV, { to: 108, n: 5, vol: 1.3 } ],
          ann: [ B('R1', 'Nến 1', 'red', true), B('R2', 'Nến 2', 'green'), V('R1', 'Cao', 'red'), V('R2', 'Cao', 'green'),
            { type: 'trade', x1: 'R2+1', x2: 'end', entry: 104.7, sl: 101.6, tp: 110.5 } ] },
        legend: [['red', 'Bán tháo'], ['green', 'Người bán bị kẹt']],
        steps: [
          'Xu hướng giảm, nến 1 giảm mạnh với volume cao: đám đông hoảng loạn.',
          'Nến 2 tăng, volume cao hơn, <b>đóng cửa trên đỉnh nến 1</b>.',
          'Người bán ở nến 1 bị kẹt. Lệnh cắt lỗ của họ là lệnh mua, đẩy giá lên thêm.',
          'Entry trên đỉnh nến 2, SL dưới đáy thấp nhất 101.8, TP kháng cự trên.'
        ]
      },
      {
        title: 'Pseudo Upthrust: râu trên dài nhưng volume thấp',
        desc: 'Bối cảnh nền mạnh khiến Upthrust trở thành cái bẫy.',
        chart: { seed: 63, start: 104, height: 420, volume: true, volAvg: true,
          seq: [ ...PSEUDO, { to: 107.5, n: 5, vol: 1.5 } ],
          ann: [ B('SV', 'Stopping Vol', 'teal', true), B('PU', 'Pseudo UT', 'orange'), V('SV', 'Cao', 'teal'), V('PU', 'Thấp', 'orange'),
            { type: 'trade', x1: 'PU+2', x2: 'end', entry: 103.9, sl: 102.6, tp: 107.3 } ] },
        legend: [['teal', 'Nền mạnh'], ['orange', 'Upthrust giả']],
        steps: [
          '<b>Bối cảnh</b>: Stopping Volume chặn đà giảm, giá tăng hài hòa.',
          'Nến PU có râu trên dài, đóng gần đáy, trông như Upthrust.',
          'Nhưng volume <b>rất thấp</b>: không có lượng bán thật. Người bán khống bị dụ vào, người mua sợ hãi thoát ra.',
          'Nến sau giảm nhẹ, volume thấp. Khi giá tăng lại vượt 103.9, vào lệnh mua với SL dưới đáy điều chỉnh.'
        ],
        note: '<p>Nếu chỉ nhìn hình dáng nến, bạn sẽ bán đúng lúc dòng tiền lớn chuẩn bị đẩy giá.</p>'
      },
      {
        title: 'Bẫy tăng: phá kháng cự với volume thấp',
        desc: 'Cú phá vỡ không có cầu thật và bị đảo chiều ngay.',
        chart: { seed: 64, start: 100, height: 400, volume: true, volAvg: true,
          seq: [ ...TRAPUP, { to: 100.5, n: 4, vol: 1.4 } ],
          ann: [ { type: 'line', x1: 'R', y: 104.1, color: 'red', label: 'Kháng cự', labelPos: 'left' },
            B('BO-1', 'Phá vỡ vol thấp', 'orange', false, 'BO'), B('REV', 'Đảo chiều', 'red', true), V('BO', 'Thấp', 'orange'), V('REV', 'Cao', 'red') ] },
        legend: [['orange', 'Phá vỡ thiếu cầu'], ['red', 'Bẫy đóng lại']],
        steps: [
          'Giá dao động dưới kháng cự 104.',
          'Hai nến phá lên trên kháng cự nhưng volume <b>thấp hơn trung bình</b>: không có cầu thật đứng sau.',
          'Nến tiếp theo giảm mạnh, volume cao, đóng cửa lại dưới kháng cự. Người mua phá vỡ bị kẹt phía trên.',
          'Entry dưới đáy nến đảo chiều, SL trên đỉnh nhịp phá vỡ giả, TP biên dưới vùng đi ngang.'
        ]
      },
      {
        title: 'Bag Holding cuối xu hướng giảm',
        desc: 'Bốn nến giảm volume cực lớn, mỗi nến giảm ít hơn nến trước.',
        chart: { seed: 65, start: 112, height: 420, volume: true, volAvg: true,
          seq: [ ...BAG, { to: 109, n: 5, vol: 1.4 } ],
          ann: [ { type: 'zone', x1: 'G1', x2: 'G4', y1: 104.4, y2: 108.2, color: 'teal', opacity: 0.1, label: 'Ôm hàng', labelPos: 'left', labelBelow: true },
            V('G1+2', 'Cực cao', 'teal'), B('T', 'Test', 'green', true), V('T', 'Thấp', 'green'),
            { type: 'trade', x1: 'T+1', x2: 'end', entry: 106, sl: 104.2, tp: 108.8 } ] },
        legend: [['teal', 'Dòng tiền lớn nhận hàng'], ['green', 'Test xác nhận']],
        steps: [
          'Xu hướng giảm dài. Bốn nến giảm liên tiếp với volume tăng dần lên mức cực cao.',
          'Quãng giảm mỗi nến nhỏ dần, đáy nến cuối gần như bằng nến trước, đóng cửa xa đáy.',
          'Dòng tiền lớn đang nhận toàn bộ hàng bán tháo qua nhiều phiên: <b>Bag Holding</b>.',
          'Test volume rất thấp xác nhận nguồn cung đã cạn. Entry trên đỉnh nến Test, SL dưới đáy vùng ôm hàng.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Điều kiện then chốt của đảo chiều hai nến ở đỉnh là gì?',
        options: ['Nến 2 đóng cửa dưới đáy nến 1, cả hai nến có volume cao', 'Nến 2 là Doji', 'Hai nến cùng màu', 'Volume cả hai nến thấp'], answer: 0,
        explain: 'Nến 2 phải đóng cửa vượt cực trị nến 1 để mọi người mua ở nến 1 bị kẹt. Volume cao cho thấy có sự tham gia lớn.' },
      { level: 1, q: 'Pseudo Upthrust khác Upthrust thật ở điểm nào?',
        options: ['Râu dưới dài hơn', 'Volume thấp và xuất hiện trong bối cảnh nền mạnh', 'Đóng cửa gần đỉnh', 'Chỉ xuất hiện trên khung tuần'], answer: 1,
        explain: 'Hình dáng giống nhau. Volume thấp nghĩa là không có lượng bán thật, và bối cảnh nền mạnh khiến nó thường là cái bẫy.' },
      { level: 1, q: 'Quan sát nến 1 và nến 2. Đây là tổ hợp gì?',
        chart: { seed: 71, start: 100, height: 320, volume: true, volAvg: true, seq: TOPREV,
          ann: [ B('R1', '1', 'navy'), B('R2', '2', 'navy', true) ] },
        options: ['Đảo chiều hai nến ở đỉnh', 'Đảo chiều hai nến ở đáy', 'No Supply', 'Pseudo Upthrust'], answer: 0,
        explain: 'Nến 1 tăng mạnh volume cao, nến 2 giảm volume cao và đóng dưới đáy nến 1, sau nhịp tăng dài.' },
      { level: 1, q: 'Quan sát nến 1 và nến 2 sau nhịp giảm. Hướng giao dịch hợp lý?',
        chart: { seed: 72, start: 110, height: 320, volume: true, volAvg: true, seq: BOTREV,
          ann: [ B('R1', '1', 'navy', true), B('R2', '2', 'navy') ] },
        options: ['Bán vì xu hướng giảm', 'Mua: đảo chiều hai nến ở đáy, người bán ở nến 1 bị kẹt', 'Đứng ngoài vì volume cao là xấu', 'Bán khi giá vượt đỉnh nến 2'], answer: 1,
        explain: 'Nến 2 tăng đóng trên đỉnh nến 1 với volume cao: đảo chiều đáy. Entry trên đỉnh nến 2, SL dưới đáy thấp nhất.' },
      { level: 2, q: 'Nến PU có râu trên dài, đóng gần đáy. Dựa vào bối cảnh và volume, nên hiểu thế nào?',
        chart: { seed: 73, start: 104, height: 340, volume: true, volAvg: true, seq: PSEUDO,
          ann: [ B('SV', 'SV', 'teal', true), B('PU', 'PU', 'navy'), V('PU', '?', 'navy') ] },
        options: ['Upthrust thật, bán ngay', 'Pseudo Upthrust: volume thấp trong nền mạnh, nhiều khả năng là bẫy và giá tăng tiếp', 'Buying Climax', 'Đảo chiều hai nến'], answer: 1,
        explain: 'Volume rất thấp, phía trước là Stopping Volume và nhịp tăng hài hòa. Không có lượng bán thật đứng sau râu trên.' },
      { level: 2, q: 'Giá phá lên kháng cự bằng hai nến volume thấp, rồi nến X giảm volume cao đóng lại dưới kháng cự. Đây là gì?',
        chart: { seed: 74, start: 100, height: 320, volume: true, volAvg: true, seq: TRAPUP,
          ann: [ { type: 'line', x1: 'R', y: 104.1, color: 'red', label: 'Kháng cự', labelPos: 'left' }, B('REV', 'X', 'navy', true) ] },
        options: ['Phá vỡ thật, chờ mua retest', 'Bẫy tăng: người mua phá vỡ bị kẹt, tín hiệu bán', 'No Supply', 'Shakeout'], answer: 1,
        explain: 'Phá vỡ không có volume ủng hộ, sau đó bị đảo chiều bằng nến volume cao. Đây là bẫy tăng, tương tự Upthrust nhiều nến.' },
      { level: 2, q: 'Vùng được đánh dấu cuối xu hướng giảm có đặc điểm gì?',
        chart: { seed: 75, start: 112, height: 340, volume: true, volAvg: true, seq: BAG.slice(0, 5),
          ann: [ B('G1', '?', 'navy', true, 'G4') ] },
        options: ['Áp lực bán tăng, xu hướng giảm mạnh lên', 'Bag Holding: volume cực cao nhiều nến nhưng giá giảm chậm dần, dòng tiền lớn nhận hàng', 'No Demand', 'Upthrust'], answer: 1,
        explain: 'Volume tăng dần, quãng giảm nhỏ dần, đóng cửa xa đáy. Lượng bán tháo đang bị nhận hết qua nhiều phiên.' },
      { level: 2, q: 'Đảo chiều hai nến ở đỉnh: đỉnh cao nhất 108.2, đáy nến 2 là 105.4. Stop loss hợp lý cho lệnh bán ở đâu?',
        options: ['105.6, ngay trên đáy nến 2', 'Trên 108.2, đỉnh cao nhất của tổ hợp', '107.0, giữa thân nến 1', 'Không cần SL'], answer: 1,
        explain: 'Tổ hợp chỉ sai khi giá vượt lại đỉnh cao nhất. SL đặt ngay trên đó cộng một khoảng nhỏ.' },
      { level: 2, q: 'Sau nến nghi là Pseudo Upthrust, nến kế tiếp giảm mạnh, spread rộng, volume cao gấp 2 lần trung bình. Kết luận?',
        options: ['Vẫn là Pseudo Upthrust, mua thêm', 'Cung thật đã xuất hiện: đây là Upthrust thật, hủy ý tưởng mua', 'Đây là No Supply', 'Không có ý nghĩa'], answer: 1,
        explain: 'Pseudo Upthrust phải được theo sau bởi nhịp giảm volume thấp. Volume cao ở nến giảm cho thấy có người bán lớn.' },
      { level: 2, q: 'Câu hỏi quan trọng nhất khi đọc một tổ hợp nâng cao là gì?',
        options: ['Nến có màu gì?', 'Ai đang bị kẹt và họ sẽ phải làm gì?', 'Chỉ báo RSI đang ở đâu?', 'Hôm nay là thứ mấy?'], answer: 1,
        explain: 'Người bị kẹt buộc phải cắt lỗ. Lệnh cắt lỗ của họ là nhiên liệu cho chuyển động tiếp theo.' },
      { level: 3, q: 'Nến U có hình dáng Upthrust tại kháng cự. Volume của nến U thế nào và nên làm gì?',
        chart: { seed: 76, start: 100, height: 340, volume: true, volAvg: true,
          seq: [ { to: 106, n: 6, vol: 1.4, mark: 'H1' }, { to: 103.5, n: 3, vol: 1.0 }, { to: 105.6, n: 3, vol: 1.1 },
            { c: [105.7, 107.2, 105.4, 105.5], vol: 2.9, mark: 'U' }, { to: 102, n: 4, vol: 1.7 } ],
          ann: [ { type: 'line', x1: 'H1', y: 106.2, color: 'red', label: 'Kháng cự', labelPos: 'left' }, B('U', 'U', 'navy'), V('U', '?', 'navy') ] },
        options: ['Volume thấp, là Pseudo Upthrust, mua', 'Volume rất cao, là Upthrust thật tại kháng cự, tìm điểm bán', 'Volume trung bình, không giao dịch', 'Đây là Stopping Volume'], answer: 1,
        explain: 'Volume nến U gần 3 lần trung bình, râu trên dài vượt kháng cự rồi đóng thấp: lượng bán lớn thật. Đây là Upthrust thật.' },
      { level: 3, q: 'Lệnh mua theo đảo chiều đáy: Entry 104.7, SL 101.6, TP 110.5. R:R xấp xỉ?',
        options: ['1:1', '1:1.9', '1:2.5', '1:3.5'], answer: 1,
        explain: 'Rủi ro 3.1 điểm, lợi nhuận 5.8 điểm. 5.8 / 3.1 ≈ 1.87, xấp xỉ 1:1.9. SL xa là nhược điểm của tổ hợp này.' },
      { level: 3, q: 'Với R:R chỉ khoảng 1:1.9 khi vào ngay sau đảo chiều đáy, cách cải thiện hợp lý nhất là gì?',
        options: ['Bỏ SL', 'Chờ Test volume thấp sau tổ hợp để vào với SL ngắn hơn', 'Tăng khối lượng gấp đôi', 'Dời TP xa gấp ba lần mà không có lý do'], answer: 1,
        explain: 'Test volume thấp cho điểm vào gần vùng hỗ trợ hơn, SL ngắn hơn, R:R tốt hơn, đồng thời thêm một lớp xác nhận.' },
      { level: 3, q: 'Điểm vào lệnh MUA hợp lý nhất trên biểu đồ là điểm nào?',
        chart: { seed: 77, start: 112, height: 340, volume: true, volAvg: true,
          seq: [ ...BAG, { to: 109, n: 4, vol: 1.4, mark: 'Z' } ],
          ann: [ P('G1.l', 'A', 'navy', 'below'), P('G4.l', 'B', 'navy', 'below'), P('T.l', 'C', 'navy', 'below'), P('Z.h', 'D', 'navy') ] },
        options: ['A: nến giảm volume cao đầu tiên', 'B: nến cuối của chuỗi ôm hàng', 'C: nến Test volume thấp sau chuỗi ôm hàng', 'D: sau khi giá đã tăng'], answer: 2,
        explain: 'A và B vẫn đang trong quá trình hấp thụ, chưa có xác nhận. D quá muộn. C là Test volume thấp xác nhận nguồn cung đã cạn.' },
      { level: 3, q: 'Trong xu hướng tăng hài hòa, giá phá lên đỉnh cũ với volume thấp rồi giảm nhẹ volume thấp về lại dưới đỉnh. Kết luận thận trọng nhất?',
        options: ['Chắc chắn là bẫy tăng, bán mạnh', 'Chưa đủ tín hiệu bán: thiếu nến đảo chiều volume cao, nên đứng ngoài hoặc chờ thêm', 'Mua thêm ngay', 'Đây là Bag Holding'], answer: 1,
        explain: 'Bẫy tăng cần nến đảo chiều volume cao. Nhịp giảm volume thấp trong nền mạnh có thể chỉ là nghỉ ngơi bình thường.' }
    ]
  });
})();
