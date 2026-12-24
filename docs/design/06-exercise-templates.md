# Khuôn bài tập

**Đợt 3 · Chờ duyệt**

Mỗi khuôn là một thành phần giao diện nhận dữ liệu. Thêm bài hoặc thêm lớp chỉ cần thêm dữ liệu.

## Cấu trúc chung

```json
{
  "id": "g1-math-count-001",
  "type": "choice",
  "prompt": { "text": "Có mấy quả cam?", "lang": "vi", "audio": "audio/g1-math-count-001.mp3" },
  "stimulus": { "kind": "objects", "object": "orange", "count": 5, "alt": "Các quả cam" },
  "hint": "Chạm vào từng quả và đếm nhé.",
  "data": {},
  "answer": {}
}
```

| Trường | Ý nghĩa |
|---|---|
| `id` | Duy nhất và không đổi, kể cả khi đổi tên hay đổi thứ tự bài. |
| `type` | `choice`, `drag-drop`, `match`, `fill-blank`, `order`, `self-practice`. |
| `prompt` | Đề bài. `audio` bắt buộc với đánh vần, chính tả, bài nghe; còn lại có thể để trống để đọc bằng giọng máy. |
| `stimulus` | Ngữ liệu đi kèm, tùy chọn. Xem bảng dưới. |
| `hint` | Hiện ở lần sai thứ hai. |
| `data`, `answer` | Riêng cho từng khuôn. |

`alt` không được tiết lộ đáp án. Với bài đếm, mỗi đồ vật là một mục riêng để trình đọc màn hình đếm được.

### Ngữ liệu dùng chung

| `kind` | Trường | Dùng cho |
|---|---|---|
| `objects` | `object`, `count` | Đếm, phép tính minh họa |
| `clock` | `hour`, `minute` | Xem đồng hồ |
| `money` | `notes: [10000, 5000]` | Tiền Việt Nam, dùng hình minh họa đã duyệt |
| `shape` | `shape`, `marks` | Hình học |
| `image` | `src`, `alt` | Tranh |
| `passage` | `title`, `paragraphs` | Đọc hiểu; luôn xem lại được khi trả lời |
| `table` | `headers`, `rows` | Đọc bảng số liệu |
| `audio` | `src`, `transcript` | Bài nghe; chỉ hiện `transcript` khi âm thanh lỗi |

## Chấm điểm chung

Chấm bằng hàm thuần `grade(exercise, response)` trả về `{ correct, wrongParts }`.

| Lần sai | Hệ thống làm gì |
|---|---|
| 1 | "Con thử lại nhé." |
| 2 | Hiện `hint`. |
| 3 | Làm nổi đáp án, trẻ làm theo mẫu, câu gắn cờ `needsReview`. |

Bài nhiều phần (nối, kéo thả, điền nhiều ô): giữ lại phần đúng, chỉ trả phần sai về. Một lần bấm "Kiểm tra" tính là một lần thử. Ở lần thử thứ ba trở đi vẫn sai thì tiếp tục làm mẫu.

## 1. Trắc nghiệm (`choice`)

Gộp cả trắc nghiệm có hình và nghe rồi chọn.

- **Giao diện:** đề, ngữ liệu, 2–3 thẻ (lớp 1) hoặc 2–4 thẻ (lớp 3).
- **Tương tác:** chạm một thẻ. Lớp 1 chấm ngay; lớp 3 bấm "Kiểm tra". Bàn phím: Tab đến thẻ, Space hoặc Enter để chọn.
- **Chấm:** đúng khi `response == answer.optionId`.

```json
{
  "id": "g1-eng-numbers-002",
  "type": "choice",
  "prompt": { "text": "Listen and choose.", "lang": "en", "audio": "audio/g1-eng-numbers-002.mp3" },
  "stimulus": { "kind": "audio", "src": "audio/three.mp3", "transcript": "three" },
  "hint": "Count the toys: one, two, three.",
  "data": {
    "options": [
      { "id": "a", "image": "img/toys-2.svg", "alt": "Nhóm đồ chơi thứ nhất" },
      { "id": "b", "image": "img/toys-3.svg", "alt": "Nhóm đồ chơi thứ hai" }
    ]
  },
  "answer": { "optionId": "b" }
}
```

## 2. Kéo thả hoặc chạm chọn đích (`drag-drop`)

- **Giao diện:** khay thẻ và một hoặc nhiều ô đích.
- **Tương tác:** kéo thẻ vào ô, hoặc chạm thẻ rồi chạm ô. Chạm ô đã đầy thì trả thẻ về khay.
- **Chấm:** mỗi ô đúng khi thẻ nằm trong danh sách chấp nhận. Có `sum` thì chấm theo tổng giá trị các thẻ (bài trả tiền).

```json
{
  "id": "g1-viet-rhyme-001",
  "type": "drag-drop",
  "prompt": { "text": "Ghép thành tiếng ban.", "lang": "vi", "audio": "audio/g1-viet-rhyme-001.mp3" },
  "hint": "Âm đầu đứng trước, vần đứng sau.",
  "data": {
    "items": [{ "id": "b", "text": "b" }, { "id": "d", "text": "d" }, { "id": "an", "text": "an" }],
    "targets": [{ "id": "onset", "label": "Âm đầu" }, { "id": "rhyme", "label": "Vần" }]
  },
  "answer": { "placements": { "onset": ["b"], "rhyme": ["an"] } }
}
```

