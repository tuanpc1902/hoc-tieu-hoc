Bạn là kỹ sư full-stack. Nhiệm vụ của bạn là XÂY DỰNG bản MVP của website học tập cho học sinh Tiểu học (lớp 1 và lớp 3; môn Toán, Tiếng Việt, Tiếng Anh), theo đúng các tài liệu thiết kế đã được duyệt trong `docs/design/`.

## 0. Dùng skills trước khi làm (bắt buộc)
- Liệt kê tất cả skills đang có (trong môi trường và trong repo) và đọc mô tả của từng skill.
- Chọn skill phù hợp cho từng phần việc: lập kế hoạch, TDD hoặc viết test, frontend design, code review, debug, accessibility, viết tài liệu, chạy và kiểm tra app...
- Ghi ra bảng "Phần việc → Skill sẽ dùng → Lý do" vào `docs/dev/skills-plan.md`.
- Khi dùng một skill thì làm theo đúng hướng dẫn trong SKILL.md của nó. Không bỏ qua bước nào.
- Sau mỗi milestone, dùng skill code review (nếu có) để tự review rồi sửa trước khi báo cáo.
- Cuối giai đoạn, báo lại đã dùng skill nào cho phần nào.

## 1. Nguồn sự thật
- Đọc kỹ TẤT CẢ file trong `docs/design/` trước khi code: product brief, curriculum map, user flows, IA, design system, exercise templates, architecture, roadmap, open questions, cùng thư mục prototype.
- Tech stack, data model và cấu trúc dữ liệu bài tập phải theo `07-architecture.md` và `06-exercise-templates.md`.
- Giao diện phải bám sát design tokens trong `05-design-system.md` và các màn hình trong `prototype/`.
- Nếu tài liệu có mâu thuẫn, còn thiếu, hoặc mục trong `09-open-questions.md` chưa được trả lời: dừng lại hỏi tôi, kèm phương án đề xuất. Không tự đoán ở những điểm quan trọng.
- Nếu cần lệch khỏi thiết kế vì lý do kỹ thuật, ghi lại vào `docs/dev/decisions.md` (ghi ngày, quyết định, lý do).

(Chỉ dùng phần này nếu tài liệu thiết kế chưa chốt tech stack: Next.js + TypeScript + Tailwind CSS + Prisma + SQLite khi dev, PostgreSQL khi chạy production; đăng nhập phụ huynh bằng Auth.js; test bằng Vitest + Testing Library + Playwright.)

## 2. Phạm vi MVP
**Học sinh**
- Chọn hồ sơ học sinh có avatar, không cần mật khẩu, nằm trong tài khoản phụ huynh.
- Trang chủ chọn môn, bản đồ bài học theo chủ đề; bài sau mở khóa khi đã xong bài trước.
- Làm bài tập với tất cả dạng bài trong `06-exercise-templates.md`.
- Câu hướng dẫn có đọc to (audio file hoặc Web Speech API với giọng tiếng Việt và tiếng Anh). Lớp 1 bật sẵn.
- Phản hồi đúng/sai nhẹ nhàng, có gợi ý, cho làm lại.
- Phần thưởng: sao, huy hiệu, chuỗi ngày học, màn hình chúc mừng.

**Phụ huynh**
- Đăng ký, đăng nhập. Khu vực phụ huynh có bảo vệ (PIN hoặc phép tính).
- Tạo và sửa hồ sơ con, chọn lớp.
- Dashboard: tiến độ theo môn, số bài đã xong, điểm yếu, thời gian học.
- Đặt giới hạn thời gian học mỗi ngày.

**Nội dung**
- Nội dung bài học và bài tập để dạng **dữ liệu** (JSON/YAML hoặc seed vào database), KHÔNG viết cứng trong component.
- Cấu trúc thư mục ví dụ: `content/grade-1/math/...`, `content/grade-3/english/...`. Thêm lớp 2, 4, 5 chỉ cần thêm thư mục, không phải sửa code.
- Có script kiểm tra (validate) nội dung theo schema, chạy cả trong CI.
- Seed tối thiểu cho mỗi lớp và mỗi môn: 2 chủ đề, mỗi chủ đề 3 bài học, mỗi bài 5–8 bài tập, dùng đủ các dạng bài. Nội dung phải đúng kiến thức, đúng chính tả và dấu tiếng Việt, phù hợp chương trình GDPT 2018.

