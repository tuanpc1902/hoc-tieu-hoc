# Việc cần người quyết sau lượt rà nội dung (2026-12-24)

Lượt rà do AI thực hiện, chưa thay cho việc giáo viên đọc lại (Q10). Các lỗi rõ ràng đã sửa trong `content/`. Các mục dưới đây chưa sửa.

## Sư phạm

1. **Ví dụ mở bài trùng đáp án câu trong bài.** Ví dụ: `g1-math-add-sub-100-001`, `g1-math-compare-001`, `g1-math-length-001`, `g1-math-time-001`, `g3-math-perimeter-area-001`, `g3-math-money-001`, `g3-math-mul-div-005`, `g3-eng-home-001`, `g3-eng-introductions-001`, `g3-eng-pets-toys-001`, `g3-eng-classroom-005`. Nhiều bài khác tương tự. Đề xuất: đổi ví dụ sang số hoặc từ khác, giữ cùng cách làm. Cần quyết vì có thể đây là chủ ý "làm mẫu rồi làm theo".
2. **Gợi ý dịch nghĩa gần như cho đáp án.** `g1-eng-school-things-001…003` và `-005`, `g1-eng-animals-numbers-002…004`, `g1-eng-family-words-001`, `-002`, `-005`, `g3-eng-classroom-001…003`, `g3-eng-home-006`, `g3-eng-pets-toys-003`, `g3-eng-letters-words-005`, `-006`. Khi chưa có file nghe, khó gợi ý nghĩa của từ mà không dịch. Chọn: giữ như một bước dạy từ, hoặc đổi sang gợi ý khác sau khi có audio.
3. **Gợi ý gần lộ đáp án nhưng là quy tắc đang dạy:** `g1-math-compare-004` ("Số có một chữ số bé hơn…"), `g1-viet-sentences-001` ("Đọc tiếng đầu tiên"), `g3-math-roman-003`, `-004`. Đề xuất giữ.

## Phạm vi so với bản đồ chương trình

4. Đã bổ sung (2026-12-24, AI viết, chờ giáo viên duyệt): `g1-math-count-to-100`, `g1-math-read-to-100`.
5. Đã bổ sung: bài `g1-math-front-back` (trước, sau).
6. Đã bổ sung: `g1-eng-numbers-to-10`, `-colours`, `-toys`, `-fruit`, `-body`, `-letter-names`. Còn lại: bài nghe bằng bản ghi âm và tranh cho chỉ dẫn lớp học (hiện đọc bằng giọng máy). Các bài từ vựng mới không có bước dạy nghĩa: ví dụ mở bài tránh trùng đáp án và gợi ý không dịch, nên trẻ cần học từ trước (trên lớp hoặc với người lớn). Giáo viên cần quyết có thêm thẻ làm quen từ hay không. Bài tên chữ cái mới dùng vài chữ (B, D, A, E, G, a, b, c), chưa đủ bảng chữ cái.
7. Lớp 3 Toán: chưa hỏi về cạnh của hình khối. `g3-math-angles-shapes-006` hỏi khối trụ, khối cầu; theo tôi nhớ chương trình 2018 đã dạy ở lớp 2, cần giáo viên xác nhận để giữ như câu ôn hay thay.
8. Bài đọc lớp 3 rất ngắn (khoảng 35–60 chữ). Giáo viên nên quyết độ dài phù hợp.
9. `g3-math-twostep-001…005` cùng một dạng (nhân rồi trừ). Đề xuất đa dạng hóa: cộng rồi chia, hơn kém.

## Trình đọc màn hình và tranh

10. `alt` của tranh là đáp án trong vài câu: `g1-viet-tones-003`, `-004` (đọc "Con cá", "Quả bóng"), `g1-math-flat-shapes-001…003`, `g3-math-angles-shapes-003`, `-004` (mô tả đúng định nghĩa). Bỏ mô tả thì trẻ dùng trình đọc màn hình không làm được. Cần quyết cách xử lý chung. Tranh bó que trong `g1-math-count-to-100-001`, `-002` thì ngược lại: mô tả không nói số lượng để khỏi lộ đáp án, nên trình đọc màn hình không đếm được.
