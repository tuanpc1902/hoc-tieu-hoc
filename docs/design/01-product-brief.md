# Product brief — Website học tập tiểu học

**Bản nháp đợt 1 · Chờ duyệt phạm vi**

## Mục tiêu

Giúp học sinh lớp 1 và lớp 3 tự chọn một bài, hiểu yêu cầu, luyện tập theo nhịp của mình và biết bước tiếp theo. Phụ huynh có thể xem con đã học gì, bài nào nên ôn và đặt thời gian học trên thiết bị dùng chung. Nội dung tập trung vào Toán, Tiếng Việt và Tiếng Anh theo [bản đồ chương trình](02-curriculum-map.md).

## Người dùng và persona

Các persona và lời thoại dưới đây là giả định thiết kế. Ba tình huống cần kiểm chứng là khả năng học độc lập ở lớp 1, khả năng tự sửa bài ở lớp 3 và cách phụ huynh diễn giải tiến độ.

### Minh · Học sinh lớp 1

- **Hoàn cảnh và hành vi.** Dùng máy tính bảng chung, nhận ra biểu tượng và tranh nhưng vẫn đánh vần khi gặp câu dài. Thường bấm lại nút loa để nghe chỉ dẫn.
- **Mục tiêu và động lực.** Tự làm một bài ngắn và thấy linh vật ghi nhận khi hoàn thành.
- **Trở ngại.** Nút nhỏ dễ bấm nhầm. Nhiều câu hỏi cùng lúc khiến Minh khó biết phải bắt đầu ở đâu.
- **Lời thoại giả định.** “Con muốn nghe xem phải làm gì.”
- **Hàm ý thiết kế.** Một nhiệm vụ mỗi màn hình, nút có hình và nhãn ngắn, lời hướng dẫn nghe lại được, phản hồi bằng lời và hình.

### An · Học sinh lớp 3

- **Hoàn cảnh và hành vi.** Dùng điện thoại hoặc máy tính gia đình. Đọc được đề dài hơn, thường quay lại đoạn văn hoặc dữ kiện trước khi sửa đáp án.
- **Mục tiêu và động lực.** Tự hiểu vì sao mình sai và nhìn thấy bài đã làm xong.
- **Trở ngại.** Khi bài toán hai bước chỉ báo sai chung, An khó nhận ra bước cần sửa.
- **Lời thoại giả định.** “Cho con gợi ý bước này để con thử lại.”
- **Hàm ý thiết kế.** Giữ đề trong tầm xem khi làm bài. Gợi ý theo bước và lưu điểm dừng để học tiếp.

### Chị Hương · Phụ huynh

- **Hoàn cảnh và hành vi.** Dùng điện thoại để thiết lập hồ sơ, xem báo cáo trong vài phút. Các con có thể dùng chung một thiết bị.
- **Mục tiêu và động lực.** Biết mỗi con đã học gì, còn vướng ở đâu và dễ thống nhất thời lượng mỗi ngày.
- **Trở ngại.** Báo cáo chỉ có tổng điểm khó giúp chọn bài ôn. Chuyển nhầm hồ sơ làm kết quả khó tin.
- **Lời thoại giả định.** “Tối nay con nên ôn bài nào?”
- **Hàm ý thiết kế.** Báo cáo có hồ sơ và mốc thời gian rõ. Hiển thị bài hoàn thành và phần cần luyện, bảo vệ phần báo cáo và cài đặt bằng PIN theo mặc định đề xuất.

## Đồng cảm và nhu cầu theo tình huống

| Persona | Nói | Nghĩ | Làm | Cảm thấy |
|---|---|---|---|---|
| Minh | “Con bấm đâu?” | Hình chiếc loa có thể đọc đề cho mình | Chạm hình, nghe và thử lại | Tự tin khi biết thao tác tiếp theo |
| An | “Chỗ nào con cần thử lại?” | Một gợi ý có thể giúp tìm ra bước bị nhầm | Đọc lại đề và sửa đáp án | Nản khi phải làm lại cả bài |
| Chị Hương | “Con đã học được gì?” | Xem nhanh phần cần ôn trước khi đặt buổi học | Chọn hồ sơ rồi xem theo môn | Yên tâm khi hiểu dữ liệu của từng con |

- **Minh.** Khi gặp một đề chưa đọc được, em muốn nghe chỉ dẫn và nhìn ví dụ để tự chọn câu trả lời.
- **An.** Khi trả lời sai, em muốn biết nên kiểm tra bước nào để tự làm lại và tiếp tục.
- **Chị Hương.** Khi xem lại buổi học, chị muốn biết bài nào đã xong và phần nào nên ôn để chọn thời lượng và nội dung phù hợp.

## Hành trình dự kiến

