# Mê Đầu Tư — Học trading bài bản

Web app học trading với 5 khóa học, sắp xếp từ cơ bản đến nâng cao:

- Price Action kết hợp Sóng Elliott
- VSA (Volume Spread Analysis)
- Phương pháp Wyckoff
- ICT – SMC (Smart Money Concepts)
- Order Flow – Footprint Chart

Mỗi bài học gồm 4 phần: **Lý thuyết · Vận dụng · Ví dụ minh họa trên biểu đồ · Bài tập**.

## Cách chạy

Không cần cài đặt. Mở file `index.html` bằng trình duyệt (Chrome, Edge…).

Tiến độ học và đáp án bài tập được lưu ngay trên trình duyệt (localStorage).

## Cấu trúc

```
index.html          Trang chính
css/style.css       Giao diện
js/chart.js         Vẽ biểu đồ (SVG): nến, khối lượng, Delta/CVD, Volume Profile, Footprint
js/app.js           Điều hướng, các trang, bài tập, tiến độ
js/data/*-1.js, *-2.js   Nội dung gốc các khóa học
js/data/*-3.js …         Bài học mới (chèn vào khóa qua TT_EXTRA)
js/data/*-plus-*.js      Ví dụ & bài tập bổ sung cho bài đã có
js/data/merge.js         Ghép nội dung bổ sung, sắp bài tập theo cấp độ, xáo thứ tự đáp án
assets/                  Logo, favicon, ảnh chia sẻ (bộ nhận diện Mê Đầu Tư – Navy)
tools/validate.js        Kiểm tra dữ liệu: node tools/validate.js
tools/preview.html       Xem nhanh mọi biểu đồ của một khóa/bài
```