**Ngoài phạm vi (để sau):** giáo viên và lớp học, lớp 2, 4, 5, thanh toán, app mobile native.

## 3. Yêu cầu chất lượng
- **TypeScript strict**, ESLint và Prettier, không để lỗi type.
- **Test**:
  - Unit test cho logic chấm điểm của từng dạng bài, mở khóa bài, tính sao và chuỗi ngày, validate nội dung.
  - Component test cho từng khuôn bài tập.
  - E2E (Playwright) cho các luồng chính: phụ huynh đăng ký → tạo hồ sơ con → con làm xong một bài → phụ huynh thấy tiến độ.
  - Viết test trước hoặc song song với code (theo skill TDD nếu có).
- **Accessibility**: WCAG AA, dùng được bằng bàn phím, có nhãn cho trình đọc màn hình, vùng chạm ≥ 44px. Chạy axe hoặc Lighthouse và sửa lỗi.
- **Responsive**: ưu tiên tablet, kiểm tra trên điện thoại, tablet và desktop.
- **Hiệu năng**: ảnh và audio tối ưu, lazy load, Lighthouse Performance ≥ 90 trên mobile.
- **An toàn trẻ em và bảo mật**: không quảng cáo, không tracking bên thứ ba, chỉ thu dữ liệu tối thiểu, mã hóa mật khẩu, kiểm tra quyền ở phía server (phụ huynh chỉ xem được con của mình), validate mọi input, đặt secret trong `.env` và có `.env.example`.
- Code dễ đọc, component nhỏ, đặt tên rõ ràng. Không thêm thư viện nếu không thật sự cần.

## 4. Làm theo milestone, dừng lại cho tôi duyệt sau mỗi milestone
1. **M1 – Nền móng:** khởi tạo project, cấu hình lint/test/CI, design tokens, layout cơ bản, data model + migration, schema nội dung + script validate.
2. **M2 – Khuôn bài tập:** xây đủ các dạng bài kèm test, thêm một trang "sandbox" để xem thử từng dạng bài.
3. **M3 – Luồng học sinh:** chọn hồ sơ, trang chủ, bản đồ bài học, làm bài, lưu kết quả, phần thưởng, audio.
4. **M4 – Nội dung:** seed đầy đủ nội dung lớp 1 và lớp 3 cho 3 môn, chạy validate.
5. **M5 – Phụ huynh:** đăng nhập, quản lý hồ sơ con, dashboard, giới hạn thời gian.
6. **M6 – Hoàn thiện:** E2E test, accessibility, hiệu năng, sửa lỗi, viết tài liệu.

Sau mỗi milestone báo cáo:
- Đã làm gì, file chính nằm ở đâu
- Lệnh để chạy và test
- Kết quả test (dán output thật, không tóm tắt chung chung)
- Chỗ nào lệch so với thiết kế và lý do
- Việc cần tôi quyết định
Chỉ sang milestone tiếp theo khi tôi đồng ý.

## 5. Sản phẩm bàn giao cuối cùng
- Code chạy được bằng vài lệnh đơn giản (ví dụ `npm install`, `npm run db:seed`, `npm run dev`).
- `README.md`: cài đặt, chạy, test, cấu trúc thư mục, **hướng dẫn thêm bài học hoặc thêm lớp mới** (dành cho người không rành code).
- `docs/dev/`: skills-plan, decisions, hướng dẫn viết nội dung (schema và ví dụ cho từng dạng bài).
- Tài khoản demo: một phụ huynh có hai con (một lớp 1, một lớp 3) với sẵn một ít tiến độ để xem dashboard.
- Danh sách việc cho giai đoạn sau (lớp 2, 4, 5, giáo viên, deploy).

## 6. Quy tắc làm việc
- Không xóa hay viết lại file trong `docs/design/`. Nếu cần đề xuất sửa thiết kế, viết vào `docs/dev/decisions.md`.
- Commit nhỏ, mỗi commit một việc rõ ràng, message rõ nghĩa. Mỗi milestone làm trên một nhánh riêng.
- Không báo "đã xong" nếu test chưa chạy hoặc đang fail. Nói rõ cái gì đã kiểm tra và cái gì chưa.
- Tài liệu viết bằng tiếng Việt. Code, tên biến, tên file dùng tiếng Anh. Giao diện hiển thị tiếng Việt (riêng nội dung môn Tiếng Anh thì dùng tiếng Anh).