## 3. Nối cặp (`match`)

- **Giao diện:** hai cột, tối đa 3 cặp (lớp 1) hoặc 4 cặp (lớp 3).
- **Tương tác:** chạm mục bên trái rồi mục bên phải. Mỗi cặp nối có cùng số và cùng đường viền, không chỉ dựa vào màu.
- **Chấm:** theo từng cặp.

```json
{
  "id": "g3-math-roman-001",
  "type": "match",
  "prompt": { "text": "Nối số La Mã với số.", "lang": "vi" },
  "hint": "X là 10, V là 5, I đứng trước V thì bớt 1.",
  "data": {
    "left": [{ "id": "l1", "text": "XIV" }, { "id": "l2", "text": "XX" }],
    "right": [{ "id": "r1", "text": "20" }, { "id": "r2", "text": "14" }]
  },
  "answer": { "pairs": [["l1", "r2"], ["l2", "r1"]] }
}
```

## 4. Điền chỗ trống (`fill-blank`)

- **Giao diện:** câu hoặc phép tính có ô trống. `input` là `tiles` (chọn thẻ), `keypad` (bàn phím số to) hoặc `text`.
- **Tương tác:** lớp 1 chỉ dùng `tiles`. Bài nhiều bước hiện lần lượt từng bước, đề luôn ở trên.
- **Chấm:** so sánh sau khi chuẩn hóa Unicode NFC và bỏ khoảng trắng thừa. Số bỏ qua dấu cách hàng nghìn. Chữ hoa, chữ thường chỉ được bỏ qua khi `caseSensitive` là `false`. Dấu thanh luôn phải đúng; hai cách đặt dấu (`hòa`, `hoà`) đều được chấp nhận bằng cách liệt kê cả hai.

```json
{
  "id": "g3-math-word-001",
  "type": "fill-blank",
  "prompt": { "text": "Có 4 hộp, mỗi hộp 6 bút. Lan tặng bạn 5 bút. Còn lại bao nhiêu bút?", "lang": "vi" },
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

## 5. Sắp xếp thứ tự (`order`)

- **Giao diện:** các thẻ xáo trộn và một hàng ô đánh số.
- **Tương tác:** chạm thẻ theo thứ tự, hoặc kéo. Chạm thẻ trong hàng để trả về.
- **Chấm:** đúng khi thứ tự trùng một trong các thứ tự chấp nhận.

```json
{
  "id": "g3-eng-sentence-001",
  "type": "order",
  "prompt": { "text": "Put the words in order.", "lang": "en" },
  "stimulus": { "kind": "image", "src": "img/cat-kitchen.svg", "alt": "Con mèo trong bếp" },
  "hint": "Start with: The cat.",
  "data": { "items": [{ "id": "c", "text": "in the kitchen." }, { "id": "a", "text": "The cat" }, { "id": "b", "text": "is" }] },
  "answer": { "orders": [["a", "b", "c"]] }
}
```

## 6. Tự thực hành (`self-practice`)

Dành cho nói, viết tay, viết đoạn và đo vật thật.

- **Giao diện:** hướng dẫn, mẫu để nghe hoặc xem, danh sách tự kiểm.
- **Chấm:** không chấm tự động. Trẻ bấm "Con làm xong". Báo cáo ghi "đã tự luyện", không tính đúng sai.
- Không ghi âm, không chụp ảnh.

```json
{
  "id": "g3-viet-write-001",
  "type": "self-practice",
  "prompt": { "text": "Viết 3 câu kể việc gieo hạt.", "lang": "vi" },
  "data": { "checklist": ["Đúng thứ tự các việc", "Viết hoa đầu câu", "Có dấu chấm cuối câu"] }
}
```

## Phủ yêu cầu

| Yêu cầu | Khuôn và ngữ liệu |
|---|---|
| Đếm hình, phép tính có hình, so sánh số | `choice`, `fill-blank` + `objects` |
| Bài toán có lời văn | `fill-blank` nhiều bước |
| Đồng hồ, tiền, hình học | `choice`, `drag-drop` + `clock`, `money`, `shape` |
| Nhận diện chữ, ghép vần, dấu thanh, chính tả | `choice`, `drag-drop`, `fill-blank` |
| Đánh vần có âm thanh | `self-practice` hoặc `drag-drop` + audio |
| Đọc hiểu | `choice` + `passage` |
| Từ vựng, nghe chọn, ghép từ với hình, câu đơn giản | `choice`, `match`, `order` |

## Kiểm tra nội dung

Script kiểm tra phải báo lỗi khi: trùng `id`; `answer` trỏ đến mục không tồn tại; thiếu file ảnh hoặc âm thanh; thiếu `audio` ở bài nghe, đánh vần, chính tả; vượt số lựa chọn của lớp; thiếu `hint` ở khuôn có chấm điểm; thiếu `alt`.
