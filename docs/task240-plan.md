# /task240: một trang project, nhiều season, trên giao diện hiện tại (GitLab #240)

**Trạng thái (29/12/2026):** bản 2 theo góp ý của Josias. Bản Current đã lên main (`3d524e4`). Bản redesign đã dựng, anh ra lệnh commit và push lên main. Chờ Josias xem. Bản 1 đã lên main ngày 22/12/2026.

## Nguồn
- **Task #240** "POs with an existing project page do not want to move to a new project page".
- **Anh giao (22/12/2026):** *"Tương tự, cũng lấy project mẫu của task 237, em làm cho anh /task240 … cái idea Season enhance cho Project ấy em"*. Ý tưởng Season lấy từ `redesign-project.html`.
- **Josias góp ý (anh gửi ảnh 29/12/2026):**
  1. *"How will this help POs who do not have their whole project 'seasons' planned out? Most just 'go with the flow' and start new projects as time goes on and they realise they need more funding"*
  2. *"How can the PO get a sense of control over their donors? (ie. the feeling that "Great! My donors are aware of my new project!")"*
- **Anh giao (29/12/2026):** *"xem rồi giải thích cho anh hiểu. Cái nào làm được thì làm luôn"*.

## Bản 2: trả lời góp ý của Josias

### Quyết định
| Góp ý | Cách giải quyết | Lý do |
|---|---|---|
| PO không lên kế hoạch trước | Chưa có season mới thì trang không có chữ "season" nào, y như trang đang chạy. PO cần thêm tiền thì bấm "Start a new season"; lúc đó trang hiện tại mới thành Season 1. | Bản 1 bày sẵn 4 season, nhìn như PO phải lên kế hoạch cho nhiều năm. |
| | Mỗi lần chỉ một season mở. Ngày mở là tuỳ chọn, để trống thì mở ngay khi Agathos duyệt. | Bớt việc phải quyết. |
| PO muốn biết donor đã hay tin | Bước 2 khi tạo season là "Tell your donors": sửa lời nhắn, xem trước đúng email donor nhận. | PO tự tay báo tin. |
| | Season mở rồi thì có thẻ "Your donors know about Season 2": đã gửi, đã vào trang, đã cho lại. Nhắc được một lần, chỉ gửi người chưa vào trang. | Có con số thì PO mới yên tâm. Chỉ một lần để không làm phiền donor. |

Đã loại: cho PO xem danh sách email của donor. PO không cần địa chỉ mới biết donor đã hay tin, và đó là dữ liệu riêng của donor.

Đã chốt các điểm còn mở của bản 1:
- **Màn PO thêm season:** có, ở Manage Project › Seasons.
- **Season 1 đã đóng:** tiền tính riêng từng season. Khung Season 2 có dòng "Season 1 raised S$73,612 from 243 donors."
- **Tên project có "2026":** giữ nguyên. Season có tên riêng, PO tự đặt.
- **"Tell me when it opens" khi chưa đăng nhập:** vẫn chưa làm bước hỏi email.

### Màn và trạng thái
Nút State trên thanh review đổi trạng thái cho cả hai trang:
| State | Trang project `/task240` | Trang PO `/task240-manage` |
|---|---|---|
| No new season | Như trang đang chạy | Nút "Start a new season", rồi 2 bước |
| In review | Như trang đang chạy | Thẻ chờ duyệt, có Edit và Withdraw |
| Season 2 open (mặc định) | Season 1 đã đóng, Season 2 đang mở | Thẻ donor đã hay tin, nút nhắc |
| Opens later | Season 2 có ngày mở | Báo ngày donor sẽ nhận email |

Việc Agathos duyệt được giả lập bằng nút State.

### File
- Mới: `assets/task240-data.js` (luật, số mẫu, toàn bộ chữ), `task240-manage.html`, `assets/task240-manage.js`, `assets/task240-manage.css`.
- Sửa: `task240.html`, `assets/task240.js`, `assets/task240.css`. `task245.html` cũng nạp `task240.css` cho thanh season.
- Dữ liệu mẫu lưu ở khoá `agathos.task240.v2`.

### Số mẫu
Tự đặt: 231/243 donor nhận được email, 96 đã vào trang, 24 đã cho lại, Season 2 "Ready for dry season" S$8,450/S$60,000. Số của Season 1 là số của trang đang chạy. Muốn có số "đã vào trang" thật thì backend phải ghi nhận lượt bấm từ email.

### Chưa làm
- Hai trang #245 bản Current (`task245`, `task245-settings`) đã theo hướng này từ 29/12/2026, theo lệnh của anh. Chi tiết trong `task245-plan.md`.
- Màn admin duyệt season.

