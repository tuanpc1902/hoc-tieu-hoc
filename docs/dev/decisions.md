# Quyết định kỹ thuật và các đề xuất chờ duyệt

## 2026-12-24 · Đối chiếu prompt xây dựng với thiết kế nháp

| Điểm cần chốt | Đề xuất | Lý do và trạng thái |
|---|---|---|
| Q04 · Thời gian học | Áp dụng số phút tối đa theo ngày cho từng hồ sơ. Khi hết thời lượng, lưu tiến độ sau câu đang làm và tạm dừng phiên học. | Prompt xây dựng yêu cầu giới hạn mỗi ngày. Brief nháp đề xuất mục tiêu theo buổi với lời nhắc nghỉ. Cần duyệt cách thực thi trước khi cập nhật đặc tả. |
| Thứ tự mở khóa | Dùng thứ tự bài đã biên tập trong từng chủ đề. Khi hoàn thành một bài, mở bài kế tiếp trong chủ đề và cho phép ôn các bài đã mở. | Prompt xây dựng yêu cầu tiến độ tuần tự. Thiết kế hiện tại chưa quy định điều kiện mở khóa hoặc phạm vi áp dụng. Cần duyệt trước khi vẽ luồng và đặc tả tiến độ. |
| Nơi triển khai Git | Dùng `/home/nex/Projects` để lưu tài liệu hiện tại. Xác nhận repo đích trước khi tạo nhánh M1. | Git chưa nhận thư mục này là một repo hoạt động. Cần biết đích để thực hiện đúng yêu cầu về nhánh và commit. |

Các đề xuất trên chưa được áp dụng vào thiết kế hoặc ứng dụng.

## 2026-12-24 · Thư mục dự án

Dự án được chuyển sang `/home/nex/Projects/hoc-tieu-hoc` (bản sao của `docs/` và `AGENTS.md`). Làm việc trong thư mục này. Đề xuất ở dòng "Nơi triển khai Git" phía trên không còn áp dụng; việc khởi tạo repo Git vẫn chờ xác nhận.

## 2026-12-24 · Người dùng duyệt mặc định đợt 1

- Q01–Q06 theo mặc định trong `docs/design/09-open-questions.md`.
- Q04: giới hạn số phút theo ngày cho từng hồ sơ (thay cho "mỗi buổi").
- Mở khóa bài tuần tự trong từng chủ đề; bài đã mở luôn ôn lại được.
- Còn mở: Q07–Q10, repo Git.

## 2026-12-24 · Người dùng duyệt đợt 2

- Duyệt tài liệu 03–05, gồm các quy tắc ghi "Đề xuất" trong 03.
- Q07–Q09 theo mặc định; giọng tiếng Việt miền Bắc.
- Q10 còn mở. Repo Git còn mở.

## 2026-12-24 · M1: bổ sung so với 06 và 07

| Quyết định | Lý do |
|---|---|
| Thẻ kéo thả có thêm `value` (số). | Bài chấm theo `sum` cần giá trị từng thẻ, đặc tả 06 chưa có trường này. |
| Bài tập có thêm `skill`: `spelling`, `phonics`, `listening`. | Để kiểm tra được quy tắc bắt buộc có audio thu sẵn. |
| `answer.placements` là danh sách thẻ chấp nhận cho mỗi ô; mỗi ô một thẻ. | Theo mục 2 của 06. |
| SQLite có migration; PostgreSQL mới chỉ kiểm tra schema trong CI (`db push`). | Migration của Prisma gắn với một loại database. Migration PostgreSQL tạo khi chuẩn bị deploy. |
| Ghim TypeScript 5.9, ESLint 9, Prisma 7.10.1. | Tránh bản major mới mà công cụ đi kèm có thể chưa hỗ trợ (chưa thử bản mới hơn). |

## 2026-12-24 · M2: khuôn bài tập

| Quyết định | Lý do |
|---|---|
| Trình làm bài chỉ nhận `PublicExercise` (không đáp án, không gợi ý) và gọi `submit` để chấm. | Theo 07: chấm ở server từ M3 mà không phải sửa giao diện. |
| Lớp 1 chỉ chấm ngay khi chạm với trắc nghiệm. | Đó là khuôn một thao tác. |
| Tranh tiền, đồ vật đếm và hình học là hình giữ chỗ. | Chưa có hình minh họa được duyệt. |
| Ô trả tiền (chấm theo tổng) nhận nhiều thẻ; ô khác nhận một thẻ. | Theo mục 2 của 06. |
| Hình học hiện chỉ có vuông, chữ nhật, tam giác, tròn. Góc và hình khối cần bổ sung trước M4. | Tên hình chưa vẽ được sẽ bị báo lỗi thay vì hiện ô trống. |

## 2026-12-24 · M3: luồng học sinh

| Quyết định | Lý do |
|---|---|
| Trước M5 mọi hồ sơ thuộc một phụ huynh demo, không cần đăng nhập. | Đăng ký và PIN thuộc M5. Không deploy trước đó. |
| Huy hiệu mỗi 5 sao. | 03 nói "theo mốc" mà chưa chốt con số. |
| Giới hạn giờ và việc chuyển sang S07 làm ở M5; M3 chỉ có màn S07 và ghi ngày có học. | Theo roadmap. |
| Bài học có thêm trường `example` (tùy chọn). | S04 cần dữ liệu ví dụ. |
| `better-sqlite3` dùng để tạo database tạm khi test. | Test chạy với database thật, không giả lập. |

## 2026-12-24 · M4: nội dung

