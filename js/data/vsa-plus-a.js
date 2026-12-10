/* ==========================================================
   VSA  |  Bổ sung ví dụ & bài tập có biểu đồ cho bài 1 – 4
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['vsa'] = window.TT_EXTRA['vsa'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const V = (x, text, color) => ({ type: 'vnote', x, text, color: color || 'navy' });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const VC = (seed, start, seq, ann, height) => ({ seed, start, height: height || 320, volume: true, volAvg: true, seq, ann });

  /* ---------- Chuỗi giá dùng lại ---------- */
  const THREE_CLOSE = [ { to: 102, n: 4, vol: 1 }, { c: [102, 104.6, 101.9, 104.5], vol: 2.3, mark: 'C1' }, { to: 103.6, n: 3, vol: 0.8 },
    { c: [103.6, 106.2, 103.5, 104.9], vol: 2.3, mark: 'C2' }, { to: 104.2, n: 3, vol: 0.8 }, { c: [104.2, 106.6, 104.1, 104.4], vol: 2.3, mark: 'C3' }, { to: 102.5, n: 3, vol: 1.2 } ];
  const VOL_LEVELS = [ { to: 101.5, n: 3, vol: 1 }, { c: [101.5, 101.8, 101.2, 101.6], vol: 0.35, mark: 'LOW' }, { to: 102.5, n: 3, vol: 1 },
    { c: [102.5, 103.4, 102.4, 103.3], vol: 1.0, mark: 'AVG' }, { to: 104, n: 3, vol: 1 }, { c: [104, 105.6, 103.9, 105.5], vol: 1.8, mark: 'HIGH' },
    { to: 105.8, n: 3, vol: 1 }, { c: [105.8, 108.2, 105.7, 107.4], vol: 3.2, mark: 'ULTRA' }, { to: 106.5, n: 2, vol: 1 } ];
  const UP = (seed, extra) => [ { to: 101, n: 2, vol: 1 }, { to: 104, n: 4, vol: 1.3 }, { to: 103, n: 2, vol: 0.7 }, { to: 106, n: 4, vol: 1.3 }, ...extra ];
  const DOWN = (extra) => [ { to: 107, n: 2, vol: 1 }, { to: 103.5, n: 4, vol: 1.3 }, { to: 105, n: 2, vol: 0.8 }, { to: 101.5, n: 4, vol: 1.3 }, ...extra ];
  const PULL_HEAVY = [ { to: 100, n: 2, vol: 1 }, { to: 104, n: 4, vol: 1.3 }, { to: 102.5, n: 3, vol: 1.6 }, { to: 105, n: 3, vol: 1.1 }, { to: 103, n: 3, vol: 1.9 },
    { to: 105.4, n: 3, vol: 0.9 }, { to: 102, n: 3, vol: 2.2, mark: 'LAST' } ];
  const SC_SEQ = [ { to: 104, n: 6, vol: 1.2 }, { c: [104, 104.2, 100.6, 102.3], vol: 3.3, mark: 'SC' }, { to: 105.6, n: 3, vol: 1.4, mark: 'AR' },
    { to: 102.6, n: 3, vol: 0.9 }, { c: [102.6, 102.9, 101.2, 102.7], vol: 0.5, mark: 'ST' } ];

  /* ================= BÀI 1: Nền tảng VSA ================= */
  X.add.l1 = {
    examples: [
      {
        title: 'Cùng volume cao, ba vị trí đóng cửa, ba ý nghĩa',
        desc: 'Vị trí đóng cửa cho biết ai thắng trong cây nến.',
        chart: VC(101, 100, THREE_CLOSE.concat([]), [ B('C1', 'Đóng gần đỉnh', 'green'), B('C2', 'Đóng giữa', 'orange'), B('C3', 'Đóng gần đáy', 'red'),
          V('C1', 'Cao', 'green'), V('C2', 'Cao', 'orange'), V('C3', 'Cao', 'red') ], 400),
        legend: [['green', 'Cầu thắng'], ['orange', 'Hai bên giằng co'], ['red', 'Cung thắng']],
        steps: [
          'Ba nến tăng có <b>volume và spread tương đương nhau</b>. Khác biệt duy nhất là giá đóng cửa.',
          '<b>Đóng gần đỉnh</b>: người mua kiểm soát đến cuối phiên. Nỗ lực có kết quả.',
          '<b>Đóng ở giữa</b>: giá lên cao rồi bị bán xuống một nửa. Đã có cung xuất hiện.',
          '<b>Đóng gần đáy</b> (râu trên dài): người bán chiếm ưu thế hoàn toàn ở nửa sau phiên. Tín hiệu yếu.'
        ],
        note: '<p>Khi đọc một nến, hãy đọc theo thứ tự: volume so với trung bình → spread → vị trí đóng cửa → bối cảnh.</p>'
      },
      {
        title: 'Đánh giá volume bằng đường trung bình',
        desc: 'Thấp, trung bình, cao và cực đại so với đường TB.',
        chart: VC(102, 100, VOL_LEVELS, [ V('LOW', 'Thấp', 'gray'), V('AVG', 'TB', 'navy'), V('HIGH', 'Cao', 'orange'), V('ULTRA', 'Cực đại', 'red'),
          B('LOW', 'Thấp', 'gray', true), B('ULTRA', 'Cực đại', 'red') ], 400),
        legend: [['gray', 'Dưới 0.7× TB'], ['orange', 'Trên 1.5× TB'], ['red', 'Trên 2.5× TB']],
        steps: [
          'Đường đứt nét trong khung volume là <b>volume trung bình</b>. Mọi đánh giá đều so với đường này.',
          '<b>Thấp</b> (dưới khoảng 0.7× TB): thiếu sự quan tâm. Là chất liệu của No Demand, No Supply, Test.',
          '<b>Cao</b> (trên khoảng 1.5× TB): có sự tham gia đáng kể.',
          '<b>Cực đại</b> (trên khoảng 2.5× TB): dấu vết của dòng tiền lớn. Là chất liệu của Climax, Stopping Volume.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Nến X trong xu hướng tăng có spread rộng, volume cao, đóng gần đỉnh. Kết luận?',
        chart: VC(111, 100, UP(0, [ { c: [106, 108.2, 105.9, 108.1], vol: 2.0, mark: 'X' } ]), [ B('X', 'X', 'navy', true), V('X', 'Cao', 'navy') ]),
        options: ['Nỗ lực và kết quả hài hòa: cầu thật, xu hướng khỏe', 'Cung xuất hiện, nên bán', 'No Demand', 'Upthrust'], answer: 0,
        explain: 'Volume cao, giá đi xa và đóng gần đỉnh: người mua kiểm soát đến cuối phiên.' },
      { level: 1, q: 'Nến X tăng với volume cao nhưng có râu trên dài, đóng gần đáy. Điều này cho thấy gì?',
        chart: VC(112, 100, UP(0, [ { c: [106, 108.4, 105.9, 106.3], vol: 2.2, mark: 'X' } ]), [ B('X', 'X', 'navy'), V('X', 'Cao', 'navy') ]),
        options: ['Cầu mạnh, mua thêm', 'Cung đã xuất hiện và đẩy giá xuống trong phiên', 'Không có ý nghĩa vì nến vẫn xanh', 'Test thành công'], answer: 1,
        explain: 'Giá lên cao rồi bị bán gần hết về giá mở cửa với volume cao: có lượng bán lớn.' },
      { level: 1, q: 'Nến X giảm, spread hẹp, volume thấp trong xu hướng tăng. Đánh giá?',
        chart: VC(113, 100, UP(0, [ { to: 105.4, n: 1, vol: 0.8 }, { c: [105.4, 105.5, 105.0, 105.2], vol: 0.35, mark: 'X' } ]), [ B('X', 'X', 'navy', true), V('X', 'Thấp', 'navy') ]),
        options: ['Áp lực bán mạnh', 'Không có áp lực bán đáng kể, nhịp giảm thiếu người tham gia', 'Selling Climax', 'Buying Climax'], answer: 1,
        explain: 'Spread hẹp và volume thấp: giá giảm nhẹ vì thiếu người mua tạm thời, không phải vì có người bán mạnh.' },
      { level: 1, q: 'So với đường volume trung bình, nến X được xếp vào mức nào?',
        chart: VC(114, 100, VOL_LEVELS, [ B('ULTRA', 'X', 'navy') ]),
        options: ['Thấp', 'Trung bình', 'Cao', 'Cực đại'], answer: 3, fixed: true,
        explain: 'Cột volume của X cao gần gấp 3 lần đường trung bình, vượt xa mọi nến khác: mức cực đại.' },
      { level: 2, q: 'Nến X có volume cực cao nhưng spread rất hẹp, giá gần như không đi. Theo quy luật nỗ lực – kết quả?',
        chart: VC(115, 100, UP(0, [ { c: [106, 106.6, 105.7, 106.2], vol: 3.0, mark: 'X' }, { to: 104.5, n: 2, vol: 1.3 } ]), [ B('X', 'X', 'navy'), V('X', 'Cực cao', 'navy') ]),
        options: ['Hài hòa', 'Nỗ lực không kết quả: có lực cản lớn ở vùng giá này', 'No Supply', 'Không có ý nghĩa'], answer: 1,
        explain: 'Volume lớn nhưng kết quả gần bằng không: một bên đang nhận hết lệnh của bên kia.' },
      { level: 2, q: 'Nến X giảm spread rộng, volume cao tại hỗ trợ nhưng đóng cửa ở giữa nến. Đọc thế nào?',
        chart: VC(116, 108, DOWN([ { c: [101.5, 101.7, 99.2, 100.5], vol: 2.4, mark: 'X' }, { to: 102, n: 3, vol: 1.1 } ]),
          [ { type: 'line', x1: 3, y: 99.6, color: 'teal', label: 'Hỗ trợ', labelPos: 'left', below: true }, B('X', 'X', 'navy', true), V('X', 'Cao', 'navy') ]),
        options: ['Cung áp đảo hoàn toàn, bán tiếp', 'Có người mua đỡ giá ở nửa dưới nến: dấu hiệu cầu xuất hiện tại hỗ trợ', 'No Demand', 'Upthrust'], answer: 1,
        explain: 'Giá bị đẩy xuống sâu rồi được mua lên lại một nửa trên volume cao. Bên mua đã bắt đầu hấp thụ.' }
    ]
  };

  /* ================= BÀI 2: Cung – Cầu, Nỗ lực – Kết quả ================= */
  X.add.l2 = {
    examples: [
      {
        title: 'Nhịp điều chỉnh nặng dần: cảnh báo xu hướng tăng suy yếu',
        desc: 'Volume ở các nhịp giảm lớn dần, ở các nhịp tăng nhỏ dần.',
        chart: VC(121, 102, PULL_HEAVY, [ B(6, 'Giảm 1.6×', 'orange', true, 8), B(12, 'Giảm 1.9×', 'orange', true, 14), B(18, 'Giảm 2.2×', 'red', true, 20) ], 400),
        legend: [['orange', 'Nhịp giảm có volume cao'], ['red', 'Cung chiếm ưu thế']],
        steps: [
          'Xu hướng tăng khỏe phải có nhịp tăng volume cao, nhịp giảm volume thấp.',
          'Ở đây ngược lại: mỗi nhịp điều chỉnh có volume <b>lớn hơn</b> nhịp trước (1.6× → 1.9× → 2.2×).',
          'Các nhịp tăng ngày càng ít volume và ngắn dần. Cung đang mạnh lên, cầu yếu đi.',
          'Nhịp giảm cuối thủng đáy trước. Xu hướng tăng kết thúc.'
        ]
      },
      {
        title: 'Phá vỡ có nỗ lực hài hòa',
        desc: 'Nến phá vỡ spread rộng, volume cao, đóng gần đỉnh.',
        chart: VC(122, 100, [ { to: 104, n: 3, vol: 1.1, mark: 'R' }, { to: 101.6, n: 3, vol: 0.9 }, { to: 103.8, n: 3, vol: 1.0 }, { to: 102.8, n: 2, vol: 0.6 },
          { c: [102.8, 106, 102.7, 105.9], vol: 2.6, mark: 'BO' }, { to: 105, n: 2, vol: 0.6 }, { to: 109, n: 4, vol: 1.6 } ],
          [ { type: 'line', x1: 'R', x2: 'BO+2', y: 104.2, color: 'red', label: 'Kháng cự', labelPos: 'left' }, B('BO', 'Phá vỡ', 'green', true), V('BO', 'Cao', 'green') ], 400),
        legend: [['green', 'Phá vỡ hài hòa']],
        steps: [
          'Giá đi ngang dưới kháng cự 104 với volume thấp dần.',
          'Nến phá vỡ có spread rộng, <b>volume cao gấp 2.6 lần</b> trung bình, đóng gần đỉnh: nỗ lực và kết quả hài hòa.',
          'Nhịp hồi về sau phá vỡ có volume thấp: không có người bán ở vùng mới.',
          'Giá tiếp tục tăng. Phá vỡ có cầu thật đứng sau.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Xu hướng tăng: nhịp tăng volume cao, nhịp điều chỉnh volume thấp. Đánh giá?',
        chart: VC(131, 100, [ { to: 103.5, n: 4, vol: 1.6 }, { to: 102.5, n: 2, vol: 0.6 }, { to: 106, n: 4, vol: 1.6 }, { to: 105, n: 2, vol: 0.6 }, { to: 108.5, n: 4, vol: 1.7 } ], []),
        options: ['Xu hướng tăng khỏe, cung – cầu hài hòa', 'Xu hướng sắp đảo chiều', 'Phân phối', 'Không có thông tin'], answer: 0,
        explain: 'Cầu mạnh khi giá tăng, cung yếu khi giá giảm: dấu hiệu chuẩn của xu hướng tăng khỏe.' },
      { level: 2, q: 'Các nhịp điều chỉnh trong xu hướng tăng có volume ngày càng cao. Điều này cảnh báo gì?',
        chart: VC(132, 102, PULL_HEAVY.slice(0, 6), []),
        options: ['Cầu đang mạnh lên', 'Cung đang mạnh lên, xu hướng tăng suy yếu', 'Không có ý nghĩa', 'Selling Climax sắp xảy ra'], answer: 1,
        explain: 'Volume lớn ở chiều giảm cho thấy người bán ngày càng tích cực. Xu hướng tăng đang mất nền tảng.' },
      { level: 2, q: 'Giá tạo đỉnh 2 cao hơn đỉnh 1 nhưng volume nhịp tăng 2 thấp hơn hẳn. Đây là gì?',
        chart: VC(133, 100, [ { to: 104, n: 4, vol: 1.8, mark: 'U1' }, { to: 102, n: 3, vol: 0.8 }, { to: 105, n: 4, vol: 0.8, mark: 'U2' } ],
          [ P('U1.h', 'Đỉnh 1', 'navy'), P('U2.h', 'Đỉnh 2', 'navy') ]),
        options: ['Xác nhận xu hướng tăng', 'Phân kỳ nỗ lực – kết quả: cảnh báo đỉnh', 'No Supply', 'Hấp thụ cung'], answer: 1,
        explain: 'Giá lên cao hơn với ít nỗ lực hơn: thiếu cầu thật. Đây là cảnh báo sớm của đỉnh.' },
      { level: 2, q: 'Nến phá vỡ X spread hẹp, volume thấp, đóng ngay trên kháng cự. Chất lượng phá vỡ?',
        chart: VC(134, 100, [ { to: 104, n: 3, vol: 1.1, mark: 'R' }, { to: 101.6, n: 3, vol: 0.9 }, { to: 103.9, n: 3, vol: 1.0 },
          { c: [103.9, 104.6, 103.8, 104.4], vol: 0.5, mark: 'X' } ],
          [ { type: 'line', x1: 'R', y: 104.2, color: 'red', label: 'Kháng cự', labelPos: 'left' }, B('X', 'X', 'navy', true), V('X', 'Thấp', 'navy') ]),
        options: ['Rất tốt, mua mạnh', 'Yếu: kết quả không nỗ lực, dễ thành phá vỡ giả', 'Selling Climax', 'Hấp thụ'], answer: 1,
        explain: 'Phá vỡ thật cần cầu thật: spread rộng, volume cao. Volume thấp cho thấy ít người tham gia.' },
      { level: 2, q: 'Xu hướng giảm: nhịp hồi cuối có volume tăng dần và vượt đỉnh hồi trước. Điều này gợi ý gì?',
        chart: VC(135, 108, [ { to: 104, n: 4, vol: 1.3 }, { to: 105.5, n: 2, vol: 0.7, mark: 'H1' }, { to: 102, n: 4, vol: 1.3 },
          { to: 106.3, n: 4, vol: [1.4, 1.7, 2.0, 2.2], mark: 'H2' } ],
          [ { type: 'line', x1: 'H1', x2: 'end', y: 105.6, color: 'gray', label: 'Đỉnh hồi trước', labelPos: 'left', below: true }, B('H2-3', '?', 'navy', false, 'H2') ]),
        options: ['Xu hướng giảm tiếp diễn', 'Cầu đã xuất hiện mạnh, cảnh báo đảo chiều tăng', 'No Demand', 'Upthrust'], answer: 1,
        explain: 'Nhịp hồi có nỗ lực lớn và kết quả lớn, phá cấu trúc giảm: cầu thật đang vào.' },
      { level: 3, q: 'Bối cảnh nền yếu (vừa có volume cực đại ở đỉnh, đóng thấp). Nến X là nến tăng nhỏ volume thấp. Quyết định hợp lý?',
        chart: VC(136, 100, [ { to: 106, n: 6, vol: 1.3 }, { c: [106, 108, 105.8, 106.2], vol: 3.0, mark: 'W' }, { to: 104, n: 3, vol: 1.3 },
          { c: [104, 104.6, 103.9, 104.5], vol: 0.45, mark: 'X' } ],
          [ B('W', 'Volume cực đại', 'red'), B('X', 'X', 'navy', true), V('X', 'Thấp', 'navy') ]),
        options: ['Mua ngay vì có nến tăng', 'Không mua: nến tăng volume thấp trong nền yếu là No Demand, có thể là điểm bán', 'Mua gấp đôi', 'Không quan tâm bối cảnh'], answer: 1,
        explain: 'Bối cảnh nền quyết định ý nghĩa tín hiệu. Trong nền yếu, nến tăng volume thấp xác nhận thiếu cầu.' }
    ]
  };

  /* ================= BÀI 3: No Demand & No Supply ================= */
  X.add.l3 = {
    examples: [
      {
        title: 'No Demand bị hủy: nến sau tăng mạnh volume cao',
        desc: 'Không phải tín hiệu nào cũng hoạt động. Biết khi nào hủy.',
        chart: VC(141, 108, [ { to: 103, n: 5, vol: 1.3 }, { to: 104.4, n: 2, vol: 0.8 }, { c: [104.4, 104.8, 104.3, 104.7], vol: 0.4, mark: 'ND' },
          { c: [104.6, 107.2, 104.5, 107.1], vol: 2.5, mark: 'K' }, { to: 109, n: 4, vol: 1.5 } ],
          [ B('ND', 'No Demand', 'orange', true), B('K', 'Hủy tín hiệu', 'green'), V('ND', 'Thấp', 'orange'), V('K', 'Cao', 'green'),
            { type: 'line', x1: 'ND', x2: 'K+2', y: 104.9, color: 'red', label: 'SL lệnh bán', labelPos: 'right', dash: true } ], 400),
        legend: [['orange', 'Tín hiệu bán ban đầu'], ['green', 'Cầu thật xuất hiện']],
        steps: [
          'Nhịp hồi trong xu hướng giảm, nến No Demand spread hẹp, volume thấp.',
          'Lệnh bán đặt dưới đáy nến No Demand chưa được khớp.',
          'Nến kế tiếp tăng spread rộng, <b>volume cao</b>, vượt hẳn đỉnh nến No Demand: cầu thật đã xuất hiện.',
          'Hủy lệnh chờ. Nếu đã khớp, SL trên đỉnh nến No Demand sẽ giới hạn thiệt hại.'
        ],
        note: '<p>Đây là lý do nên dùng lệnh chờ dưới đáy nến No Demand thay vì bán ngay.</p>'
      },
      {
        title: 'No Supply chất lượng cao và chất lượng thấp',
        desc: 'Cùng một hình dáng, khác bối cảnh, khác kết quả.',
        chart: VC(142, 110, [ { to: 106, n: 4, vol: 1.3 }, { c: [106.2, 106.3, 105.9, 106.0], vol: 0.4, mark: 'N1' }, { to: 102.5, n: 4, vol: 1.4 },
          { c: [102.5, 102.8, 100.6, 102.2], vol: 3.0, mark: 'SV' }, { to: 104.5, n: 3, vol: 1.2 }, { to: 103.2, n: 2, vol: 0.6 },
          { c: [103.2, 103.3, 102.9, 103.1], vol: 0.35, mark: 'N2' }, { to: 107.5, n: 5, vol: 1.5 } ],
          [ B('N1', 'NS yếu', 'gray', true), B('SV', 'Stopping Vol', 'teal', true), B('N2', 'NS mạnh', 'green', true), V('N1', 'Thấp', 'gray'), V('N2', 'Thấp', 'green') ], 420),
        legend: [['gray', 'Ngược bối cảnh'], ['green', 'Cùng bối cảnh']],
        steps: [
          '<b>N1</b>: nến giảm spread hẹp volume thấp, nhưng nằm giữa xu hướng giảm, chưa có dấu vết mua. Giá giảm tiếp.',
          'Stopping Volume xuất hiện: bối cảnh chuyển sang mạnh.',
          '<b>N2</b>: cùng hình dáng No Supply, nhưng sau Stopping Volume và tại vùng hỗ trợ. Giá tăng mạnh.',
          'Bài học: No Supply chỉ có giá trị khi bối cảnh nền đã mạnh.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Nến X trong nhịp hồi của xu hướng giảm: tăng, spread hẹp, volume thấp hơn hai nến trước. Đây là gì?',
        chart: VC(151, 108, [ { to: 103, n: 5, vol: 1.3 }, { to: 104.4, n: 2, vol: 0.9 }, { c: [104.4, 104.8, 104.3, 104.7], vol: 0.35, mark: 'X' }, { to: 101, n: 4, vol: 1.4 } ],
          [ B('X', 'X', 'navy', true), V('X', 'Thấp', 'navy') ]),
        options: ['No Supply', 'No Demand', 'Buying Climax', 'Shakeout'], answer: 1,
        explain: 'Nến tăng thiếu volume trong bối cảnh giảm: không có ai muốn mua ở giá cao hơn.' },
      { level: 1, q: 'Nến X giảm spread hẹp, volume rất thấp, tại hỗ trợ trong xu hướng tăng. Đây là gì?',
        chart: VC(152, 100, [ { to: 104, n: 4, vol: 1.4 }, { to: 102.6, n: 3, vol: 0.7 }, { c: [102.6, 102.7, 102.3, 102.5], vol: 0.3, mark: 'X' }, { to: 106, n: 4, vol: 1.4 } ],
          [ B('X', 'X', 'navy', true), V('X', 'Rất thấp', 'navy') ]),
        options: ['No Supply', 'No Demand', 'Upthrust', 'Selling Climax'], answer: 0,
        explain: 'Nến giảm không có volume: không còn người bán. Trong bối cảnh tăng đây là tín hiệu mua.' },
      { level: 2, q: 'Nến X giảm spread hẹp nhưng volume cao hơn hẳn trung bình. Có phải No Supply không?',
        chart: VC(153, 100, [ { to: 104, n: 4, vol: 1.2 }, { to: 102.6, n: 3, vol: 0.8 }, { c: [102.6, 102.8, 102.2, 102.4], vol: 2.2, mark: 'X' } ],
          [ B('X', 'X', 'navy', true), V('X', 'Cao', 'navy') ]),
        options: ['Có, vì spread hẹp', 'Không: No Supply bắt buộc volume thấp. Volume cao + spread hẹp là nỗ lực không kết quả', 'Có, vì là nến giảm', 'Không thể biết'], answer: 1,
        explain: 'Điều kiện cốt lõi của No Supply là volume thấp hơn các nến trước. Volume cao nghĩa là có giao dịch lớn đang diễn ra.' },
      { level: 2, q: 'Sau nến No Supply X, nến kế tiếp giảm spread rộng, volume cao, đóng gần đáy. Kết luận?',
        chart: VC(154, 100, [ { to: 104, n: 4, vol: 1.2 }, { to: 102.6, n: 3, vol: 0.8 }, { c: [102.6, 102.7, 102.3, 102.5], vol: 0.35, mark: 'X' },
          { big: -2.4, vol: 2.4, mark: 'K' } ],
          [ B('X', 'X', 'navy', true), B('K', 'Nến sau', 'red', true), V('K', 'Cao', 'red') ]),
        options: ['No Supply thành công, mua', 'Tín hiệu No Supply bị hủy: cung đã quay lại', 'Test thành công', 'Không có ý nghĩa'], answer: 1,
        explain: 'Lệnh mua chờ trên đỉnh nến X không được khớp. Nến giảm volume cao cho thấy người bán đã quay lại.' },
      { level: 2, q: 'Điểm nào là nến No Supply?',
        chart: VC(155, 100, [ { to: 104, n: 4, vol: 1.4, mark: 'A' }, { to: 102.6, n: 3, vol: 0.7 }, { c: [102.6, 102.7, 102.3, 102.5], vol: 0.3, mark: 'C' },
          { to: 106, n: 3, vol: 1.4 }, { c: [106, 107.8, 105.9, 106.1], vol: 2.4, mark: 'D' }, { to: 104.5, n: 2, vol: 1.2 }, { big: -1.8, vol: 2.2, mark: 'B' } ],
          [ P('A.h', 'A', 'navy'), P('B.l', 'B', 'navy', 'below'), P('C.l', 'C', 'navy', 'below'), P('D.h', 'D', 'navy') ]),
        options: ['A', 'B', 'C', 'D'], answer: 2, fixed: true,
        explain: 'C là nến giảm spread hẹp, volume rất thấp trong nhịp điều chỉnh của xu hướng tăng. B là nến giảm volume cao, D là Upthrust.' },
      { level: 3, q: 'Nến No Supply có đỉnh 102.7, đáy 102.3. Lệnh mua chuẩn đặt thế nào?',
        chart: VC(156, 100, [ { to: 104, n: 4, vol: 1.4, mark: 'H' }, { to: 102.6, n: 3, vol: 0.7 }, { c: [102.6, 102.7, 102.3, 102.5], vol: 0.3, mark: 'NS' } ],
          [ B('NS', 'NS', 'green', true), { type: 'line', x1: 'H', y: 104.1, color: 'red', label: 'Kháng cự gần', labelPos: 'left' } ]),
        options: ['Buy Stop 102.75, SL 102.25, TP 104', 'Mua ngay 102.5, không SL', 'Sell Stop 102.25', 'Buy Limit 101, SL 100'], answer: 0,
        explain: 'Lệnh chờ trên đỉnh nến để chắc giá đã bật lên, SL dưới đáy nến. R:R ≈ 1.25 / 0.5 = 1:2.5.' }
    ]
  };

  /* ================= BÀI 4: Climax & Stopping Volume ================= */
  X.add.l4 = {
    examples: [
      {
        title: 'Selling Climax → Automatic Rally → Secondary Test',
        desc: 'Ba bước tạo nên vùng đáy theo VSA.',
        chart: VC(161, 112, [ ...SC_SEQ, { to: 107, n: 4, vol: 1.6 } ],
          [ B('SC', 'SC', 'teal', true), P('AR.h', 'AR', 'gray'), B('ST', 'ST', 'green', true), V('SC', 'Cực đại', 'teal'), V('ST', 'Thấp', 'green'),
            { type: 'zone', x1: 'SC', x2: 'end', y1: 100.6, y2: 105.6, color: 'blue', opacity: 0.06, label: 'Vùng đáy', labelPos: 'right', labelBelow: true } ], 420),
        legend: [['teal', 'Climax'], ['green', 'Kiểm tra thành công']],
        steps: [
          '<b>Selling Climax</b>: spread cực rộng, volume cực đại, đóng cửa xa đáy. Đám đông bán tháo, dòng tiền lớn nhận hàng.',
          '<b>Automatic Rally (AR)</b>: không còn người bán, giá bật lên tự động. Đỉnh AR là biên trên vùng đáy.',
          '<b>Secondary Test (ST)</b>: giá quay về vùng climax với volume thấp hơn nhiều, đóng gần đỉnh.',
          'Volume thấp ở ST xác nhận nguồn cung đã cạn. Giá vượt AR.'
        ]
      },
      {
        title: 'Buying Climax và phân phối sau đó',
        desc: 'Volume cực đại ở đỉnh không có nghĩa giá giảm ngay.',
        chart: VC(162, 100, [ { to: 108, n: 7, vol: 1.4 }, { c: [108, 111, 107.9, 109.4], vol: 3.3, mark: 'BC' }, { to: 107.3, n: 3, vol: 1.4 },
          { to: 109.6, n: 3, vol: 1.1 }, { to: 107.5, n: 3, vol: 1.3 }, { to: 108.8, n: 2, vol: 0.5, mark: 'ND' }, { to: 103.5, n: 5, vol: 1.7 } ],
          [ B('BC', 'Buying Climax', 'red'), V('BC', 'Cực đại', 'red'), B('ND', 'No Demand', 'orange'), V('ND', 'Thấp', 'orange'),
            { type: 'vband', x1: 'BC', x2: 'ND', label: 'Phân phối', color: 'red' } ], 420),
        legend: [['red', 'Dấu vết bán'], ['orange', 'Xác nhận']],
        steps: [
          'Sau nhịp tăng dài, nến tăng spread rộng, <b>volume cực đại</b>, đóng ở giữa nến: Buying Climax.',
          'Giá không giảm ngay mà dao động ngang vài phiên: dòng tiền lớn tiếp tục bán ra.',
          'Nhịp hồi cuối có volume thấp (No Demand): không còn người mua.',
          'Giá phá xuống. Người bán khống ngay tại BC phải chịu nhiều nhịp quét ngược trước khi có lãi.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Nến X sau nhịp giảm dài: spread cực rộng, volume cực đại, đóng cửa xa đáy. Đây là gì?',
        chart: VC(171, 112, SC_SEQ.slice(0, 2), [ B('SC', 'X', 'navy', true), V('SC', 'Cực đại', 'navy') ]),
        options: ['Buying Climax', 'Selling Climax', 'No Supply', 'Upthrust'], answer: 1,
        explain: 'Nến giảm volume cực đại sau nhịp giảm dài, đóng cửa xa đáy: đám đông bán tháo, dòng tiền lớn nhận hàng.' },
      { level: 1, q: 'Nến X sau nhịp tăng dài: spread rộng, volume cực đại, đóng ở giữa nến. Đây là gì?',
        chart: VC(172, 100, [ { to: 108, n: 7, vol: 1.4 }, { c: [108, 111, 107.9, 109.4], vol: 3.3, mark: 'X' } ], [ B('X', 'X', 'navy'), V('X', 'Cực đại', 'navy') ]),
        options: ['Buying Climax', 'Selling Climax', 'No Demand', 'Test'], answer: 0,
        explain: 'Volume cực đại tại đỉnh của nhịp tăng dài, giá bị bán xuống một nửa trong phiên: dòng tiền lớn bán cho đám đông.' },
      { level: 2, q: 'Nến X giảm với volume cao, spread vừa phải, đóng ở nửa trên. Giá ngừng giảm từ đây. Đây là gì?',
        chart: VC(173, 110, [ { to: 103.5, n: 6, vol: 1.3 }, { c: [103.5, 103.7, 102.2, 103.2], vol: 2.4, mark: 'X' }, { to: 105, n: 3, vol: 1.2 } ],
          [ B('X', 'X', 'navy', true), V('X', 'Cao', 'navy') ]),
        options: ['Selling Climax', 'Stopping Volume: volume cao chặn đà giảm, không cần spread cực rộng', 'Upthrust', 'No Demand'], answer: 1,
        explain: 'Stopping Volume không cần quy mô "cực đại" như Climax. Đặc điểm là volume cao và đóng cửa xa đáy, chặn đà giảm.' },
      { level: 2, q: 'Sau Selling Climax, giá quay về vùng climax (X) với volume cao tương đương. Kết luận?',
        chart: VC(174, 112, [ ...SC_SEQ.slice(0, 4), { c: [102.6, 102.8, 100.9, 101.3], vol: 3.0, mark: 'X' } ],
          [ B('SC', 'SC', 'teal', true), B('X', 'X', 'navy', true), V('SC', 'Cực đại', 'teal'), V('X', 'Cao', 'navy') ]),
        options: ['Test thành công, mua', 'Nguồn cung vẫn còn nhiều, đáy chưa được xác nhận', 'Buying Climax', 'No Supply'], answer: 1,
        explain: 'Secondary Test thành công phải có volume thấp hơn nhiều so với climax. Volume vẫn cao nghĩa là còn nhiều người bán.' },
      { level: 2, q: 'Sau Selling Climax, đỉnh của nhịp hồi tự động (AR) có ý nghĩa gì?',
        chart: VC(175, 112, SC_SEQ.slice(0, 3), [ B('SC', 'SC', 'teal', true), P('AR.h', '?', 'navy') ]),
        options: ['Không có ý nghĩa', 'Xác định biên trên của vùng đáy (vùng tích lũy)', 'Điểm bán khống tốt nhất', 'Mục tiêu cuối cùng của xu hướng tăng'], answer: 1,
        explain: 'SC xác định biên dưới, đỉnh AR xác định biên trên. Giá thường dao động trong vùng này trước khi có xu hướng mới.' },
      { level: 3, q: 'Điểm mua hợp lý nhất sau Selling Climax là điểm nào?',
        chart: VC(176, 112, [ ...SC_SEQ, { to: 107, n: 4, vol: 1.6, mark: 'Z' } ],
          [ P('SC.l', 'A', 'navy', 'below'), P('AR.h', 'B', 'navy'), P('ST.l', 'C', 'navy', 'below'), P('Z.h', 'D', 'navy') ]),
        options: ['A: ngay tại nến Selling Climax', 'B: đỉnh nhịp hồi tự động', 'C: Secondary Test volume thấp', 'D: sau khi giá vượt AR mạnh'], answer: 2,
        explain: 'A là bắt dao rơi, B mua ở biên trên, D mua đuổi. C có xác nhận nguồn cung cạn và SL ngắn dưới đáy ST.' }
    ]
  };
})();
