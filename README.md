# Học Tiểu học

Website học Toán, Tiếng Việt, Tiếng Anh cho lớp 1 và lớp 3. Học sinh chọn hồ sơ, làm bài và nhận sao; phụ huynh xem tiến độ và đặt giới hạn thời gian. Đã xong M1–M6. Nội dung bài học còn chờ người lớn hoặc giáo viên duyệt (`docs/dev/content-review.md`).

## Cài đặt

Cần Node.js 22.12 trở lên. Trên Linux cần thêm công cụ biên dịch (`build-essential`) để cài thư viện SQLite.

```bash
npm install
```

```bash
cp .env.example .env
```

Mở `.env` và điền `AUTH_SECRET` (tạo bằng lệnh sau).

```bash
openssl rand -base64 33
```

Tạo database và dữ liệu demo:

```bash
npm run db:deploy && npm run db:seed
```

## Chạy

Khi phát triển:

```bash
npm run dev
```

Bản build:

```bash
npm run build && npm start
```

Mở <http://localhost:3000>. Tài khoản demo sau khi seed: `demo@example.invalid` / `demo-password`, PIN `2580`, hai con (Minh lớp 1, An lớp 3). Chỉ dùng ở máy cá nhân.

Khi chạy `npm run dev`, `/sandbox` cho xem thử từng dạng bài.

## Kiểm tra

```bash
npm run check
```

Gồm lint, định dạng, kiểu, unit và component test, kiểm tra nội dung và build.

Test đầu–cuối (Playwright) cần tải trình duyệt một lần:

```bash
npx playwright install --with-deps chromium
```

```bash
npm run test:e2e
```

Lệnh này tự build, chạy app ở cổng 3100 trên một database tạm rồi xóa đi; `dev.db` không bị đụng tới. Gồm luồng đăng ký → học một bài → xem tiến độ, luồng hết giờ, và kiểm tra accessibility (axe, bàn phím, vùng chạm 44px, không cuộn ngang). CI chạy cả hai lệnh.

## Cấu trúc

| Thư mục           | Nội dung                                              |
| ----------------- | ----------------------------------------------------- |
| `content/`        | Bài học dạng JSON, chia theo lớp và môn.              |
| `public/media/`   | Ảnh và âm thanh của bài học.                          |
| `src/app/`        | Các màn hình và server action.                        |
| `src/components/` | Khuôn bài tập, màn hình học sinh và phụ huynh.        |
| `src/lib/`        | Chấm điểm, mở khóa, giờ học, tài khoản, đọc nội dung. |
| `prisma/`         | Data model và migration (chỉ dữ liệu người dùng).     |
| `e2e/`            | Test đầu–cuối.                                        |
| `scripts/`        | Kiểm tra nội dung và xuất bảng duyệt.                 |
| `docs/`           | Thiết kế, quyết định, hướng dẫn.                      |

## Thêm bài học hoặc lớp mới

Xem [hướng dẫn thêm nội dung](docs/huong-dan-them-noi-dung.md), viết cho người không rành code. Sau khi sửa, chạy:

```bash
npm run content:validate
```

## Việc cho giai đoạn sau

- Duyệt nội dung và thu âm (`docs/dev/audio-script.md`).
- Lớp 2, 4, 5.
- Giáo viên và lớp học.
- Deploy: PostgreSQL (adapter và migration), HTTPS, rà soát quy định bảo vệ dữ liệu trẻ em.
