# Kiến trúc thông tin

**Đợt 2 · Đã duyệt ngày 2026-12-24**

## Sơ đồ trang

```mermaid
flowchart TD
  S00[S00 Trang chào] --> S01[S01 Chọn hồ sơ]
  S00 --> P00[P00 Phụ huynh bắt đầu]
  S01 --> S02[S02 Trang chủ học sinh]
  S02 --> S03[S03 Bản đồ bài học]
  S02 --> S08[S08 Phiếu bé ngoan]
  S03 --> S04[S04 Ví dụ]
  S04 --> S05[S05 Bài tập]
  S05 --> S06[S06 Hoàn thành]
  S05 --> S07[S07 Nghỉ thôi]
  S01 --> P01[P01 Nhập PIN]
  P00 --> P03[P03 Hồ sơ và giờ học]
  P01 --> P02[P02 Tổng quan]
  P02 --> P03
```

## Danh sách màn hình

| Mã | Màn hình | Đường dẫn đề xuất | Việc chính | Trạng thái phải thiết kế |
|---|---|---|---|---|
| S00 | Trang chào | `/` | Vào học hoặc thiết lập | Chưa có hồ sơ |
| S01 | Chọn hồ sơ | `/profiles` | Chạm hình của mình | 1–4 hồ sơ |
| S02 | Trang chủ học sinh | `/learn` | Chọn môn hoặc học tiếp | Có hoặc không có bài dở; Tiếng Anh lớp 1 gắn "Làm quen" |
| S03 | Bản đồ bài học | `/learn/:subject` | Chọn bài | Đã xong, đang dở, đã mở, chưa mở |
| S04 | Ví dụ | `/lesson/:lessonId` | Nghe và xem cách làm | Âm thanh lỗi; bỏ qua khi ôn lại |
| S05 | Bài tập | `/lesson/:lessonId/play` | Trả lời một câu | Chờ, đã chọn, đúng, thử lại, gợi ý, làm mẫu |
| S06 | Hoàn thành | `/lesson/:lessonId/done` | Nhận sao, chọn tiếp | Lần đầu, ôn lại, huy hiệu mới, bài cuối chủ đề |
| S07 | Nghỉ thôi | `/rest` | Biết là đã lưu, đổi hồ sơ | Hết giờ hôm nay |
| S08 | Phiếu bé ngoan | `/rewards` | Xem sao, huy hiệu, chuỗi ngày | Phiếu trống |
| P00 | Phụ huynh bắt đầu | `/parent/setup` | Tạo PIN | PIN không khớp |
| P01 | Nhập PIN | `/parent/unlock` | Mở khóa | Sai PIN, tạm chờ |
| P02 | Tổng quan | `/parent` | Xem tiến độ từng con | Chưa có dữ liệu |
| P03 | Hồ sơ và giờ học | `/parent/children/:id` | Sửa hồ sơ, đặt phút, cho thêm giờ | Xác nhận trước khi xóa hồ sơ |

## Điều hướng

- **Học sinh:** không có menu. Mỗi màn có tối đa ba nút cố định: quay lại (trên trái), loa (cạnh đề bài), hình đại diện (trên phải). Trong bài tập thay nút quay lại bằng nút thoát và thanh tiến độ.
- **Phụ huynh:** hai mục "Tiến độ" và "Hồ sơ", nút "Khóa và thoát" luôn hiện.
- Đường dẫn công khai chỉ mở S00. Mọi đường dẫn `/parent/*` yêu cầu PIN, mọi đường dẫn bài học yêu cầu đã chọn hồ sơ.

## Bố cục theo thiết bị

| Chiều rộng | Bản đồ bài học | Bài tập | Báo cáo |
|---|---|---|---|
| Dưới 600px | Một cột, đường đi dọc | Đề trên, đáp án dưới, nút chính dính đáy | Các khối xếp dọc |
| 600–1023px | Một chủ đề mỗi hàng | Đề trên, đáp án lưới 2–4 ô | Hai cột |
| Từ 1024px | Danh sách chủ đề bên trái | Khung giữa tối đa 960px; bài đọc hiểu lớp 3 chia đoạn văn trái, câu hỏi phải | Chọn con bên trái |

## Khác nhau giữa hai lớp

Cùng một bộ màn hình, khác cấu hình theo lớp, để thêm lớp 2, 4, 5 mà không thêm màn.

| Cấu hình | Lớp 1 | Lớp 3 |
|---|---|---|
| Tự đọc đề | Bật | Tắt, có nút loa |
| Cỡ chữ đề | 28px | 20px |
| Số lựa chọn mỗi câu | Tối đa 3 | Tối đa 4 |
| Số câu mỗi bài | 5 | 8 |
| Nhãn nút | Biểu tượng và một đến hai từ | Biểu tượng và cụm từ |
