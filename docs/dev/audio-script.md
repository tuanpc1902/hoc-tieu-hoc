# Kịch bản thu âm và đề xuất bài nghe

**Bản nháp · Chờ duyệt nội dung · Chưa có file âm thanh nào**

Tổng cộng **70 clip** (26 tiếng Việt, 44 tiếng Anh), dùng cho **75 câu mới** trong 15 bài và 3 câu ghép âm đã có. Căn cứ: `docs/design/02-curriculum-map.md`, `06-exercise-templates.md`, `07-architecture.md` (mục Âm thanh).

Toán không có clip nào: bản đồ chương trình không có bài nghe, đánh vần hay chính tả cho môn này. Câu lệnh tiếng Việt thông thường vẫn do giọng máy đọc.

## 1. Hướng dẫn thu

- **Người đọc:** một người giọng miền Bắc cho mọi clip `vi-`, một người đọc tiếng Anh cho mọi clip `en-`. Mỗi ngôn ngữ giữ đúng một giọng.
- **Phòng và máy:** phòng yên tĩnh, có rèm hoặc chăn đệm cho đỡ vang. Điện thoại cũng được, đặt cách miệng 15–20 cm, lệch sang bên để đỡ tiếng “bụp”.
- **File:** MP3, mono, 44,1 kHz, 96 kbps trở lên. Chừa khoảng 0,3 giây im lặng ở đầu và cuối. Các file to đều nhau.
- **Tên file:** đúng y như bảng dưới (chữ thường, không dấu), đặt trong `public/media/audio/`.
- **Đọc:** chậm, rõ, vui nhưng không diễn quá. Chỉ đọc cột “Lời đọc”, không đọc tên file hay ghi chú. Dấu chấm là nghỉ, dấu “–” là nghỉ ngắn giữa các phần đánh vần.
- **Âm và vần (tiếng Việt):** đọc theo âm: b là “bờ”, đ là “đờ”, l là “lờ”, m là “mờ”, c là “cờ”. Không đọc “bê”, “e-lờ”.
- **Giọng Bắc và chính tả:** ch/tr, s/x, d/gi/r phát âm gần như nhau. Cứ đọc tự nhiên; các câu đã được viết để nghĩa giúp bé chọn đúng chữ.
- **Kiểm lại:** nghe lại từng file, nhất là thanh hỏi, ngã, nặng và âm cuối tiếng Anh (s, t, k). Sai thì thu lại cả file.

## 2. Danh sách clip

Đánh dấu ô khi file đã thu và đã nghe lại. Cột “Dùng cho” ghi mã câu ở mục 3 và 4.

### Lớp 1 · Tiếng Việt (20 clip)

- **Ghi chú 1:** Phát âm theo âm (không đọc tên chữ cái). Đọc 2 lần, nghỉ 1 giây.
- **Ghi chú 2:** Đánh vần chậm, nghỉ 0,5 giây giữa các phần. KHÔNG đọc tiếng ghép ở cuối: bé tự ghép.
- **Ghi chú 3:** Đọc câu lệnh, nghỉ 1 giây, rồi đánh vần chậm và đọc lại cả tiếng.
- **Ghi chú 4:** Đọc tiếng, nghỉ 1 giây, đọc cụm từ, nghỉ 1 giây, đọc lại tiếng. Dấu thanh phải thật rõ.
- **Ghi chú 5:** Kể chậm, ấm, nghỉ 1 giây giữa các câu.

| Thu | File (`public/media/audio/`) | Giọng | Lời đọc | Ghi chú | Dùng cho |
|---|---|---|---|---|---|
| [ ] | `vi-am-a.mp3` | vi | a. a. | 1 | g1-viet-listen-letters-001 |
| [ ] | `vi-am-o-moc.mp3` | vi | ơ. ơ. | 1 | g1-viet-listen-letters-002 |
| [ ] | `vi-am-dd.mp3` | vi | đờ. đờ. | 1 | g1-viet-listen-letters-003 |
| [ ] | `vi-am-b.mp3` | vi | bờ. bờ. | 1 | g1-viet-listen-letters-004 |
| [ ] | `vi-am-e-mu.mp3` | vi | ê. ê. | 1 | g1-viet-listen-letters-005 |
| [ ] | `vi-dv-ba.mp3` | vi | bờ – a | 2 | g1-viet-phonics-001 |
| [ ] | `vi-dv-lan.mp3` | vi | lờ – an | 2 | g1-viet-phonics-002 |
| [ ] | `vi-dv-bo-huyen.mp3` | vi | bờ – o – bo – huyền | 2 | g1-viet-phonics-003 |
| [ ] | `vi-ghep-me.mp3` | vi | Ghép thành tiếng me. Mờ – e – me. | 3 | g1-viet-phonics-004 |
| [ ] | `vi-ghep-la.mp3` | vi | Ghép thành tiếng lá. Lờ – a – la – sắc – lá. | 3 | g1-viet-phonics-005 |
| [ ] | `vi-nv-la.mp3` | vi | lá. lá cây. lá. | 4 | g1-viet-dictation-001 |
| [ ] | `vi-nv-ba.mp3` | vi | bà. bà của bé. bà. | 4 | g1-viet-dictation-002 |
| [ ] | `vi-nv-ca.mp3` | vi | cá. con cá. cá. | 4 | g1-viet-dictation-003 |
| [ ] | `vi-nv-me.mp3` | vi | mẹ. mẹ của bé. mẹ. | 4 | g1-viet-dictation-004 |
| [ ] | `vi-nv-be.mp3` | vi | bé. bà bế bé. bé. | 4 | g1-viet-dictation-005 |
| [ ] | `vi-ke-buoi-sang.mp3` | vi | Buổi sáng, bé thức dậy. Bé đánh răng. Rồi bé ăn sáng. | 5 | g1-viet-listen-story-001, g1-viet-listen-story-002 |
| [ ] | `vi-ke-me-di-cho.mp3` | vi | Mẹ đi chợ. Mẹ mua cá. Về nhà, mẹ nấu canh. | 5 | g1-viet-listen-story-003, g1-viet-listen-story-004, g1-viet-listen-story-005 |
| [ ] | `vi-ghep-ban.mp3` | vi | Ghép thành tiếng ban. Bờ – an – ban. | 3 | g1-viet-rhymes-001 |
| [ ] | `vi-ghep-me-nang.mp3` | vi | Ghép thành tiếng mẹ. Mờ – e – me – nặng – mẹ. | 3 | g1-viet-rhymes-002 |
| [ ] | `vi-ghep-ca.mp3` | vi | Ghép thành tiếng cá. Cờ – a – ca – sắc – cá. | 3 | g1-viet-rhymes-003 |

### Lớp 1 · Tiếng Anh (20 clip)

- **Ghi chú 1:** Vui, thân thiện.
- **Ghi chú 2:** Vui, như lúc chia tay.
- **Ghi chú 3:** Đọc Mai gần âm tiếng Việt.
- **Ghi chú 4:** Một từ, đọc 2 lần, nghỉ 1 giây.
- **Ghi chú 5:** Giọng cô giáo, chậm.
- **Ghi chú 6:** Đọc TÊN chữ cái /biː/, không đọc âm /b/.