### Bản redesign (29/12/2026)
Anh giao: *"làm luôn bản redesign cho #240 đi em"*. Cùng luật, cùng chữ với bản Current; project mẫu là Nepal.
- **Trang project:** `redesign-project.html`. Xem từng trạng thái bằng `?season=one`, `review`, `open`, `later`.
  - Mặc định là `one`, trang không có chữ "season" nào, nên link của #245 và #246 vẫn mở đúng nội dung cũ.
  - Có season mới thì hiện nút chọn season (hướng B anh chọn ngày 22/12) và danh sách "One page, every season".
  - Đổi season chỉ đổi khung Give. Ảnh là của cả trang, nên luôn đủ 10 ảnh; bản cũ chia ảnh theo season.
  - Tab Contributions chia nhóm theo season. Khung Give của season đã đóng không hiện mốc.
- **Trang PO:** `redesign-manage-seasons.html`, mục Seasons trong menu Manage Project. Xem bằng `?state=one`, `review`, `open`, `later`. Trang này không có nút duyệt, nên đổi `?state=` thì giữ nguyên những gì PO vừa nhập.
- **Giving Settings (`redesign-manage-giving.html`):** season lấy từ trang Seasons, không còn 4 season cố định. Goal của Season 2 ở hai trang là một. Season đã đóng thì khoá goal và mốc. Rút lại season thì mốc của season đó bị xoá theo.
- **File mới:** `redesign-manage-seasons.html`, `assets/redesign-manage-seasons.js`, `assets/redesign-manage-seasons.css`, `assets/redesign-seasons.js`. Dữ liệu lưu ở khoá `agathos.task240.nepal.v1`.
- **Sửa file dùng chung:** `task240-data.js` thêm project Nepal; vài câu chữ trong `task240.js` chuyển sang file dữ liệu; `redesign.js` bỏ danh sách 4 season mẫu; `redesign.css` thêm nhãn xám cho "Closed"; `redesign-console.js` thêm mục Seasons.
- **Số mẫu:** 60/65 donor nhận được email, 27 đã vào trang, 9 đã cho lại. Season 1 dùng số của khung Give. Trang ghi 65 contributions; em coi như 65 donor.
- **Kiểm tra trên Chrome:** bài mới 157/157, gồm bàn phím và 8 bề rộng từ 360 đến 1920px. Bài cũ: #240 Current 90/90, #245 luật 51/51, Current 52/52, redesign 47/47, #246 redesign 33/33, trang project 25/25. 24 trang không được đổi có HTML giống hệt bản trên main. Chưa kiểm Safari và điện thoại thật.

### Kiểm tra (29/12/2026)
Chrome: #240 90/90, thanh season trên điện thoại 3/3, #245 dùng chung CSS 52/52. Đã xem ảnh chụp cả 4 trạng thái. Chưa kiểm Safari và điện thoại thật.

## Bản 1 (22/12/2026, đã thay bằng bản 2)

### Ý tưởng
PO giữ nguyên trang đang có. Trang đó thành Season 1, và PO thêm season mới vào chính trang này. Link, câu chuyện và người ủng hộ đi theo.

### Có gì trên trang
- **Thanh "Project seasons":** 4 season, nằm trên ảnh và khung Give. Trên điện thoại, thanh nằm ngay trên khung Give và vuốt ngang, để bấm season là thấy khung Give đổi.
- **Season 1:** trang đang chạy, giữ nguyên số liệu (S$73,612, 92.02% of S$80,000, 243 donors, 33 days to go), thêm nhãn "Season 1 · Open now".
- **Season chưa mở:** khung Give đổi thành ngày mở, câu "243 supporters carry over", nút "Tell me when it opens" và nút "Give to Season 1 now".
- **"One page, every season":** danh sách các season ở cuối trang. Bấm một dòng thì trang cuộn lên thanh season và chọn season đó.
- **Give** mở đúng panel Donate của task 237, đè lên trang.
- Thanh review: Desktop | Phone. Bản New concept để so sánh: `redesign-project.html`.
- File: `task240.html`, `assets/task240.js`, `assets/task240.css`; dùng chung với task 243: `assets/current-project.js`, `assets/current-project.css`. Không sửa file nào của task 237.

### Nội dung mẫu
Tên, ngày mở và mô tả của Season 2, 3, 4 là chữ mẫu em viết, có ghi trên thanh review. Tên "Haze shelters" của Season 1 là em đặt theo nội dung thật của trang. Cả 4 season dùng chung một ảnh, vì repo chỉ có một ảnh của project này.

## Nhật ký
- 22/12/2026: dựng xong trên localhost. Kiểm bằng code cho cả hai trang ở khổ 1440 và 390px và trong 2 khung điện thoại: 148/148 qua. Chưa xem bằng mắt trên trình duyệt.
- 22/12/2026, anh: *"commit và push lên main luôn đi em"*. Commit chung task 240 và 243.
- 22/12/2026, anh (ảnh thanh review): *"Tắt cái lựa chọn design New concept với Current đi em. Rồi commit và push liền cho anh"*. Bỏ nút Current | New concept trên thanh review của cả task 240 và 243, còn Desktop | Phone.
- 29/12/2026: làm bản 2 theo góp ý của Josias. Anh: *"commit và push đi em"*. Commit chung với phần sửa task 243.
- 29/12/2026, anh: *"làm luôn bản redesign cho #240 đi em"*. Dựng xong, anh: *"commit và push đi em"*.