| Quyết định | Lý do |
|---|---|
| Mỗi dòng trong bản đồ chương trình thành một bài (dòng đếm số lớp 1 thành ba bài). Lớp 1 mỗi bài 5 câu, lớp 3 đa số 6 câu (tối đa cho phép là 8). | Q02 để số bài chốt theo sức biên soạn và kiểm duyệt. |
| Chưa có bài nghe, đánh vần theo âm và nghe–viết. Bài tiếng Anh dùng chữ hiện trên màn hình, giọng máy đọc đề. | 07 yêu cầu file thu sẵn cho các dạng này; chưa có file. |
| Phần kể chuyện, hiểu lời nói dùng đoạn đọc thay cho đoạn nghe. | Cùng lý do trên. |
| Tranh là SVG đơn giản tự vẽ trong `public/media/img/`; tiền vẫn là thẻ chữ. | Chưa có tranh được duyệt. |
| Góc, hình khối, thước, nhiệt kế dùng `image` thay vì thêm loại hình vào schema. | Không phải đổi code khi thêm hình mới. |
| Nội dung **chưa được duyệt** (Q10). | Cần người rà kiến thức, đáp án, chính tả trước khi phát hành. |

## 2026-12-24 · M5: phụ huynh

| Quyết định | Lý do |
|---|---|
| Auth.js `5.0.0-beta.32`, chỉ email và mật khẩu, không mở route `/api/auth`. | 07 chọn Auth.js; bản 5 còn beta nên ghim đúng phiên bản. |
| Argon2id của Node 24 thay vì thư viện ngoài. | Không thêm phụ thuộc biên dịch. Cần Node từ 24.7. |
| Sai mật khẩu 5 lần cũng chờ 1 phút, đếm riêng với PIN. | 07 chỉ nói về PIN. |
| Mở khóa bằng cookie ký, hết hạn sau 5 phút không thao tác; rời khỏi `/parent` là khóa. | F6. |
| Cho thêm giờ mỗi lần 10 phút. | Thiết kế chưa chốt số phút. |
| Hết giờ vẫn làm nốt đúng một câu (`graceExerciseId`). | Để server thực thi được "lưu sau câu đang làm". |
| "Nên ôn" hết khi sau đó làm đúng ngay lần đầu. | Thiết kế chưa nói khi nào gỡ. |
| Đăng ký không xác minh email, không có đổi mật khẩu hay xóa tài khoản. | Chưa có dịch vụ gửi mail. Cần bổ sung trước khi phát hành công khai. |

## 2026-12-24 · M6: lệch và bổ sung so với thiết kế

| Quyết định | Lý do |
|---|---|
| Câu có chấm điểm không hiện `transcript` khi âm thanh lỗi (03 và 06 ghi "hiện bản chữ"). Server bỏ `transcript` trước khi gửi. Ví dụ đầu bài và bài tự luyện vẫn hiện. | Với nghe – viết, nghe từ, nghe âm, bản chữ chính là đáp án. |
| Mất mạng khi nộp hoặc bỏ qua: giữ câu trả lời trong trang đang mở, báo "Đang chờ mạng", gửi lại khi có sự kiện `online` hoặc sau 5 giây. Không lưu vào bộ nhớ máy. | Chưa có PWA (Q09) nên tải lại trang khi mất mạng cũng không mở được. Đóng hoặc tải lại trang thì câu đang chờ bị bỏ; các câu trước đã lưu ở server. |
| Thêm cột `Attempt.requestId` (duy nhất theo `childId`), ngoài data model trong 07. | Server có thể đã nhận bài mà phản hồi bị mất. Gửi lại không được tính thành lần trả lời thứ hai. |
| E2E chạy trên SQLite tạm, không phải PostgreSQL như 07 đề xuất cho CI. | Bản PostgreSQL chưa có adapter và migration (việc khi deploy). Job `postgres-schema` vẫn kiểm tra data model. |
| Kiểm tra accessibility bằng axe trong Playwright, tắt nền ô vở khi chạy. | axe không chấm được tương phản trên nền gradient. Ký hiệu đơn (✕, ★) axe không chấm, đã xem tay. |

### Số đo Lighthouse (mobile, bản build, 2026-12-24)

Lighthouse 13.9.1, Chrome trên WSL2 8 nhân, mô phỏng mobile mặc định, dữ liệu demo. Máy đang chạy việc khác nên điểm dao động theo TBT. Trung vị:

| Màn hình | Performance | Các lượt | Accessibility |
|---|---|---|---|
| `/` | 97 | 88, 97, 99 | 100 |
| `/profiles` | 96 | 90, 96, 97 | 100 |
| `/parent/setup` | 99 | 86, 90, 99, 100, 100 | 100 |
| `/learn` | 99 | 90, 99, 100 | 100 |
| `/learn/math` | 97 | 81, 97, 99 | 100 |
| `/lesson/g1-math-count-to-5` | 100 | 100 ×5 | 100 |
| `/lesson/g1-math-count-to-5/play` | 96 | 93, 96, 97 | 100 |
| `/rewards` | 100 | 93, 99, 100, 100, 100 | 100 |
| `/parent` | 100 | 96, 100, 100, 100, 100 | 100 |

LCP mọi màn từ 0,6 đến 0,9 giây. `/parent` từng có CLS 0,134 (thanh điều hướng xuống dòng với font dự phòng), sau khi sửa còn 0,029. Đo bằng lần chạy tay, chưa đưa vào CI.

Chưa kiểm: trình đọc màn hình thật (NVDA, TalkBack), thiết bị cảm ứng thật, Safari và Firefox.