| Thu | File (`public/media/audio/`) | Giọng | Lời đọc | Ghi chú | Dùng cho |
|---|---|---|---|---|---|
| [ ] | `en-hello.mp3` | en | Hello! | 1 | g1-eng-listen-hello-001 |
| [ ] | `en-goodbye.mp3` | en | Goodbye! | 2 | g1-eng-listen-hello-002 |
| [ ] | `en-thank-you.mp3` | en | Thank you! |  | g1-eng-listen-hello-003 |
| [ ] | `en-i-am-mai.mp3` | en | Hello! I am Mai. | 3 | g1-eng-listen-hello-004 |
| [ ] | `en-i-am-ben.mp3` | en | Hello! I am Ben. |  | g1-eng-listen-hello-005 |
| [ ] | `en-book.mp3` | en | Book. Book. | 4 | g1-eng-listen-school-001, g3-eng-listen-words-001 |
| [ ] | `en-pencil.mp3` | en | Pencil. Pencil. | 4 | g1-eng-listen-school-002 |
| [ ] | `en-bag.mp3` | en | Bag. Bag. | 4 | g1-eng-listen-school-003 |
| [ ] | `en-open-your-book.mp3` | en | Open your book. | 5 | g1-eng-listen-school-004 |
| [ ] | `en-letter-b.mp3` | en | B. B. | 6 | g1-eng-listen-school-005 |
| [ ] | `en-mum.mp3` | en | Mum. Mum. | 4 | g1-eng-listen-family-001 |
| [ ] | `en-dad.mp3` | en | Dad. Dad. | 4 | g1-eng-listen-family-002 |
| [ ] | `en-grandma.mp3` | en | Grandma. Grandma. | 4 | g1-eng-listen-family-003 |
| [ ] | `en-grandpa.mp3` | en | Grandpa. Grandpa. | 4 | g1-eng-listen-family-004 |
| [ ] | `en-baby.mp3` | en | Baby. Baby. | 4 | g1-eng-listen-family-005 |
| [ ] | `en-three.mp3` | en | Three. Three. | 4 | g1-eng-listen-world-001 |
| [ ] | `en-five.mp3` | en | Five. Five. | 4 | g1-eng-listen-world-002 |
| [ ] | `en-cat.mp3` | en | Cat. Cat. | 4 | g1-eng-listen-world-003 |
| [ ] | `en-fish.mp3` | en | Fish. Fish. | 4 | g1-eng-listen-world-004 |
| [ ] | `en-dog.mp3` | en | Dog. Dog. | 4 | g1-eng-listen-world-005 |

### Lớp 3 · Tiếng Việt (6 clip)

- **Ghi chú 1:** Đọc cả câu 1 lần, nghỉ 2 giây, đọc lại chậm theo cụm, nghỉ 2 giây, đọc lại cả câu. Không đọc dấu câu.
- **Ghi chú 2:** Kể chậm, tự nhiên, nghỉ 1 giây giữa các câu. Dài khoảng 20 giây.

| Thu | File (`public/media/audio/`) | Giọng | Lời đọc | Ghi chú | Dùng cho |
|---|---|---|---|---|---|
| [ ] | `vi-nv3-ha.mp3` | vi | Chiều nay, Hà đọc sách. | 1 | g3-viet-dictation-001 |
| [ ] | `vi-nv3-trau.mp3` | vi | Con trâu đang gặm cỏ. | 1 | g3-viet-dictation-002 |
| [ ] | `vi-nv3-song.mp3` | vi | Dòng sông chảy qua làng. | 1 | g3-viet-dictation-003 |
| [ ] | `vi-nv3-ro.mp3` | vi | Mẹ mua một cái rổ mới. | 1 | g3-viet-dictation-004 |
| [ ] | `vi-nv3-cham-chi.mp3` | vi | Bạn Nam rất chăm chỉ. | 1 | g3-viet-dictation-005 |
| [ ] | `vi-ke-thu-vien.mp3` | vi | Chiều thứ Sáu, lớp của Minh đến thư viện. Đầu tiên, Minh tìm một cuốn truyện về loài chim. Sau đó, bạn ngồi đọc ở chiếc bàn cạnh cửa sổ. Trước khi về, Minh đặt cuốn truyện lại đúng chỗ trên giá. | 2 | g3-viet-listen-library-001, g3-viet-listen-library-002, g3-viet-listen-library-003, g3-viet-listen-library-004, g3-viet-listen-library-005 |

### Lớp 3 · Tiếng Anh (24 clip)

- **Ghi chú 1:** Một giọng đọc cả hai câu, nghỉ 1 giây giữa câu hỏi và câu đáp.
- **Ghi chú 2:** Tốc độ chậm vừa, đọc liền câu.
- **Ghi chú 3:** Một từ, đọc 2 lần, nghỉ 1 giây.

| Thu | File (`public/media/audio/`) | Giọng | Lời đọc | Ghi chú | Dùng cho |
|---|---|---|---|---|---|
| [ ] | `en-how-old-eight.mp3` | en | How old are you? I’m eight. | 1 | g3-eng-listen-friends-001 |
| [ ] | `en-how-old-nine.mp3` | en | How old are you? I’m nine. | 1 | g3-eng-listen-friends-002 |
| [ ] | `en-name-lucy.mp3` | en | What’s your name? My name is Lucy. | 1 | g3-eng-listen-friends-003 |
| [ ] | `en-like-football.mp3` | en | What do you like? I like football. | 1 | g3-eng-listen-friends-004 |
| [ ] | `en-how-are-you.mp3` | en | How are you? | 2 | g3-eng-listen-friends-005 |
| [ ] | `en-stand-up.mp3` | en | Stand up, please. | 2 | g3-eng-listen-classroom-001 |
| [ ] | `en-sit-down.mp3` | en | Sit down, please. | 2 | g3-eng-listen-classroom-002 |
| [ ] | `en-close-your-book.mp3` | en | Close your book, please. | 2 | g3-eng-listen-classroom-003 |
| [ ] | `en-these-are-pencils.mp3` | en | These are my pencils. | 2 | g3-eng-listen-classroom-004 |
| [ ] | `en-go-to-library.mp3` | en | Let’s go to the library. | 2 | g3-eng-listen-classroom-005 |
| [ ] | `en-cat-kitchen.mp3` | en | The cat is in the kitchen. | 2 | g3-eng-listen-home-001 |
| [ ] | `en-ball-under-table.mp3` | en | The ball is under the table. | 2 | g3-eng-listen-home-002 |
| [ ] | `en-dad-doctor.mp3` | en | My dad is a doctor. | 2 | g3-eng-listen-home-003 |
| [ ] | `en-mum-teacher.mp3` | en | My mum is a teacher. | 2 | g3-eng-listen-home-004 |
| [ ] | `en-brother-ben.mp3` | en | I have one brother. His name is Ben. | 2 | g3-eng-listen-home-005 |
| [ ] | `en-two-balls.mp3` | en | There are two balls. | 2 | g3-eng-listen-toys-001 |
| [ ] | `en-its-a-kite.mp3` | en | It’s a kite. | 2 | g3-eng-listen-toys-002 |
| [ ] | `en-red-car.mp3` | en | I have a red car. | 2 | g3-eng-listen-toys-003 |
| [ ] | `en-bird-pet.mp3` | en | My pet is a bird. | 2 | g3-eng-listen-toys-004 |
| [ ] | `en-four-balls.mp3` | en | I can see four balls. | 2 | g3-eng-listen-toys-005 |
| [ ] | `en-sun.mp3` | en | Sun. Sun. | 3 | g3-eng-listen-words-002 |
| [ ] | `en-tree.mp3` | en | Tree. Tree. | 3 | g3-eng-listen-words-003 |
| [ ] | `en-house.mp3` | en | House. House. | 3 | g3-eng-listen-words-004 |
| [ ] | `en-flower.mp3` | en | Flower. Flower. | 3 | g3-eng-listen-words-005 |

## 3. Bài mới đề xuất

Lớp 1 đã đủ 5 câu mỗi bài (mức tối đa trong `grade.json`), nên bài nghe phải là **bài mới**, không chèn được vào bài cũ. Lớp 3 cũng tách bài mới cho gọn. Mỗi khối JSON là một file bài hoàn chỉnh.

