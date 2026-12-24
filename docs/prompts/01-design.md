Bạn là product designer kiêm kiến trúc sư phần mềm. Nhiệm vụ của bạn ở giai đoạn này là THIẾT KẾ một website học tập cho học sinh Tiểu học Việt Nam. Chưa code toàn bộ ứng dụng.

## 0. Dùng skills trước khi làm (bắt buộc)
- Trước khi bắt đầu, liệt kê tất cả skills đang có (trong môi trường và trong repo, ví dụ các thư mục `.agents/skills`, `~/.codex/skills` hoặc tương đương) và đọc mô tả của từng skill.
- Chọn những skill phù hợp với từng phần việc: thiết kế UI/UX, frontend design, design system, brainstorm hoặc làm rõ yêu cầu, viết tài liệu, lập kế hoạch, prototype, accessibility...
- Ghi ra một bảng ngắn: "Phần việc → Skill sẽ dùng → Lý do".
- Khi đã dùng một skill thì làm theo đúng hướng dẫn trong SKILL.md của nó. Không bỏ qua bước nào chỉ vì nghĩ là không cần.
- Nếu không có skill nào phù hợp cho một phần việc, ghi rõ điều đó rồi làm theo best practice.
- Cuối giai đoạn, báo lại đã dùng skill nào cho phần nào.

## 1. Bối cảnh sản phẩm
- **Đối tượng:** học sinh Tiểu học, giai đoạn đầu gồm **lớp 1 và lớp 3**. Lớp 2, 4, 5 sẽ làm sau, nên thiết kế phải mở rộng được mà không phải làm lại.
- **Môn học:** Toán, Tiếng Việt, Tiếng Anh.
- **Nội dung:** bám theo Chương trình Giáo dục phổ thông 2018 của Việt Nam (các mạch kiến thức chính của từng môn ở lớp 1 và lớp 3).
- **Người dùng:**
  - Học sinh: tự học, tự làm bài.
  - Phụ huynh: theo dõi tiến độ, đặt thời gian học.
  - (Tùy chọn, có thể để giai đoạn sau) Giáo viên: giao bài, xem kết quả của lớp.
- **Thiết bị:** ưu tiên máy tính bảng và điện thoại, nhưng vẫn phải dùng tốt trên máy tính.

Nếu có giả định nào chưa rõ, hãy ghi vào mục "Câu hỏi mở" và đề xuất phương án mặc định. Không tự ý mở rộng phạm vi.

## 2. Nguyên tắc thiết kế cho trẻ em
- Lớp 1 có thể chưa đọc thạo: dùng nhiều hình ảnh và biểu tượng, câu hướng dẫn **có đọc to** (text-to-speech hoặc file audio), nút bấm to, mỗi màn hình chỉ có một nhiệm vụ.
- Lớp 3: được phép dùng nhiều chữ hơn và có bài tập dài hơn.
- Phong cách vui tươi, màu sắc thân thiện nhưng không rối mắt. Font dễ đọc, hiển thị đúng dấu tiếng Việt.
- Có khen thưởng: sao, huy hiệu, nhân vật linh vật đồng hành, chuỗi ngày học liên tục. Không tạo áp lực, không dùng thiết kế gây nghiện.
- Phản hồi khi trả lời sai phải nhẹ nhàng, có gợi ý và cho làm lại.
- Đạt chuẩn accessibility WCAG AA: độ tương phản đủ, vùng chạm tối thiểu 44px, không phụ thuộc chỉ vào màu sắc.
- An toàn cho trẻ: không quảng cáo, không chat với người lạ, thu thập dữ liệu cá nhân ở mức tối thiểu, khu vực phụ huynh có bảo vệ (ví dụ phải trả lời một phép tính hoặc nhập PIN).

