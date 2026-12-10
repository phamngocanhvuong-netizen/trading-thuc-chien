/* ==========================================================
   WYCKOFF  |  Bổ sung ví dụ & bài tập có biểu đồ cho bài 5 – 8
   ========================================================== */
window.TT_EXTRA = window.TT_EXTRA || {};
(function () {
  const X = (window.TT_EXTRA['wyckoff'] = window.TT_EXTRA['wyckoff'] || { lessons: [], add: {} });
  const B = (x1, label, color, below, x2) => ({ type: 'box', x1, x2, label, color: color || 'navy', below });
  const V = (x, text, color) => ({ type: 'vnote', x, text, color: color || 'navy' });
  const P = (at, text, color, pos) => ({ type: 'point', at, text, color: color || 'navy', pos });
  const W = (seed, start, seq, ann, height) => ({ seed, start, height: height || 320, volume: true, volAvg: true, seq, ann });
  const SUP = (x1, y) => ({ type: 'line', x1, x2: 'end', y, color: 'teal', label: 'Đáy vùng', labelPos: 'left', below: true, dash: true });
  const RES = (x1, y) => ({ type: 'line', x1, x2: 'end', y, color: 'red', label: 'Đỉnh vùng', labelPos: 'left', dash: true });

  /* ---------- Chuỗi dùng lại ---------- */
  // Vùng tích lũy rút gọn, kết thúc ngay trước giai đoạn C
  const RANGE = [ { to: 104, n: 3, vol: 1.2, mark: 'R0' }, { c: [104, 104.2, 100.0, 101.4], vol: 3.0, mark: 'SC' }, { to: 105.5, n: 3, vol: 1.3, mark: 'AR' },
    { to: 101.2, n: 3, vol: 0.9 }, { to: 105, n: 3, vol: 0.8 }, { to: 101.5, n: 3, vol: 0.7 }, { to: 104.6, n: 3, vol: 0.7 }, { to: 101.6, n: 2, vol: 0.6 } ];
  const SP2 = [ { c: [101.6, 101.8, 99.0, 100.9], vol: 1.4, mark: 'SP' }, { to: 102.8, n: 2, vol: 1.0 }, { c: [102.8, 103.0, 100.6, 102.6], vol: 0.5, mark: 'TS' } ];
  const SPFAIL = [ { c: [101.6, 101.8, 99.2, 100.8], vol: 0.8, mark: 'SP' }, { to: 102.2, n: 2, vol: 0.9 }, { c: [102.2, 102.3, 98.6, 98.8], vol: 2.4, mark: 'TF' }, { to: 96.5, n: 3, vol: 1.6 } ];
  // Vùng phân phối rút gọn, kết thúc ngay trước giai đoạn C
  const DRANGE = [ { to: 106, n: 3, vol: 1.2, mark: 'D0' }, { c: [106, 110, 105.9, 108.6], vol: 3.0, mark: 'BC' }, { to: 104.5, n: 3, vol: 1.3, mark: 'AR' },
    { to: 108.8, n: 3, vol: 0.9 }, { to: 105, n: 3, vol: 1.0 }, { to: 108.5, n: 3, vol: 0.8 }, { to: 105.4, n: 3, vol: 1.0 }, { to: 108.4, n: 2, vol: 0.7 } ];
  const UTH = [ { c: [108.6, 111.2, 108.3, 108.5], vol: 2.5, mark: 'UT' }, { to: 106.5, n: 2, vol: 1.3 }, { to: 103.6, n: 3, vol: [1.7, 2.0, 2.2], mark: 'SOW' },
    { to: 104.4, n: 2, vol: 0.5, mark: 'L1' }, { to: 103, n: 2, vol: 1.3 }, { to: 103.9, n: 2, vol: 0.4, mark: 'L2' }, { to: 100, n: 3, vol: 1.6 } ];
  // Tái tích lũy và tái phân phối
  const REACC = [ { to: 101, n: 2, vol: 1 }, { to: 107, n: 5, vol: 1.5 }, { to: 104.5, n: 3, vol: 0.8, mark: 'RA' }, { to: 107, n: 3, vol: 0.9, mark: 'RB' },
    { to: 104.8, n: 3, vol: 0.6 }, { to: 106.8, n: 3, vol: 0.7 }, { c: [106.8, 106.9, 104.0, 105.6], vol: 0.6, mark: 'SP' },
    { to: 108.5, n: 3, vol: [1.6, 1.9, 2.1], mark: 'SOS' }, { to: 107.4, n: 2, vol: 0.5, mark: 'LPS' }, { to: 112, n: 4, vol: 1.5 } ];
  const REDIST = [ { to: 111, n: 2, vol: 1 }, { to: 105, n: 5, vol: 1.5 }, { to: 107.5, n: 3, vol: 0.8, mark: 'RA' }, { to: 105, n: 3, vol: 0.9 },
    { to: 107.2, n: 3, vol: 0.6 }, { to: 105.2, n: 3, vol: 0.7 }, { c: [105.2, 108.1, 105.1, 106.4], vol: 0.7, mark: 'UT' },
    { to: 103.5, n: 3, vol: [1.6, 1.9, 2.1], mark: 'SOW' }, { to: 104.6, n: 2, vol: 0.5, mark: 'LPSY' }, { to: 100, n: 4, vol: 1.5 } ];
  // Xu hướng tăng sau tích lũy với các LPS
  const TRAIL = [ { to: 104, n: 3, vol: 1.2 }, { c: [104, 104.2, 100.0, 101.4], vol: 3.0, mark: 'SC' }, { to: 105.5, n: 3, vol: 1.3, mark: 'AR' }, { to: 101.6, n: 4, vol: 0.7 },
    { c: [101.6, 101.8, 99.6, 101.2], vol: 0.6, mark: 'SP' }, { to: 106.6, n: 4, vol: [1.5, 1.8, 2.0, 2.2], mark: 'SOS' }, { to: 105.6, n: 2, vol: 0.6, mark: 'LPS1' },
    { to: 109.5, n: 4, vol: 1.5 }, { to: 108.2, n: 2, vol: 0.6, mark: 'LPS2' }, { to: 112.5, n: 4, vol: 1.5 }, { to: 111.2, n: 2, vol: 0.6, mark: 'LPS3' }, { to: 114, n: 3, vol: 1.4 } ];

  /* ================= BÀI 5: Spring, Shakeout & Test ================= */
  X.add.l5 = {
    examples: [
      {
        title: 'Spring #2: xuyên vừa phải, volume trung bình, bắt buộc chờ Test',
        desc: 'Volume chưa đủ thấp để kết luận nguồn cung đã cạn.',
        chart: W(701, 108, [ ...RANGE, ...SP2, { to: 107, n: 4, vol: 1.5 } ],
          [ SUP('SC', 100), B('SP', 'Spring #2', 'orange', true), B('TS', 'Test', 'green', true), V('SP', 'Trung bình', 'orange'), V('TS', 'Thấp', 'green'),
            { type: 'trade', x1: 'TS+1', x2: 'end', entry: 103.2, sl: 100.4, tp: 106.8 } ], 420),
        legend: [['orange', 'Spring chưa xác nhận'], ['green', 'Test xác nhận']],
        steps: [
          'Giá xuyên dưới đáy vùng khoảng 1 điểm với volume <b>quanh mức trung bình</b>, rồi đóng cửa lại gần đáy vùng.',
          'Volume trung bình nghĩa là vẫn còn một lượng cung nhất định: chưa mua ngay.',
          'Test sau đó quay về gần đáy Spring với <b>volume thấp hơn hẳn</b>, đóng gần đỉnh.',
          'Entry trên đỉnh nến Test, SL dưới đáy Test/Spring, TP biên trên vùng.'
        ]
      },
      {
        title: 'Spring thất bại: Test volume cao thủng đáy',
        desc: 'Không phải nhịp xuyên đáy nào cũng là Spring.',
        chart: W(702, 108, [ ...RANGE, ...SPFAIL ],
          [ SUP('SC', 100), B('SP', 'Spring?', 'orange', true), B('TF', 'Test thất bại', 'red', true), V('TF', 'Cao', 'red') ], 420),
        legend: [['orange', 'Tưởng là Spring'], ['red', 'Cung quay lại']],
        steps: [
          'Một nhịp xuyên nhẹ dưới đáy vùng, volume thấp, trông như Spring #3.',
          'Giá hồi lên rồi quay lại kiểm tra. Nhưng lần này nến giảm <b>spread rộng, volume cao</b>, đóng thủng đáy Spring.',
          'Test thất bại: cung vẫn còn lớn. Kịch bản tích lũy bị hủy.',
          'Người mua ở Spring phải cắt lỗ ngay, không chờ giá quay lại.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Nến X xuyên nhẹ dưới đáy vùng, volume rất thấp, đóng lại trong vùng. Đây là Spring loại nào?',
        chart: W(711, 108, [ ...RANGE, { c: [101.6, 101.8, 99.4, 101.2], vol: 0.35, mark: 'X' } ], [ SUP('SC', 100), B('X', 'X', 'navy', true), V('X', 'Rất thấp', 'navy') ]),
        options: ['Spring #1 (Terminal Shakeout)', 'Spring #3: xuyên nhẹ, volume thấp, có thể mua sớm', 'Không phải Spring', 'UTAD'], answer: 1,
        explain: 'Xuyên nhẹ, volume rất thấp: không còn người bán. Đây là Spring #3, loại có thể vào lệnh sớm nhất.' },
      { level: 1, q: 'Nến X xuyên sâu dưới đáy vùng với volume rất cao rồi đóng cửa lại gần đáy vùng. Nên làm gì?',
        chart: W(712, 108, [ ...RANGE, { c: [101.6, 101.8, 97.4, 100.6], vol: 3.0, mark: 'X' } ], [ SUP('SC', 100), B('X', 'X', 'navy', true), V('X', 'Rất cao', 'navy') ]),
        options: ['Mua ngay', 'Chờ Test volume thấp xác nhận trước khi mua (Spring #1)', 'Bán khống', 'Bỏ qua vùng này'], answer: 1,
        explain: 'Spring volume cao cho thấy vẫn còn nhiều cung cần hấp thụ. Phải có Test volume thấp mới vào.' },
      { level: 2, q: 'Sau Spring, nến Test X có volume thấp, đóng gần đỉnh, đáy cao hơn đáy Spring. Đánh giá?',
        chart: W(713, 108, [ ...RANGE, ...SP2 ], [ SUP('SC', 100), B('SP', 'Spring', 'orange', true), B('TS', 'X', 'navy', true) ]),
        options: ['Test thất bại', 'Test thành công: điểm mua', 'UTAD', 'SOW'], answer: 1,
        explain: 'Volume thấp, đóng cao, đáy giữ trên đáy Spring: nguồn cung đã cạn.' },
      { level: 2, q: 'Sau Spring, nến X giảm spread rộng, volume cao, đóng thủng đáy Spring. Kết luận?',
        chart: W(714, 108, [ ...RANGE, ...SPFAIL.slice(0, 3) ], [ SUP('SC', 100), B('SP', 'Spring', 'orange', true), B('TF', 'X', 'navy', true), V('TF', 'Cao', 'navy') ]),
        options: ['Test thành công', 'Spring thất bại: cắt lỗ lệnh mua', 'Mua thêm', 'LPS'], answer: 1,
        explain: 'Test thành công cần volume thấp và giữ đáy. Đây là ngược lại: cung đã quay lại.' },
      { level: 2, q: 'Đặt SL cho lệnh mua tại Test sau Spring. Vị trí hợp lý?',
        chart: W(715, 108, [ ...RANGE, ...SP2 ], [ P('SP.l', 'A', 'navy', 'below'), P('TS.h', 'B', 'navy'), P('AR.h', 'C', 'navy'), P('SC.h', 'D', 'navy') ]),
        options: ['A: dưới đáy Spring', 'B: trên đỉnh nến Test', 'C: đỉnh AR', 'D: đỉnh nến SC'], answer: 0,
        explain: 'Nếu giá thủng đáy Spring, giả thiết Spring đã sai. SL đặt ngay dưới đáy Spring.' },
      { level: 3, q: 'Lệnh mua tại Test: Entry 103.2, SL 100.4, TP 106.8. R:R xấp xỉ? Có đáng vào lệnh không theo tiêu chuẩn 1:2?',
        options: ['1:1.3, không đạt chuẩn, nên chờ điểm vào tốt hơn hoặc mục tiêu xa hơn', '1:2.5, đạt chuẩn', '1:3, đạt chuẩn', '1:0.5, rất xấu'], answer: 0,
        explain: 'Rủi ro 2.8, lợi nhuận 3.6: R:R ≈ 1.3. Nên vào sát đáy Test hơn hoặc dùng mục tiêu P&F xa hơn biên trên.' }
    ]
  };

  /* ================= BÀI 6: UTAD, SOW & LPSY ================= */
  X.add.l6 = {
    examples: [
      {
        title: 'UTAD → SOW → hai lần LPSY',
        desc: 'Thị trường thường cho nhiều cơ hội bán dưới vùng.',
        chart: W(721, 100, [ ...DRANGE, ...UTH ],
          [ RES('BC', 110), { type: 'line', x1: 'AR', x2: 'end', y: 104.3, color: 'navy', label: 'Ice', labelPos: 'right', below: true },
            P('UT.h', 'UTAD', 'red'), P('SOW.l', 'SOW', 'red', 'below'), B('L1', 'LPSY 1', 'orange'), B('L2', 'LPSY 2', 'orange'), V('UT', 'Cao', 'red'), V('L2', 'Thấp', 'orange') ], 440),
        legend: [['red', 'Dấu vết bán'], ['orange', 'Điểm bán']],
        steps: [
          'UTAD vượt đỉnh vùng rồi đóng lại bên trong với volume cao.',
          'SOW phá Ice với volume tăng dần.',
          '<b>LPSY 1</b>: nhịp hồi đầu tiên volume thấp, bị chặn dưới Ice.',
          '<b>LPSY 2</b>: nhịp hồi thứ hai còn thấp hơn, volume cạn hơn nữa. Cơ hội bán thứ hai cho người lỡ nhịp đầu.'
        ]
      },
      {
        title: 'UTAD bị hủy: giá giữ được trên đỉnh vùng',
        desc: 'Biết khi nào kịch bản bán sai.',
        chart: W(722, 100, [ ...DRANGE, { c: [108.4, 111, 108.3, 110.6], vol: 2.3, mark: 'U' }, { to: 110.2, n: 2, vol: 0.5, mark: 'H' }, { to: 114, n: 4, vol: 1.6 } ],
          [ RES('BC', 110), B('U', 'Vượt và giữ', 'green', true), V('U', 'Cao', 'green'), V('H', 'Thấp', 'green') ], 420),
        legend: [['green', 'Cầu vẫn mạnh'], ['red', 'Đỉnh vùng']],
        steps: [
          'Giá vượt đỉnh vùng, ban đầu nghi là UTAD.',
          'Nhưng nến này <b>đóng gần đỉnh</b>, không đóng lại vào vùng.',
          'Các nến sau điều chỉnh nông với volume thấp, giữ trên đỉnh vùng.',
          'Đây là SOS của tái tích lũy. Hủy kịch bản bán.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Nến X vượt đỉnh vùng phân phối rồi đóng lại bên trong, volume cao. Đây là gì?',
        chart: W(731, 100, [ ...DRANGE, UTH[0] ], [ RES('BC', 110), B('UT', 'X', 'navy'), V('UT', 'Cao', 'navy') ]),
        options: ['Spring', 'UTAD', 'SOS', 'LPS'], answer: 1,
        explain: 'Vượt đỉnh để bẫy người mua phá vỡ rồi rơi lại vào vùng: Upthrust After Distribution.' },
      { level: 1, q: 'Chuỗi nến X phá biên dưới vùng với volume tăng dần. Đây là gì?',
        chart: W(732, 100, [ ...DRANGE, ...UTH.slice(0, 3) ], [ { type: 'line', x1: 'AR', x2: 'end', y: 104.3, color: 'navy', label: 'Ice', labelPos: 'left', below: true }, B('SOW-2', 'X', 'navy', true, 'SOW') ]),
        options: ['SOS', 'SOW', 'LPSY', 'Spring'], answer: 1,
        explain: 'Nến giảm spread rộng, volume tăng, phá biên dưới: Sign of Weakness.' },
      { level: 2, q: 'Sau SOW, nến X hồi lên với volume rất thấp, bị chặn dưới Ice. Hành động?',
        chart: W(733, 100, [ ...DRANGE, ...UTH.slice(0, 4) ], [ { type: 'line', x1: 'AR', x2: 'end', y: 104.3, color: 'navy', label: 'Ice', labelPos: 'left' }, B('L1', 'X', 'navy'), V('L1', 'Thấp', 'navy') ]),
        options: ['Mua vì giá hồi', 'Bán dưới đáy nến X, SL trên Ice', 'Chờ UTAD mới', 'Không làm gì'], answer: 1,
        explain: 'X là LPSY: điểm bán có xác nhận sau UTAD và SOW.' },
      { level: 2, q: 'Nến nghi là UTAD đóng gần đỉnh, nến sau điều chỉnh nông volume thấp và giữ trên đỉnh vùng. Kết luận?',
        chart: W(734, 100, [ ...DRANGE, { c: [108.4, 111, 108.3, 110.6], vol: 2.3, mark: 'U' }, { to: 110.2, n: 2, vol: 0.5 } ], [ RES('BC', 110), B('U', '?', 'navy', true) ]),
        options: ['UTAD xác nhận, bán mạnh', 'Không phải UTAD: có thể là SOS của tái tích lũy, không bán', 'LPSY', 'SOW'], answer: 1,
        explain: 'UTAD phải đóng lại vào trong vùng. Giữ được trên đỉnh với volume thấp khi điều chỉnh là dấu hiệu cầu mạnh.' },
      { level: 2, q: 'SL cho lệnh bán tại LPSY 2 nên đặt ở đâu?',
        chart: W(735, 100, [ ...DRANGE, ...UTH.slice(0, 6) ], [ P('L2.h', 'A', 'navy'), P('UT.h', 'B', 'navy'), P('L2.l', 'C', 'navy', 'below'), P('BC.h', 'D', 'navy') ]),
        options: ['A: trên đỉnh LPSY 2', 'B: trên đỉnh UTAD', 'C: dưới đáy LPSY 2', 'D: trên đỉnh BC'], answer: 0,
        explain: 'Trên đỉnh LPSY 2 (hoặc trên Ice) là đủ: nếu giá vượt, LPSY đã sai. B và D an toàn nhưng R:R rất kém.' },
      { level: 3, q: 'Điểm bán có R:R tốt nhất kèm xác nhận đầy đủ là điểm nào?',
        chart: W(736, 100, [ ...DRANGE, ...UTH ], [ P('BC.h', 'A', 'navy'), P('UT.h', 'B', 'navy'), P('L1.h', 'C', 'navy'), P('end.l', 'D', 'navy', 'below') ]),
        options: ['A: Buying Climax', 'B: UTAD', 'C: LPSY đầu tiên sau SOW', 'D: cuối nhịp giảm'], answer: 2,
        explain: 'C có đủ BC, UTAD, SOW làm xác nhận, SL ngắn trên đỉnh LPSY. D quá muộn, A và B chưa đủ xác nhận.' }
    ]
  };

  /* ================= BÀI 7: Tái tích lũy & tái phân phối ================= */
  X.add.l7 = {
    examples: [
      {
        title: 'Tái tích lũy có Spring giữa xu hướng tăng',
        desc: 'Vùng đi ngang ngắn, nhịp giảm volume thấp, Spring rồi SOS.',
        chart: W(741, 100, REACC,
          [ { type: 'zone', x1: 'RA', x2: 'SP', y1: 104, y2: 107.2, color: 'blue', opacity: 0.08, label: 'Tái tích lũy', labelPos: 'left', labelBelow: true },
            P('SP.l', 'Spring', 'green', 'below'), P('SOS.h', 'SOS', 'green'), P('LPS.l', 'LPS', 'green', 'below'), V('SP', 'Thấp', 'green'), V('SOS', 'Cao', 'green') ], 420),
        legend: [['blue', 'Vùng nghỉ của xu hướng tăng'], ['green', 'Xác nhận tiếp diễn']],
        steps: [
          'Xu hướng tăng dừng lại, giá đi ngang. Nhịp giảm trong vùng có <b>volume thấp</b>.',
          'Spring xuyên nhẹ dưới đáy vùng với volume thấp, rồi đóng lại.',
          'SOS vượt đỉnh vùng với volume tăng dần.',
          'LPS điều chỉnh nông là điểm gia tăng vị thế theo xu hướng.'
        ]
      },
      {
        title: 'Tái phân phối có UTAD giữa xu hướng giảm',
        desc: 'Vùng đi ngang ngắn, nhịp tăng thiếu cầu, UTAD rồi SOW.',
        chart: W(742, 112, REDIST,
          [ { type: 'zone', x1: 'RA', x2: 'UT', y1: 104.8, y2: 108.2, color: 'red', opacity: 0.07, label: 'Tái phân phối', labelPos: 'left' },
            P('UT.h', 'UTAD', 'red'), P('SOW.l', 'SOW', 'red', 'below'), P('LPSY.h', 'LPSY', 'orange'), V('SOW', 'Cao', 'red'), V('LPSY', 'Thấp', 'orange') ], 420),
        legend: [['red', 'Vùng nghỉ của xu hướng giảm'], ['orange', 'Điểm bán tiếp diễn']],
        steps: [
          'Xu hướng giảm dừng lại, giá đi ngang. Nhịp tăng trong vùng có volume thấp.',
          'UTAD vượt nhẹ đỉnh vùng rồi đóng lại bên trong.',
          'SOW phá đáy vùng với volume tăng dần.',
          'LPSY hồi yếu là điểm bán theo xu hướng.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Vùng đi ngang được đánh dấu xuất hiện giữa xu hướng tăng, sau đó giá tăng tiếp. Đây là gì?',
        chart: W(751, 100, REACC, [ B('RA', '?', 'navy', true, 'SP') ]),
        options: ['Tích lũy', 'Tái tích lũy (Re-accumulation)', 'Phân phối', 'Tái phân phối'], answer: 1,
        explain: 'Vùng nghỉ giữa xu hướng tăng rồi tăng tiếp: tái tích lũy.' },
      { level: 1, q: 'Vùng đi ngang được đánh dấu xuất hiện giữa xu hướng giảm, sau đó giá giảm tiếp. Đây là gì?',
        chart: W(752, 112, REDIST, [ B('RA', '?', 'navy', false, 'UT') ]),
        options: ['Tích lũy', 'Tái tích lũy', 'Phân phối', 'Tái phân phối (Re-distribution)'], answer: 3, fixed: true,
        explain: 'Vùng nghỉ giữa xu hướng giảm rồi giảm tiếp: tái phân phối.' },
      { level: 2, q: 'Vùng đi ngang sau xu hướng tăng: nhịp giảm volume thấp, nhịp tăng volume cao, đáy nâng dần. Nhiều khả năng là?',
        chart: W(753, 100, REACC.slice(0, 6), [ B('RA', '?', 'navy', true, 'end') ]),
        options: ['Phân phối', 'Tái tích lũy', 'Tái phân phối', 'Không xác định'], answer: 1,
        explain: 'Hành vi volume và đáy nâng dần cho thấy cung yếu, cầu còn mạnh: tái tích lũy.' },
      { level: 2, q: 'Trong vùng tái tích lũy, điểm mua tốt nhất là điểm nào?',
        chart: W(754, 100, REACC, [ P('RB.h', 'A', 'navy'), P('SP.l', 'B', 'navy', 'below'), P('SOS.h', 'C', 'navy'), P('end.h', 'D', 'navy') ]),
        options: ['A: đỉnh vùng', 'B: Spring volume thấp', 'C: đỉnh SOS', 'D: sau khi giá đã tăng xa'], answer: 1,
        explain: 'Spring volume thấp tại đáy vùng cho giá tốt và SL ngắn. LPS sau SOS là lựa chọn thứ hai.' },
      { level: 2, q: 'Biểu đồ P&F: ô 0.5, đảo chiều 3 ô, đếm được 6 cột ngang ở vùng tái tích lũy. Đáy vùng 104. Mục tiêu thận trọng?',
        chart: W(755, 100, REACC, [ { type: 'zone', x1: 'RA', x2: 'LPS', y1: 104, y2: 107.2, color: 'blue', opacity: 0.08, label: '6 cột', labelPos: 'left', labelBelow: true } ]),
        options: ['107', '113', '110', '122'], answer: 1,
        explain: 'Độ lớn nguyên nhân: 6 cột × 0.5 × 3 = 9 điểm. Mục tiêu thận trọng: 104 + 9 = 113.' },
      { level: 3, q: 'Dấu hiệu quan trọng nhất để phân biệt vùng phân phối với vùng tái tích lũy ở đỉnh xu hướng tăng là gì?',
        options: ['Độ dài vùng', 'Hành vi volume: nhịp giảm volume cao, đỉnh hạ dần (phân phối) hay nhịp giảm volume thấp, đáy nâng dần (tái tích lũy)', 'Màu nến', 'Tin tức'], answer: 1,
        explain: 'Hai vùng có thể trông giống nhau về giá. Volume và hướng đi của đáy/đỉnh mới là chìa khóa.' }
    ]
  };

  /* ================= BÀI 8: Chiến lược vào lệnh ================= */
  X.add.l8 = {
    examples: [
      {
        title: 'Quản lý lệnh: dời SL theo các LPS trong giai đoạn E',
        desc: 'Mỗi LPS mới là một mức SL mới.',
        chart: W(761, 108, TRAIL,
          [ P('SP.l', 'Entry', 'green', 'below'), B('LPS1', 'LPS 1', 'green', true), B('LPS2', 'LPS 2', 'green', true), B('LPS3', 'LPS 3', 'green', true),
            { type: 'line', x1: 'SP', x2: 'LPS1', y: 99.4, color: 'red', dash: true },
            { type: 'line', x1: 'LPS1', x2: 'LPS2', y: 105.2, color: 'orange', dash: true },
            { type: 'line', x1: 'LPS2', x2: 'LPS3', y: 107.8, color: 'teal', dash: true },
            { type: 'line', x1: 'LPS3', x2: 'end', y: 110.8, color: 'green', dash: true } ], 440),
        legend: [['red', 'SL ban đầu dưới Spring'], ['orange', 'SL sau LPS 1'], ['teal', 'SL sau LPS 2'], ['green', 'SL sau LPS 3']],
        steps: [
          'Mua ở Spring, SL dưới đáy Spring.',
          'Sau mỗi nhịp điều chỉnh volume thấp (LPS) và giá tăng vượt đỉnh trước, dời SL lên dưới đáy LPS đó.',
          'Lệnh dần chuyển từ rủi ro sang khóa lời mà không cần đoán đỉnh.',
          'Thoát khi SL bị chạm hoặc khi xuất hiện dấu hiệu phân phối (BC, UTAD, SOW).'
        ]
      },
      {
        title: 'Cắt lỗ nhỏ khi Spring thất bại',
        desc: 'Kế hoạch tốt bao gồm cả kịch bản sai.',
        chart: W(762, 108, [ ...RANGE, ...SPFAIL ],
          [ SUP('SC', 100), B('SP', 'Mua', 'green', true), B('TF', 'Ý tưởng sai', 'red', true), V('TF', 'Cao', 'red'),
            { type: 'line', x1: 'SP', x2: 'end', y: 99.0, color: 'red', label: 'SL', labelPos: 'right', dash: true } ], 420),
        legend: [['green', 'Lệnh mua'], ['red', 'Tín hiệu hủy']],
        steps: [
          'Mua sau nhịp xuyên đáy volume thấp, SL dưới đáy Spring.',
          'Test sau đó có volume cao và thủng đáy Spring: ý tưởng sai.',
          'SL bị chạm với thiệt hại khoảng 1R như kế hoạch.',
          'Không dời SL xuống, không "bình quân giá". Ghi nhật ký và chờ cấu trúc mới.'
        ]
      }
    ],
    exercises: [
      { level: 1, q: 'Sau LPS 2, SL của lệnh mua nên dời lên đâu?',
        chart: W(771, 108, TRAIL.slice(0, 10), [ P('SP.l', 'A', 'navy', 'below'), P('LPS1.l', 'B', 'navy', 'below'), P('LPS2.l', 'C', 'navy', 'below'), P('end.h', 'D', 'navy') ]),
        options: ['A: dưới Spring', 'B: dưới LPS 1', 'C: dưới LPS 2', 'D: trên giá hiện tại'], answer: 2,
        explain: 'Dời SL lên ngay dưới đáy LPS gần nhất để khóa lời, vẫn cho xu hướng không gian dao động.' },
      { level: 1, q: 'Lệnh mua ở Spring bị chạm SL do Test thủng đáy với volume cao. Việc tiếp theo?',
        options: ['Mua lại ngay gấp đôi', 'Chấp nhận lỗ 1R, ghi nhật ký, chờ cấu trúc mới', 'Dời SL xuống để giữ lệnh', 'Bán khống gấp ba'], answer: 1,
        explain: 'Cắt lỗ theo kế hoạch là một phần của hệ thống. Không trả thù thị trường.' },
      { level: 2, q: 'Trong cấu trúc tích lũy này, điểm mua có xác suất cao nhất là điểm nào?',
        chart: W(772, 108, TRAIL.slice(0, 8), [ P('SC.l', 'A', 'navy', 'below'), P('AR.h', 'B', 'navy'), P('SP.l', 'C', 'navy', 'below'), P('LPS1.l', 'D', 'navy', 'below') ]),
        options: ['A: SC', 'B: AR', 'C: Spring', 'D: LPS sau SOS'], answer: 3,
        explain: 'Spring cho giá tốt nhất, nhưng LPS sau SOS có nhiều xác nhận nhất (đã có SOS vượt biên trên).' },
      { level: 2, q: 'Kế hoạch: mua ở LPS 105.6, SL 105.0, TP 112. R:R xấp xỉ?',
        options: ['1:5', '1:8', '1:10.7', '1:3'], answer: 2,
        explain: 'Rủi ro 0.6, lợi nhuận 6.4. 6.4 / 0.6 ≈ 10.7. R:R cao như vậy cần kiểm tra SL có quá sát không.' },
      { level: 2, q: 'Đang giữ lệnh mua từ vùng tích lũy, giá vừa tạo nến X. Hành động hợp lý?',
        chart: W(773, 108, TRAIL.concat([ { c: [114, 117.2, 113.9, 115.4], vol: 3.1, mark: 'X' } ]), [ B('X', 'X', 'navy'), V('X', 'Cực đại', 'navy') ]),
        options: ['Mua thêm', 'Chốt một phần, siết SL: X có dấu hiệu Buying Climax', 'Không làm gì', 'Bỏ SL'], answer: 1,
        explain: 'Volume cực đại sau xu hướng tăng dài, đóng xa đỉnh: dấu vết đầu tiên của phân phối.' },
      { level: 3, q: 'Tổng rủi ro 1% cho một ý tưởng tích lũy, chia hai lớp: Spring và LPS. Cách phân bổ hợp lý?',
        options: ['Spring 1%, LPS 1% (tổng 2%)', 'Spring khoảng 0.3–0.4%, LPS khoảng 0.6–0.7%, tổng không vượt 1%', 'Toàn bộ 1% vào Spring', 'Không cần chia'], answer: 1,
        explain: 'Lớp sớm ít xác nhận nên nhỏ hơn. Lớp có xác nhận lớn hơn. Tổng rủi ro giữ trong giới hạn 1%.' }
    ]
  };
})();