Khi đã có đủ file âm thanh **của một bài**:

1. Lưu khối JSON vào đúng đường dẫn ghi ở tiêu đề bài.
2. Thêm tên bài (tên file bỏ `.json`) vào cuối mảng `lessons` trong `topic.json` cùng thư mục.
3. Chạy `npm run content:validate`, rồi `npm run content:review` để rà lại.

Trong JSON: `type` là khuôn, `data` là lựa chọn, `answer` là đáp án, `hint` là gợi ý, `stimulus.src` hoặc `prompt.audio` là clip. `transcript` chỉ hiện khi âm thanh lỗi.

### Nghe âm, chọn chữ · `content/grade-1/vietnamese/reading/listen-letters.json`

```json
{
  "id": "g1-viet-listen-letters",
  "title": "Nghe âm, chọn chữ",
  "objective": "Nghe một âm và nhận ra chữ ghi âm đó",
  "example": {"text": "Nghe âm “a” thì chọn chữ a."},
  "exercises": [
    {"id": "g1-viet-listen-letters-001", "type": "choice", "prompt": {"text": "Nghe âm rồi chọn chữ.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-am-a.mp3", "transcript": "a. a."}, "skill": "phonics", "hint": "Miệng mở to. Con nghe lại nhé.", "data": {"options": [{"id": "o0", "text": "â"}, {"id": "o1", "text": "a"}, {"id": "o2", "text": "ă"}]}, "answer": {"optionId": "o1"}},
    {"id": "g1-viet-listen-letters-002", "type": "choice", "prompt": {"text": "Nghe âm rồi chọn chữ.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-am-o-moc.mp3", "transcript": "ơ. ơ."}, "skill": "phonics", "hint": "Môi không tròn. Con nghe lại nhé.", "data": {"options": [{"id": "o0", "text": "ơ"}, {"id": "o1", "text": "ô"}, {"id": "o2", "text": "o"}]}, "answer": {"optionId": "o0"}},
    {"id": "g1-viet-listen-letters-003", "type": "choice", "prompt": {"text": "Nghe âm rồi chọn chữ.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-am-dd.mp3", "transcript": "đờ. đờ."}, "skill": "phonics", "hint": "Chữ này có nét gạch ngang.", "data": {"options": [{"id": "o0", "text": "b"}, {"id": "o1", "text": "d"}, {"id": "o2", "text": "đ"}]}, "answer": {"optionId": "o2"}},
    {"id": "g1-viet-listen-letters-004", "type": "choice", "prompt": {"text": "Nghe âm rồi chọn chữ.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-am-b.mp3", "transcript": "bờ. bờ."}, "skill": "phonics", "hint": "Hai môi chạm nhau khi đọc.", "data": {"options": [{"id": "o0", "text": "b"}, {"id": "o1", "text": "d"}, {"id": "o2", "text": "đ"}]}, "answer": {"optionId": "o0"}},
    {"id": "g1-viet-listen-letters-005", "type": "choice", "prompt": {"text": "Nghe âm rồi chọn chữ.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-am-e-mu.mp3", "transcript": "ê. ê."}, "skill": "phonics", "hint": "Chữ này có mũ.", "data": {"options": [{"id": "o0", "text": "e"}, {"id": "o1", "text": "ê"}, {"id": "o2", "text": "a"}]}, "answer": {"optionId": "o1"}}
  ]
}
```

### Nghe đánh vần · `content/grade-1/vietnamese/reading/listen-phonics.json`

```json
{
  "id": "g1-viet-phonics",
  "title": "Nghe đánh vần",
  "objective": "Ghép các âm nghe được thành tiếng",
  "example": {"text": "Nghe “bờ, a” thì ghép thành ba."},
  "exercises": [
    {"id": "g1-viet-phonics-001", "type": "choice", "prompt": {"text": "Nghe đánh vần rồi chọn tiếng.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-dv-ba.mp3", "transcript": "bờ – a"}, "skill": "phonics", "hint": "Âm đầu là bờ.", "data": {"options": [{"id": "o0", "text": "ba"}, {"id": "o1", "text": "bà"}, {"id": "o2", "text": "da"}]}, "answer": {"optionId": "o0"}},
    {"id": "g1-viet-phonics-002", "type": "choice", "prompt": {"text": "Nghe đánh vần rồi chọn tiếng.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-dv-lan.mp3", "transcript": "lờ – an"}, "skill": "phonics", "hint": "Âm đầu là lờ, vần là an.", "data": {"options": [{"id": "o0", "text": "nan"}, {"id": "o1", "text": "lan"}, {"id": "o2", "text": "lam"}]}, "answer": {"optionId": "o1"}},
    {"id": "g1-viet-phonics-003", "type": "choice", "prompt": {"text": "Nghe đánh vần rồi chọn tiếng.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-dv-bo-huyen.mp3", "transcript": "bờ – o – bo – huyền"}, "skill": "phonics", "hint": "Để ý tên dấu ở cuối.", "data": {"options": [{"id": "o0", "text": "bó"}, {"id": "o1", "text": "bọ"}, {"id": "o2", "text": "bò"}]}, "answer": {"optionId": "o2"}},
    {"id": "g1-viet-phonics-004", "type": "drag-drop", "prompt": {"text": "Ghép thành tiếng “me”.", "lang": "vi", "audio": "audio/vi-ghep-me.mp3"}, "skill": "phonics", "hint": "Âm đầu đứng trước, vần đứng sau.", "data": {"items": [{"id": "i0", "text": "n"}, {"id": "i1", "text": "e"}, {"id": "i2", "text": "m"}], "targets": [{"id": "t0", "label": "Âm đầu"}, {"id": "t1", "label": "Vần"}]}, "answer": {"placements": {"t0": ["i2"], "t1": ["i1"]}}},
    {"id": "g1-viet-phonics-005", "type": "drag-drop", "prompt": {"text": "Ghép thành tiếng “lá”.", "lang": "vi", "audio": "audio/vi-ghep-la.mp3"}, "skill": "phonics", "hint": "Âm đầu đứng trước, vần đứng sau.", "data": {"items": [{"id": "i0", "text": "á"}, {"id": "i1", "text": "n"}, {"id": "i2", "text": "l"}], "targets": [{"id": "t0", "label": "Âm đầu"}, {"id": "t1", "label": "Vần và dấu"}]}, "answer": {"placements": {"t0": ["i2"], "t1": ["i0"]}}}
  ]
}
```

### Nghe – viết · `content/grade-1/vietnamese/writing/dictation.json`

