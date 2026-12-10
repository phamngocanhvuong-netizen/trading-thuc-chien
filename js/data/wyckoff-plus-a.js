/* ==========================================================
   WYCKOFF  |  Bổ sung ví dụ & bài tập có biểu đồ cho bài 1 – 4
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['wyckoff'] = window.TT_EXTRA['wyckoff'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const V = (x, text, color) => ({ type: 'vnote', x, text, color: color || 'navy' });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const W = (seed, start, seq, ann, height) => ({ seed, start, height: height || 320, volume: true, volAvg: true, seq, ann });
  const VB = (x1, x2, label, color) => ({ type: 'vband', x1, x2, label, color: color || 'navy' });

  /* ---------- Chuỗi dùng lại ---------- */
  const HEALTHY = [ { to: 103.5, n: 4, vol: 1.6 }, { to: 102.5, n: 2, vol: 0.6 }, { to: 106, n: 4, vol: 1.6 }, { to: 105, n: 2, vol: 0.6 }, { to: 108.5, n: 4, vol: 1.7 } ];
  const CAUSE2 = [ { to: 102.5, n: 2, vol: 1 }, { to: 100.5, n: 2, vol: 0.8 }, { to: 102.4, n: 2, vol: 0.8, mark: 'S1' }, { to: 104.5, n: 3, vol: 1.5 },
    { to: 103, n: 2, vol: 0.8, mark: 'R0' }, { to: 105, n: 3, vol: 0.9 }, { to: 103.2, n: 3, vol: 0.8 }, { to: 105.2, n: 3, vol: 0.8 }, { to: 103.1, n: 3, vol: 0.7 },
    { to: 105, n: 3, vol: 0.8 }, { to: 103.4, n: 3, vol: 0.6, mark: 'R1' }, { to: 113, n: 7, vol: 1.6 } ];
  const CYC = [ { to: 104, n: 5, vol: 1.2 }, { c: [104, 104.2, 100.2, 101.6], vol: 3.0, mark: 'SC' }, { to: 105, n: 3, vol: 1.2 }, { to: 101.5, n: 3, vol: 0.7 },
    { to: 104.8, n: 3, vol: 0.8 }, { to: 101.8, n: 3, vol: 0.5, mark: 'A2' }, { to: 112, n: 8, vol: 1.5, mark: 'M1' }, { c: [112, 115, 111.9, 113.6], vol: 3.0, mark: 'BC' },
    { to: 110.5, n: 3, vol: 1.3 }, { to: 113.4, n: 3, vol: 0.8 }, { to: 110.4, n: 3, vol: 1.3 }, { to: 112.6, n: 3, vol: 0.6, mark: 'D2' }, { to: 103, n: 8, vol: 1.6, mark: 'MD' } ];
  const ACC = [ { to: 104, n: 5, vol: 1.2 }, { c: [104, 104.4, 102.6, 103.2], vol: 1.8, mark: 'PS' }, { to: 102.5, n: 1, vol: 1.2 },
    { c: [102.5, 102.7, 99.0, 100.8], vol: 3.2, mark: 'SC' }, { to: 106, n: 3, vol: 1.5, mark: 'AR' }, { to: 100.6, n: 4, vol: 0.9, mark: 'ST' },
    { to: 105, n: 3, vol: 0.9 }, { to: 101.5, n: 3, vol: 0.7, mark: 'B1' }, { to: 105.5, n: 3, vol: 0.8 }, { to: 101, n: 2, vol: 0.7 },
    { c: [101, 101.2, 98.4, 100.6], vol: 0.6, mark: 'SP' }, { to: 102.2, n: 2, vol: 0.8 }, { c: [102.2, 102.4, 100.5, 102.0], vol: 0.4, mark: 'TS' },
    { to: 107.4, n: 4, vol: [1.5, 1.8, 2.0, 2.2], mark: 'SOS' }, { to: 106.4, n: 3, vol: 0.6, mark: 'LPS' }, { to: 110, n: 3, vol: 1.5 } ];
  const DIST = [ { to: 106, n: 5, vol: 1.3 }, { c: [106, 107.2, 105.6, 106.6], vol: 1.8, mark: 'PSY' }, { to: 107.5, n: 1, vol: 1.4 },
    { c: [107.5, 111, 107.4, 109.6], vol: 3.2, mark: 'BC' }, { to: 104.5, n: 3, vol: 1.5, mark: 'AR' }, { to: 110.4, n: 4, vol: 0.9, mark: 'ST' },
    { to: 105, n: 3, vol: 1.0 }, { to: 109.5, n: 3, vol: 0.8 }, { to: 105.4, n: 3, vol: 1.0 }, { to: 109.8, n: 2, vol: 0.9 },
    { c: [110.2, 112.4, 109.6, 109.7], vol: 2.4, mark: 'UT' }, { to: 107.5, n: 2, vol: 1.2 }, { to: 103.4, n: 4, vol: [1.6, 1.9, 2.1, 2.3], mark: 'SOW' },
    { to: 104.6, n: 3, vol: 0.5, mark: 'LPSY' }, { to: 100, n: 4, vol: 1.6 } ];

  /* ================= BÀI 1: Ba quy luật ================= */
  X.add.l1 = {
    examples: [
      {
        title: 'Quy luật Cung – Cầu: đọc xu hướng qua volume hai chiều',
        desc: 'Cầu vượt cung khi nhịp tăng có volume cao, nhịp giảm volume thấp.',
        chart: W(601, 100, HEALTHY, [ B(0, 'Cầu', 'green', true, 3), B(4, 'Cung yếu', 'gray', true, 5), B(6, 'Cầu', 'green', true, 9), B(10, 'Cung yếu', 'gray', true, 11) ], 400),
        legend: [['green', 'Nhịp tăng: cầu áp đảo'], ['gray', 'Nhịp giảm: cung yếu']],
        steps: [
          'Wyckoff: giá tăng khi cầu lớn hơn cung, giảm khi cung lớn hơn cầu.',
          'Nhịp tăng có volume cao: cầu chủ động. Nhịp giảm có volume thấp: cung không chủ động, chỉ là nghỉ ngơi.',
          'Chừng nào cấu trúc volume này còn giữ, xu hướng tăng còn khỏe.',
          'Khi nhịp giảm bắt đầu có volume cao hơn nhịp tăng, cân bằng cung – cầu đang đổi chiều.'
        ]
      },
      {
        title: 'Nhân – Quả: vùng nhỏ cho kết quả nhỏ, vùng lớn cho kết quả lớn',
        desc: 'So sánh hai vùng đi ngang trên cùng một biểu đồ.',
        chart: W(602, 101, CAUSE2, [ { type: 'zone', x1: 0, x2: 'S1', y1: 100.3, y2: 102.8, color: 'gray', opacity: 0.1, label: 'Nguyên nhân nhỏ', labelPos: 'left', labelBelow: true },
          { type: 'zone', x1: 'R0', x2: 'R1', y1: 102.8, y2: 105.5, color: 'blue', opacity: 0.1, label: 'Nguyên nhân lớn', labelPos: 'left', labelBelow: true } ], 420),
        legend: [['gray', 'Vùng ngắn'], ['blue', 'Vùng dài']],
        steps: [
          'Vùng đi ngang đầu tiên chỉ kéo dài vài nến: nhịp tăng sau đó chỉ khoảng 2 điểm.',
          'Vùng thứ hai kéo dài gấp nhiều lần, volume cạn dần.',
          'Nhịp tăng sau vùng thứ hai đi gần 10 điểm.',
          'Độ rộng (thời gian) của vùng là "nguyên nhân", độ dài xu hướng sau đó là "kết quả".'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Biểu đồ thể hiện quy luật nào rõ nhất?',
        chart: W(611, 100, HEALTHY, []),
        options: ['Cung – Cầu: nhịp tăng volume cao, nhịp giảm volume thấp', 'Nhân – Quả', 'Không quy luật nào', 'Chỉ báo RSI'], answer: 0,
        explain: 'Volume hai chiều cho thấy cầu chủ động khi tăng, cung bị động khi giảm.' },
      { level: 1, q: 'Hai vùng đi ngang A và B. Theo Nhân – Quả, vùng nào có khả năng tạo xu hướng dài hơn?',
        chart: W(612, 101, CAUSE2.slice(0, 11), [ B(0, 'A', 'navy', true, 'S1'), B('R0', 'B', 'navy', true, 'R1') ]),
        options: ['A', 'B', 'Như nhau', 'Không thể biết'], answer: 1, fixed: true,
        explain: 'B kéo dài hơn nhiều, nguyên nhân lớn hơn nên kết quả kỳ vọng lớn hơn.' },
      { level: 1, q: 'Ba nến được khoanh có volume rất cao nhưng giá không vượt được kháng cự. Quy luật nào đang thể hiện?',
        chart: W(613, 100, [ { to: 108, n: 6, vol: 1.2, mark: 'H' }, { to: 105, n: 3, vol: 0.9 }, { c: [105, 108.6, 104.8, 107.3], vol: 2.6, mark: 'E1' },
          { c: [107.3, 108.4, 106.8, 107.0], vol: 2.7 }, { c: [107.0, 108.2, 106.4, 106.6], vol: 2.4, mark: 'E3' } ],
          [ { type: 'line', x1: 'H', y: 108.6, color: 'red', label: 'Kháng cự', labelPos: 'left' }, B('E1', '?', 'navy', false, 'E3') ]),
        options: ['Nhân – Quả', 'Nỗ lực – Kết quả (phân kỳ)', 'Cung – Cầu hài hòa', 'Không quy luật nào'], answer: 1,
        explain: 'Nỗ lực lớn, kết quả nhỏ: có lượng cung lớn chặn tại kháng cự.' },
      { level: 2, q: 'Tại đáy, ba nến giảm volume rất cao nhưng giá không giảm thêm. Theo Nỗ lực – Kết quả, đây là gì?',
        chart: W(614, 110, [ { to: 104, n: 6, vol: 1.2, mark: 'L' }, { c: [104, 104.2, 102.4, 103.2], vol: 2.6, mark: 'E1' }, { c: [103.2, 103.6, 102.3, 103.3], vol: 2.7 },
          { c: [103.3, 103.8, 102.5, 103.6], vol: 2.4, mark: 'E3' } ], [ B('E1', '?', 'navy', true, 'E3') ]),
        options: ['Cung áp đảo, giảm tiếp', 'Nỗ lực bán không có kết quả: cầu đang hấp thụ, khả năng tạo đáy', 'Buying Climax', 'Nhân – Quả'], answer: 1,
        explain: 'Lượng bán lớn bị nhận hết, giá đứng yên: dấu hiệu tích cực tại đáy.' },
      { level: 2, q: 'Nến X vượt khỏi vùng đi ngang với spread rộng, volume cao, đóng gần đỉnh. Theo Nỗ lực – Kết quả?',
        chart: W(615, 101, CAUSE2.slice(4, 11).concat([ { c: [103.4, 106.6, 103.3, 106.5], vol: 2.6, mark: 'X' } ]), [ B('X', 'X', 'navy', true), V('X', 'Cao', 'navy') ]),
        options: ['Phân kỳ, sắp đảo chiều', 'Hài hòa: nỗ lực lớn tạo kết quả lớn, phá vỡ đáng tin cậy', 'Không có ý nghĩa', 'UTAD'], answer: 1,
        explain: 'Volume cao đi kèm quãng đi lớn và đóng gần đỉnh: cầu thật đứng sau cú phá vỡ.' },
      { level: 3, q: 'Xu hướng tăng: nhịp giảm gần đây có volume cao hơn nhịp tăng. Theo quy luật Cung – Cầu, kết luận?',
        chart: W(616, 100, [ { to: 103.5, n: 4, vol: 1.6 }, { to: 102.5, n: 2, vol: 0.6 }, { to: 106, n: 4, vol: 1.2 }, { to: 104, n: 3, vol: 1.8 }, { to: 105.6, n: 3, vol: 0.8 }, { to: 103.2, n: 3, vol: 2.0 } ], []),
        options: ['Cầu vẫn áp đảo', 'Cung đang mạnh lên: xu hướng tăng suy yếu, cần thận trọng', 'Tích lũy', 'Không có ý nghĩa'], answer: 1,
        explain: 'Volume chuyển sang chiều giảm cho thấy người bán đang chủ động hơn người mua.' }
    ]
  };

  /* ================= BÀI 2: Composite Man & chu kỳ ================= */
  X.add.l2 = {
    examples: [
      {
        title: 'Dấu chân Composite Man trong vùng tích lũy',
        desc: 'Gom hàng âm thầm: volume cạn dần, đáy không thủng.',
        chart: W(621, 112, CYC.slice(0, 7), [ V('SC', 'Cực đại', 'teal'), P('SC.l', 'Bán tháo', 'teal', 'below'), B('SC+1', 'Gom hàng', 'blue', true, 'A2'), V('A2', 'Cạn', 'blue'), P('M1.h', 'Đẩy giá', 'green') ], 420),
        legend: [['teal', 'Đám đông hoảng loạn'], ['blue', 'Composite Man gom hàng'], ['green', 'Đẩy giá']],
        steps: [
          'Tin xấu, đám đông bán tháo: <b>SC</b> volume cực đại. Composite Man mua vào lượng bán này.',
          'Trong vùng, Composite Man tiếp tục gom từ từ để không đẩy giá. Volume giảm dần.',
          'Khi nguồn cung đã cạn (volume rất thấp ở đáy cuối), Composite Man bắt đầu đẩy giá.',
          'Đám đông thường chỉ mua khi giá đã tăng xa, đúng lúc Composite Man chuẩn bị bán.'
        ]
      },
      {
        title: 'Tâm lý đám đông qua bốn giai đoạn',
        desc: 'Composite Man làm ngược lại cảm xúc của đám đông.',
        chart: W(622, 112, CYC, [ VB('SC', 'A2', 'Tích lũy', 'teal'), VB('BC', 'D2', 'Phân phối', 'red'),
          P('SC.l', 'Sợ hãi', 'teal', 'below'), P('A2+3.h', 'Hoài nghi', 'gray'), P('BC.h', 'Hưng phấn', 'red'), P('MD.l', 'Tuyệt vọng', 'navy', 'below') ], 440),
        legend: [['teal', 'Composite Man mua'], ['red', 'Composite Man bán']],
        steps: [
          '<b>Tích lũy</b>: đám đông sợ hãi bán tháo; Composite Man mua.',
          '<b>Tăng giá</b>: đám đông hoài nghi, chưa dám mua; giá tăng đều.',
          '<b>Phân phối</b>: đám đông hưng phấn mua đuổi; Composite Man bán.',
          '<b>Giảm giá</b>: đám đông phủ nhận rồi tuyệt vọng; chu kỳ mới bắt đầu.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Vùng X tương ứng giai đoạn nào của chu kỳ?',
        chart: W(631, 112, CYC, [ VB('A2+1', 'M1', 'X') ]),
        options: ['Tích lũy', 'Tăng giá (Markup)', 'Phân phối', 'Giảm giá (Markdown)'], answer: 1, fixed: true,
        explain: 'Giá rời vùng tích lũy và tăng đều: giai đoạn tăng giá.' },
      { level: 1, q: 'Vùng X tương ứng giai đoạn nào?',
        chart: W(632, 112, CYC, [ VB('D2+1', 'MD', 'X') ]),
        options: ['Tích lũy', 'Tăng giá (Markup)', 'Phân phối', 'Giảm giá (Markdown)'], answer: 3, fixed: true,
        explain: 'Sau vùng phân phối, giá giảm liên tục: giai đoạn giảm giá.' },
      { level: 1, q: 'Tại điểm X, Composite Man nhiều khả năng đang làm gì?',
        chart: W(633, 112, CYC, [ P('SC.l', 'X', 'navy', 'below') ]),
        options: ['Bán tháo cùng đám đông', 'Mua vào lượng bán tháo của đám đông', 'Đứng ngoài', 'Bán khống'], answer: 1,
        explain: 'X là Selling Climax: volume cực đại do đám đông bán tháo, người nhận hàng là dòng tiền lớn.' },
      { level: 2, q: 'Tại điểm X, tâm lý phổ biến của đám đông là gì?',
        chart: W(634, 112, CYC, [ P('BC.h', 'X', 'navy') ]),
        options: ['Sợ hãi', 'Hoài nghi', 'Hưng phấn, sợ bỏ lỡ', 'Tuyệt vọng'], answer: 2,
        explain: 'X là Buying Climax sau xu hướng tăng dài: đám đông hưng phấn mua đuổi, Composite Man bán ra.' },
      { level: 2, q: 'Trong vùng được đánh dấu, volume cạn dần và đáy giữ vững. Composite Man đang làm gì?',
        chart: W(635, 112, CYC.slice(0, 6), [ B('SC+1', '?', 'navy', true, 'A2') ]),
        options: ['Phân phối', 'Gom hàng âm thầm (tích lũy)', 'Đẩy giá', 'Đứng ngoài hoàn toàn'], answer: 1,
        explain: 'Volume cạn và đáy giữ vững cho thấy nguồn cung đang được hấp thụ dần.' },
      { level: 3, q: 'Vùng đi ngang ở đỉnh, các nhịp giảm volume cao, nhịp tăng volume thấp. Nếu bạn là Composite Man, bạn đang làm gì?',
        chart: W(636, 112, CYC.slice(7, 12), [ B(1, '?', 'navy', true, 'D2') ]),
        options: ['Gom thêm hàng', 'Bán dần hàng đã gom cho đám đông (phân phối)', 'Đẩy giá lên mạnh', 'Không làm gì'], answer: 1,
        explain: 'Volume ở chiều giảm cho thấy cung lớn đang được tung ra trong lúc đám đông còn hưng phấn.' }
    ]
  };

  /* ================= BÀI 3: Cấu trúc tích lũy ================= */
  X.add.l3 = {
    examples: [
      {
        title: 'Giai đoạn A: dừng xu hướng giảm',
        desc: 'PS, SC, AR, ST xác định biên của vùng tích lũy.',
        chart: W(641, 112, ACC.slice(0, 6).concat([ { to: 104, n: 3, vol: 0.9 } ]),
          [ P('PS.l', 'PS', 'gray', 'below'), P('SC.l', 'SC', 'teal', 'below'), P('AR.h', 'AR', 'gray'), P('ST.l', 'ST', 'green', 'below'),
            { type: 'line', x1: 'SC', x2: 'end', y: 106.2, color: 'navy', label: 'Biên trên (AR)', labelPos: 'right', dash: true },
            { type: 'line', x1: 'SC', x2: 'end', y: 99, color: 'teal', label: 'Biên dưới (SC)', labelPos: 'right', below: true, dash: true }, V('SC', 'Cực đại', 'teal'), V('ST', 'Thấp hơn', 'green') ], 420),
        legend: [['teal', 'Climax'], ['navy', 'Biên vùng']],
        steps: [
          '<b>PS</b> (Preliminary Support): lực mua đầu tiên, volume tăng, giá tạm chững.',
          '<b>SC</b>: bán tháo volume cực đại, đóng cửa xa đáy. Xác định biên dưới.',
          '<b>AR</b>: nhịp hồi tự động khi áp lực bán cạn. Đỉnh AR là biên trên.',
          '<b>ST</b>: giá quay về gần đáy SC với volume thấp hơn hẳn. Xu hướng giảm đã dừng.'
        ]
      },
      {
        title: 'Giai đoạn B: xây dựng nguyên nhân',
        desc: 'Dao động trong biên, volume giảm dần theo thời gian.',
        chart: W(642, 112, ACC.slice(0, 10),
          [ VB('ST+1', 'end', 'Giai đoạn B', 'blue'), { type: 'line', x1: 'SC', x2: 'end', y: 106.2, color: 'navy', dash: true },
            { type: 'line', x1: 'SC', x2: 'end', y: 99, color: 'teal', dash: true }, V('ST+5', 'Giảm dần', 'blue') ], 420),
        legend: [['blue', 'Giai đoạn B'], ['navy', 'Biên vùng']],
        steps: [
          'Giá dao động giữa biên trên (AR) và biên dưới (SC).',
          'Composite Man gom hàng dần ở nửa dưới vùng, có thể đẩy giá lên biên trên để kiểm tra cung.',
          'Volume <b>giảm dần</b> theo thời gian: nguồn cung trôi nổi ngày càng ít.',
          'Giai đoạn B thường dài nhất. Không giao dịch ở giữa vùng.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Điểm nào là Selling Climax (SC)?',
        chart: W(651, 112, ACC, [ P('PS.l', 'A', 'navy', 'below'), P('SC.l', 'B', 'navy', 'below'), P('ST.l', 'C', 'navy', 'below'), P('SP.l', 'D', 'navy', 'below') ]),
        options: ['A', 'B', 'C', 'D'], answer: 1, fixed: true,
        explain: 'B có volume cực đại, spread rộng sau xu hướng giảm dài, đóng cửa xa đáy.' },
      { level: 1, q: 'Điểm nào là Automatic Rally (AR)?',
        chart: W(652, 112, ACC, [ P('AR.h', 'A', 'navy'), P('SOS.h', 'B', 'navy'), P('ST.l', 'C', 'navy', 'below'), P('LPS.l', 'D', 'navy', 'below') ]),
        options: ['A', 'B', 'C', 'D'], answer: 0, fixed: true,
        explain: 'A là đỉnh nhịp hồi ngay sau SC, xác định biên trên vùng tích lũy.' },
      { level: 2, q: 'Điểm nào là Sign of Strength (SOS)?',
        chart: W(653, 112, ACC, [ P('AR.h', 'A', 'navy'), P('B1.l', 'B', 'navy', 'below'), P('SOS.h', 'C', 'navy'), P('TS.l', 'D', 'navy', 'below') ]),
        options: ['A', 'B', 'C', 'D'], answer: 2, fixed: true,
        explain: 'C là đỉnh chuỗi nến tăng volume tăng dần, vượt lên trên biên trên của vùng.' },
      { level: 2, q: 'Vùng X là giai đoạn nào của tích lũy?',
        chart: W(654, 112, ACC, [ VB('SP', 'TS', 'X') ]),
        options: ['Giai đoạn A', 'Giai đoạn B', 'Giai đoạn C', 'Giai đoạn E'], answer: 2, fixed: true,
        explain: 'Spring và Test thuộc giai đoạn C: kiểm tra nguồn cung lần cuối.' },
      { level: 2, q: 'ST (nến X) có volume thế nào so với SC và điều đó nghĩa là gì?',
        chart: W(655, 112, ACC.slice(0, 7), [ B('SC', 'SC', 'teal', true), B('ST', 'X', 'navy', true) ]),
        options: ['Cao hơn: cung còn rất mạnh', 'Thấp hơn nhiều: áp lực bán đã giảm, xu hướng giảm dừng lại', 'Bằng nhau: không kết luận được', 'Không liên quan'], answer: 1,
        explain: 'ST thành công cần volume và spread nhỏ hơn SC khi giá quay lại vùng đáy.' },
      { level: 3, q: 'Điểm nào là LPS (Last Point of Support)?',
        chart: W(656, 112, ACC, [ P('ST.l', 'A', 'navy', 'below'), P('SP.l', 'B', 'navy', 'below'), P('SOS.h', 'C', 'navy'), P('LPS.l', 'D', 'navy', 'below') ]),
        options: ['A', 'B', 'C', 'D'], answer: 3, fixed: true,
        explain: 'D là nhịp điều chỉnh nông, volume thấp ngay sau SOS, giữ trên biên trên cũ: LPS.' }
    ]
  };

  /* ================= BÀI 4: Cấu trúc phân phối ================= */
  X.add.l4 = {
    examples: [
      {
        title: 'Giai đoạn A của phân phối: dừng xu hướng tăng',
        desc: 'PSY, BC, AR, ST xác định biên của vùng phân phối.',
        chart: W(661, 96, DIST.slice(0, 6).concat([ { to: 106, n: 3, vol: 1.0 } ]),
          [ P('PSY.h', 'PSY', 'gray'), P('BC.h', 'BC', 'red'), P('AR.l', 'AR', 'gray', 'below'), P('ST.h', 'ST', 'orange'),
            { type: 'line', x1: 'BC', x2: 'end', y: 111, color: 'red', label: 'Biên trên (BC)', labelPos: 'mid', dash: true },
            { type: 'line', x1: 'BC', x2: 'end', y: 104.3, color: 'navy', label: 'Biên dưới (AR)', labelPos: 'right', below: true, dash: true }, V('BC', 'Cực đại', 'red'), V('ST', 'Thấp hơn', 'orange') ], 420),
        legend: [['red', 'Climax'], ['navy', 'Biên vùng']],
        steps: [
          '<b>PSY</b> (Preliminary Supply): lượng bán lớn đầu tiên, giá tạm chững.',
          '<b>BC</b>: mua đuổi volume cực đại, đóng xa đỉnh. Xác định biên trên.',
          '<b>AR</b>: nhịp giảm tự động khi lực mua cạn. Đáy AR là biên dưới.',
          '<b>ST</b>: giá quay lên gần đỉnh BC với volume thấp hơn. Xu hướng tăng đã dừng.'
        ]
      },
      {
        title: 'Giai đoạn D – E: SOW, LPSY và rời vùng',
        desc: 'Dấu hiệu yếu kém xác nhận phân phối.',
        chart: W(662, 96, DIST,
          [ VB('UT+1', 'LPSY', 'D', 'red'), VB('LPSY+1', 'end', 'E', 'navy'), P('SOW.l', 'SOW', 'red', 'below'), P('LPSY.h', 'LPSY', 'orange'),
            { type: 'line', x1: 'AR', x2: 'end', y: 104.3, color: 'navy', label: 'Biên dưới', labelPos: 'left', below: true, dash: true }, V('SOW', 'Cao', 'red'), V('LPSY', 'Thấp', 'orange') ], 440),
        legend: [['red', 'Giai đoạn D'], ['navy', 'Giai đoạn E']],
        steps: [
          '<b>SOW</b>: chuỗi nến giảm volume tăng dần, phá biên dưới vùng.',
          '<b>LPSY</b>: nhịp hồi yếu, volume thấp, không quay lại được vào vùng.',
          '<b>Giai đoạn E</b>: giá rời vùng, xu hướng giảm bắt đầu.',
          'Người giữ lệnh mua phải thoát muộn nhất tại SOW.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Điểm nào là Buying Climax (BC)?',
        chart: W(671, 96, DIST, [ P('PSY.h', 'A', 'navy'), P('BC.h', 'B', 'navy'), P('ST.h', 'C', 'navy'), P('UT.h', 'D', 'navy') ]),
        options: ['A', 'B', 'C', 'D'], answer: 1, fixed: true,
        explain: 'B có volume cực đại, spread rộng sau xu hướng tăng dài, đóng cửa xa đỉnh.' },
      { level: 1, q: 'Điểm nào là Automatic Reaction (AR) trong phân phối?',
        chart: W(672, 96, DIST, [ P('AR.l', 'A', 'navy', 'below'), P('SOW.l', 'B', 'navy', 'below'), P('LPSY.h', 'C', 'navy'), P('ST.h', 'D', 'navy') ]),
        options: ['A', 'B', 'C', 'D'], answer: 0, fixed: true,
        explain: 'A là đáy nhịp giảm ngay sau BC, xác định biên dưới vùng phân phối.' },
      { level: 2, q: 'Điểm nào là SOW (Sign of Weakness)?',
        chart: W(673, 96, DIST, [ P('AR.l', 'A', 'navy', 'below'), P('UT.h', 'B', 'navy'), P('SOW.l', 'C', 'navy', 'below'), P('LPSY.h', 'D', 'navy') ]),
        options: ['A', 'B', 'C', 'D'], answer: 2, fixed: true,
        explain: 'C là đáy chuỗi nến giảm volume tăng dần phá biên dưới vùng.' },
      { level: 2, q: 'Vùng X là giai đoạn nào của phân phối?',
        chart: W(674, 96, DIST, [ VB('ST+1', 'UT-1', 'X') ]),
        options: ['Giai đoạn A', 'Giai đoạn B', 'Giai đoạn C', 'Giai đoạn E'], answer: 1, fixed: true,
        explain: 'Sau ST, giá dao động trong biên để dòng tiền lớn phân phối dần: giai đoạn B.' },
      { level: 2, q: 'Đang giữ lệnh mua. Tại điểm X nên làm gì?',
        chart: W(675, 96, DIST.slice(0, 13), [ { type: 'line', x1: 'AR', x2: 'end', y: 104.3, color: 'navy', label: 'Biên dưới', labelPos: 'left', below: true, dash: true }, P('SOW.l', 'X', 'navy', 'below') ]),
        options: ['Mua thêm vì giá rẻ', 'Thoát lệnh mua: SOW phá biên dưới xác nhận phân phối', 'Giữ nguyên chờ hồi', 'Bỏ SL'], answer: 1,
        explain: 'SOW với volume cao phá biên dưới là tín hiệu thoát muộn nhất cho lệnh mua.' },
      { level: 3, q: 'Điểm nào là LPSY?',
        chart: W(676, 96, DIST, [ P('ST.h', 'A', 'navy'), P('UT.h', 'B', 'navy'), P('SOW.l', 'C', 'navy', 'below'), P('LPSY.h', 'D', 'navy') ]),
        options: ['A', 'B', 'C', 'D'], answer: 3, fixed: true,
        explain: 'D là nhịp hồi yếu, volume thấp ngay sau SOW, nằm dưới biên dưới cũ.' }
    ]
  };
})();
