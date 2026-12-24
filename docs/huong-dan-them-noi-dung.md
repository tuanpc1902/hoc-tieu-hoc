# Hướng dẫn thêm nội dung

Tài liệu này dành cho người không rành code. Bài học là các tệp văn bản đuôi `.json` trong thư mục `content/`. Thêm **bài** hoặc **chủ đề** chỉ cần sửa các tệp đó. Thêm **lớp mới** còn cần người viết code làm thêm vài việc ([mục 3](#3-thêm-một-lớp-mới)).

## Trước khi bắt đầu

Cài [Node.js](https://nodejs.org) 22.12 trở lên, mở cửa sổ dòng lệnh tại thư mục dự án và chạy một lần:

```bash
npm ci
```

Nếu lệnh này báo lỗi ở `better-sqlite3` (ví dụ `not found: make`), máy thiếu công cụ biên dịch. Để chỉ soạn và kiểm tra nội dung, chạy `npm ci --ignore-scripts` là đủ. Muốn chạy cả website thì làm theo `README.md`.

Sau **mỗi lần** sửa nội dung, chạy:

```bash
npm run content:validate
```

Thấy `Content is valid.` là qua. Nếu không, xem [mục 6](#6-lỗi-hay-gặp).

### Cấu trúc thư mục

```
content/
  grade-3/                  ← lớp
    grade.json              ← quy định của lớp
    math/                   ← môn: math, vietnamese hoặc english
      subject.json          ← tên môn và danh sách chủ đề
      numbers/              ← chủ đề
        topic.json          ← tên chủ đề và danh sách bài
        add-sub.json        ← một bài học
```

### Viết JSON cho đúng

- Chữ nằm trong ngoặc kép thẳng `"..."`. Số viết trần: `5`. Đúng/sai viết `true`, `false`.
- Các mục cách nhau bằng dấu phẩy, mục cuối **không** có dấu phẩy.
- Không viết được ghi chú trong tệp.
- Dùng trình soạn thảo mã (VS Code, Notepad++), lưu dạng UTF-8. Không dùng Word.

### Quy tắc về `id`

- Chỉ gồm chữ không dấu, số và dấu gạch nối: `g3-math-vidu-001`.
- `id` của môn, chủ đề, bài và bài tập **không được trùng nhau** trên toàn bộ `content/`.
- **Không đổi `id` của bài đã dùng.** Tiến độ của trẻ được lưu theo `id`.

## 1. Thêm một bài

Ví dụ: thêm bài vào chủ đề `numbers`, môn Toán lớp 3.

**Bước 1.** Tạo tệp `content/grade-3/math/numbers/vidu-bai.json`:

```json
{
  "id": "g3-math-vidu",
  "title": "Bài ví dụ",
  "objective": "Làm quen với sáu khuôn bài tập",
  "example": {
    "text": "Đếm: một, hai, ba. Có 3 quả cam.",
    "stimulus": { "kind": "objects", "object": "orange", "count": 3, "alt": "Ba quả cam" }
  },
  "exercises": []
}
```

| Trường | Ý nghĩa |
|---|---|
| `title` | Tên bài trên bản đồ bài học. |
| `objective` | Bài này dạy điều gì. |
| `example` | Ví dụ mẫu hiện trước khi làm bài. Có thể bỏ. |
| `exercises` | Danh sách bài tập. Lớp 1: đúng 5. Lớp 3: từ 5 đến 8. |

**Bước 2.** Chép các bài tập vào giữa `[` và `]` của `exercises`, cách nhau bằng dấu phẩy. Để thử, chép cả sáu ví dụ ở [mục 4](#4-sáu-khuôn-bài-tập).

**Bước 3.** Mở `content/grade-3/math/numbers/topic.json`, thêm tên tệp (bỏ đuôi `.json`) vào cuối `lessons`:

```json
{
  "id": "g3-math-numbers",
  "title": "Số và phép tính",
  "lessons": [
    "big-numbers",
    "add-sub",
    "mul-div",
    "expressions",
    "two-step-problems",
    "fractions",
    "roman",
    "vidu-bai"
  ]
}
```

Danh sách thật có thể đã khác: giữ nguyên những gì đang có, chỉ thêm `"vidu-bai"`. Thứ tự trong danh sách là thứ tự học, bài sau chỉ mở khi trẻ làm xong bài trước.

**Bước 4.** Chạy `npm run content:validate`.

## 2. Thêm một chủ đề

**Bước 1.** Tạo thư mục `content/grade-3/math/vidu-chu-de/`.

**Bước 2.** Tạo `topic.json` trong đó:

```json
{ "id": "g3-math-vidu-topic", "title": "Chủ đề ví dụ", "lessons": ["bai-1"] }
```

**Bước 3.** Tạo `bai-1.json` cùng thư mục, theo [mục 1](#1-thêm-một-bài). Đặt `id` mới cho bài và mọi bài tập.

**Bước 4.** Mở `content/grade-3/math/subject.json`, thêm `"vidu-chu-de"` vào `topics`:

```json
{
  "id": "g3-math",
  "title": "Toán",
  "topics": ["numbers", "geometry", "statistics", "practice", "vidu-chu-de"]
}
```

**Bước 5.** Chạy `npm run content:validate`.

## 3. Thêm một lớp mới

### Phần nội dung (tự làm được)

Ví dụ lớp 2.

**Bước 1.** Tạo `content/grade-2/grade.json`. Tên thư mục phải khớp số `grade`.

```json
{
  "grade": 2,
  "autoSpeak": false,
  "promptPx": 24,
  "maxOptions": 4,
  "exercisesPerLesson": 8
}
```

Các số trên chỉ là ví dụ, chưa phải thiết kế đã duyệt cho lớp 2.

| Trường | Ý nghĩa | Giới hạn |
|---|---|---|
| `grade` | Số lớp. | 1 đến 5 |
| `autoSpeak` | Tự đọc đề khi mở câu. | `true` hoặc `false` |
| `promptPx` | Cỡ chữ đề bài. **Hiện code chưa dùng số này** nhưng vẫn phải ghi. | số nguyên dương |
| `maxOptions` | Số thẻ trắc nghiệm hoặc số cặp nối tối đa. | từ 2 |
| `exercisesPerLesson` | Số bài tập tối đa mỗi bài. Tối thiểu luôn là 5. | từ 5 |

**Bước 2.** Tạo `content/grade-2/math/subject.json`:

```json
{ "id": "g2-math", "title": "Toán", "topics": ["numbers"] }
```

Tên thư mục môn **chỉ được** là `math`, `vietnamese` hoặc `english`. Chưa cần đủ ba môn: môn thiếu hiện "Sắp có bài".

**Bước 3.** Tạo `content/grade-2/math/numbers/topic.json`:

```json
{ "id": "g2-math-numbers", "title": "Số và phép tính", "lessons": ["vidu-bai"] }
```

**Bước 4.** Tạo `content/grade-2/math/numbers/vidu-bai.json` theo mục 1. Nếu chép bài ví dụ lớp 3, đổi mọi `g3-math-vidu` thành `g2-math-vidu`.

**Bước 5.** Chạy `npm run content:validate`.

### Phần cần người viết code

`content:validate` báo đúng **chưa có nghĩa là trẻ học được lớp mới**. Code hiện ghi cứng những chỗ sau:

| Chỗ | Hiện trạng | Hậu quả với lớp mới |
|---|---|---|
| `src/lib/parent/children.ts` (`profileSchema`), `src/app/parent/(area)/children/[id]/page.tsx` | Phụ huynh chỉ chọn được lớp 1 hoặc lớp 3 khi tạo hồ sơ. | **Chặn chính:** không tạo được hồ sơ lớp mới nên không ai vào học được. |
| `src/lib/content/content.test.ts` | Chỉ kiểm tra lớp `[1, 3]`. | Lớp mới không được `npm test` kiểm tra. |
| `scripts/review-sheet.ts` | Chỉ xuất lớp `[1, 3]`. | Lớp mới không có trong phiếu rà soát. |
| `src/lib/content/load.ts` (`SUBJECTS`) | Ba môn cố định. | Không thêm được môn thứ tư. |
| `ExercisePlayer.tsx`, `check-exercise.ts`, `learn/page.tsx` | Chấm ngay khi chạm, bắt buộc điền bằng thẻ, nhãn "Làm quen" chỉ áp dụng cho `grade === 1`. | Lớp 2 đến 5 cư xử như lớp 3. |
| `src/app/globals.css` | Cỡ chữ riêng chỉ có cho lớp 1 (`.g1`). | Lớp khác dùng cỡ chữ chung. |

Ngoài ra, hồ sơ của một lớp chưa có `content/grade-N/grade.json` sẽ làm trang bị lỗi, nên thêm nội dung trước, tạo hồ sơ sau.

## 4. Sáu khuôn bài tập

Trường chung:

| Trường | Ý nghĩa |
|---|---|
| `id` | Duy nhất và không đổi. |
| `type` | Tên khuôn. |
| `prompt` | `text` là đề bài; `lang` là `vi` hoặc `en`; `audio` là tệp ghi âm (tùy chọn, xem [mục 5](#5-thêm-tranh-và-âm-thanh)). |
| `stimulus` | Hình hoặc bài đọc đi kèm, tùy chọn. |
| `hint` | Gợi ý ở lần sai thứ hai. Bắt buộc, trừ `self-practice`. |
| `skill` | Tùy chọn: `spelling`, `phonics` hoặc `listening`. Đã ghi thì bắt buộc có âm thanh. |
| `data`, `answer` | Riêng từng khuôn. |

Không được thêm trường lạ: gõ nhầm `hints` thay cho `hint` sẽ bị báo lỗi.

Sáu ví dụ dưới đây dùng được cho **lớp 3** khi chép cả vào bài ở mục 1.

### 4.1. Trắc nghiệm (`choice`)

Trẻ chọn một thẻ. `answer.optionId` là `id` của thẻ đúng. Ít nhất 2 thẻ, không quá `maxOptions`.

```json
{
  "id": "g3-math-vidu-001",
  "type": "choice",
  "prompt": { "text": "Có mấy quả cam?", "lang": "vi" },
  "stimulus": { "kind": "objects", "object": "orange", "count": 4, "alt": "Các quả cam" },
  "hint": "Chạm vào từng quả và đếm nhé.",
  "data": {
    "options": [
      { "id": "a", "text": "3" },
      { "id": "b", "text": "4" },
      { "id": "c", "text": "5" }
    ]
  },
  "answer": { "optionId": "b" }
}
```

Đừng để đáp án đúng luôn đứng đầu: thẻ hiện đúng theo thứ tự bạn viết.

### 4.2. Kéo thả (`drag-drop`)

`items` là thẻ, `targets` là ô. `answer.placements` ghi, cho từng ô, **danh sách thẻ được chấp nhận**. Mỗi ô nhận một thẻ, mọi ô đều phải có thẻ.

```json
{
  "id": "g3-math-vidu-002",
  "type": "drag-drop",
  "prompt": { "text": "Xếp số vào đúng nhóm.", "lang": "vi" },
  "hint": "Số chẵn tận cùng là 0, 2, 4, 6, 8.",
  "data": {
    "items": [
      { "id": "n7", "text": "7" },
      { "id": "n8", "text": "8" }
    ],
    "targets": [
      { "id": "even", "label": "Số chẵn" },
      { "id": "odd", "label": "Số lẻ" }
    ]
  },
  "answer": { "placements": { "even": ["n8"], "odd": ["n7"] } }
}
```

**Kiểu tính tổng** (bài trả tiền): mỗi thẻ có `value`, và `answer` là `{ "sum": 7000 }`. Một ô nhận được nhiều thẻ; đúng khi tổng bằng `sum`.

```json
{
  "id": "g3-math-vidu-002b",
  "type": "drag-drop",
  "prompt": { "text": "Trả đúng 7000 đồng.", "lang": "vi" },
  "hint": "5000 cộng thêm bao nhiêu thì được 7000?",
  "data": {
    "items": [
      { "id": "m5", "text": "5000 đồng", "value": 5000 },
      { "id": "m2", "text": "2000 đồng", "value": 2000 },
      { "id": "m1", "text": "1000 đồng", "value": 1000 }
    ],
    "targets": [{ "id": "pay", "label": "Tiền trả" }]
  },
  "answer": { "sum": 7000 }
}
```

### 4.3. Nối cặp (`match`)

`pairs` là các cặp `[id bên trái, id bên phải]`. Mỗi thẻ ở cả hai cột phải thuộc đúng một cặp. Số cặp không quá `maxOptions`. Nên viết cột phải theo thứ tự xáo trộn.

```json
{
  "id": "g3-math-vidu-003",
  "type": "match",
  "prompt": { "text": "Nối số La Mã với số.", "lang": "vi" },
  "hint": "X là 10, V là 5, I đứng trước V thì bớt 1.",
  "data": {
    "left": [
      { "id": "l1", "text": "XIV" },
      { "id": "l2", "text": "XX" }
    ],
    "right": [
      { "id": "r1", "text": "20" },
      { "id": "r2", "text": "14" }
    ]
  },
  "answer": {
    "pairs": [
      ["l1", "r2"],
      ["l2", "r1"]
    ]
  }
}
```

### 4.4. Điền chỗ trống (`fill-blank`)

Mỗi bước có **đúng một** `{blank}` trong `template` (nếu viết hai, validator không báo nhưng màn hình hiện sai). `answer.blanks` ghi, theo `id` của bước, danh sách đáp án được chấp nhận, **luôn là chữ trong ngoặc kép** (`"24"`, không phải `24`).

| `input` | Cách trả lời |
|---|---|
| `tiles` | Chạm thẻ trong `tiles`. Lớp 1 chỉ được dùng kiểu này. |
| `keypad` | Bàn phím số, **chỉ gõ được chữ số**. |
| `text` | Gõ bàn phím. |

Mặc định phân biệt chữ hoa, chữ thường; thêm `"caseSensitive": false` trong `answer` để bỏ qua. Dấu tiếng Việt luôn phải đúng; nếu chấp nhận cả `hòa` và `hoà` thì liệt kê cả hai.

```json
{
  "id": "g3-math-vidu-004",
  "type": "fill-blank",
  "prompt": {
    "text": "Có 4 hộp, mỗi hộp 6 bút. Lan tặng bạn 5 bút. Còn lại bao nhiêu bút?",
    "lang": "vi"
  },
  "hint": "Tìm tổng số bút trước, rồi mới trừ.",
  "data": {
    "input": "keypad",
    "steps": [
      { "id": "total", "template": "Có tất cả {blank} bút." },
      { "id": "left", "template": "Còn lại {blank} bút." }
    ]
  },
  "answer": { "blanks": { "total": ["24"], "left": ["19"] } }
}
```

### 4.5. Sắp xếp thứ tự (`order`)

Viết `items` theo thứ tự **đã xáo trộn**. `orders` là các thứ tự được chấp nhận; mỗi thứ tự dùng mọi thẻ đúng một lần.

```json
{
  "id": "g3-math-vidu-005",
  "type": "order",
  "prompt": { "text": "Put the words in order.", "lang": "en" },
  "stimulus": { "kind": "image", "src": "img/cat.svg", "alt": "Một con mèo" },
  "hint": "Start with: The cat.",
  "data": {
    "items": [
      { "id": "c", "text": "small." },
      { "id": "a", "text": "The cat" },
      { "id": "b", "text": "is" }
    ]
  },
  "answer": { "orders": [["a", "b", "c"]] }
}
```

### 4.6. Tự thực hành (`self-practice`)

Cho nói, viết tay, đo vật thật. Không chấm điểm, **không có** `hint` và `answer`.

```json
{
  "id": "g3-math-vidu-006",
  "type": "self-practice",
  "prompt": { "text": "Đo chiều dài quyển vở của con.", "lang": "vi" },
  "data": { "checklist": ["Đặt vạch 0 ở mép vở", "Đọc số ở mép bên kia", "Nói kèm đơn vị cm"] }
}
```

### Các loại `stimulus`

Một mảnh dưới đây đặt vào sau `"stimulus":`.

| `kind` | Ví dụ | Lưu ý |
|---|---|---|
| `objects` | `{ "kind": "objects", "object": "orange", "count": 5, "alt": "Các quả cam" }` | Chỉ `orange` có hình quả cam; tên khác hiện hình tròn xanh. |
| `clock` | `{ "kind": "clock", "hour": 3, "minute": 30 }` | Giờ 0–23, phút 0–59. |
| `money` | `{ "kind": "money", "notes": [5000, 2000] }` | Hiện ô chữ ghi mệnh giá, chưa có hình tờ tiền. |
| `shape` | `{ "kind": "shape", "shape": "square", "marks": ["3 cm"], "alt": "Hình vuông" }` | Chỉ `square`, `rectangle`, `triangle`, `circle`. `marks` có thể là `[]`. |
| `image` | `{ "kind": "image", "src": "img/cat.svg", "alt": "Một con mèo" }` | Xem mục 5. |
| `passage` | `{ "kind": "passage", "title": "Con mèo", "paragraphs": ["Mèo nằm ngủ."] }` | Mỗi đoạn một chuỗi, không lặp hai đoạn giống hệt nhau. |
| `table` | `{ "kind": "table", "headers": ["Quả", "Số"], "rows": [["Cam", "3"]] }` | Tự kiểm tra mỗi hàng đủ số cột. |
| `audio` | `{ "kind": "audio", "src": "audio/three.mp3", "transcript": "three" }` | Tệp phải có thật. |

`alt` mô tả hình cho trẻ dùng trình đọc màn hình. Đừng để `alt` lộ đáp án.

### Khác biệt ở lớp 1

Nếu chép ví dụ sang lớp 1: đúng 5 bài tập, tối đa 3 thẻ hoặc 3 cặp, `fill-blank` chỉ dùng `tiles`, ví dụ:

```json
"data": {
  "input": "tiles",
  "tiles": ["7", "8", "9"],
  "steps": [{ "id": "s0", "template": "5 + 3 = {blank}" }]
}
```

Phải có ít nhất một thẻ khớp đáp án của mỗi bước.

## 5. Thêm tranh và âm thanh

**Bước 1.** Đặt tệp vào `public/media/img/` (tranh) hoặc `public/media/audio/` (âm thanh, tạo thư mục nếu chưa có). Tên tệp không dấu, không khoảng trắng, chữ thường: `qua-tao.svg`. Tranh nên là SVG, PNG hoặc JPG, dung lượng nhỏ. Chỉ dùng tranh tự vẽ hoặc được phép dùng.

Tranh để thử, lưu thành `public/media/img/vidu-tron.svg`:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <circle cx="50" cy="50" r="40" fill="#f2a65a" stroke="#25245a" stroke-width="3"/>
</svg>
```

**Bước 2.** Trỏ đến tệp bằng đường dẫn **tính từ `public/media/`**: `img/vidu-tron.svg` (không ghi `public/media/`, không có `/` ở đầu).

Tranh đi kèm đề bài:

```json
"stimulus": { "kind": "image", "src": "img/vidu-tron.svg", "alt": "Một hình màu cam" }
```

Tranh trên thẻ (dùng trong `options`, `items`, `left`, `right`). Thẻ có tranh bắt buộc có `alt`; thêm `text` nếu muốn hiện chữ dưới tranh:

```json
{ "id": "a", "image": "img/vidu-tron.svg", "alt": "Hình thứ nhất" }
```

Âm thanh đọc đề: `"prompt": { "text": "...", "lang": "vi", "audio": "audio/ten-tep.mp3" }`. Bỏ `audio` thì máy đọc bằng giọng máy. Bài có `skill` bắt buộc phải có tệp ghi âm (hoặc `stimulus` loại `audio`).

Xem tranh đã có: mở thư mục `public/media/img/`. Chữ hoa, chữ thường trong tên tệp phải khớp chính xác.

## 6. Lỗi hay gặp

Mỗi dòng lỗi có dạng `tệp: chỗ sai: lời báo`, đường dẫn tính từ `content/`. Trong `exercises.0.hint`, số đếm **bắt đầu từ 0**: `exercises.0` là bài tập đầu tiên. Sửa lỗi rồi chạy lại: có lỗi chỉ hiện sau khi lỗi trước đã sửa.

| Lời báo | Nguyên nhân | Cách sửa |
|---|---|---|
| `invalid JSON` | Sai cú pháp: thiếu hoặc thừa dấu phẩy, ngoặc, dùng ngoặc kép cong. | Mở bằng VS Code, tìm chỗ gạch đỏ. |
| `file is missing` | Có tên trong danh sách nhưng không có tệp; hoặc thư mục môn thiếu `subject.json`, lớp thiếu `grade.json`. | Tạo tệp hoặc sửa tên trong danh sách. |
| `not listed by its parent` | Có tệp bài hoặc thư mục chủ đề nhưng chưa ghi vào `topic.json` / `subject.json`. | Thêm tên vào danh sách. |
| `grade does not match folder name` | `grade` khác số trong tên thư mục. | Sửa cho khớp. |
| `duplicate id "..."` | Hai chỗ dùng cùng `id` (thường do chép bài). | Đổi `id` của bản **mới**. |
| `use letters, digits and hyphens only` | `id` có dấu, khoảng trắng hoặc ký tự lạ. | Ví dụ `g3-math-vidu-001`. |
| `needs 5 to 8 exercises, got 4` | Sai số bài tập. Lớp 1 hiện `needs 5 to 5`. | Thêm hoặc bớt. |
| `Invalid discriminator value. Expected ...` | Gõ sai `type` hoặc `stimulus.kind`. | Dùng đúng một giá trị trong danh sách báo. |
| `Unrecognized key: "hints"` | Trường lạ hoặc gõ sai tên. | Sửa tên hoặc xóa. |
| `expected string, received undefined` | Thiếu trường bắt buộc (thường là `hint`). | Thêm trường ở chỗ được chỉ. |
| `expected string, received number` | Số ở chỗ cần chữ, thường trong `answer.blanks`. | Viết `"2"` thay vì `2`. |
| `Too small: expected string to have >=1 characters` | Chuỗi để trống. | Điền nội dung. |
| `Invalid string: must include "{blank}"` | `template` thiếu `{blank}`. | Thêm `{blank}`. |
| `needs text or image` / `an image needs alt text` | Thẻ rỗng, hoặc có tranh mà thiếu `alt`. | Bổ sung. |
| `unknown option / item / target / step "..."` | `answer` trỏ đến `id` không có trong `data`. | Đối chiếu `id`. |
| `repeated ... id` | Hai thẻ, ô hoặc bước trong một bài tập trùng `id`. | Đổi một cái. |
| `options: at most 3, got 4` / `pairs: at most ...` | Vượt `maxOptions` của lớp. | Bớt thẻ. |
| `answer must pair every card exactly once` | Nối cặp: có thẻ thừa hoặc dùng hai lần. | Mỗi thẻ đúng một cặp. |
| `each order must use every item exactly once` | Thứ tự thiếu hoặc lặp thẻ. | Liệt kê đủ. |
| `cannot fill every target with a different item` | Kéo thả: có ô thiếu đáp án, hoặc hai ô cùng chỉ chấp nhận một thẻ. | Sửa `placements` hoặc thêm thẻ. |
| `sum ... cannot be made from the item values` | Không chọn được thẻ nào cộng ra `sum`, hoặc có thẻ thiếu `value`. | Sửa `value` hoặc `sum`. |
| `grade 1 fills blanks with tiles` | Lớp 1 dùng `keypad` hoặc `text`. | Đổi sang `tiles`. |
| `no tile for step "..."` | Không có thẻ nào khớp đáp án. | Thêm thẻ vào `tiles`. |
| `step "..." has no answer` | Thiếu đáp án cho một bước. | Thêm vào `answer.blanks`. |
| `needs recorded audio (prompt.audio)` | Bài có `skill` mà chưa có tệp ghi âm. | Thêm `prompt.audio`. |
| `media file not found: ...` | Sai đường dẫn, sai tên, hoặc chưa chép tệp. | Xem mục 5. |
| `media path leaves the media folder` | Đường dẫn bắt đầu bằng `/` hoặc dùng `..`. | Ghi dạng `img/ten.svg`. |

### Những lỗi validator **không** bắt được

- Đáp án sai, lỗi chính tả, sai dấu.
- Đặt nhầm tên thư mục môn (ví dụ `maths`): kiểm tra vẫn qua nhưng môn **không hiện**.
- Hai `{blank}` trong một bước; đáp án có dấu phẩy hay phân số trong khi `input` là `keypad`.
- Bảng có hàng thiếu cột.

## 7. Trước khi đưa vào dùng

1. Chạy `npm run content:validate`.
2. Chạy `npx prettier --write content` để trình bày tệp đúng kiểu của dự án.
3. Chạy `npm test` (cần `npm ci` đầy đủ). Một bài kiểm tra yêu cầu đáp án trắc nghiệm đúng không đứng đầu ở quá nửa số câu của mỗi lớp.
4. Chạy website (xem `README.md`) và làm thử từng câu mới.
5. Chạy `npm run content:review` để tạo phiếu `docs/dev/content-review.md` (chỉ lớp 1 và 3), đọc lại hoặc nhờ giáo viên kiểm tra kiến thức, đáp án, chính tả và dấu tiếng Việt.

Nếu chỉ làm thử theo tài liệu này, nhớ xóa các tệp ví dụ và dòng đã thêm vào `topic.json`, `subject.json`.