```json
{
  "id": "g1-viet-dictation",
  "title": "Nghe – viết",
  "objective": "Nghe và viết đúng tiếng đã học",
  "example": {"text": "Nghe “lá” thì chọn lá."},
  "exercises": [
    {"id": "g1-viet-dictation-001", "type": "fill-blank", "prompt": {"text": "Nghe rồi chọn tiếng đúng.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-nv-la.mp3", "transcript": "lá. lá cây. lá."}, "skill": "spelling", "hint": "Nghe kĩ dấu thanh.", "data": {"input": "tiles", "tiles": ["la", "lá", "lạ"], "steps": [{"id": "s0", "template": "{blank} cây"}]}, "answer": {"blanks": {"s0": ["lá"]}, "caseSensitive": false}},
    {"id": "g1-viet-dictation-002", "type": "fill-blank", "prompt": {"text": "Nghe rồi chọn tiếng đúng.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-nv-ba.mp3", "transcript": "bà. bà của bé. bà."}, "skill": "spelling", "hint": "Nghe kĩ dấu thanh.", "data": {"input": "tiles", "tiles": ["bà", "ba", "bá"], "steps": [{"id": "s0", "template": "{blank} của bé"}]}, "answer": {"blanks": {"s0": ["bà"]}, "caseSensitive": false}},
    {"id": "g1-viet-dictation-003", "type": "fill-blank", "prompt": {"text": "Nghe rồi chọn tiếng đúng.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-nv-ca.mp3", "transcript": "cá. con cá. cá."}, "skill": "spelling", "hint": "Nghe kĩ dấu thanh.", "data": {"input": "tiles", "tiles": ["cà", "ca", "cá"], "steps": [{"id": "s0", "template": "con {blank}"}]}, "answer": {"blanks": {"s0": ["cá"]}, "caseSensitive": false}},
    {"id": "g1-viet-dictation-004", "type": "fill-blank", "prompt": {"text": "Nghe rồi chọn tiếng đúng.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-nv-me.mp3", "transcript": "mẹ. mẹ của bé. mẹ."}, "skill": "spelling", "hint": "Nghe kĩ dấu thanh.", "data": {"input": "tiles", "tiles": ["mé", "mẹ", "me"], "steps": [{"id": "s0", "template": "{blank} của bé"}]}, "answer": {"blanks": {"s0": ["mẹ"]}, "caseSensitive": false}},
    {"id": "g1-viet-dictation-005", "type": "fill-blank", "prompt": {"text": "Nghe rồi chọn tiếng đúng.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-nv-be.mp3", "transcript": "bé. bà bế bé. bé."}, "skill": "spelling", "hint": "Nghe kĩ dấu thanh.", "data": {"input": "tiles", "tiles": ["bé", "bè", "be"], "steps": [{"id": "s0", "template": "Bà bế {blank}."}]}, "answer": {"blanks": {"s0": ["bé"]}, "caseSensitive": false}}
  ]
}
```

### Nghe kể · `content/grade-1/vietnamese/speaking/listen-story.json`

```json
{
  "id": "g1-viet-listen-story",
  "title": "Nghe kể",
  "objective": "Nghe chuyện ngắn, nhớ chi tiết và thứ tự",
  "example": {"text": "Nghe hết chuyện rồi mới trả lời."},
  "exercises": [
    {"id": "g1-viet-listen-story-001", "type": "choice", "prompt": {"text": "Nghe rồi trả lời: thức dậy xong, bé làm gì?", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-ke-buoi-sang.mp3", "transcript": "Buổi sáng, bé thức dậy. Bé đánh răng. Rồi bé ăn sáng."}, "skill": "listening", "hint": "Con nghe câu thứ hai.", "data": {"options": [{"id": "o0", "text": "Đi ngủ"}, {"id": "o1", "text": "Đánh răng"}, {"id": "o2", "text": "Đi chơi"}]}, "answer": {"optionId": "o1"}},
    {"id": "g1-viet-listen-story-002", "type": "order", "prompt": {"text": "Nghe rồi xếp theo thứ tự.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-ke-buoi-sang.mp3", "transcript": "Buổi sáng, bé thức dậy. Bé đánh răng. Rồi bé ăn sáng."}, "skill": "listening", "hint": "Việc đầu tiên là thức dậy.", "data": {"items": [{"id": "i0", "text": "Bé ăn sáng"}, {"id": "i1", "text": "Bé thức dậy"}, {"id": "i2", "text": "Bé đánh răng"}]}, "answer": {"orders": [["i1", "i2", "i0"]]}},
    {"id": "g1-viet-listen-story-003", "type": "choice", "prompt": {"text": "Nghe rồi trả lời: mẹ đi đâu?", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-ke-me-di-cho.mp3", "transcript": "Mẹ đi chợ. Mẹ mua cá. Về nhà, mẹ nấu canh."}, "skill": "listening", "hint": "Con nghe câu đầu tiên.", "data": {"options": [{"id": "o0", "text": "Đi chợ"}, {"id": "o1", "text": "Đi làm"}, {"id": "o2", "text": "Đi học"}]}, "answer": {"optionId": "o0"}},
    {"id": "g1-viet-listen-story-004", "type": "choice", "prompt": {"text": "Nghe rồi trả lời: mẹ mua gì?", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-ke-me-di-cho.mp3", "transcript": "Mẹ đi chợ. Mẹ mua cá. Về nhà, mẹ nấu canh."}, "skill": "listening", "hint": "Con nghe câu thứ hai.", "data": {"options": [{"id": "o0", "text": "Rau"}, {"id": "o1", "text": "Thịt"}, {"id": "o2", "text": "Cá"}]}, "answer": {"optionId": "o2"}},
    {"id": "g1-viet-listen-story-005", "type": "order", "prompt": {"text": "Nghe rồi xếp theo thứ tự.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-ke-me-di-cho.mp3", "transcript": "Mẹ đi chợ. Mẹ mua cá. Về nhà, mẹ nấu canh."}, "skill": "listening", "hint": "Nấu canh là việc làm sau cùng.", "data": {"items": [{"id": "i0", "text": "Mẹ nấu canh"}, {"id": "i1", "text": "Mẹ đi chợ"}, {"id": "i2", "text": "Mẹ mua cá"}]}, "answer": {"orders": [["i1", "i2", "i0"]]}}
  ]
}
```

### Nghe lời chào · `content/grade-1/english/friends/listen-hello.json`

```json
{
  "id": "g1-eng-listen-hello",
  "title": "Nghe lời chào",
  "objective": "Nghe và đáp lời chào quen thuộc",
  "example": {"text": "Nghe “Hello!” thì con đáp “Hello!”."},
  "exercises": [
    {"id": "g1-eng-listen-hello-001", "type": "choice", "prompt": {"text": "Nghe rồi chọn câu đáp.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-hello.mp3", "transcript": "Hello!"}, "skill": "listening", "hint": "Bạn đang chào con.", "data": {"options": [{"id": "o0", "text": "Goodbye!"}, {"id": "o1", "text": "Hello!"}, {"id": "o2", "text": "Thank you!"}]}, "answer": {"optionId": "o1"}},
    {"id": "g1-eng-listen-hello-002", "type": "choice", "prompt": {"text": "Nghe rồi chọn câu đáp.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-goodbye.mp3", "transcript": "Goodbye!"}, "skill": "listening", "hint": "Bạn đang tạm biệt con.", "data": {"options": [{"id": "o0", "text": "Goodbye!"}, {"id": "o1", "text": "Hello!"}, {"id": "o2", "text": "Thank you!"}]}, "answer": {"optionId": "o0"}},
    {"id": "g1-eng-listen-hello-003", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-thank-you.mp3", "transcript": "Thank you!"}, "skill": "listening", "hint": "Người ta nói câu này khi được giúp.", "data": {"options": [{"id": "o0", "text": "Xin chào"}, {"id": "o1", "text": "Tạm biệt"}, {"id": "o2", "text": "Cảm ơn"}]}, "answer": {"optionId": "o2"}},
    {"id": "g1-eng-listen-hello-004", "type": "choice", "prompt": {"text": "Nghe rồi chọn tên bạn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-i-am-mai.mp3", "transcript": "Hello! I am Mai."}, "skill": "listening", "hint": "Tên bạn ở cuối câu.", "data": {"options": [{"id": "o0", "text": "Nam"}, {"id": "o1", "text": "Mai"}, {"id": "o2", "text": "Ben"}]}, "answer": {"optionId": "o1"}},
    {"id": "g1-eng-listen-hello-005", "type": "choice", "prompt": {"text": "Nghe rồi chọn tên bạn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-i-am-ben.mp3", "transcript": "Hello! I am Ben."}, "skill": "listening", "hint": "Tên bạn ở cuối câu.", "data": {"options": [{"id": "o0", "text": "Ben"}, {"id": "o1", "text": "Mai"}, {"id": "o2", "text": "Nam"}]}, "answer": {"optionId": "o0"}}
  ]
}
```

