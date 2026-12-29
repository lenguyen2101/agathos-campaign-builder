# /task244: Homepage Hero trong admin (GitLab #244)

**Trạng thái (29/12/2026):** xong bản Current và bản redesign, đã tự kiểm trên trình duyệt. Anh đã xem, đã commit và push lên main. Chờ Josias xem.

## Nguồn
- **Josias, #244:** câu hướng dẫn khó hiểu; slide nằm trong "Carousel order" không có nghĩa là đang hiện trên homepage, vì cả status và schedule đều giữ slide lại. Muốn câu mới: "Drag the rows to change the order of the slides. Some slides may be hidden if their status is not set to ONGOING or if it falls outside the scheduled date range." Hỏi có cần nhiều status vậy không, slide bị giữ thì ẩn hay hiện kèm icon, và viết lại khung "slides held back".
- **Anh (29/12/2026):** *"Josias tạo task, đề bài -> mình giải quyết bằng design, solution của mình, start làm đi chứ hỏi ngược lại cái gì nữa?"*

## Quyết định thiết kế
| # | Quyết định | Vì sao |
|---|---|---|
| D1 | Một danh sách duy nhất, slide nào cũng hiện, lý do nằm ngay trên dòng | Admin không phải ghép danh sách với một khung chữ ở dưới |
| D2 | Mỗi slide có một công tắc (ý muốn của admin) và một dòng kết quả (thực tế hôm nay) | Tách "tôi muốn hiện" khỏi "đang hiện" |
| D3 | Other Slides bỏ 5 status, chỉ còn công tắc và ngày | REVIEW, COMPLETED, ARCHIVED, DRAFT đều cho cùng một kết quả: không hiện |
| D4 | Campaign giữ status | Status đó điều khiển cả campaign, không chỉ slide |
| D5 | Slide lên homepage khi: công tắc bật, campaign ONGOING, hôm nay trong lịch. Hết hạn thì công tắc không tự tắt | Gia hạn ngày là slide hiện lại, không phải nhớ bật thêm lần nữa |
| D6 | Slide đã hết hạn gom vào "Ended slides", gập lại | Thứ tự của chúng không còn ý nghĩa; để lẫn thì danh sách dài dần |
| D7 | Báo mọi lý do cùng lúc, đúng thứ tự: thiếu nội dung, tắt tay, campaign, ngày | Sửa một lý do rồi mới lòi lý do thứ hai là chỗ gây bực |

Đã loại: ẩn hẳn slide bị giữ; giữ khung xám "slides held back"; dùng shown/hidden cho cả campaign.

## Câu hướng dẫn: chỗ khác câu của Josias
- **Josias:** "…Some slides may be hidden if their status is not set to ONGOING or if it falls outside the scheduled date range."
- **Dùng:** "…Some slides may be hidden if **they are switched off, if their campaign is not set to ONGOING, or if today** falls outside the scheduled date range."
- Đổi vì D3: Other Slides không còn status.
- Trên điện thoại không kéo thả được, nên câu mở đầu bằng "Use the arrows" thay cho "Drag the rows".

## Lỗi "status is ONGOING"
Code trong repo không thể ra lý do này: `slideLive()` chỉ báo status khi status khác ONGOING. Lỗi nằm ở code production, em chưa thấy code đó. Bản mới chỉ ghi "campaign is in …" khi status khác ONGOING, và luôn ghi ngày nếu hết hạn.

Dev cần biết thêm: `slideLive()` lấy ngày theo giờ UTC, nên ở Singapore ngày mới bắt đầu lúc 08:00. Khi làm thật phải tính theo giờ Singapore.

## File
- `task244.html`, `assets/task244.js`, `assets/task244.css`: bản Current.
- `assets/task244-data.js`: dữ liệu, luật, chữ. Bản redesign dùng chung.
- `redesign-admin-hero.html`, `assets/redesign-admin-hero.{js,css}`: bản redesign, trên khung `assets/redesign-console.{js,css}`.
- `assets/admin-review.{js,css}`: thanh review, khung điện thoại và luật 390px cho trang admin.
- Dữ liệu mẫu: lấy từ `assets/mock-data.js`, ngày demo cố định 12/11/2026, lưu ở key `agathos.task244.v1`. Không đọc, không ghi key của `hero.html`.
- `hero.html`, `slides.html`, `slide.html`, `store.js`, `shell.js`: không sửa.

## Nhật ký

**29/12/2026.** Dựng xong hai bản.
- **Current** (`/task244`): thanh review có Before (`hero.html`) và After để so. Nút Save và Reset giữ như trang cũ; khi chưa lưu, dòng đếm ghi "After you save, …".
- **Redesign** (`/redesign-admin-hero`): cùng dữ liệu và cùng key lưu, nên lưu ở bản này thì bản kia thấy theo.
- Sắp thứ tự bằng kéo chuột, phím mũi tên trên tay cầm, hoặc hai nút mũi tên trên điện thoại.
- Nút Edit mở trang sửa slide và campaign hiện có, vì hai trang đó chưa có bản redesign. Đổi ngày ở đó chưa chảy về trang này: trang này đọc dữ liệu mẫu riêng.
- **Đã kiểm:** luật 16/16, trang Current 22/22, trang redesign 24/24 (Chrome, 1440 và 390, có bàn phím và kéo chuột thật).
