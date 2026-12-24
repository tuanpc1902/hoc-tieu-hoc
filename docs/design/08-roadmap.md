# Roadmap

**Đợt 3 · Chờ duyệt**

Mỗi milestone chỉ bắt đầu khi milestone trước được duyệt.

## Trước M1

- [ ] Duyệt tài liệu 06–08 và prototype.
- [ ] Chọn repo Git và khởi tạo.
- [ ] Chỉ định người duyệt nội dung (Q10). Không cản M1–M3, bắt buộc trước khi phát hành.

## MVP: lớp 1 và lớp 3

| Milestone | Việc | Xong khi |
|---|---|---|
| M1 Nền móng | Next.js, TypeScript strict, lint, CI; token và font; migration; schema nội dung và script kiểm tra | CI xanh; nội dung sai làm script báo lỗi |
| M2 Khuôn bài | 6 khuôn, hàm chấm, trang sandbox | Test chấm điểm và component qua; dùng được bằng bàn phím |
| M3 Học sinh | S01–S08, mở khóa, lưu điểm dừng, sao, audio | Một bài làm được từ đầu đến cuối và còn lưu sau khi tải lại |
| M4 Nội dung | Mỗi lớp và môn 2 chủ đề, mỗi chủ đề 3 bài, mỗi bài 5–8 câu; ảnh và audio | Script kiểm tra qua; người duyệt đã đọc và nghe từng bài |
| M5 Phụ huynh | Đăng ký, PIN, hồ sơ con, báo cáo, giới hạn giờ | E2E đăng ký → học một bài → xem tiến độ qua; không xem được con của người khác |
| M6 Hoàn thiện | axe, trình đọc màn hình, hiệu năng, tài liệu, tài khoản demo | Đạt WCAG AA, Lighthouse Performance mobile từ 90 |

M4 là phần tốn công nhất: tối thiểu 180 câu (2 lớp × 3 môn × 2 chủ đề × 3 bài × 5 câu) cùng ảnh và audio. Nên bắt đầu biên soạn ngay sau khi schema ở M1 ổn định. Tiền Việt Nam cần hình minh họa được duyệt.

## Kiểm thử với người thật

Sau M3, cho 3–5 trẻ mỗi lớp dùng thử có phụ huynh đi cùng, theo các tiêu chí trong [product brief](01-product-brief.md).

## Sau MVP

| Giai đoạn | Việc |
|---|---|
| Phát hành | Rà soát dữ liệu cá nhân của trẻ, deploy, sao lưu database |
| Lớp 2 | Bản đồ chương trình, nội dung, cấu hình `grade.json` |
| Lớp 4, 5 | Thêm khuôn nếu nội dung cần |
| Đồng bộ và ngoại tuyến | Nhiều thiết bị, PWA |
| Giáo viên | Lớp học, giao bài, báo cáo lớp; cần thiết kế riêng |