### Nghe: đồ dùng và chữ cái · `content/grade-1/english/school/listen-school.json`

```json
{
  "id": "g1-eng-listen-school",
  "title": "Nghe: đồ dùng và chữ cái",
  "objective": "Nghe tên đồ dùng, chỉ dẫn và tên chữ cái",
  "example": {"text": "Nghe “book” thì chọn quyển sách."},
  "exercises": [
    {"id": "g1-eng-listen-school-001", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-book.mp3", "transcript": "Book. Book."}, "skill": "listening", "hint": "Đồ này có nhiều trang.", "data": {"options": [{"id": "o0", "image": "img/bag.svg", "alt": "Cặp sách"}, {"id": "o1", "image": "img/book.svg", "alt": "Quyển sách"}, {"id": "o2", "image": "img/pencil.svg", "alt": "Bút chì"}]}, "answer": {"optionId": "o1"}},
    {"id": "g1-eng-listen-school-002", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-pencil.mp3", "transcript": "Pencil. Pencil."}, "skill": "listening", "hint": "Đồ này dùng để viết, vẽ.", "data": {"options": [{"id": "o0", "image": "img/pencil.svg", "alt": "Bút chì"}, {"id": "o1", "image": "img/book.svg", "alt": "Quyển sách"}, {"id": "o2", "image": "img/bag.svg", "alt": "Cặp sách"}]}, "answer": {"optionId": "o0"}},
    {"id": "g1-eng-listen-school-003", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-bag.mp3", "transcript": "Bag. Bag."}, "skill": "listening", "hint": "Đồ này đựng sách vở.", "data": {"options": [{"id": "o0", "image": "img/book.svg", "alt": "Quyển sách"}, {"id": "o1", "image": "img/pencil.svg", "alt": "Bút chì"}, {"id": "o2", "image": "img/bag.svg", "alt": "Cặp sách"}]}, "answer": {"optionId": "o2"}},
    {"id": "g1-eng-listen-school-004", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-open-your-book.mp3", "transcript": "Open your book."}, "skill": "listening", "hint": "“Book” là quyển sách.", "data": {"options": [{"id": "o0", "text": "Gấp sách lại"}, {"id": "o1", "text": "Mở sách ra"}, {"id": "o2", "text": "Đứng lên"}]}, "answer": {"optionId": "o1"}},
    {"id": "g1-eng-listen-school-005", "type": "choice", "prompt": {"text": "Nghe tên chữ rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-letter-b.mp3", "transcript": "B. B."}, "skill": "listening", "hint": "Chữ này đứng đầu từ book.", "data": {"options": [{"id": "o0", "text": "d"}, {"id": "o1", "text": "p"}, {"id": "o2", "text": "b"}]}, "answer": {"optionId": "o2"}}
  ]
}
```

### Nghe: người thân · `content/grade-1/english/family/listen-family.json`

```json
{
  "id": "g1-eng-listen-family",
  "title": "Nghe: người thân",
  "objective": "Nghe từ chỉ người thân",
  "example": {"text": "Nghe “mum” thì chọn Mẹ."},
  "exercises": [
    {"id": "g1-eng-listen-family-001", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-mum.mp3", "transcript": "Mum. Mum."}, "skill": "listening", "hint": "Người này là phụ nữ, sinh ra con.", "data": {"options": [{"id": "o0", "text": "Bố"}, {"id": "o1", "text": "Mẹ"}, {"id": "o2", "text": "Bà"}]}, "answer": {"optionId": "o1"}},
    {"id": "g1-eng-listen-family-002", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-dad.mp3", "transcript": "Dad. Dad."}, "skill": "listening", "hint": "Người này là đàn ông, là chồng của mum.", "data": {"options": [{"id": "o0", "text": "Bố"}, {"id": "o1", "text": "Mẹ"}, {"id": "o2", "text": "Ông"}]}, "answer": {"optionId": "o0"}},
    {"id": "g1-eng-listen-family-003", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-grandma.mp3", "transcript": "Grandma. Grandma."}, "skill": "listening", "hint": "“Grand” chỉ ông hoặc bà.", "data": {"options": [{"id": "o0", "text": "Mẹ"}, {"id": "o1", "text": "Em bé"}, {"id": "o2", "text": "Bà"}]}, "answer": {"optionId": "o2"}},
    {"id": "g1-eng-listen-family-004", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-grandpa.mp3", "transcript": "Grandpa. Grandpa."}, "skill": "listening", "hint": "“Grandpa” là đàn ông lớn tuổi.", "data": {"options": [{"id": "o0", "text": "Bố"}, {"id": "o1", "text": "Ông"}, {"id": "o2", "text": "Bà"}]}, "answer": {"optionId": "o1"}},
    {"id": "g1-eng-listen-family-005", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-baby.mp3", "transcript": "Baby. Baby."}, "skill": "listening", "hint": "Người này còn rất nhỏ.", "data": {"options": [{"id": "o0", "text": "Em bé"}, {"id": "o1", "text": "Chị gái"}, {"id": "o2", "text": "Mẹ"}]}, "answer": {"optionId": "o0"}}
  ]
}
```

### Nghe: số và con vật · `content/grade-1/english/world/listen-world.json`

```json
{
  "id": "g1-eng-listen-world",
  "title": "Nghe: số và con vật",
  "objective": "Nghe số đến 5, tên con vật và chép chữ cái đầu",
  "example": {"text": "Nghe “three” thì chọn nhóm 3 quả bóng."},
  "exercises": [
    {"id": "g1-eng-listen-world-001", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-three.mp3", "transcript": "Three. Three."}, "skill": "listening", "hint": "Con đếm: one, two, three.", "data": {"options": [{"id": "o0", "image": "img/balls-2.svg", "alt": "Nhóm thứ nhất"}, {"id": "o1", "image": "img/balls-3.svg", "alt": "Nhóm thứ hai"}, {"id": "o2", "image": "img/balls-4.svg", "alt": "Nhóm thứ ba"}]}, "answer": {"optionId": "o1"}},
    {"id": "g1-eng-listen-world-002", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-five.mp3", "transcript": "Five. Five."}, "skill": "listening", "hint": "Con đếm: one, two, three, four, five.", "data": {"options": [{"id": "o0", "image": "img/balls-5.svg", "alt": "Nhóm thứ nhất"}, {"id": "o1", "image": "img/balls-3.svg", "alt": "Nhóm thứ hai"}, {"id": "o2", "image": "img/balls-4.svg", "alt": "Nhóm thứ ba"}]}, "answer": {"optionId": "o0"}},
    {"id": "g1-eng-listen-world-003", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-cat.mp3", "transcript": "Cat. Cat."}, "skill": "listening", "hint": "Con vật này kêu meo meo.", "data": {"options": [{"id": "o0", "image": "img/dog.svg", "alt": "Con chó"}, {"id": "o1", "image": "img/bird.svg", "alt": "Con chim"}, {"id": "o2", "image": "img/cat.svg", "alt": "Con mèo"}]}, "answer": {"optionId": "o2"}},
    {"id": "g1-eng-listen-world-004", "type": "choice", "prompt": {"text": "Nghe rồi chọn.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-fish.mp3", "transcript": "Fish. Fish."}, "skill": "listening", "hint": "Con vật này sống dưới nước.", "data": {"options": [{"id": "o0", "image": "img/cat.svg", "alt": "Con mèo"}, {"id": "o1", "image": "img/fish.svg", "alt": "Con cá"}, {"id": "o2", "image": "img/dog.svg", "alt": "Con chó"}]}, "answer": {"optionId": "o1"}},
    {"id": "g1-eng-listen-world-005", "type": "fill-blank", "prompt": {"text": "Nghe rồi chọn chữ còn thiếu.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/en-dog.mp3", "transcript": "Dog. Dog."}, "skill": "spelling", "hint": "Nghe âm đầu tiên.", "data": {"input": "tiles", "tiles": ["b", "d", "c"], "steps": [{"id": "s0", "template": "{blank}og"}]}, "answer": {"blanks": {"s0": ["d"]}, "caseSensitive": false}}
  ]
}
```

