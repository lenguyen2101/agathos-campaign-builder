# /financial-report v7: loại vé trong từng đơn (GitLab #123)

**Trạng thái (11/12/2026):** anh duyệt theo mặc định (A + 1, D3, D4). Đã dựng xong và kiểm bằng node; anh xem trên localhost và góp ý thêm 5 lần. Đã commit và push lên main (11/12/2026).

## Nguồn

- **Comment của Josias trên #123** ("PO/EO lack information regarding payouts", 6 days ago, tag anh):
  *"For events, in both the Orders table and csv, could you explore how we could best represent the breakdown in ticket types per each line transaction?"*
  Kèm ảnh bảng Orders của prototype (event mẫu, "Orders 39").
- **Anh giao (11/12/2026):** *"giúp anh comment này"*.

## Hiện trạng (đã đọc trong code)

| Chỗ | Đang có | Ở đâu |
|---|---|---|
| Bảng Orders mới | Cột **Tickets** chỉ có số vé (vd. 4). Cuối dòng có link Details, bấm chỉ hiện thông báo "Opens the order details, as today". | `assets/financial-report.js`, hàm `columns` và `cell` |
| Bảng Previous Orders | Cũng có cột Tickets là số. | `oldColumns` |
| Thẻ trên điện thoại | "4 tickets". | `oldSection` và bảng mới |
| Phần tóm tắt | Mục mở rộng **By ticket type**: tổng số vé và tiền theo từng loại, cho cả bộ lọc (comment E1 trước đây). Tên vé giữ đầy đủ. | `byTicket` |
| CSV của event | **Không có** cột số vé, cũng không có loại vé. | `downloadCSV` |
| Data mẫu | Mỗi đơn chỉ có **1 loại vé**. Event mẫu có 2 loại: "Benefit concert for the unseen - Student / NSF" (S$35) và "Benefit concert for the unseen - Working Adults" (S$60). | `assets/finance-data.js`, `buildRows` |

Trên production, một đơn có thể có nhiều loại vé. Bằng chứng: template email vé anh gửi (`agathos-email-event-ticket.html`, dựng lại ở /task218 Image 6) có 2 dòng trong cùng một đơn: "Admission for 1, 2 × S$10.00" và "VIP Seat, 1 × S$50.00".

## Phương án cho bảng

**A. Ghi loại vé ngay trong ô Tickets (em đề xuất).** Mỗi loại vé một dòng, số lượng đứng trước.
```
User         Date & time          Tickets                                                Ticket Sales Amount
sitiaminah   28 Oct 2026, 21:47   2 × Benefit concert for the unseen - Student / NSF                 190.00
                                  2 × Benefit concert for the unseen - Working Adults
marcus88     28 Oct 2026, 20:20   2 × Benefit concert for the unseen - Working Adults                120.00
```
- Được: thấy ngay, không phải bấm; đọc dọc cả cột được.
- Mất: tên vé giữ đủ, không cắt, nên cột Tickets rộng bằng tên vé dài nhất viết trên một dòng (bảng vốn đã cuộn ngang). Đơn có 2 loại vé cao thêm 1 dòng.

**B. Bấm số vé để mở dòng chi tiết ngay bên dưới.**
```
sitiaminah   28 Oct 2026, 21:47   4 ▾                                                                190.00
   Benefit concert for the unseen - Student / NSF        2 × S$35.00     S$70.00
   Benefit concert for the unseen - Working Adults       2 × S$60.00    S$120.00
marcus88     28 Oct 2026, 20:20   2 ▸                                                                120.00
```
- Được: bảng gọn như bây giờ; có thêm đơn giá và tiền của từng loại.
- Mất: phải bấm từng đơn; không nhìn được loại vé của nhiều đơn cùng lúc. Đơn có mã giảm giá thì tổng tiền từng loại sẽ không khớp cột Ticket Sales Amount.

Em không đề xuất:
- Hiện loại vé khi rê chuột lên số vé: điện thoại không rê chuột được.
- Tách mỗi loại vé thành 1 dòng: phí, net payout và reference tính theo giao dịch, nên sẽ bị lặp lại, và cộng cột sẽ ra sai.

## Phương án cho CSV

Mỗi dòng vẫn là một giao dịch, để các cột tiền vẫn cộng đúng như bây giờ.

**1. Mỗi loại vé một cột số lượng (em đề xuất).**
```
Account,Date & time,…,Tickets,Benefit concert for the unseen - Student / NSF,Benefit concert for the unseen - Working Adults,Ticket Sales Amount,…
sitiaminah,2026-10-28 21:47,…,4,2,2,190.00,…
marcus88,2026-10-28 20:20,…,2,0,2,120.00,…
```
- Được: Excel cộng thẳng được số vé từng loại.
- Mất: số cột đổi theo event. Event có 10 loại vé thì thêm 10 cột.

**2. Một cột chữ "Ticket breakdown".**
```
…,Tickets,Ticket breakdown,…
…,4,"2 × Benefit concert for the unseen - Student / NSF; 2 × Benefit concert for the unseen - Working Adults",…
```
- Được: số cột cố định, cho mọi event.
- Mất: muốn cộng theo loại vé thì phải tách chữ.

