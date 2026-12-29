# /task243: popup Private Project thân thiện hơn, trên giao diện hiện tại (GitLab #243)

**Trạng thái (29/12/2026):** đã sửa theo góp ý của Josias, cả Current lẫn redesign, anh ra lệnh commit và push lên main. Bản trước đã lên main ngày 22/12/2026.

## Nguồn
- **Task #243** "Revise Private Page Pop-up to be more 'friendly'": popup hiện tại giữ chân người vào nhầm, nhưng quảng cáo đã bắt đầu giới thiệu một số project private, nên team lo popup làm khách từ quảng cáo bỏ đi. Cần sửa hình và chữ cho thân thiện hơn, vẫn giữ ý "chỉ người quen với cause mới cho".
- **Anh giao (22/12/2026):** *"Team đang đòi so sánh giữa New Concept và Current we have. Em làm giúp anh (dùng Design của Current như các task trước). Làm /task243 … như mới xong nhưng mà ở current UI và cứ lấy project mẫu là của task 237"*.

## Trước và sau
| | Trước (production) | Sau |
|---|---|---|
| Hình | Icon khiên đỏ có dấu chấm than | Một vật: cánh cửa mở có trái tim, trên nền tròn màu kem |
| Tiêu đề | Private Project | Welcome (nhãn "Private Project" nhỏ ở trên) |
| Nội dung | For supporters who are connected to or familiar with this cause. Please proceed if you're comfortable and aligned with the project. | This project is shared privately with people familiar with the cause. / New here? Feel free to explore before deciding whether to give. |
| Nút | Got It! | View Project |
| Dòng trên nút Give | Khiên đỏ, "Private Project", "Learn more" | Giữ nguyên chữ, chỗ và hình khiên, đổi đỏ sang xanh |

## Cách làm
- Trang project là trang của task 237, "Sayang Kalimantan 2026". Trên thực tế project này công khai; ở đây chỉ đóng vai project private.
- Popup tự bật mỗi lần vào trang và khi bấm "Learn more", như production. Đóng bằng nút, bấm ra ngoài, hoặc Esc.
- Breadcrumb bỏ bước "Support a Cause", vì project private không nằm trong danh sách đó.
- Nút Give mở đúng panel Donate của task 237, đè lên trang.
- Khung popup theo số đo production (ảnh anh gửi 22/12): rộng 580px, bo góc 8px, lề 32px, nút cao 56px bo 4px, nền tối màu đen 45%.
- Điện thoại: vẫn là popup giữa màn hình, cách mép 16px, không phải bottom sheet.
- Thanh review: Desktop | Phone. Bản New concept để so sánh: `redesign-project-private.html`.
- File: `task243.html`, `assets/task243.js`, `assets/task243.css`; dùng chung với task 240: `assets/current-project.js`, `assets/current-project.css`. Không sửa file nào của task 237.

## Còn mở
- Không còn. Tiêu đề và nội dung là chữ Josias đưa ngày 29/12/2026. Nhãn "Private Project" và nút "View Project" Josias không nhắc tới nên giữ nguyên.

## Nhật ký
- 22/12/2026: dựng xong trên localhost. Kiểm bằng code cho cả hai trang ở khổ 1440 và 390px và trong 2 khung điện thoại: 148/148 qua. Chưa xem bằng mắt trên trình duyệt.
- 22/12/2026, anh (ảnh popup production): *"cái 243 nếu làm graphic theo concept mới, nó ko khớp em ơi. Current UI đang xu hướng là Graphic của 1 vật hoặc 1 icon và là popup chứ ko phải bottomsheet. Sửa đi em"*.
  - Bỏ hình nét vẽ nhiều nhân vật. Hình mới là một cánh cửa mở có trái tim, vẽ phẳng trên nền tròn màu kem, cùng kiểu và cùng màu với hình thẻ ở bước Claim Tax Deduction trên production.
  - Khung popup làm lại theo số đo từ ảnh. Điện thoại đổi từ bottom sheet sang popup giữa màn hình.
  - Bản trước ghi icon production là "khoá đỏ" là sai: đó là khiên đỏ có dấu chấm than. Đã sửa trong plan này và trong `redesign-concept.md`.
  - Kiểm bằng code cả hai trang 240 và 243: 150/150 qua. Hình cửa đã xem bằng ảnh xuất ra; popup trên trang chưa xem bằng mắt.
- 22/12/2026, anh: *"commit và push lên main luôn đi em"*. Commit chung task 240 và 243.
- 22/12/2026, anh (ảnh thanh review): *"Tắt cái lựa chọn design New concept với Current đi em. Rồi commit và push liền cho anh"*. Bỏ nút Current | New concept trên thanh review của cả task 240 và 243, còn Desktop | Phone.
- 29/12/2026, Josias góp ý (anh gửi ảnh): *"Edit image of door to be more accurate (position of knob)"* và đưa chữ mới cho tiêu đề, nội dung.
  - Tay nắm cửa đang nằm sát bản lề, đã dời sang mép mở của cánh cửa. Sửa cả hình của bản redesign.
  - Thay chữ đúng nguyên văn của Josias ở cả hai bản. Tiêu đề và nội dung cũ: "Welcome, glad you're here", "This project is shared privately with people who know the cause.", "New to it? Have a look around first, and give when you're comfortable."
  - Kiểm trên Chrome ở 360, 390 và 1440px: 30/30.