### Nghe – viết câu ngắn · `content/grade-3/vietnamese/writing/dictation.json`

```json
{
  "id": "g3-viet-dictation",
  "title": "Nghe – viết câu ngắn",
  "objective": "Nghe và viết đúng từ, viết hoa tên riêng",
  "example": {"text": "Nghe cả câu rồi mới gõ."},
  "exercises": [
    {"id": "g3-viet-dictation-001", "type": "fill-blank", "prompt": {"text": "Nghe câu rồi gõ phần còn thiếu.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-nv3-ha.mp3", "transcript": "Chiều nay, Hà đọc sách."}, "skill": "spelling", "hint": "Tên người viết hoa chữ đầu.", "data": {"input": "text", "steps": [{"id": "s0", "template": "Chiều nay, {blank} đọc sách."}]}, "answer": {"blanks": {"s0": ["Hà"]}, "caseSensitive": true}},
    {"id": "g3-viet-dictation-002", "type": "fill-blank", "prompt": {"text": "Nghe câu rồi gõ phần còn thiếu.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-nv3-trau.mp3", "transcript": "Con trâu đang gặm cỏ."}, "skill": "spelling", "hint": "Con vật to, hay cày ruộng. Chú ý ch hay tr.", "data": {"input": "text", "steps": [{"id": "s0", "template": "Con {blank} đang gặm cỏ."}]}, "answer": {"blanks": {"s0": ["trâu"]}, "caseSensitive": false}},
    {"id": "g3-viet-dictation-003", "type": "fill-blank", "prompt": {"text": "Nghe câu rồi gõ phần còn thiếu.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-nv3-song.mp3", "transcript": "Dòng sông chảy qua làng."}, "skill": "spelling", "hint": "Chú ý s hay x.", "data": {"input": "text", "steps": [{"id": "s0", "template": "Dòng {blank} chảy qua làng."}]}, "answer": {"blanks": {"s0": ["sông"]}, "caseSensitive": false}},
    {"id": "g3-viet-dictation-004", "type": "fill-blank", "prompt": {"text": "Nghe câu rồi gõ phần còn thiếu.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-nv3-ro.mp3", "transcript": "Mẹ mua một cái rổ mới."}, "skill": "spelling", "hint": "Chú ý d, gi hay r, và dấu thanh.", "data": {"input": "text", "steps": [{"id": "s0", "template": "Mẹ mua một cái {blank} mới."}]}, "answer": {"blanks": {"s0": ["rổ"]}, "caseSensitive": false}},
    {"id": "g3-viet-dictation-005", "type": "fill-blank", "prompt": {"text": "Nghe câu rồi gõ phần còn thiếu.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-nv3-cham-chi.mp3", "transcript": "Bạn Nam rất chăm chỉ."}, "skill": "spelling", "hint": "Hai tiếng, đều bắt đầu bằng ch.", "data": {"input": "text", "steps": [{"id": "s0", "template": "Bạn Nam rất {blank}."}]}, "answer": {"blanks": {"s0": ["chăm chỉ"]}, "caseSensitive": false}}
  ]
}
```

### Nghe kể: một chiều ở thư viện · `content/grade-3/vietnamese/speaking/listen-library.json`

```json
{
  "id": "g3-viet-listen-library",
  "title": "Nghe kể: một chiều ở thư viện",
  "objective": "Nghe đoạn kể, nhận biết nội dung và kể lại",
  "example": {"text": "Nghe ai làm gì, ở đâu, việc nào trước."},
  "exercises": [
    {"id": "g3-viet-listen-library-001", "type": "choice", "prompt": {"text": "Lớp của Minh đến thư viện vào lúc nào?", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-ke-thu-vien.mp3", "transcript": "Chiều thứ Sáu, lớp của Minh đến thư viện. Đầu tiên, Minh tìm một cuốn truyện về loài chim. Sau đó, bạn ngồi đọc ở chiếc bàn cạnh cửa sổ. Trước khi về, Minh đặt cuốn truyện lại đúng chỗ trên giá."}, "skill": "listening", "hint": "Con nghe câu đầu tiên.", "data": {"options": [{"id": "o0", "text": "Sáng thứ Hai"}, {"id": "o1", "text": "Chiều thứ Sáu"}, {"id": "o2", "text": "Chiều thứ Ba"}]}, "answer": {"optionId": "o1"}},
    {"id": "g3-viet-listen-library-002", "type": "choice", "prompt": {"text": "Minh tìm cuốn truyện về gì?", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-ke-thu-vien.mp3", "transcript": "Chiều thứ Sáu, lớp của Minh đến thư viện. Đầu tiên, Minh tìm một cuốn truyện về loài chim. Sau đó, bạn ngồi đọc ở chiếc bàn cạnh cửa sổ. Trước khi về, Minh đặt cuốn truyện lại đúng chỗ trên giá."}, "skill": "listening", "hint": "Đó là con vật biết bay.", "data": {"options": [{"id": "o0", "text": "Loài chim"}, {"id": "o1", "text": "Loài cá"}, {"id": "o2", "text": "Cây cối"}]}, "answer": {"optionId": "o0"}},
    {"id": "g3-viet-listen-library-003", "type": "choice", "prompt": {"text": "Minh ngồi đọc ở đâu?", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-ke-thu-vien.mp3", "transcript": "Chiều thứ Sáu, lớp của Minh đến thư viện. Đầu tiên, Minh tìm một cuốn truyện về loài chim. Sau đó, bạn ngồi đọc ở chiếc bàn cạnh cửa sổ. Trước khi về, Minh đặt cuốn truyện lại đúng chỗ trên giá."}, "skill": "listening", "hint": "Con nghe câu có chữ “Sau đó”.", "data": {"options": [{"id": "o0", "text": "Ngoài sân"}, {"id": "o1", "text": "Cạnh cửa ra vào"}, {"id": "o2", "text": "Cạnh cửa sổ"}]}, "answer": {"optionId": "o2"}},
    {"id": "g3-viet-listen-library-004", "type": "order", "prompt": {"text": "Xếp ba sự việc theo đoạn kể.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-ke-thu-vien.mp3", "transcript": "Chiều thứ Sáu, lớp của Minh đến thư viện. Đầu tiên, Minh tìm một cuốn truyện về loài chim. Sau đó, bạn ngồi đọc ở chiếc bàn cạnh cửa sổ. Trước khi về, Minh đặt cuốn truyện lại đúng chỗ trên giá."}, "skill": "listening", "hint": "Phải tìm được truyện rồi mới đọc.", "data": {"items": [{"id": "i0", "text": "Minh đọc truyện"}, {"id": "i1", "text": "Minh cất truyện lên giá"}, {"id": "i2", "text": "Minh tìm truyện"}]}, "answer": {"orders": [["i2", "i0", "i1"]]}},
    {"id": "g3-viet-listen-library-005", "type": "self-practice", "prompt": {"text": "Nghe lại rồi kể cho người thân nghe.", "lang": "vi"}, "stimulus": {"kind": "audio", "src": "audio/vi-ke-thu-vien.mp3", "transcript": "Chiều thứ Sáu, lớp của Minh đến thư viện. Đầu tiên, Minh tìm một cuốn truyện về loài chim. Sau đó, bạn ngồi đọc ở chiếc bàn cạnh cửa sổ. Trước khi về, Minh đặt cuốn truyện lại đúng chỗ trên giá."}, "skill": "listening", "data": {"checklist": ["Con kể đủ ba sự việc", "Con kể đúng thứ tự", "Con nói rõ ràng"]}}
  ]
}
```

