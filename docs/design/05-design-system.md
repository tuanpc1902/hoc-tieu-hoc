# Design system

**Đợt 2 · Đã duyệt ngày 2026-12-24** · Token: [tokens.css](tokens.css)

## Ý tưởng chủ đạo: quyển vở ô ly

Chất liệu lấy từ lớp học tiểu học Việt Nam: giấy ô ly, mực tím và phiếu bé ngoan.

- **Điểm nhận diện:** bản đồ bài học là một đường đi vẽ trên giấy ô ly, mỗi bài nằm trên một giao điểm. Sao nhận được dán lên "Phiếu bé ngoan".
- **Phần còn lại giữ yên tĩnh:** màn bài tập nền trắng trơn, không ô ly, không trang trí, chỉ có đề và đáp án.
- **Không dùng màu đỏ cho câu sai.** Mực đỏ gợi bài bị chấm lỗi; câu cần làm lại dùng màu hổ phách.

## Màu

| Vai trò | Token | Giá trị |
|---|---|---|
| Nền giấy, nền trang, đường ô ly | `--color-paper`, `--color-page`, `--color-grid` | #ffffff, #f3f7ff, #d6e4f7 |
| Chữ (mực tím), chữ phụ | `--color-ink`, `--color-ink-soft` | #262459, #4d4b78 |
| Nút chính | `--color-primary` | #4b3fb5 |
| Toán | `--color-math` | #1f63b5 |
| Tiếng Việt | `--color-vietnamese` | #8a2f7b |
| Tiếng Anh | `--color-english` | #0f7466 |
| Đúng, thử lại, gợi ý | `--color-correct`, `--color-retry`, `--color-hint` | #1c6e36, #7f4c00, #1d5883 |
| Sao | `--color-star`, viền `--color-star-outline` | #f4b400, #7a5600 |

Môn học luôn có biểu tượng và tên đi cùng màu. Đường ô ly chỉ trang trí, không mang thông tin.

## Chữ

| Vai trò | Font | Lý do |
|---|---|---|
| Đề bài, đáp án, đoạn đọc | **Andika** | Thiết kế cho người mới học đọc: chữ "a", "g" dạng đơn giản, phân biệt rõ I, l, 1. |
| Tiêu đề, nút, số lớn | **Baloo 2** | Tròn, thân thiện, có dấu tiếng Việt. |

Tự lưu font cùng website, không gọi dịch vụ font bên ngoài. Cần kiểm tra bằng mắt các chữ "ẫ, ỡ, ự, Ậ" ở prototype.

| Cỡ | Token | Dùng cho |
|---|---|---|
| 16px | `--text-sm` | Chú thích trong báo cáo phụ huynh |
| 20px | `--text-md` | Đề và đoạn đọc lớp 3, nút |
| 28px | `--text-lg` | Đề lớp 1, tiêu đề |
| 36px | `--text-xl` | Số, phép tính |
| 64px | `--text-glyph` | Một chữ cái hoặc vần cần nhận diện |

Đoạn văn tối đa 60 ký tự mỗi dòng, căn trái. Không viết hoa toàn bộ, vì trẻ đang học phân biệt chữ hoa và chữ thường.

## Khoảng cách, hình khối, vùng chạm

- Khoảng cách theo bội số 4px (`--space-1` đến `--space-12`).
- Bo góc: 6px cho ô điền, 12px cho thẻ đáp án, tròn hẳn cho nút loa và hình đại diện.
- Thẻ và nút bấm được có viền 2px và cạnh đáy dày 4px; bấm thì lún xuống. Khối không bấm được thì phẳng. Đây là cách trẻ biết cái gì chạm được.
- Vùng chạm tối thiểu 44px. Trên màn học sinh dùng 64px, cách nhau ít nhất 12px.

## Thành phần

| Thành phần | Quy định |
|---|---|
| Nút chính | Mỗi màn một nút, nền `--color-primary`, chữ trắng. Nhãn là động từ: "Kiểm tra", "Câu tiếp". |
| Nút loa | Luôn ở đầu đề bài. Có hai trạng thái: chờ và đang đọc. |
| Thẻ đáp án | Hình trên, chữ dưới. Trạng thái: thường, đang chọn (viền dày, dấu chọn), đúng, thử lại. |
| Ô thả | Viền nét đứt. Luôn dùng được theo cách chạm thẻ rồi chạm ô. |
| Thanh tiến độ | Các chấm, mỗi câu một chấm, kèm chữ "Câu 2 / 5". |
| Nút bài trên bản đồ | Đã xong (sao), đang dở (nửa vòng), đã mở (số thứ tự), chưa mở (ổ khóa). |

## Trạng thái phản hồi

| Trạng thái | Biểu tượng | Lời mẫu | Âm thanh | Chuyển động |
|---|---|---|---|---|
| Đúng | Dấu tích | "Đúng rồi!" | Hai nốt đi lên | Thẻ nảy nhẹ 120ms |
| Thử lại | Mũi tên quay | "Con thử lại nhé." | Một nốt trầm nhẹ | Không rung |
| Gợi ý | Bóng đèn | "Đếm từng quả một nhé." | Đọc gợi ý | Khung gợi ý mở ra |
| Làm mẫu | Ngón tay chỉ | "Mình cùng làm: chọn số 5." | Đọc lời | Làm nổi đáp án |
| Hoàn thành | Sao | "Con làm xong bài rồi!" | Đoạn nhạc 1 giây | Sao dán vào phiếu 600ms |

Sao dán vào phiếu là chuyển động lớn duy nhất. Tắt khi thiết bị bật giảm chuyển động. Có công tắc tắt âm hiệu, tách khỏi giọng đọc.

## Linh vật: Nghé

Một chú nghé con đeo khăn, hình khối đơn giản, nét viền màu mực tím. Bốn tư thế: chào, lắng nghe, gợi ý, ăn mừng. Nghé xuất hiện ở S01, S02, gợi ý và hoàn thành; không xuất hiện cạnh đề bài. Nghé không buồn hay trách khi trẻ sai hoặc nghỉ học. Tên và tạo hình là đề xuất, tranh vẽ chưa có.

## Icon và minh họa

- Icon nét tròn 2px, một bộ duy nhất, tự lưu cùng website.
- Đồ vật để đếm dùng cùng kích thước, tách rời, không chồng lên nhau.
- Mọi hình mang thông tin có mô tả bằng chữ; hình trang trí để mô tả rỗng.

## Kiểm tra accessibility

- Chữ thường tương phản tối thiểu 4,5:1; viền điều khiển tối thiểu 3:1.
- Focus: viền 3px `--color-focus`, cách thành phần 2px.
- Trạng thái luôn gồm biểu tượng, chữ và màu.
- Phản hồi được thông báo cho trình đọc màn hình bằng vùng `aria-live`.
