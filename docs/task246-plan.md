# /task246: Generous Givers (GitLab #246)

**Trạng thái (29/12/2026):** xong bản Current và bản redesign, đã tự kiểm trên trình duyệt. Anh đã xem, đã commit và push lên main. Chờ Josias xem.

## Nguồn
- **Josias, #246:** donor lớn hoặc tổ chức muốn chuyển khoản thẳng cho Agathos. Hiện admin phải bật bank transfer, đăng nhập tài khoản kiểu "agathos-brokered" rồi tạo donation giả. Cần: admin ghi được khoản đã về Agathos cho một project; donation ghi rõ do Agathos mang về; trong danh sách contribution, dòng này nổi hơn một chút, không phô trương.
- **Anh (29/12/2026):** giải quyết bằng design, không hỏi ngược lại Josias.

## Quyết định thiết kế
| # | Quyết định | Vì sao |
|---|---|---|
| D1 | Một trang admin riêng, dưới Financials | Soát được mọi khoản của mọi project ở một chỗ |
| D2 | Nhãn "Brought in by Agathos", không phải "Through Agathos" hay "Offline" | Khoản nào trên web cũng qua Agathos; Offline là tiền PO tự nhận |
| D3 | Admin chọn hiện tên hoặc "Anonymous" cho từng khoản; tên thật chỉ admin thấy | Donor lớn thường muốn kín tên |
| D4 | Tính vào payout cho PO | Tiền đang ở Agathos nên phải trả ra. Offline thì PO đã cầm tiền |
| D5 | Ngày payout theo ngày **ghi**, ngày 20 tháng sau, cuối tuần dời sang thứ Hai | Khoản ghi trễ không rơi vào kỳ đã trả rồi |
| D6 | Đã payout thì khoá project, số tiền, ngày, và không xoá. Vẫn đổi được cách hiện tên | Số đã trả thì không sửa ngược |
| D7 | Trùng bank reference thì chặn | Một lần chuyển khoản không bị ghi hai lần |
| D8 | Dòng donor giống mọi dòng khác, chỉ thêm biểu tượng nhỏ của Agathos và chữ "Brought in by Agathos" (kiểu "helped me get this job" của LinkedIn) | Nhãn đã đủ nổi. Bản đầu có thêm nền xanh nhạt, anh xem và bỏ ngày 29/12 |

## Tiền
- Tổng raised của project mẫu vẫn S$17,417: Online S$12,417 + Brought in by Agathos S$5,000 + Offline S$0. Nhờ vậy khớp các trang redesign khác.
- Admin thêm khoản mới thì trang Project tăng theo. Thẻ project ở Home, Support a Cause, Campaign thì không, vì các trang đó dùng số chép cố định.
- Báo cáo tài chính của PO chưa có dòng này (ngoài phạm vi task).
- Chưa tính phí hay love gift cho khoản này: chuyển khoản thẳng không qua cổng thanh toán.

## File
- `task246.html` (admin), `task246-project.html` (donor), `assets/task246.js`, `assets/task246-project.js`, `assets/task246.css`. Hai trang HTML vì CSS admin và CSS donor trùng tên biến và class.
- `assets/task246-data.js`: dữ liệu, luật, chữ. Bản redesign dùng chung. Lưu ở key `agathos.givers.v1`.
- `assets/img/agathos-mark.svg`: biểu tượng của nhãn, vẽ lại dấu thập trong logo Agathos: nền xanh trời #5FB5F9, dấu thập trắng, tia nắng vàng #F7CE54. Mọi chỗ hiện nhãn dùng chung file này.
- `assets/current-give.js`: khung Give có Breakdown và Recent Donations cho bản Current, dùng chung với #245.
- `assets/current-project.js`: thêm chỗ nhận tab, nội dung tab và Recent Donations. Trang cũ không truyền gì thì ra HTML y như trước.
- `redesign-admin-givers.html`, `assets/redesign-admin-givers.{js,css}`; phần donor làm thẳng vào `redesign-project.html`.

## Nhật ký

**29/12/2026.** Dựng xong hai bản.
- **Current:** `/task246` (danh sách, ghi, xem lại, sửa, xoá) và `/task246-project` (tab Contributions, Recent Donations, Breakdown).
- **Redesign:** `/redesign-admin-givers` và `/redesign-project` (`?tab=contributions` mở thẳng tab).
- Ghi một khoản ở admin thì trang project tăng tổng tiền, số lượt góp và mốc của #245.
- Trả lại dữ liệu mẫu: nút "Reset to sample" trên thanh review của `/task246`, hoặc `/redesign-admin-givers?state=sample`. Xem lúc chưa có khoản nào: "No gifts", hoặc `?state=empty`.
- Tên donor trong dữ liệu mẫu do em đặt, chưa tra xem có trùng tổ chức thật không.
- Repo không có mẫu production của tab Contributions, nên bản Current dựng theo kiểu Recent Donations.
- **Đã kiểm:** luật 28/28 (ngày payout khớp `finance-data.js` trong 60 tháng), trang Current 37/37, trang redesign 33/33, trang Project redesign 21/21 (chung với #245).

**29/12/2026, anh góp ý lần 1.** Bỏ nền và avatar riêng của dòng "Brought in by Agathos", chỉ còn biểu tượng và chữ. Sửa ở Recent Donations, tab Contributions và khung xem trước của admin, cả hai bản. Ở bản Current, nhãn nằm dưới số tiền để tên, số tiền, ngày thẳng hàng với các dòng khác.
- **Đã kiểm:** trang Current 37/37, trang redesign 33/33, nhãn nằm trên một dòng và không đè ngày hay số tiền ở 4 bề rộng 24/24.

**29/12/2026, anh góp ý lần 2.** Biểu tượng của nhãn đổi từ ô navy sang màu tươi hơn: nền xanh trời, dấu thập trắng, tia nắng vàng.