### Listen: about friends · `content/grade-3/english/friends/listen-friends.json`

```json
{
  "id": "g3-eng-listen-friends",
  "title": "Listen: about friends",
  "objective": "Nghe hỏi đáp về tên, tuổi, sở thích",
  "example": {"text": "Listen for the name, the age or the hobby."},
  "exercises": [
    {"id": "g3-eng-listen-friends-001", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-how-old-eight.mp3", "transcript": "How old are you? I’m eight."}, "skill": "listening", "hint": "Listen to the number after “I’m”.", "data": {"options": [{"id": "o0", "text": "7"}, {"id": "o1", "text": "8"}, {"id": "o2", "text": "9"}]}, "answer": {"optionId": "o1"}},
    {"id": "g3-eng-listen-friends-002", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-how-old-nine.mp3", "transcript": "How old are you? I’m nine."}, "skill": "listening", "hint": "Listen to the number after “I’m”.", "data": {"options": [{"id": "o0", "text": "9"}, {"id": "o1", "text": "5"}, {"id": "o2", "text": "8"}]}, "answer": {"optionId": "o0"}},
    {"id": "g3-eng-listen-friends-003", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-name-lucy.mp3", "transcript": "What’s your name? My name is Lucy."}, "skill": "listening", "hint": "Listen after “My name is”.", "data": {"options": [{"id": "o0", "text": "Mai"}, {"id": "o1", "text": "Ben"}, {"id": "o2", "text": "Lucy"}]}, "answer": {"optionId": "o2"}},
    {"id": "g3-eng-listen-friends-004", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-like-football.mp3", "transcript": "What do you like? I like football."}, "skill": "listening", "hint": "Listen after “I like”.", "data": {"options": [{"id": "o0", "text": "Vẽ"}, {"id": "o1", "text": "Bóng đá"}, {"id": "o2", "text": "Đọc sách"}]}, "answer": {"optionId": "o1"}},
    {"id": "g3-eng-listen-friends-005", "type": "choice", "prompt": {"text": "Listen and choose the answer.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-how-are-you.mp3", "transcript": "How are you?"}, "skill": "listening", "hint": "“How are you?” asks if you are well.", "data": {"options": [{"id": "o0", "text": "I’m fine, thank you."}, {"id": "o1", "text": "I’m eight."}, {"id": "o2", "text": "My name is Ben."}]}, "answer": {"optionId": "o0"}}
  ]
}
```

### Listen: in class · `content/grade-3/english/school/listen-classroom.json`

```json
{
  "id": "g3-eng-listen-classroom",
  "title": "Listen: in class",
  "objective": "Nghe chỉ dẫn và câu về đồ dùng, phòng học",
  "example": {"text": "Listen, then think about what to do."},
  "exercises": [
    {"id": "g3-eng-listen-classroom-001", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-stand-up.mp3", "transcript": "Stand up, please."}, "skill": "listening", "hint": "“Up” là hướng lên.", "data": {"options": [{"id": "o0", "text": "Đứng lên"}, {"id": "o1", "text": "Ngồi xuống"}, {"id": "o2", "text": "Mở sách"}]}, "answer": {"optionId": "o0"}},
    {"id": "g3-eng-listen-classroom-002", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-sit-down.mp3", "transcript": "Sit down, please."}, "skill": "listening", "hint": "“Down” là hướng xuống.", "data": {"options": [{"id": "o0", "text": "Im lặng"}, {"id": "o1", "text": "Đứng lên"}, {"id": "o2", "text": "Ngồi xuống"}]}, "answer": {"optionId": "o2"}},
    {"id": "g3-eng-listen-classroom-003", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-close-your-book.mp3", "transcript": "Close your book, please."}, "skill": "listening", "hint": "“Close” ngược với “open”.", "data": {"options": [{"id": "o0", "text": "Mở sách ra"}, {"id": "o1", "text": "Gấp sách lại"}, {"id": "o2", "text": "Đưa sách cho bạn"}]}, "answer": {"optionId": "o1"}},
    {"id": "g3-eng-listen-classroom-004", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-these-are-pencils.mp3", "transcript": "These are my pencils."}, "skill": "listening", "hint": "Listen to the last word.", "data": {"options": [{"id": "o0", "image": "img/book.svg", "alt": "Quyển sách"}, {"id": "o1", "image": "img/pencil.svg", "alt": "Bút chì"}, {"id": "o2", "image": "img/bag.svg", "alt": "Cặp sách"}]}, "answer": {"optionId": "o1"}},
    {"id": "g3-eng-listen-classroom-005", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-go-to-library.mp3", "transcript": "Let’s go to the library."}, "skill": "listening", "hint": "We read books there.", "data": {"options": [{"id": "o0", "text": "Sân chơi"}, {"id": "o1", "text": "Lớp học"}, {"id": "o2", "text": "Thư viện"}]}, "answer": {"optionId": "o2"}}
  ]
}
```

### Listen: family and home · `content/grade-3/english/family/listen-home.json`

```json
{
  "id": "g3-eng-listen-home",
  "title": "Listen: family and home",
  "objective": "Nghe về người thân, phòng và vị trí đồ vật",
  "example": {"text": "Listen for who, where and what."},
  "exercises": [
    {"id": "g3-eng-listen-home-001", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-cat-kitchen.mp3", "transcript": "The cat is in the kitchen."}, "skill": "listening", "hint": "We cook there.", "data": {"options": [{"id": "o0", "text": "Phòng ngủ"}, {"id": "o1", "text": "Nhà bếp"}, {"id": "o2", "text": "Phòng tắm"}]}, "answer": {"optionId": "o1"}},
    {"id": "g3-eng-listen-home-002", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-ball-under-table.mp3", "transcript": "The ball is under the table."}, "skill": "listening", "hint": "“Under” is below something.", "data": {"options": [{"id": "o0", "image": "img/pos-under.svg", "alt": "Hình thứ nhất"}, {"id": "o1", "image": "img/pos-above.svg", "alt": "Hình thứ hai"}, {"id": "o2", "image": "img/pos-left.svg", "alt": "Hình thứ ba"}]}, "answer": {"optionId": "o0"}},
    {"id": "g3-eng-listen-home-003", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-dad-doctor.mp3", "transcript": "My dad is a doctor."}, "skill": "listening", "hint": "This person helps sick people.", "data": {"options": [{"id": "o0", "text": "Giáo viên"}, {"id": "o1", "text": "Nông dân"}, {"id": "o2", "text": "Bác sĩ"}]}, "answer": {"optionId": "o2"}},
    {"id": "g3-eng-listen-home-004", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-mum-teacher.mp3", "transcript": "My mum is a teacher."}, "skill": "listening", "hint": "This person works at a school.", "data": {"options": [{"id": "o0", "text": "Giáo viên"}, {"id": "o1", "text": "Bác sĩ"}, {"id": "o2", "text": "Nông dân"}]}, "answer": {"optionId": "o0"}},
    {"id": "g3-eng-listen-home-005", "type": "fill-blank", "prompt": {"text": "Listen and complete.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-brother-ben.mp3", "transcript": "I have one brother. His name is Ben."}, "skill": "listening", "hint": "A name starts with a capital letter.", "data": {"input": "text", "steps": [{"id": "s0", "template": "His name is {blank}."}]}, "answer": {"blanks": {"s0": ["Ben"]}, "caseSensitive": false}}
  ]
}
```

### Listen: pets and toys · `content/grade-3/english/world/listen-toys.json`