Cả hai cách đều thêm cột **Tickets** (tổng số vé), giống cột trên bảng. CSV hiện tại chưa có cột này.

## Anh chọn giúp (em ghi mặc định)

- **D1. Bảng:** A (mặc định) hay B.
- **D2. CSV:** 1 (mặc định) hay 2.
- **D3. Data mẫu:** cho một phần đơn có 2 loại vé. Không có thì không thấy được breakdown.
  - Tiền của những đơn đó đổi (= tổng giá × số lượng), nên tổng của event mẫu đổi theo, ở cả trang owner lẫn 2 trang admin (Recon).
  - Các project khác giữ nguyên từng số. Phần chia loại vé dùng số ngẫu nhiên riêng, giống cách mã giảm giá đang làm.
- **D4. Cùng một cách ở mọi chỗ có cột Tickets:** bảng mới, Previous Orders và thẻ trên điện thoại (mặc định có).
  - Nút Export của Previous Orders vẫn chỉ hiện thông báo như cũ, vì file đó do backend tạo theo template hiện tại.

## File sẽ sửa

| File | Sửa gì |
|---|---|
| `assets/finance-data.js` | Mỗi đơn có danh sách loại vé và số lượng. `ticketSales` (By ticket type) tính theo danh sách này. |
| `assets/financial-report.js` | Ô Tickets, thẻ trên điện thoại, CSV, nhãn Version 7 trên thanh review. |
| `assets/financial-report.css` | Độ rộng cột Tickets và các dòng trong ô (A), hoặc dòng mở rộng (B). |

## Kiểm tra khi xong

Một script node (không dùng trình duyệt headless):
- Mỗi đơn: tổng số lượng các loại = cột Tickets; tổng (giá × số lượng) = Ticket Sales Amount.
- Cộng theo từng loại trên cả bảng = số trong "By ticket type".
- CSV: số cột = các cột cố định + số loại vé (D2 = 1); cộng mỗi cột loại vé = "By ticket type"; cộng cột tiền = phần tóm tắt.
- 4 project còn lại: từng số liệu giống hệt trước khi sửa (so trước và sau).
- `node --check` cho 2 file js, curl local trả về 200.

## Ước lượng thời gian (theo mặc định A + 1)

| Bước | Ngày | Cộng dồn |
|---|---|---|
| 1. Data: đơn có nhiều loại vé, các project khác giữ nguyên số | 0.1 | 0.1 |
| 2. Bảng (A): bảng mới, Previous Orders, thẻ điện thoại | 0.15 | 0.25 |
| 3. CSV (1) | 0.05 | 0.3 |
| 4. Script kiểm tra, plan, bản nháp trả lời Josias | 0.1 | 0.4 |

Chọn B thay A: bước 2 thêm khoảng 0.05 ngày.

## Bản nháp trả lời Josias trên GitLab (tiếng Anh)
> @josiasding Updated: https://agathos-campaign-builder.vercel.app/financial-report#/event
> - Orders table: the Tickets column lists each ticket type in the order on its own line, e.g. "1x … - Student / NSF" and "3x … - Working Adults".
> - CSV: still one line per order, so the amounts add up as before. New columns: Tickets (total), then one column per ticket type with its count.

## Nhật ký
- 11/12/2026: viết plan, chờ anh duyệt.
- 11/12/2026: anh duyệt *"ok em làm đi. Theo mặc định của em"*. Đã làm:
  - `assets/finance-data.js`: mỗi đơn có `items` (loại vé, số lượng). Hàm mới `ticketItems` chia một phần đơn từ 2 vé trở lên thành 2 loại, dùng số ngẫu nhiên riêng. `ticketSales` (By ticket type) đếm theo `items`.
  - `assets/financial-report.js`: ô Tickets ghi từng loại một dòng ("1 × <tên đầy đủ>"), căn trái. Dùng chung cho bảng mới, Previous Orders, thẻ điện thoại, và cả /task230 (trang này dùng lại script). CSV của event thêm cột Tickets và một cột cho mỗi loại vé, đặt trước Ticket Sales Amount. CSV của project và IPC không đổi. Thanh review: Version 7.
  - `assets/financial-report.css`: dòng loại vé trong ô và trong thẻ điện thoại (chữ đen, không ngắt giữa từ).
  - **Số liệu đổi (D3):** event mẫu có 16/56 đơn mang 2 loại vé. Tổng Ticket Sales của event (mọi đơn) từ 5,515 thành 5,615; tổng số vé giữ 119. Trang admin Recon đổi theo ở các dòng của event.
  - **Đã kiểm tra:**
    - `node --check` cho 2 file js không báo lỗi.
    - So data cũ (bản trong git) với data mới: Erbil 158, Outreach 54, Care 39, Sunny 103 dòng giống hệt từng trường. Event: 40 đơn giữ nguyên, 16 đơn đổi tiền (recv, ben, fee, net); người mua, ngày, reference, mã giảm giá giữ nguyên.
    - Script `fr7-check.js` (DOM giả trong node, không dùng trình duyệt): 61/61 qua. Gồm: cột Tickets đứng thứ 3 và căn trái; mỗi đơn có tổng (giá × số lượng) bằng Ticket Sales Amount; tên vé đầy đủ; By ticket type khớp tổng các đơn; CSV đủ 39 đơn, cột Tickets bằng tổng các loại, cộng mỗi cột loại vé bằng By ticket type, cộng cột tiền bằng phần tóm tắt; Previous Orders và thẻ điện thoại có dòng loại vé; CSV của project không có cột Tickets; nhãn Version 7.
    - /task230 Manage Event: render trong node có 24 dòng loại vé, Orders 39.
    - curl local (cổng 3018): financial-report.html, finance.html, task230.html trả về 200; file js và css phục vụ ra có code mới.
  - **Chưa kiểm:** chưa xem bằng mắt. Chưa biết bảng Previous Orders còn vừa khung mà không cuộn ngang không (trước đây vừa), vì cột Tickets giờ rộng hơn.
