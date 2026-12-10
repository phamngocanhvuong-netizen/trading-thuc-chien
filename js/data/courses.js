/* ==========================================================
   Danh mục khóa học
   - lessons: được nạp từ các file dữ liệu riêng (TT_LESSONS[courseId])
   - outline: dàn ý dự kiến cho khóa học chưa có nội dung
   ========================================================== */
window.TT_LESSONS = window.TT_LESSONS || {};

window.TT_COURSES = [
  {
    id: 'price-action-elliott',
    title: 'Price Action kết hợp Sóng Elliott',
    short: 'Đọc hành vi giá thuần túy và định vị chu kỳ sóng',
    desc: 'Học cách đọc hành vi giá qua nến, cấu trúc, hỗ trợ/kháng cự, rồi kết hợp lý thuyết Sóng Elliott để xác định vị trí của thị trường trong chu kỳ, tìm điểm vào lệnh có xác suất cao.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 17 8 10 12 14 17 6 21 9"/><circle cx="8" cy="10" r="1.2"/><circle cx="17" cy="6" r="1.2"/></svg>',
    outline: [
      'Nến Nhật và ý nghĩa hành vi giá',
      'Hỗ trợ – Kháng cự – Vùng cung cầu',
      'Xu hướng và cấu trúc thị trường',
      'Các mô hình nến đảo chiều & tiếp diễn',
      'Nguyên lý Sóng Elliott: sóng đẩy 5 sóng',
      'Sóng điều chỉnh: Zigzag, Flat, Triangle',
      'Fibonacci trong Sóng Elliott',
      'Kết hợp Price Action + Elliott để vào lệnh'
    ]
  },
  {
    id: 'vsa',
    title: 'VSA – Volume Spread Analysis',
    short: 'Phân tích mối quan hệ Khối lượng – Biên độ – Giá đóng cửa',
    desc: 'Hiểu dấu chân dòng tiền lớn qua khối lượng giao dịch: nhận diện sức mạnh, sự yếu kém, các tín hiệu No Demand, No Supply, Stopping Volume, Upthrust… để giao dịch thuận theo dòng tiền.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="20" x2="5" y2="13"/><line x1="10" y1="20" x2="10" y2="8"/><line x1="15" y1="20" x2="15" y2="11"/><line x1="20" y1="20" x2="20" y2="4"/></svg>',
    outline: [
      'Nền tảng VSA: Volume – Spread – Close',
      'Cung và Cầu, quy luật Nỗ lực – Kết quả',
      'Tín hiệu sức mạnh (Strength)',
      'Tín hiệu yếu kém (Weakness)',
      'No Demand – No Supply',
      'Climax và Stopping Volume',
      'Test và Upthrust',
      'Kết hợp VSA với bối cảnh xu hướng'
    ]
  },
  {
    id: 'wyckoff',
    title: 'Phương pháp Wyckoff',
    short: 'Tích lũy, phân phối và hành vi của "Composite Man"',
    desc: 'Nắm vững 3 quy luật Wyckoff, các giai đoạn tích lũy – phân phối, sự kiện Spring, UTAD, SOS, LPS… để đọc được kế hoạch của dòng tiền lớn trước khi xu hướng bắt đầu.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="8" rx="1.5"/><polyline points="3 19 9 19"/><polyline points="15 5 21 5"/><path d="M9 12h6"/></svg>',
    outline: [
      'Ba quy luật cơ bản của Wyckoff',
      'Composite Man và chu kỳ thị trường',
      'Cấu trúc Tích lũy (Accumulation)',
      'Cấu trúc Phân phối (Distribution)',
      'Spring, Shakeout và Test',
      'UTAD, SOW và LPSY',
      'Các giai đoạn A – B – C – D – E',
      'Chiến lược vào lệnh theo Wyckoff'
    ]
  },
  {
    id: 'ict-smc',
    title: 'ICT – SMC (Smart Money Concepts)',
    short: 'Giao dịch theo dấu chân dòng tiền thông minh',
    desc: 'Hệ thống kiến thức ICT/SMC từ nền tảng đến nâng cao: cấu trúc thị trường, BOS/CHoCH, thanh khoản, Premium/Discount, Fair Value Gap, Order Block, Killzones, Power of 3, phân tích đa khung và mô hình vào lệnh hoàn chỉnh.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    outline: []
  },
  {
    id: 'order-flow',
    title: 'Order Flow – Footprint Chart',
    short: 'Nhìn vào bên trong cây nến: ai đang mua, ai đang bán',
    desc: 'Đọc dòng lệnh thực tế qua Footprint Chart: Bid × Ask từng mức giá, Delta và CVD, Imbalance, hấp thụ, đấu giá dang dở, Volume Profile, rồi ghép thành mô hình vào lệnh có bối cảnh và quản trị rủi ro rõ ràng.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="12" y1="3" x2="12" y2="21"/></svg>',
    outline: []
  }
];