```json
{
  "id": "g3-eng-listen-toys",
  "title": "Listen: pets and toys",
  "objective": "Nghe câu về số lượng, màu sắc, thú cưng và đồ chơi",
  "example": {"text": "Listen for the number, the colour and the thing."},
  "exercises": [
    {"id": "g3-eng-listen-toys-001", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-two-balls.mp3", "transcript": "There are two balls."}, "skill": "listening", "hint": "Count: one, two.", "data": {"options": [{"id": "o0", "image": "img/balls-3.svg", "alt": "Nhóm thứ nhất"}, {"id": "o1", "image": "img/balls-1.svg", "alt": "Nhóm thứ hai"}, {"id": "o2", "image": "img/balls-2.svg", "alt": "Nhóm thứ ba"}]}, "answer": {"optionId": "o2"}},
    {"id": "g3-eng-listen-toys-002", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-its-a-kite.mp3", "transcript": "It’s a kite."}, "skill": "listening", "hint": "This toy flies in the sky.", "data": {"options": [{"id": "o0", "image": "img/kite.svg", "alt": "Cái diều"}, {"id": "o1", "image": "img/ball.svg", "alt": "Quả bóng"}, {"id": "o2", "image": "img/car.svg", "alt": "Ô tô"}]}, "answer": {"optionId": "o0"}},
    {"id": "g3-eng-listen-toys-003", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-red-car.mp3", "transcript": "I have a red car."}, "skill": "listening", "hint": "Listen to the word before “car”.", "data": {"options": [{"id": "o0", "text": "Green"}, {"id": "o1", "text": "Red"}, {"id": "o2", "text": "Blue"}]}, "answer": {"optionId": "o1"}},
    {"id": "g3-eng-listen-toys-004", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-bird-pet.mp3", "transcript": "My pet is a bird."}, "skill": "listening", "hint": "This pet can fly.", "data": {"options": [{"id": "o0", "image": "img/dog.svg", "alt": "Con chó"}, {"id": "o1", "image": "img/cat.svg", "alt": "Con mèo"}, {"id": "o2", "image": "img/bird.svg", "alt": "Con chim"}]}, "answer": {"optionId": "o2"}},
    {"id": "g3-eng-listen-toys-005", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-four-balls.mp3", "transcript": "I can see four balls."}, "skill": "listening", "hint": "Count: one, two, three, four.", "data": {"options": [{"id": "o0", "image": "img/balls-4.svg", "alt": "Nhóm thứ nhất"}, {"id": "o1", "image": "img/balls-5.svg", "alt": "Nhóm thứ hai"}, {"id": "o2", "image": "img/balls-2.svg", "alt": "Nhóm thứ ba"}]}, "answer": {"optionId": "o0"}}
  ]
}
```

### Listen: words we know · `content/grade-3/english/review/listen-words.json`

```json
{
  "id": "g3-eng-listen-words",
  "title": "Listen: words we know",
  "objective": "Nghe từ quen thuộc và nhận ra chữ cái đầu",
  "example": {"text": "Listen to the word, then choose the picture."},
  "exercises": [
    {"id": "g3-eng-listen-words-001", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-book.mp3", "transcript": "Book. Book."}, "skill": "listening", "hint": "We read it.", "data": {"options": [{"id": "o0", "image": "img/book.svg", "alt": "Quyển sách"}, {"id": "o1", "image": "img/bag.svg", "alt": "Cặp sách"}, {"id": "o2", "image": "img/pencil.svg", "alt": "Bút chì"}]}, "answer": {"optionId": "o0"}},
    {"id": "g3-eng-listen-words-002", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-sun.mp3", "transcript": "Sun. Sun."}, "skill": "listening", "hint": "It is in the sky.", "data": {"options": [{"id": "o0", "image": "img/tree.svg", "alt": "Cái cây"}, {"id": "o1", "image": "img/flower.svg", "alt": "Bông hoa"}, {"id": "o2", "image": "img/sun.svg", "alt": "Mặt trời"}]}, "answer": {"optionId": "o2"}},
    {"id": "g3-eng-listen-words-003", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-tree.mp3", "transcript": "Tree. Tree."}, "skill": "listening", "hint": "It has leaves and is very tall.", "data": {"options": [{"id": "o0", "image": "img/house.svg", "alt": "Ngôi nhà"}, {"id": "o1", "image": "img/tree.svg", "alt": "Cái cây"}, {"id": "o2", "image": "img/flower.svg", "alt": "Bông hoa"}]}, "answer": {"optionId": "o1"}},
    {"id": "g3-eng-listen-words-004", "type": "choice", "prompt": {"text": "Listen and choose.", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-house.mp3", "transcript": "House. House."}, "skill": "listening", "hint": "People live in it.", "data": {"options": [{"id": "o0", "image": "img/car.svg", "alt": "Ô tô"}, {"id": "o1", "image": "img/house.svg", "alt": "Ngôi nhà"}, {"id": "o2", "image": "img/tree.svg", "alt": "Cái cây"}]}, "answer": {"optionId": "o1"}},
    {"id": "g3-eng-listen-words-005", "type": "choice", "prompt": {"text": "Listen. What letter does it begin with?", "lang": "en"}, "stimulus": {"kind": "audio", "src": "audio/en-flower.mp3", "transcript": "Flower. Flower."}, "skill": "listening", "hint": "Listen to the first sound.", "data": {"options": [{"id": "o0", "text": "f"}, {"id": "o1", "text": "p"}, {"id": "o2", "text": "h"}]}, "answer": {"optionId": "o0"}}
  ]
}
```

## 4. Thêm mẫu đánh vần cho câu đã có

Trong `content/grade-1/vietnamese/reading/rhymes.json`, mỗi câu dưới đây thêm `"audio"` vào trong `prompt` và thêm `"skill": "phonics"` ngang hàng với `type`.

| Câu | `prompt.audio` |
|---|---|
| `g1-viet-rhymes-001` | `audio/vi-ghep-ban.mp3` |
| `g1-viet-rhymes-002` | `audio/vi-ghep-me-nang.mp3` |
| `g1-viet-rhymes-003` | `audio/vi-ghep-ca.mp3` |

## 5. Những chỗ còn hạn chế

| Hạn chế | Ảnh hưởng | Hướng xử lý (chưa làm) |
|---|---|---|
| Khi âm thanh lỗi, `transcript` hiện ra. | Ở bài nghe – viết, nghe từ và nghe âm, lời này chính là đáp án. | Sửa giao diện để chỉ hiện nút “Bỏ qua câu này” cho các câu đó. |
| `transcript` luôn gắn `lang="en"` trong `Stimulus.tsx`. | Trình đọc màn hình đọc sai lời tiếng Việt khi âm thanh lỗi. | Lấy ngôn ngữ theo nội dung. |
| Thẻ lựa chọn và thẻ nối chưa phát được âm thanh. | Chưa làm được “chọn thẻ audio” (Hello) và “nối audio mum với hình mẹ”; bài đề xuất dùng thẻ chữ. | Thêm `audio` cho thẻ trong schema. |
| Chưa có tranh người thân, hành động (mở sách, đứng lên). | Các câu đó dùng thẻ chữ tiếng Việt, bé lớp 1 cần người lớn đọc giúp hoặc giọng máy. | Vẽ thêm SVG rồi đổi thẻ. |
| Nghe – viết lớp 3 dùng ô gõ chữ. | Máy của bé phải có bàn phím tiếng Việt (Telex hoặc VNI). | Nếu không tiện, đổi sang `"input": "tiles"`. |
| Ngữ liệu do máy soạn, chưa được duyệt. | Có thể còn chỗ chưa hợp trình độ. | Người lớn hoặc giáo viên đọc trước khi thu. |
