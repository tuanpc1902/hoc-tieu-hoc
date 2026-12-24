# Kế hoạch dùng skill khi xây dựng MVP

Đã đối chiếu lại danh mục ở đầu giai đoạn xây dựng. Có 123 tệp `SKILL.md` với 120 tên, gồm các bản Playwright lặp trong workspace. Đã đọc trường mô tả và xác nhận danh mục khớp với [kiểm kê skill](../design/skill-inventory.md). Bảng dưới đây là kế hoạch sử dụng. Đọc hướng dẫn đầy đủ của từng skill khi bắt đầu phần việc tương ứng.

| Phần việc | Skill sẽ dùng | Lý do |
|---|---|---|
| Lập kế hoạch và duyệt theo milestone | Không thấy skill chuyên lập kế hoạch milestone cho repo hiện tại. Dùng prompt giai đoạn 2 và roadmap khi được duyệt | Giữ đúng đầu ra, thứ tự và điểm dừng M1–M6. |
| Cấu hình dự án, mô hình dữ liệu và triển khai frontend/backend | `coder:write-code` | Phù hợp cho phần triển khai mã và sửa lỗi trong các milestone sau khi thiết kế được duyệt. |
| Bám design tokens, prototype và responsive | `design-to-code` | Chuyển đặc tả UI đã duyệt thành layout và component. Kiểm tra trang qua viewport điện thoại, tablet và desktop. |
| TDD, unit test và component test | Không thấy skill TDD chuyên biệt. Dùng quy trình test trước hoặc song song với code theo prompt | Dùng bộ công cụ kiểm thử đã chốt trong kiến trúc. Viết ca kiểm tra cho logic chấm điểm, mở khóa, phần thưởng, dữ liệu và khuôn bài. |
| Chạy app, E2E và debug lỗi trình duyệt | `playwright-cli`, `playwright-trace` nếu có trace | Chạy luồng thật và đọc trace khi gặp lỗi. Các skill Playwright tìm thấy trong phụ thuộc của Jira-Assistant dùng làm tài liệu hướng dẫn. Chạy bằng công cụ được cài cho dự án học tập. |
| Kiểm tra khả năng tiếp cận | `accessibility-audit` | Rà soát bàn phím, focus, trình đọc màn hình, vùng chạm và kết quả axe hoặc Lighthouse. |
| Kiểm chứng hiệu năng | Không thấy skill chuyên cho Lighthouse. Đo bằng Lighthouse trên mobile | Lưu số đo và môi trường đo để đối chiếu mục tiêu Performance ≥ 90. |
| Tự review cuối mỗi milestone | `coder:review-and-improve` | Đọc thay đổi, tìm lỗi và hồi quy, sửa các phát hiện thuộc phạm vi rồi chạy lại kiểm tra trước khi báo cáo. |
| Tài liệu, hướng dẫn nội dung và báo cáo | `pages:write-page` | Dùng hướng dẫn soạn tài liệu và giữ định dạng Markdown theo đường dẫn dự án. |
| Kiểm tra kiến thức M4 | Không thấy skill kiểm định kiến thức tiểu học. Dùng validator và duyệt nội dung thủ công | Validator kiểm tra cấu trúc và liên kết. Người dùng hoặc giáo viên kiểm tra kiến thức, đáp án, chính tả, dấu và lời đọc. |

## Trạng thái

Đã lập bảng skill và lưu hai prompt. M1 đang chờ bộ thiết kế hoàn chỉnh, các câu hỏi mở được chốt và xác nhận nguồn Git nếu dự án sẽ dùng một repo riêng. Chưa áp dụng các skill triển khai hoặc kiểm thử.
