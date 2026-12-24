# Học Tiểu học

Website học Toán, Tiếng Việt, Tiếng Anh cho lớp 1 và lớp 3. Đã xong M1 (nền móng) và M2 (khuôn bài tập).

## Chạy

Cần Node.js 22.12 trở lên.

```bash
npm install
```

```bash
cp .env.example .env && npm run db:deploy
```

```bash
npm run dev
```

Xem thử từng dạng bài tại `/sandbox` (chỉ có khi chạy `npm run dev`).

## Kiểm tra

```bash
npm run check
```

Gồm lint, định dạng, kiểu, test, kiểm tra nội dung và build.

## Cấu trúc

| Thư mục         | Nội dung                                                        |
| --------------- | --------------------------------------------------------------- |
| `content/`      | Bài học dạng JSON. Lỗi được báo bởi `npm run content:validate`. |
| `public/media/` | Ảnh và âm thanh của bài học.                                    |
| `src/`          | Ứng dụng Next.js và logic.                                      |
| `prisma/`       | Data model và migration (chỉ dữ liệu người dùng).               |
| `docs/`         | Thiết kế, quyết định, prompt.                                   |