- 11/12/2026, anh góp ý (ảnh ô Tickets): số "1 ×" cần khác biệt hơn so với tên vé. Đã sửa:
  - `assets/financial-report.js`: số lượng nằm trong thẻ riêng (`<b>1 ×</b>`), tên vé đứng sau.
  - `assets/financial-report.css`: số lượng in đậm 600, chữ số đều nhau, nằm trong một ô rộng cố định (2.4em) để các tên vé thẳng hàng; cách tên 8px. Trên thẻ điện thoại: số lượng in đậm, cả dòng căn phải như các giá trị khác.
  - **Đã kiểm tra:** `node --check` không báo lỗi; `fr7-check.js` 61/61 (đã đổi mẫu so khớp theo markup mới); /task230 vẫn 24 dòng loại vé; curl local thấy css mới. Chưa xem bằng mắt.
- 11/12/2026, anh góp ý tiếp: *"đừng có cách xa, đừng có bold quá. Có thể cho nó vô 1 box xám nhạt thì sao?"*. Đã sửa `assets/financial-report.css`: số lượng nằm trong box xám nhạt `#F0F1F3` (cùng màu với ô số đếm cạnh tiêu đề "Orders"), bo góc 4px, đệm 1px 6px; độ đậm 500 thay cho 600; cách tên vé 6px thay cho 8px; bỏ ô rộng cố định. Thẻ điện thoại cũng vậy. Kiểm tra: curl local thấy css mới. Chưa xem bằng mắt.
- 11/12/2026, anh góp ý: *"chữ x hơi nhỏ, nhìn nó như dấu chấm"*. Đã đổi "1 ×" (dấu nhân) thành **"1x"** (chữ x, không cách), giống cách thiết kế checkout Get Tickets ("Step checkout - Opt. 2") ghi "1x General Admission". Sửa `assets/financial-report.js` và câu ví dụ trong bản nháp trả lời Josias. Kiểm tra: `node --check` không báo lỗi; `fr7-check.js` 61/61 (đã đổi mẫu so khớp); /task230 vẫn 24 dòng; curl local thấy js mới. Chưa xem bằng mắt.
- 11/12/2026, anh góp ý: *"ráng cho các box pill same height của cùng 1 record"*. (Ảnh anh gửi còn "1 ×", chụp trước khi trình duyệt tải bản "1x": log server thấy tải lại lúc 09:26:30.) Đã sửa `assets/financial-report.css`: box số lượng cao cố định 20px (line-height 20px, không đệm trên dưới), rộng tối thiểu 30px, chữ ở giữa, nên các box của cùng một đơn bằng nhau (số có 2 chữ số sẽ rộng hơn). Bảng và thẻ điện thoại dùng chung một quy tắc. Kiểm tra: curl local thấy css mới. Chưa xem bằng mắt.
- 11/12/2026, anh góp ý: *"Thêm "Total 3 tickets" nhỏ ở trên, chứ ko có cộng sẵn vậy"*. Đã sửa:
  - `assets/financial-report.js`: ô Tickets bắt đầu bằng dòng "Total N tickets" (1 vé thì "Total 1 ticket"), rồi tới các dòng loại vé. Mọi đơn đều có dòng này, kể cả đơn chỉ có 1 loại vé.
  - `assets/financial-report.css`: dòng Total chữ 12px, màu xám phụ, cách các dòng loại vé 4px. Thẻ điện thoại giống vậy, căn phải.
  - (Ảnh anh gửi chụp bản chưa có độ rộng tối thiểu 30px: log server thấy trình duyệt tải css lần cuối lúc 09:26:30, trước lần sửa lúc 09:26:58.)
  - **Đã kiểm tra:** `node --check` không báo lỗi; `fr7-check.js` 71/71 (thêm: mỗi đơn có dòng Total bằng tổng các số lượng; thẻ điện thoại có dòng Total); /task230 vẫn 24 dòng; curl local thấy js và css mới. Chưa xem bằng mắt.
- 11/12/2026: anh ra lệnh commit và push. 4 file (`assets/finance-data.js`, `assets/financial-report.js`, `assets/financial-report.css`, plan này) đưa lên main trong một commit, cùng với dòng log này. Vercel tự deploy.
