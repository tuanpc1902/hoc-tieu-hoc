# Luồng người dùng

**Đợt 2 · Đã duyệt ngày 2026-12-24**

Mã màn hình (S01, P01…) tra trong [kiến trúc thông tin](04-information-architecture.md). Hình thoi là chỗ hệ thống hoặc người dùng phải chọn.

## Quy tắc chung

| Quy tắc | Nội dung | Trạng thái |
|---|---|---|
| Mở khóa | Tuần tự trong từng chủ đề. Bài đầu mỗi chủ đề mở sẵn. Bài đã mở luôn ôn lại được. | Đã duyệt |
| Giờ học | Số phút tối đa mỗi ngày cho từng hồ sơ. Hết giờ thì lưu sau câu đang làm và dừng. | Đã duyệt |
| Chuỗi ngày | Chỉ hiện ở trang thành tích. Nghỉ không mất sao hay huy hiệu. | Đã duyệt |
| Hoàn thành bài | Trả lời hết các câu. Không yêu cầu điểm tối thiểu. | Đề xuất |
| Sao | Mỗi bài hoàn thành lần đầu được 1 sao. Không tính theo tốc độ. | Đề xuất |
| Trả lời sai | Lần 1: mời thử lại. Lần 2: gợi ý. Lần 3: làm mẫu đáp án, trẻ chạm lại theo mẫu, câu được đánh dấu "nên ôn". | Đề xuất |
| Học thêm giờ | Chỉ phụ huynh cấp thêm được, sau khi nhập PIN, và chỉ cho hôm đó. | Đề xuất |

## F1 · Lần đầu vào

```mermaid
flowchart TD
  A[S00 Trang chào] --> B{Thiết bị đã có hồ sơ?}
  B -- Có --> C[S01 Chọn hồ sơ]
  B -- Chưa --> D[P00 Phụ huynh đăng ký hoặc đăng nhập]
  D --> E[Tạo PIN]
  E --> F[P03 Tạo hồ sơ: biệt danh, lớp, hình đại diện]
  F --> G[P03 Đặt số phút mỗi ngày]
  G --> H{Thêm con nữa?}
  H -- Có --> F
  H -- Không --> C
```

Bản đầu dùng trên một thiết bị tại một thời điểm, chưa đồng bộ (Q09). Tài khoản xem [kiến trúc](07-architecture.md).

## F2 · Chọn hồ sơ học sinh

```mermaid
flowchart TD
  A[S01 Chọn hồ sơ] --> B[Chạm hình đại diện]
  B --> C{Còn phút hôm nay?}
  C -- Còn --> D{Có bài đang dở?}
  C -- Hết --> E[S07 Nghỉ thôi]
  D -- Có --> F[S02 Trang chủ, thẻ Học tiếp ở trên]
  D -- Không --> G[S02 Trang chủ]
  E --> A
```

Đổi hồ sơ: chạm hình đại diện ở góc trên, quay về S01. Tiến độ bài đang dở được giữ theo từng hồ sơ.

## F3 · Học một bài

```mermaid
flowchart TD
  A[S02 Chọn môn] --> B[S03 Bản đồ bài học]
  B --> C{Bài đã mở?}
  C -- Chưa --> D[Nói: Học bài trước đã nhé, chỉ vào bài đó]
  D --> B
  C -- Rồi --> E[S04 Xem ví dụ, nghe hướng dẫn]
  E --> F[S05 Làm bài tập]
  F --> G{Còn câu?}
  G -- Còn --> H{Hết phút hôm nay?}
  H -- Chưa --> F
  H -- Rồi --> I[Lưu điểm dừng] --> J[S07 Nghỉ thôi]
  G -- Hết --> K[S06 Hoàn thành]
```

Bấm nút thoát ở S04 hoặc S05 thì hỏi "Nghỉ ở đây nhé?", lưu điểm dừng rồi về S03. Câu cuối cùng đã làm xong luôn vào S06, kể cả khi vừa hết giờ.

## F4 · Làm một câu

```mermaid
flowchart TD
  A[Hiện đề, đọc to nếu bật] --> B[Trẻ chọn hoặc xếp đáp án]
  B --> C[Bấm Kiểm tra]
  C --> D{Đúng?}
  D -- Đúng --> E[Trạng thái đúng] --> F[Bấm Câu tiếp]
  D -- Sai --> G{Lần sai thứ mấy?}
  G -- 1 --> H[Mời thử lại] --> B
  G -- 2 --> I[Hiện gợi ý] --> B
  G -- 3 --> J[Làm mẫu, đánh dấu nên ôn] --> B
```

- Câu chỉ có một thao tác (trắc nghiệm, nghe rồi chọn) ở lớp 1 chấm ngay khi chạm, không cần nút Kiểm tra.
- Không có đồng hồ đếm ngược.
- Âm thanh không phát được: hiện bản chữ và nút "Thử lại". Câu nghe được đánh dấu "chưa làm được" và không tính là sai.

## F5 · Nhận thưởng

```mermaid
flowchart TD
  A[S06 Hoàn thành] --> B{Lần đầu xong bài này?}
  B -- Đúng --> C[Dán 1 sao lên Phiếu bé ngoan]
  B -- Không --> D[Khen đã ôn lại]
  C --> E{Đạt mốc huy hiệu?}
  E -- Có --> F[Hiện huy hiệu]
  E -- Không --> G{Chọn tiếp}
  F --> G
  D --> G
  G -- Bài tiếp --> H[S04]
  G -- Về bản đồ --> I[S03]
  G -- Xem phiếu --> J[S08 Phiếu bé ngoan]
```

## F6 · Phụ huynh xem báo cáo và đặt giờ

```mermaid
flowchart TD
  A[S01 hoặc S02: nút Phụ huynh] --> B[P01 Nhập PIN]
  B --> C{PIN đúng?}
  C -- Sai --> B
  C -- Đúng --> D[P02 Tổng quan, chọn con]
  D --> E[Xem theo môn: bài đã xong, thời gian, phần nên ôn]
  E --> F{Việc tiếp theo}
  F -- Sửa hồ sơ, đặt giờ --> G[P03]
  F -- Cho thêm giờ hôm nay --> D
  F -- Rời khu vực --> H[Khóa lại] --> I[S01]
```

- Sai PIN 5 lần: chờ 1 phút rồi thử lại.
- Khu vực phụ huynh tự khóa khi rời đi hoặc sau 5 phút không thao tác.
- Quên PIN: nhập lại mật khẩu tài khoản phụ huynh để đặt PIN mới.