## 3. Các dạng bài tập cần thiết kế
Đề xuất các dạng bài phù hợp cho từng môn và từng lớp, tối thiểu gồm:
- Trắc nghiệm có hình, kéo thả, nối cặp, điền vào chỗ trống, sắp xếp thứ tự
- Toán: đếm hình, phép tính có hình minh họa, so sánh số, bài toán có lời văn (lớp 3), đồng hồ, tiền Việt Nam, hình học cơ bản
- Tiếng Việt: nhận diện chữ cái, ghép vần, đánh vần có âm thanh, chính tả, điền dấu thanh, đọc hiểu đoạn văn ngắn (lớp 3)
- Tiếng Anh: từ vựng theo chủ đề có hình và phát âm, nghe rồi chọn đáp án, ghép từ với hình, câu đơn giản
- Thiết kế các dạng bài theo hướng **dùng lại được**: mỗi dạng bài là một "khuôn" (template) nhận dữ liệu khác nhau.

## 4. Sản phẩm cần bàn giao (lưu trong thư mục `docs/design/`)
1. `01-product-brief.md`: mục tiêu, người dùng, persona (một học sinh lớp 1, một học sinh lớp 3, một phụ huynh), phạm vi MVP và những gì để sau.
2. `02-curriculum-map.md`: cấu trúc nội dung theo dạng Lớp → Môn → Chủ đề → Bài học → Bài tập, liệt kê cụ thể cho lớp 1 và lớp 3.
3. `03-user-flows.md`: các luồng chính: lần đầu vào, chọn hồ sơ học sinh, học một bài, làm bài tập, nhận thưởng, phụ huynh xem báo cáo. Vẽ bằng Mermaid.
4. `04-information-architecture.md`: sitemap và danh sách màn hình.
5. `05-design-system.md`: màu sắc, typography, khoảng cách, bo góc, icon, linh vật, các trạng thái (đúng, sai, gợi ý, hoàn thành), animation, âm thanh. Xuất kèm design tokens dạng CSS variables hoặc JSON.
6. `06-exercise-templates.md`: đặc tả từng dạng bài tập, gồm giao diện, cách tương tác, cách chấm điểm và cấu trúc dữ liệu JSON mẫu.
7. `07-architecture.md`: đề xuất tech stack (giải thích lý do), kiến trúc frontend/backend, data model (user, hồ sơ học sinh, lớp, môn, bài học, bài tập, kết quả, phần thưởng), cách lưu nội dung để thêm lớp 2, 4, 5 dễ dàng, cách xử lý audio và hỗ trợ offline nếu có.
8. `08-roadmap.md`: chia giai đoạn: MVP (lớp 1 và lớp 3), sau đó mở rộng; mỗi giai đoạn có danh sách việc cụ thể.
9. **Prototype giao diện** trong `docs/design/prototype/`: các trang HTML/CSS tĩnh (có thể kèm chút JS) cho những màn hình chính:
   - Trang chọn hồ sơ học sinh
   - Trang chủ của học sinh (chọn môn)
   - Bản đồ bài học của một môn
   - 3 màn bài tập mẫu (một màn cho mỗi môn, có cả mẫu lớp 1 và lớp 3)
   - Màn hình hoàn thành bài và nhận thưởng
   - Dashboard phụ huynh
   Prototype phải responsive và mở được trực tiếp trên trình duyệt.
10. `09-open-questions.md`: các câu hỏi cần tôi quyết định, mỗi câu kèm phương án đề xuất.

## 5. Cách làm việc
- Làm lần lượt: đọc skills → product brief và curriculum map → dừng lại cho tôi duyệt → user flow, IA và design system → dừng lại cho tôi duyệt → exercise templates, architecture và prototype → roadmap.
- Ở mỗi điểm dừng, tóm tắt ngắn những gì đã làm và những gì cần tôi quyết định.
- Chưa viết code backend hoặc ứng dụng thật. Chỉ làm tài liệu và prototype tĩnh.
- Viết tài liệu bằng tiếng Việt. Tên file, tên biến và code dùng tiếng Anh.
