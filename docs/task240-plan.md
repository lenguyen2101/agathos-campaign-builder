# /task240: một trang project, nhiều season, trên giao diện hiện tại (GitLab #240)

**Trạng thái (22/12/2026):** đã dựng, anh ra lệnh commit và push lên main. Chờ team xem.

## Nguồn
- **Task #240** "POs with an existing project page do not want to move to a new project page".
- **Anh giao (22/12/2026):** *"Tương tự, cũng lấy project mẫu của task 237, em làm cho anh /task240 … cái idea Season enhance cho Project ấy em"*. Ý tưởng Season lấy từ `redesign-project.html`.

## Ý tưởng
PO giữ nguyên trang đang có. Trang đó thành Season 1, và PO thêm season mới vào chính trang này. Link, câu chuyện và người ủng hộ đi theo.

## Có gì trên trang
- **Thanh "Project seasons":** 4 season, nằm trên ảnh và khung Give. Trên điện thoại, thanh nằm ngay trên khung Give và vuốt ngang, để bấm season là thấy khung Give đổi.
- **Season 1:** trang đang chạy, giữ nguyên số liệu (S$73,612, 92.02% of S$80,000, 243 donors, 33 days to go), thêm nhãn "Season 1 · Open now".
- **Season chưa mở:** khung Give đổi thành ngày mở, câu "243 supporters carry over", nút "Tell me when it opens" và nút "Give to Season 1 now".
- **"One page, every season":** danh sách các season ở cuối trang. Bấm một dòng thì trang cuộn lên thanh season và chọn season đó.
- **Give** mở đúng panel Donate của task 237, đè lên trang.
- Thanh review: Desktop | Phone. Bản New concept để so sánh: `redesign-project.html`.
- File: `task240.html`, `assets/task240.js`, `assets/task240.css`; dùng chung với task 243: `assets/current-project.js`, `assets/current-project.css`. Không sửa file nào của task 237.

## Nội dung mẫu
Tên, ngày mở và mô tả của Season 2, 3, 4 là chữ mẫu em viết, có ghi trên thanh review. Tên "Haze shelters" của Season 1 là em đặt theo nội dung thật của trang. Cả 4 season dùng chung một ảnh, vì repo chỉ có một ảnh của project này.

## Chưa làm, chờ anh quyết
- Màn của PO để thêm season mới.
- Trang trông thế nào khi Season 1 đã đóng: số tiền từng season hay cộng dồn.
- Tên project có sẵn năm "2026", sang season 2027 thì đổi tên hay giữ.
- "Tell me when it opens" với khách chưa đăng nhập: cần bước hỏi email.

## Nhật ký
- 22/12/2026: dựng xong trên localhost. Kiểm bằng code cho cả hai trang ở khổ 1440 và 390px và trong 2 khung điện thoại: 148/148 qua. Chưa xem bằng mắt trên trình duyệt.
- 22/12/2026, anh: *"commit và push lên main luôn đi em"*. Commit chung task 240 và 243.
- 22/12/2026, anh (ảnh thanh review): *"Tắt cái lựa chọn design New concept với Current đi em. Rồi commit và push liền cho anh"*. Bỏ nút Current | New concept trên thanh review của cả task 240 và 243, còn Desktop | Phone.