| Giai đoạn | Hành động và điểm tiếp xúc | Suy nghĩ, cảm xúc và trở ngại | Cơ hội thiết kế |
|---|---|---|---|
| Biết đến | Phụ huynh mở đường dẫn cùng con | Tò mò về lớp và môn hỗ trợ | Cho thấy đường vào của học sinh và phụ huynh |
| Cân nhắc | Cùng xem lớp, môn và mục đích | Ngại bài quá khó hoặc yêu cầu nhiều thông tin | Cho biết Tiếng Anh lớp 1 là phần làm quen tự chọn |
| Thiết lập | Phụ huynh tạo hồ sơ và thiết lập quyền vào khu vực phụ huynh | Muốn ít thao tác trên thiết bị dùng chung | **Chỉ cần biệt danh, lớp và hình đại diện có sẵn** |
| Học lần đầu | Trẻ chọn hồ sơ, môn, bài và trả lời | Có thể lúng túng ở chỉ dẫn đầu tiên hoặc khi sai | **Nút nghe hướng dẫn dễ tìm và gợi ý ngay tại câu đang làm** |
| Học lại | Trẻ mở bài đang dở, phụ huynh xem báo cáo | Trẻ muốn tiếp tục ngay, người lớn cần hiểu con đang vướng gì | **Lưu điểm dừng theo hồ sơ và chỉ ra bài nên ôn** |
| Giới thiệu | Phụ huynh có thể tự giới thiệu website | Cần giữ riêng thông tin và kết quả của con | Đường dẫn công khai chỉ mở trang vào chung |

## Phạm vi MVP

| Phần | Phạm vi |
|---|---|
| Hồ sơ | Phụ huynh thiết lập hồ sơ lớp 1 hoặc 3. Trẻ nhận diện và chọn hồ sơ trên thiết bị dùng chung. |
| Học và luyện | Chọn môn, xem bản đồ bài học, xem ví dụ, làm bài theo khuôn dùng chung, nhận gợi ý và làm lại. Cho phép tạm dừng, lưu tiến độ và ôn lại. |
| Báo cáo và thời gian | Phụ huynh xem theo hồ sơ và theo môn, gồm bài hoàn thành, thời gian học và phần nên luyện lại. Đặt số phút tối đa mỗi ngày, lưu tiến độ và tạm dừng sau câu hiện tại. |
| Phần thưởng | Sao ghi nhận hoàn thành, huy hiệu theo mốc, linh vật đồng hành, chuỗi ngày học ở vị trí phụ. Phần thưởng đã nhận được giữ khi nghỉ học. Không có bảng xếp hạng, điểm thưởng theo tốc độ hoặc lời nhắc gây áp lực. |
| Thiết bị | Ưu tiên cảm ứng trên máy tính bảng và điện thoại. Máy tính dùng được với chuột, bàn phím và trình đọc màn hình. |
| Nội dung | Bao phủ các mạch chính như bản đồ đề xuất. Thứ tự và số lượng bài sản xuất được duyệt riêng. |

**Để sau.** Lớp 2, 4, 5. Vai trò giáo viên, giao bài và báo cáo theo lớp. Hỗ trợ tải trọn gói để học ngoại tuyến là quyết định cho giai đoạn kiến trúc.

## Yêu cầu trải nghiệm và an toàn

- Giao diện vui tươi, ít nhiễu, kiểu chữ rõ và đầy đủ dấu tiếng Việt. Lớp 1 dùng tranh, câu ngắn và nút nghe chỉ dẫn. Lớp 3 có thể đọc đoạn văn, xem dữ kiện và giải bài nhiều bước.
- Khi sai, giữ nguyên ngữ cảnh, nêu một gợi ý cụ thể và mời thử lại. Ví dụ “Đếm từng quả một nhé”. Cho phép nghỉ và học tiếp, không đặt đồng hồ đếm ngược khi làm bài.
- Mục tiêu WCAG 2.2 AA. Vùng chạm tối thiểu 44 × 44 CSS px là yêu cầu sản phẩm. Chữ thường có tương phản ít nhất 4,5:1, chữ lớn ít nhất 3:1. Nhãn, biểu tượng và văn bản cùng truyền đạt trạng thái. Thao tác kéo có lựa chọn nhấn–chọn đích và dùng được bằng bàn phím. Có focus rõ, hỗ trợ giảm chuyển động và hướng dẫn có bản chữ khi phát âm thanh. Bài kiểm tra nghe có hoạt động tiếp cận phù hợp khi âm thanh không sử dụng được. [WCAG 2.2 của W3C](https://www.w3.org/TR/WCAG22/)
- Không quảng cáo, chat với người lạ hay hồ sơ công khai. Chỉ lưu biệt danh, lớp, hình đại diện có sẵn và dữ liệu cần cho tiến độ. Không yêu cầu trẻ cung cấp họ tên đầy đủ, địa chỉ thật, ảnh cá nhân hoặc bản ghi âm. Khu vực phụ huynh được bảo vệ và khóa lại sau khi rời khu vực, theo phương án đề xuất ở câu hỏi mở.

## Kiểm chứng ở prototype

| Tình huống | Tiêu chí quan sát |
|---|---|
| Lớp 1 bắt đầu bài | Tự mở hồ sơ đúng, tìm nút nghe, hiểu yêu cầu và thử lại sau phản hồi. Ghi lại bước cần người lớn trợ giúp. |
| Lớp 3 làm bài | Xem lại đề, dùng gợi ý để sửa và tiếp tục đến màn hoàn thành. |
| Phụ huynh xem và đặt giờ | Chọn đúng hồ sơ, nói được con đã hoàn thành bài nào và đặt thời lượng. |
| Dùng thiết bị và công cụ hỗ trợ | Kiểm tra các luồng trọng yếu trên điện thoại, máy tính bảng và máy tính bằng cảm ứng, bàn phím và trình đọc màn hình. |

Các phương án mặc định cần duyệt được ghi trong [Câu hỏi mở](09-open-questions.md). [Kiểm kê và nhật ký skill](skill-inventory.md).
