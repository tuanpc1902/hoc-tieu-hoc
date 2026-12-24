# Kiến trúc đề xuất

**Đợt 3 · Chờ duyệt**

## Tech stack

| Thành phần | Chọn | Lý do |
|---|---|---|
| Web | Next.js (App Router) + TypeScript strict | Một dự án cho cả giao diện và server, ít phần phải vận hành. |
| Giao diện | Tailwind CSS đọc từ `tokens.css` | Giữ một nguồn token. |
| Database | SQLite khi phát triển, PostgreSQL khi chạy thật, qua Prisma | Chạy được ngay trên máy cá nhân. Hai loại có khác biệt, nên CI phải chạy migration và test trên PostgreSQL. |
| Đăng nhập | Auth.js, email và mật khẩu cho phụ huynh | Trẻ không có tài khoản. |
| Kiểm tra dữ liệu | Zod | Dùng chung cho nội dung và input API. |
| Test | Vitest, Testing Library, Playwright, axe | |

## Sơ đồ

```mermaid
flowchart LR
  subgraph Browser
    UI[Màn hình và khuôn bài]
    AU[Phát audio / giọng máy]
  end
  subgraph Server[Next.js server]
    API[Server actions và API]
    G[Chấm điểm, mở khóa, giờ học]
  end
  C[(content/ JSON)]
  DB[(Database)]
  M[public/ ảnh, audio, font]
  UI --> API --> G
  G --> DB
  G --> C
  M --> UI
  M --> AU
```

- Chấm điểm, mở khóa và giờ học tính ở server. Đáp án không gửi xuống trước khi cần, trừ bước làm mẫu.
- `grade`, `unlock`, `rewards`, `timeBudget` là hàm thuần, test riêng được.
- Mọi truy vấn hồ sơ con đều lọc theo phụ huynh đang đăng nhập.

## Nội dung nằm trong file

```text
content/
  grade-1/
    math/
      subject.json              # tên, thứ tự chủ đề
      numbers/
        topic.json              # thứ tự bài
        count-to-10.json        # một bài: ví dụ và danh sách bài tập
    vietnamese/
    english/
  grade-3/
public/media/{img,audio}/
```

File là nguồn duy nhất của lớp, môn, chủ đề, bài và bài tập. Database chỉ giữ dữ liệu người dùng và trỏ đến nội dung bằng `id`. Thêm lớp 2, 4, 5 là thêm thư mục; cấu hình theo lớp (cỡ chữ, số câu, tự đọc) nằm trong `content/grade-N/grade.json`. Không xóa `id` đã phát hành, chỉ đánh dấu `retired`.

## Data model

```mermaid
erDiagram
  PARENT ||--o{ CHILD : has
  CHILD ||--o{ LESSON_PROGRESS : has
  CHILD ||--o{ ATTEMPT : makes
  CHILD ||--o{ DAILY_USAGE : has
  CHILD ||--o{ REWARD : earns
  PARENT {
    string id
    string email
    string passwordHash
    string pinHash
    int pinFailures
    datetime pinLockedUntil
  }
  CHILD {
    string id
    string nickname
    int grade
    string avatar
    int dailyMinutes
  }
  LESSON_PROGRESS {
    string childId
    string lessonId
    string status
    int nextExerciseIndex
    datetime completedAt
  }
  ATTEMPT {
    string childId
    string exerciseId
    int tryNumber
    boolean correct
    boolean needsReview
    datetime createdAt
  }
  DAILY_USAGE {
    string childId
    date localDate
    int activeSeconds
    int extraMinutes
  }
  REWARD {
    string childId
    string type
    string key
    datetime earnedAt
  }
```

- `REWARD` duy nhất theo `(childId, type, key)` để không trao trùng sao.
- Chuỗi ngày tính từ `DAILY_USAGE`, không lưu riêng.
- Ngày tính theo múi giờ `Asia/Ho_Chi_Minh`.
- Xóa hồ sơ con thì xóa hết dữ liệu kèm theo.

## Giờ học

Server cộng thời gian theo nhịp 30 giây khi màn bài học đang hiện và có thao tác trong 2 phút gần nhất. Đến giới hạn thì câu đang làm vẫn được chấm, sau đó chuyển S07. Đổi giờ trên thiết bị không ảnh hưởng.

## Âm thanh

- File đã duyệt (giọng miền Bắc, một giọng Anh) cho đánh vần, chính tả, bài nghe.
- Web Speech API cho hướng dẫn thông thường. Chất lượng và việc có giọng tiếng Việt tùy thiết bị; luôn có bản chữ.
- Chỉ phát sau khi trẻ chạm lần đầu (trình duyệt chặn tự phát). Tải trước audio của câu kế tiếp.

## Ngoại tuyến và đồng bộ

Bản đầu không có (Q09). Mất mạng khi đang làm: giữ câu trả lời trên máy, báo "Đang chờ mạng" và gửi lại. Không chặn sẵn việc thêm PWA sau này.

## An toàn

- Mật khẩu và PIN băm bằng Argon2. PIN sai 5 lần chờ 1 phút.
- Cookie `HttpOnly`, `Secure`, `SameSite`. Không tracking hay tài nguyên bên thứ ba.
- Chỉ lưu biệt danh, lớp, hình đại diện có sẵn và tiến độ.
- Trước khi mở công khai cần rà soát quy định bảo vệ dữ liệu cá nhân của trẻ em tại Việt Nam (chưa thực hiện).
- Secret trong `.env`, có `.env.example`.
