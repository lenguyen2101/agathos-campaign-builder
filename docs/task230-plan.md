# /task230: Manage Project / Manage Event, góp ý về chữ và menu (04/12/2026)

**Trạng thái (04/12/2026, chiều):** đã dựng xong Giving Settings trên /task230 theo ảnh anh gửi (3 ảnh production, 3 ảnh Figma). Mọi góp ý làm được đều đã làm. Đã commit và push lên main ngày 04/12/2026 (Vercel tự deploy).
- **Đang chờ anh:** những thứ ở mục "Anh cần gửi thêm", và câu trả lời Q1, Q5, Q8.
- **Chưa xem bằng mắt:** chưa xem trên trình duyệt (cả desktop lẫn phone). Em kiểm bằng node và curl.

**Anh giao ngày 04/12/2026:**
- URL là **/task230**.
- *"CHỈ LÀM TRÊN NHỮNG MÀN HÌNH EM ĐÃ CÓ (KHÔNG TỰ CHẾ RA). Cứ làm xong hết rồi dừng lại. Rồi anh sẽ chụp gửi UI còn thiếu, ví dụ Giving Settings."*
- Gửi ảnh Giving Settings: *"Em làm tiếp, rồi cập nhật plan để biết anh cần gửi gì nữa."*
- *"Bổ sung vào góc phải cho anh nha, 1 button, khi bấm vào sẽ hiện popup là nội dung của table này (bằng English)."*
- *"Có thể Figma là bản outdated (size của sidemenu có lẽ sẽ to hơn), em lưu ý cẩn thận đừng để bị nhầm."*
- *"Đừng có test image kĩ quá! … Mấy cái thay đổi rất cơ bản thì sửa là xong rồi cần gì verify image."*

---

## Anh cần gửi thêm

Các mục dưới đây em đã làm theo mặc định. Anh gửi ảnh hoặc câu trả lời thì em sửa lại cho đúng.

| # | Cần gì | Để làm gì | Hiện em đang làm |
|---|---|---|---|
| G1 | Ảnh production: bộ chọn ngày (lịch) khi bấm vào ô "New Fundraising End Date" | Dựng đúng bộ chọn ngày | Gõ tay theo dạng DD/MM/YYYY. Icon lịch chỉ để trang trí |
| ~~G2~~ | ~~Màu nút lúc bấm được~~ | Anh chốt 04/12/2026: xanh đậm primary | Đã dùng `#2254AC` cho "Submit for Review" và "Close" |
| G3 | Báo lỗi trong 2 modal xin đổi, 7 trường hợp: xem bảng G3 ngay dưới | Hiện câu báo lỗi | Không hiện câu lỗi. Nút "Submit for Review" giữ màu xám cho tới khi nhập đủ và đúng |

**G3, từng trường hợp lỗi.** Hiện cả 7 trường hợp đều chỉ giữ nút xám, không có câu báo lỗi.

| # | Modal | Khi nào | Anh cần cho em |
|---|---|---|---|
| G3a | Change Fundraising Goal | Ô "Reason for Change" để trống | Có câu báo lỗi không, nếu có thì câu gì |
| G3b | Change Fundraising Goal | Ô "New Fundraising Goal" để trống hoặc bằng 0 | Như trên |
| G3c | Change Fundraising Goal | "New Fundraising Goal" bằng goal hiện tại | Như trên |
| G3d | Change End Date | Ô "Reason for Change" để trống | Như trên |
| G3e | Change End Date | "New Fundraising End Date" trước ngày bắt đầu | Như trên |
| G3f | Change End Date | "New Fundraising End Date" trước hôm nay | Như trên. Hiện em chưa chặn trường hợp này |
| G3g | Change End Date | "New Fundraising End Date" bằng ngày kết thúc hiện tại | Như trên |

Nếu production có câu lỗi thì anh gửi 1 ảnh một form production đang báo lỗi, để em lấy đúng kiểu chữ và màu.
| G4 | Sau khi Submit, Withdraw, Dismiss thì có thông báo (toast) không? | Phản hồi sau thao tác | Không có toast. Khung dưới ô đổi màu ngay |
| G5 | Ảnh phone của Giving Settings và các modal | Dựng phone | Chỉ chỉnh để không vỡ: các ô xếp dọc, modal rộng hết màn hình |
| G6 | Figma hoặc production của View Request khi đã duyệt hay bị từ chối | PRD mục 9 có câu cho 2 trạng thái này, nhưng khung đỏ trong Figma không có link View Request | Không dựng 2 trạng thái này |
| G7 | SVG production của 3 icon menu (D5) | Thay icon em vẽ | Icon em vẽ |
| G8 | Trả lời Q1–Q8 | Xem mục "Câu hỏi" | Làm theo mặc định đã ghi |

---

## Checklist (cập nhật 04/12/2026)

**Ký hiệu:**
- ✅ Xong
- ⏳ Chờ ảnh của anh
- ❓ Chờ chốt
- ✖ Bỏ (chỉ có trong ảnh)
- — Không áp dụng

**Hai cột trạng thái:**
- **PRD:** chữ trong `PRD-change-requests.md`.
- **/task230:** màn hình trên trang /task230.

### Việc chung

- [x] Plan /task230 (file này)
- [x] Trang /task230: `task230.html`, `assets/task230.js`, `assets/task230.css`
- [x] `assets/financial-report.js`: `git diff --numstat` ra 20 dòng thêm, 7 dòng bỏ. /financial-report không đổi gì (đã so 12 route, giống từng byte)
- [x] PRD: mục 5.2, 5.3, 5.5, 9 và dòng "Last updated"
- [x] Giving Settings trên /task230: 3 khung (xanh, vàng, đỏ), 2 modal xin đổi, View Request, Withdraw, nút chuyển trạng thái trên thanh review
- [x] Nút **Checklist** ở góc phải thanh review: bấm vào mở bảng này bằng tiếng Anh
- [x] Kiểm bằng node (chạy đủ trạng thái và modal), so byte, curl
- [ ] Anh xem /task230 bằng mắt (desktop và phone)
- [ ] Những mục ở "Anh cần gửi thêm" (G1–G7)
- [ ] Trả lời Q1, Q5, Q8 (Q2, Q3, Q4, Q6, Q7, Q9 đã xong)
- [ ] SVG icon production cho 3 mục, nếu có (D5)
- [x] Commit và push lên main (anh ra lệnh 04/12/2026 chiều)

### Từng góp ý

| # | Việc | PRD | /task230 | Ghi chú |
|---|---|---|---|---|
| M1 | Tiêu đề modal: "Change Fundraising Goal" / "Change End Date" | ✅ | ✅ | |
| M2 | Câu mở đầu modal Goal | ✅ | ✅ | |
| M3 | Câu mở đầu modal End Date | ✅ | ✅ | |
| M4 | Câu "We usually respond within…" | ❓ | ❓ | Chờ Q1 (số ngày) |
| M5 | Nhãn "Current Fundraising Period" | ✅ | ✅ | |
| M6 | Nhãn "Reason for Change" | ✅ | ✅ | Dùng cả trong View Request (D10) |
| M7 | 2 placeholder ô lý do | ✅ | ✅ | |
| M8 | Nút "Submit for Review" | ✅ | ✅ | |
| M9 | Nút "Cancel" | ✅ | ✅ | Kiểu nút: D11 |
| P1 | Khung vàng: "Pending review" | ✅ | ✅ | |
| P2 | Ngày giờ: "Sent 12 Nov 2026, 10:58" | ✅ | ✅ | |
| W1 | Câu chính modal Withdraw | ✅ | ✅ | |
| W2 | Tiêu đề "Withdraw Request" | ✅ | ✅ | Anh chốt làm, 04/12/2026 chiều |
| W3 | Chữ thân modal Withdraw đậm hơn (WCAG) | — | ✅ | `#8D8D8D` (3.32:1) → `#5F6368` (6.05:1), D13 |
| R1 | Khung đỏ: "Not approved: new goal / new end date …" | ✅ | ✅ | Màn hình có trường hợp end date, như Figma |
| R2 | "Reason from Agathos:" | ✅ | ✅ | Anh chốt làm, 04/12/2026 chiều |
| T1 | Tên mục "Tax-Deductible Donations" | — | ✅ | |
| T2 | Câu giải thích mục Tax | — | ✅ | Ô vẫn nhận 0 (anh chốt 04/12/2026 chiều) |
| T3 | Câu giải thích lên dưới tiêu đề | — | ✅ | |
| S1 | Project: nhóm Set Up / While Live / Wrap Up | — | ✅ | Mục nào vào nhóm nào lấy theo ảnh (D7) |
| S2 | "Human Resource" → "Volunteers" | — | ✅ | |
| S3 | "Items" → "Item Donations" | — | ✅ | |
| S4 | "Transaction" → "Transactions" | — | — | Đã đúng từ trước |
| S5 | Icon mới: Volunteers, Item Donations, Transactions | — | ✅ | Icon em vẽ. Có SVG production thì thay (D5) |
| S6 | Mục đang mở có nền nổi và màu nhấn | — | — | Bản hiện tại đã có |
| S7 | "Back to Project Page" (P hoa) | — | ✅ | Anh chốt làm, 04/12/2026 chiều |
| S8 | Nút Back viền xám | — | ✖ | Chỉ có trong ảnh. Anh chốt giữ nguyên (04/12/2026 chiều) |
| S9 | Bỏ mũi tên cuối mục | — | ✅ | Anh chốt làm, 04/12/2026 chiều |
| E1 | Event: nhóm Set Up / Event Day | — | ✅ | |
| E2 | "Attendees Information" → "Attendees" | — | ✅ | |
| E3 | "Back to Event" → "Back to Event Page" | — | ✅ | |
| E4 | Mục "System Messages" | — | ✅ | Production đã có mục này. Đặt trong Set Up, sau Tickets & Forms, như ảnh góp ý |
| E5 | Giữ "Orders", đặt cuối Event Day | — | ✅ | D3. Anh chốt không cần hỏi (04/12/2026 chiều) |
| E6 | Giữ "Scan Ticket" | — | ✅ | D4. Anh chốt không cần hỏi (04/12/2026 chiều) |

### Tóm tắt

| Trạng thái | Số mục | Các mục |
|---|---|---|
| ✅ PRD xong | 14 | M1–M3, M5–M9, P1, P2, W1, W2, R1, R2 |
| ✅ /task230 xong | 30 | M1–M3, M5–M9, P1, P2, W1–W3, R1, R2, T1–T3, S1–S3, S5, S7, S9, E1–E6 |
| ⏳ Chờ ảnh để dựng màn hình | 0 | Những gì còn thiếu ảnh nằm ở "Anh cần gửi thêm" |
| ❓ Chờ chốt | 1 | M4 (Q1) |
| ✖ Bỏ | 1 | S8 |
| — Không cần làm | 2 | S4, S6 |

Một mục có thể nằm ở nhiều dòng. Ví dụ W2 vừa xong ở PRD vừa xong trên màn hình.

Bảng này có bản tiếng Anh cho team trên /task230: nút **Checklist** ở góc phải thanh review. Bản đó nằm trong `assets/task230.js` (biến `CHECK`). Sửa bảng ở đây thì sửa cả chỗ đó.
- Bản cho team ghi mỗi dòng theo kiểu **Before → After**, kèm trạng thái và ghi chú bằng lời thường (anh chốt 04/12/2026).
- Không có cột PRD, không có trạng thái "chờ ảnh", không có mã D/Q.
- Mục "chỉ có trong ảnh" ghi là: "Kept as is. Only shown in the picture; the written suggestion does not ask for it."
- Câu "Before" lấy theo màn hình production hôm nay. M3 vì thế khác câu "Before" trong file góp ý: production ghi "…so the fundraising dates are locked. Send your change to Agathos and we'll review it." 

---

**Nguồn:** file "Suggested Improvements to Manage Project_Event Page.docx" ở thư mục gốc repo (chưa đưa vào git). Anh thêm ngày 04/12/2026. File có 8 ảnh, chia 7 nhóm góp ý:
1. Modal xin đổi Goal / End Date (ảnh 1, 2)
2. Khung vàng đang chờ duyệt (ảnh 3)
3. Modal Withdraw (ảnh 4)
4. Khung đỏ bị từ chối (ảnh 5)
5. Mục Tax-Deductible Donations (ảnh 6)
6. Menu trái Manage Project (ảnh 7)
7. Menu trái Manage Event (ảnh 8)

**Anh chốt ngày 04/12/2026:**
- Ảnh trong file là ảnh minh hoạ do AI tạo, không chính xác. **Chỉ làm theo câu chữ.** Thứ gì chỉ có trong ảnh thì không làm.
- Giao diện phải khớp từng pixel với UI Agathos đang có. Không lấy kiểu dáng từ ảnh.
- Icon: chọn phương án (a), chỉ đổi icon những mục mà câu chữ yêu cầu.

**Mỗi nhóm nằm ở đâu trong repo:**
- Nhóm 1–4: phía chủ project của luồng change request. Repo chỉ có spec `PRD-change-requests.md` (mục 5 và 9). Phía này được thiết kế trong Figma (PRD dòng 6–7). Repo không có trang nào dựng nó.
- Một số câu "Before" trong file góp ý không có trong repo: "Request a Change", "so the goal is locked", "Send Request", "Current Dates". Em grep cả repo, không thấy. Vậy người góp ý đang xem bản Figma hoặc bản dev dựng. Các câu "Before" còn lại thì khớp với PRD.
- Nhóm 5: repo không có. Giờ đã dựng trên /task230 (Giving Settings), theo ảnh anh gửi chiều 04/12/2026.
- Nhóm 6–7: `assets/financial-report.js` dòng 151–166 (biến `MENU` và hàm `managePage`), CSS ở `assets/financial-report.css` dòng 47–72. Trong repo chỉ có một chỗ này dựng menu.

---

## Bảng góp ý

**Loại:**
- **Chữ:** chỉ đổi câu chữ, không đổi bố cục.
- **Giao diện:** đổi bố cục, vị trí hoặc icon.
- **Mới:** thêm một thứ chưa có.
- **Chờ chốt:** cần anh hoặc team quyết trước khi làm.
- **Bỏ:** chỉ có trong ảnh, câu chữ không nhắc. Không làm, theo D2.
- **Không cần làm:** bản hiện tại đã đúng như câu chữ.

**Chỗ sửa:**
- **PRD:** sửa chữ trong `PRD-change-requests.md`.
- **Menu:** sửa `assets/financial-report.js` và `assets/financial-report.css`.
- **Figma:** repo không có màn hình này, nên em không sửa gì trong repo.

### Nhóm 1: Modal xin đổi (ảnh 1, 2)

| # | Góp ý | Trước → Sau | Loại | Chỗ sửa |
|---|---|---|---|---|
| M1 | Tiêu đề modal ghi rõ tên trường | "Request a Change" → "Change Fundraising Goal" / "Change End Date" | Chữ | PRD 5.2 |
| M2 | Câu mở đầu, modal Goal | "This project has received donations, so the goal is locked. Send your change to Agathos and we'll review it." → "This project has received donations, so changes to the goal need Agathos's approval. Tell us the new amount and why, and we'll review it." | Chữ | PRD 5.2 |
| M3 | Câu mở đầu, modal End Date | "This project has received donations, so the start date can't change once fundraising has begun. You can request a new end date, and Agathos will review it." → "The start date can't change once donations have come in. You can request a new end date, and we'll review it." | Chữ | PRD 5.2 |
| M4 | Câu thời gian phản hồi, file ghi "If you know the typical turnaround, add it" | Mới: "We usually respond within 2 working days" | Mới, **Chờ chốt** (Q1) | PRD 5.2 |
| M5 | Nhãn khoảng ngày | "Current Dates" → "Current Fundraising Period" | Chữ | PRD 5.2 |
| M6 | Nhãn ô lý do | "Why does this need to change?" → "Reason for Change" | Chữ | PRD 5.2, 9 |
| M7 | Placeholder ô lý do | Goal: "e.g. Material costs rose, so we need to raise more". End date: "e.g. We need more time to reach our goal" | Chữ | PRD 5.2 |
| M8 | Nút gửi | "Send Request" → "Submit for Review" | Chữ | PRD 5.2, 9 |
| M9 | Thêm nút "Cancel" cạnh nút gửi | Mới: "Cancel" | Mới | PRD 5.2 |

### Nhóm 2: Khung vàng (ảnh 3)

| # | Góp ý | Trước → Sau | Loại | Chỗ sửa |
|---|---|---|---|---|
| P1 | Tiêu đề khung | "Change requested" → "Pending review". Trong ảnh, giá trị mới được đưa lên dòng tiêu đề, nhưng câu chữ không nhắc nên em không làm. Giá trị vẫn nằm ở dòng dưới, như PRD | Chữ | PRD 5.3, 9 |
| P2 | Cách ghi ngày giờ | "Sent on 10:58, 12/11/2026" → "Sent 12 Nov 2026, 10:58" | Chữ | PRD 5.3, 9 |

### Nhóm 3: Modal Withdraw (ảnh 4)

| # | Góp ý | Trước → Sau | Loại | Chỗ sửa |
|---|---|---|---|---|
| W1 | Câu chính nêu rõ giá trị | "Agathos will stop reviewing it. This setting stays as it is, and you can send a new request whenever you need to." → "Your request to change the {field} to {requested value} will be cancelled. The {field} stays at {current value}, and you can send a new request later." | Chữ | PRD 5.3, 9 |
| W2 | Tiêu đề "Withdraw Request" | "Withdraw This Request?" → "Withdraw Request". Chỉ có trong ảnh, anh chốt làm (04/12/2026 chiều) | Chữ | PRD 5.3, 9 |
| W3 | Chữ thân modal xám nhạt, có thể không đạt WCAG AA | Chữ thân đậm màu hơn | Giao diện | Figma, /task230 (D13) |

### Nhóm 4: Khung đỏ (ảnh 5)

| # | Góp ý | Trước → Sau | Loại | Chỗ sửa |
|---|---|---|---|---|
| R1 | Tiêu đề nêu rõ giá trị bị từ chối | "Change not approved" → "Not approved: new goal S$12,000". End date viết theo cùng luật "Headline names the declined value": "Not approved: new end date {date}" | Chữ | PRD 5.5, 9 |
| R2 | "Reason from Agathos:" | `Reason: "{decisionNote}"` → `Reason from Agathos: "{decisionNote}"`. Chỉ có trong ảnh, anh chốt làm (04/12/2026 chiều) | Chữ | PRD 5.5, 9 |

### Nhóm 5: Tax-Deductible Donations (ảnh 6)

| # | Góp ý | Trước → Sau | Loại | Chỗ sửa |
|---|---|---|---|---|
| T1 | Tên mục | "Tax deductibility" → "Tax-Deductible Donations" | Chữ | Figma, /task230 |
| T2 | Câu giải thích | "Set the minimum donation amount required for donors to qualify for a tax deduction. This amount is based on your organisation's receipting policy. Leave it at 0 if every donation qualifies." → "Set the smallest donation that qualifies for a tax deduction, based on your organisation's internal policy." Ô vẫn nhận 0 (anh chốt chiều 04/12/2026) | Chữ | Figma, /task230 |
| T3 | Đưa câu giải thích lên ngay dưới tiêu đề, trước ô nhập | Đổi vị trí | Giao diện | Figma, /task230 |

### Nhóm 6: Menu trái Manage Project (ảnh 7)

| # | Góp ý | Trước → Sau | Loại | Chỗ sửa |
|---|---|---|---|---|
| S1 | Chia nhóm "Set Up, While Live, and Wrap Up" | Hiện tại: Project Information, Giving Settings, Updates, Impact Report, Human Resource, Items, Transactions → **Set Up** (Project Information, Giving Settings, Item Donations, Volunteers), **While Live** (Updates, Transactions), **Wrap Up** (Impact Report). Mục nào vào nhóm nào thì câu chữ không ghi, xem D7 | Giao diện | Menu |
| S2 | Đổi tên | "Human Resource" → "Volunteers" | Chữ | Menu |
| S3 | Đổi tên | "Items" → "Item Donations" | Chữ | Menu |
| S4 | Đổi tên | "Transaction" → "Transactions" | Không cần làm: prototype đã ghi "Transactions" | — |
| S5 | "Icons were updated to match the new labels" | Đổi icon 3 mục: Volunteers, Item Donations, Transactions. Các icon khác giữ nguyên. Xem D5 | Giao diện | Menu |
| S6 | "the active tab is marked with a highlighted background and accent colour" | Bản hiện tại đã có cả hai: nền xanh nhạt `#F2F8FE` và vạch xanh `#2A64CD` bên phải. Giữ nguyên | Không cần làm | — |
| S7 | "Back to Project Page" viết hoa chữ P | "Back to Project page" → "Back to Project Page", cho khớp "Back to Event Page" (anh chốt chiều 04/12/2026) | Chữ | Menu |
| S8 | Kiểu nút quay lại: viền xám, chữ đen | Chỉ có trong ảnh, không có lý do. Anh chốt giữ kiểu hiện tại (04/12/2026 chiều) | Bỏ | — |
| S9 | Bỏ mũi tên ">" cuối mỗi mục | Bỏ mũi tên ở menu desktop. Chỉ có trong ảnh, anh chốt làm (04/12/2026 chiều) | Giao diện | `assets/task230.css` |

### Nhóm 7: Menu trái Manage Event (ảnh 8)

| # | Góp ý | Trước → Sau | Loại | Chỗ sửa |
|---|---|---|---|---|
| E1 | "grouped into Set Up and Event Day (Attendees, Check-In)" | **Set Up** (Event Information, Tickets & Forms, System Messages), **Event Day** (Attendees, Scan Ticket, Orders). Icon giữ nguyên hết | Giao diện | Menu |
| E2 | Đổi tên | "Attendees Information" → "Attendees" | Chữ | Menu |
| E3 | Đổi tên | "Back to Event" → "Back to Event Page" | Chữ | Menu |
| E4 | Mục "System Messages" | Production đã có (anh gửi ảnh 04/12/2026 chiều: Event Information, Tickets & Forms, Attendees Information, System Messages, Scan Ticket). Bản prototype thiếu. Em thêm vào nhóm Set Up, sau Tickets & Forms, như ảnh góp ý. Icon phong bì như production | Giao diện | Menu |
| E5 | Menu đề xuất không có "Orders" | Orders là trang đang mở của Financial report phía event. Team đã duyệt tên này ở vòng v3 (comment M1) | Chốt theo D3 (anh, 04/12/2026 chiều) | Menu |
| E6 | Câu chữ ghi "Check-In", menu đang ghi "Scan Ticket" | Giữ "Scan Ticket" (D4) | Chốt theo D4 (anh, 04/12/2026 chiều) | — |

### Đếm theo loại

| Loại | Số mục | Các mục |
|---|---|---|
| Chữ | 20 | M1–M3, M5–M8, P1, P2, W1, W2, R1, R2, T1, T2, S2, S3, S7, E2, E3 |
| Giao diện | 7 | W3, T3, S1, S5, S9, E1, E4 |
| Mới | 2 | M4, M9 |
| Giữ nguyên, đã chốt | 2 | E5, E6 |
| Không cần làm | 2 | S4, S6 |
| Bỏ (chỉ có trong ảnh) | 1 | S8 |

Có 4 mục phải chốt trước khi làm: M4, T2, E5, E6.

Phần sửa trong repo chỉ có 2 chỗ:
- **Nhóm 1–4 → PRD:** toàn bộ là chữ.
- **Nhóm 6–7 → menu:** đổi tên 4 mục, chia nhóm, thêm tiêu đề nhóm, 3 icon mới.
- Nhóm 5 và W3 nằm trong Figma, em không sửa gì trong repo.

---

## Quyết định, mặc định em chọn (anh đổi được)

- **D1. Phía chủ project (nhóm 1–5): sửa chữ trong PRD, và dựng trang Giving Settings trên /task230 (cập nhật chiều 04/12/2026).**
  - Buổi sáng chỉ sửa PRD vì chưa có ảnh. Anh gửi ảnh xong thì em dựng trang.
  - Field lấy đúng theo ảnh production: Currency, Fundraising Goal, Fundraising Start Date, Fundraising End Date, Minimum Tax-deductible Amount, nút Save. Em không thêm field nào.
- **D2. Chỉ làm theo câu chữ (anh chốt 04/12/2026).**
  - Bỏ những gì chỉ có trong ảnh: S8, và phần đưa giá trị lên dòng tiêu đề ở P1. (Chiều 04/12/2026 anh chốt làm S7, W2, R2, S9. E4 production đã có.)
  - Kiểu dáng lấy từ UI Agathos đang có: mục menu, mục đang mở, nút quay lại, mũi tên, màu, font giữ nguyên từng pixel.
- **D3. Giữ "Orders" trong Manage Event, đặt cuối nhóm Event Day.**
  - Lý do: Orders là trang Financial report đang mở. Bỏ đi thì trang đó không còn mục menu.
  - Em không tự đặt tên nhóm mới.
- **D4. Giữ "Scan Ticket".**
  - Câu chữ có liệt kê riêng các tên được đổi: "Attendees Information" → "Attendees", "Back to Event" → "Back to Event Page". Scan Ticket không nằm trong danh sách đó.
  - "Check-In" chỉ xuất hiện trong ngoặc khi nói về nhóm.
- **D5. Icon (anh chọn (a) ngày 04/12/2026).**
  - Chỉ đổi 3 icon. Em vẽ cùng nét với bộ icon hiện có: khung 24×24, nét 1.6, đầu nét tròn, hiện ở cỡ 20px như các mục khác.
    - Item Donations: hình hộp.
    - Transactions: hình hoá đơn.
    - Volunteers: bàn tay đỡ trái tim.
  - Thêm icon mới, không xoá icon cũ, vì Attendees vẫn dùng icon 3 người.
  - Anh có SVG của production thì em thay vào.
- **D6. Kiểu tiêu đề nhóm.**
  - Production chưa có tiêu đề nhóm trong menu, nên em dùng lại kiểu nhãn nhóm đang có trong repo: `.hp-nav-menu .grp` ở `assets/home.css` dòng 410. Thông số: 12px, đậm 700, giãn chữ .1em, in hoa, màu `#98A0AE`.
  - Kiểu này em làm cho menu điện thoại của Home ngày 11/09/2026 (commit fdd4a13), không lấy từ ảnh production.
  - Chữ ghi đúng như câu chữ: "Set Up", "While Live", "Wrap Up", "Event Day". CSS chuyển thành chữ in hoa.
- **D7. Mục nào vào nhóm nào trong Manage Project.**
  - Câu chữ chỉ có tên 3 nhóm. Chỉ ảnh mới cho biết mục nào vào nhóm nào. Em lấy theo ảnh, vì không có nguồn khác: bảng ở mục S1.
  - Manage Event: câu chữ ghi nhóm Event Day gồm Attendees và Scan Ticket, các mục còn lại vào Set Up. System Messages (E4) cũng vào Set Up, sau Tickets & Forms, như ảnh góp ý.

Trên điện thoại, menu là một dropdown dùng chung dữ liệu với menu desktop. Nên dropdown cũng đổi tên, đổi icon và có tiêu đề nhóm giống menu desktop.

- **D8. Cách dựng /task230.**
  - Nội dung bên phải (Transactions của project, Orders của event) là màn hình đã có ở /financial-report.
  - Vì vậy `task230.html` chép khung của `financial-report.html` (khác đúng 3 dòng: tiêu đề trang, thêm `task230.css`, thêm `task230.js`) và dùng lại `assets/financial-report.js`.
  - `assets/task230.js` khai báo `window.MP_VARIANT`, gồm menu mới, 3 icon, chữ của nút Back, thanh review, tab Giving Settings và các nút của nó. `financial-report.js` đọc biến này: `git diff --numstat` ra 20 dòng thêm, 7 dòng bỏ.
  - Các chỗ móc: menu, icon, nút Back, thanh review, thêm tab (`tabs`), trang của tab (`pages`), mục menu mở tab (mục thứ 4 của mỗi dòng menu), thêm nút (`act`), và cho `task230.js` gọi lại `render`.
  - Không có biến này thì /financial-report ra đúng từng byte như trước: đã so 12 route.
  - **Menu mới chỉ có ở /task230.** /financial-report giữ nguyên bản v6.
  - Lý do: không phải chép 833 dòng của `financial-report.js`, và phần ngoài menu chắc chắn giống hệt màn hình đã có.
- **D9. Thanh review của /task230** dùng đúng kiểu thanh review của /financial-report. Thanh này không thuộc thiết kế.
  - Tiêu đề "Task #230" và 3 tab: Manage Project (Transactions), Giving Settings, Manage Event. Không có công tắc Data.
  - Ở Giving Settings có thêm nhóm **State**: No request, Pending, Approved, Not approved. Bấm để chuyển nhanh giữa các trạng thái trong Figma. Bấm thao tác trên trang (gửi, rút, bỏ qua) thì không nút nào sáng nữa.
  - Nút **Checklist** ở góc phải mở bảng checklist bằng tiếng Anh (anh yêu cầu chiều 04/12/2026).
- **D10. "Reason for Change" dùng cả trong View Request.** Trong Figma, View Request ghi cùng nhãn "Why does this need to change?" với modal xin đổi. M6 đổi nhãn này, nên em đổi ở cả hai chỗ cho khớp.
- **D11. Nút Cancel (M9).** Production chưa có modal nào có 2 nút.
  - Em dùng kiểu nút viền của Agathos: viền 1px và chữ màu `#2254AC`, nền trắng, giống nút "Back to Project Page".
  - Cỡ bằng nút chính production: 244 × 54, chữ 18px đậm 600. Hai nút cách nhau 20px như cặp nút trong Figma.
  - Nút "Submit for Review" giữ cỡ 244 × 54 của nút "Send Request".
- **D12. Số mẫu lấy theo Figma:**
  - Goal S$1,000,000, xin đổi sang S$1,500,000.
  - Ngày 01/04/2026 – 31/03/2027, xin đổi ngày kết thúc sang 30/09/2026.
  - Tax 50. Lý do và câu từ chối chép nguyên văn từ Figma.
  - Lý do chọn Figma: câu từ chối trong Figma nhắc tới ngày 31/03/2027. Số trong ảnh production (12,000, 04/08/2026 – 01/09/2027) không khớp với câu đó.
  - Lệch còn lại: thẻ project ở Manage Pages vẫn ghi goal của Erbil là S$60,000 (dữ liệu cũ của prototype).
- **D13. W3, màu chữ thân modal Withdraw.**
  - `#8D8D8D` trên nền trắng chỉ đạt 3.32:1. WCAG AA cần 4.5:1 cho chữ 16px.
  - Em đổi sang `#5F6368` (`--mp-sub`, màu chữ phụ đang có trong trang), đạt 6.05:1.
  - Chỉ đổi ở modal Withdraw, vì góp ý chỉ nhắc modal này. Câu mở đầu của 2 modal xin đổi và View Request cũng dùng `#8D8D8D`: xem Q8.
- **D14. Các trạng thái production chưa có: khung vàng, khung đỏ, View Request, Withdraw.**
  - Bố cục, câu chữ và màu lấy theo Figma.
  - Kích thước lấy theo thành phần production: khung (padding 12, chữ 14px, dòng cao 20px, icon 20px), ô xám (cao 44px), nút (244 × 54), modal (rộng 800px).
  - Figma có thể là bản cũ, nên mọi kích thước Figma khác production thì em theo production.
  - Câu chữ ngoài góp ý giữ như Figma. Ví dụ khung vàng của end date ghi "change end date to 30/09/2026". PRD 5.3 ghi chung "change to {requestedValue}", em không sửa PRD.
- **D15. Ô ngày kết thúc trong modal: gõ tay theo dạng DD/MM/YYYY**, vì chưa có ảnh bộ chọn ngày (G1).
  - Nút "Submit for Review" chỉ bấm được khi ô lý do có chữ, và giá trị mới hợp lệ, khác giá trị cũ.
  - Với End Date, "hợp lệ" nghĩa là ngày có thật và sau ngày bắt đầu.
  - Không có câu báo lỗi (G3).

## Câu hỏi

**Cho anh:**
- **Q8 (W3):** câu mở đầu của 2 modal xin đổi và của View Request cũng là chữ xám `#8D8D8D` (3.32:1), giống modal Withdraw. Góp ý chỉ nhắc modal Withdraw nên em chỉ sửa ở đó. Có đổi luôn mấy chỗ này sang `#5F6368` không?
- ~~**Q6 (E4)**~~: production đã có System Messages (anh gửi ảnh chiều 04/12/2026). Đã thêm vào menu.
- ~~**Q9 (S8)**~~: anh chốt chiều 04/12/2026, giữ nút Back như production.
- ~~**Q7 (S7)**~~: anh chốt chiều 04/12/2026, đổi thành "Back to Project Page". Đã làm.

**Cho team:**
- **Q1 (M4):** thời gian phản hồi thật là bao lâu? Chưa có số thì em không thêm câu này.
- ~~**Q2 (T2)**~~: anh chốt chiều 04/12/2026, ô vẫn nhận 0. Không cần hỏi team.
- ~~**Q3 (E5)**~~: anh chốt không cần hỏi, giữ Orders cuối Event Day (D3).
- ~~**Q4 (E6)**~~: anh chốt không cần hỏi, giữ "Scan Ticket" (D4).
- **Q5:** trong PRD còn mấy câu giống câu được góp ý, nhưng file không nhắc tới. Theo mặc định em **không sửa** những câu này:
  - Email "not approved" (PRD mục 7, dòng 311 sau khi sửa): "You can send a new request whenever you need to." File góp ý đã bỏ cụm "whenever you need to" ở modal Withdraw.
  - View Request khi bị từ chối (PRD mục 9, dòng 412): "This setting stays as it is." File góp ý chê câu này chung chung ở modal Withdraw.
  - Giờ trên thông báo in-app (PRD mục 7, dòng 244): `HH:mm - DD/MM/YYYY`. File góp ý đổi sang kiểu "12 Nov 2026, 10:58" cho khung vàng.

  Có sửa luôn những câu này không?

## Phạm vi theo file

**Tạo mới:**
- `task230.html`: chép từ `financial-report.html`, khác 3 dòng (D8).
- `assets/task230.js`: menu mới, 3 icon, chữ của nút Back, thanh review (`window.MP_VARIANT`). Trang Giving Settings, 4 modal, các trạng thái, popup Checklist.
- `assets/task230.css`: kiểu tiêu đề nhóm (D6), trang Giving Settings, modal, nút và popup Checklist.

**Sửa:**
- **`PRD-change-requests.md`:**
  - Mục 5.2: tiêu đề 2 modal, câu mở đầu, nhãn, placeholder, nút Cancel / Submit for Review.
  - Mục 5.3: khung vàng, câu chính của modal Withdraw.
  - Mục 5.5: tiêu đề khung đỏ.
  - Mục 9: bảng câu chữ.
  - Dòng "Last updated".
  - Ngoài các chỗ trên thì không sửa gì khác.
- **`assets/financial-report.js`:** `git diff --numstat` ra 20 dòng thêm, 7 dòng bỏ, để đọc `window.MP_VARIANT`:
  - menu, icon, chữ nút Back, thanh review;
  - vẽ tiêu đề nhóm khi menu có mục `['-', tên nhóm]`;
  - tab thêm, trang của tab, mục menu mở tab, nút thêm (D8).

**Không sửa:** `financial-report.html`, `assets/financial-report.css`, `assets/finance-data.js`, các trang khác.

## Kiểm tra nghiệm thu (đã chạy 04/12/2026)

- **/financial-report không đổi:**
  - Em vẽ 10 route bằng script node, với `financial-report.js` bản HEAD và bản mới, rồi so file kết quả. Kết quả **giống từng byte** (273,044 byte). Các route: 6 route Manage Project/Event (có đủ 3 trường hợp Data), 3 tab Manage Pages, và không có hash.
- **/task230, phần ngoài menu:** với cả 10 route, phần ngoài `<aside class="mp-side">` giống hệt /financial-report.
- **Menu Manage Project:**
  - Set Up: Project Information, Giving Settings, Item Donations, Volunteers.
  - While Live: Updates, Transactions.
  - Wrap Up: Impact Report.
  - Mục đang mở: Transactions. Nút: "Back to Project Page" (đổi chiều 04/12/2026, S7).
- **Menu Manage Event:**
  - Set Up: Event Information, Tickets & Forms, System Messages (thêm chiều 04/12/2026, E4).
  - Event Day: Attendees, Scan Ticket, Orders.
  - Mục đang mở: Orders. Nút: "Back to Event Page".
- Dropdown điện thoại có đúng các nhóm và mục như menu desktop.
- **Icon:** chỉ Item Donations, Volunteers, Transactions đổi. 9 icon còn lại giống từng byte bản cũ. 3 icon mới đã xuất ra ảnh để xem (bằng QuickLook): cùng độ dày nét và đầu nét tròn với bộ cũ.
- Trong HTML của /task230 không còn "Human Resource", "Attendees Information", ">Items<", "Back to Event<".
- **Thanh review:** đứng ở project thì sáng "Manage Project", ở event thì sáng "Manage Event", ở Manage Pages thì không sáng tab nào.
- **PRD:**
  - Hết các câu cũ: "Why does this need to change?", "Change requested", "Change not approved", "Sent on {requestedAt}". Đếm bằng grep: 0.
  - Vẫn còn "Withdraw This Request?" và `Reason: "{decisionNote}"` (D2).
  - Các dòng 244, 311 và 412 giữ nguyên (Q5).
- **Server và cú pháp:**
  - `node --check` cả 2 file JS: đạt.
  - curl qua server local tắt cache: /task230 và 6 file asset đều trả 200, có `Cache-Control: no-store`.
- **Chưa kiểm:** chưa xem bằng mắt trên trình duyệt, cả desktop lẫn phone. Không chạy Chromium headless.

**Lần 2, Giving Settings (chiều 04/12/2026):**
- **/financial-report không đổi:** so `financial-report.js` bản HEAD với bản mới trên 12 route (10 route cũ, thêm `#/manage/erbil/giving` và `#/manage/concert/giving`). Kết quả **giống từng byte** (324,950 byte). Không có `task230.js` thì tab giving không tồn tại, nên 2 route đó ra trang Transactions và Orders như cũ.
- **/task230, phần ngoài menu:** trên Transactions của Erbil, Orders của Concert và Invoices của Sunny, phần ngoài `<aside class="mp-side">` giống hệt /financial-report.
- **Menu:** ở Giving Settings thì mục Giving Settings sáng. Giving Settings và Transactions bấm qua lại được. Các mục khác vẫn báo "Not part of this prototype" như cũ.
- **Các trạng thái:** em chạy `task230.js` bằng node, qua đủ các bước. Chữ hiện ra đúng như sau:
  - Xanh: "This project is live, so changes here need to be reviewed by Agathos." và "Request a change".
  - Vàng: "Pending review", "Sent 27 Jul 2026, 21:48 — change to S$1,500,000", "View Request", "Withdraw". End date: "Sent 31 Jul 2026, 10:31 — change end date to 30/09/2026".
  - Đỏ: "Not approved: new end date 30/09/2026", "Dismiss", "Reason: “Closing in September … close it early.”"
  - Modal Goal: "Change Fundraising Goal", 2 câu mở đầu mới, "Current Fundraising Goal", "New Fundraising Goal *", "Reason for Change *", placeholder, "0 / 500", "Cancel", "Submit for Review".
  - Modal End Date: "Change End Date", 2 câu mở đầu mới, "Current Fundraising Period" với "01/04/2026 - 31/03/2027", placeholder riêng.
  - View Request: "Change Request", "Current Fundraising Goal", "Requested", "Reason for Change *", "108/500", "Withdraw Request", "Close".
  - Withdraw: "Your request to change the goal to S$1,500,000 will be cancelled. The goal stays at S$1,000,000, and you can send a new request later." End date ra câu tương tự với 30/09/2026 và 31/03/2027.
  - Gửi goal 1,200,000 thì khung vàng ghi "Sent 4 Dec 2026, 12:52 — change to S$1,200,000" (giờ lúc chạy).
  - Ngày 31/02/2027 không gửi được. Gửi 15/05/2027 thì lên khung vàng.
  - Rút thì về khung xanh. Bấm Dismiss ở khung đỏ thì về khung xanh.
- **Popup Checklist:** 34 dòng, chia 7 nhóm, mỗi dòng ghi Before → After. Phần tóm tắt (sau S7): Done 26, Waiting on a decision 5, Kept as is 5, Already in place 2. Khớp với cột /task230 của bảng tóm tắt ở trên.
- **Độ tương phản (W3):** tính theo công thức WCAG: `#8D8D8D` 3.32:1, `#5F6368` 6.05:1.
- **Server và cú pháp:** `node --check` cả 2 file JS: đạt. curl /task230 và 6 file asset: đều 200, có `Cache-Control: no-store`.
- **Chưa kiểm:** chưa xem bằng mắt trên trình duyệt. Chưa thử bàn phím trên trình duyệt (Tab trong modal, Esc). Chưa xem phone.

**Những chỗ lệch production em thấy khi đo, chưa sửa** (ngoài phạm vi góp ý, khung menu dùng chung với /financial-report):
- Menu trái của khung đang có thấp hơn production khoảng 14–15px. Ví dụ đỉnh chữ "Manage Project" production ở 197.5, khung đang có ở 183. Thẻ bên phải thì khớp.
- Breadcrumb production có thể là chữ 14px. Khung đang có dùng 15px. Em đo chưa chắc.
- Ảnh Figma khác production ở nhiều kích thước: menu trái, ô nhập, khoảng cách nhãn. Em theo production như anh dặn.

## Ước lượng thời gian

**Phần làm được với màn hình đang có:**

| Bước | Ngày | Cộng dồn |
|---|---|---|
| 1. Plan này (viết, sửa theo D2 và D5, chuyển sang /task230) | 0.1 | 0.1 |
| 2. PRD mục 5 và 9 (M1–M9, P1–P2, W1, R1) | 0.15 | 0.25 |
| 3. Trang /task230: HTML, thanh review, chỗ móc trong `financial-report.js` (D8, D9) | 0.15 | 0.4 |
| 4. Menu: tên, nhóm, tiêu đề nhóm, 3 icon, dropdown điện thoại (S1–S3, S5, E1–E3) | 0.15 | 0.55 |
| 5. Kiểm tra (node, so byte, curl), ghi log | 0.1 | 0.65 |

**Giving Settings trong /task230, khi anh gửi ảnh, cộng thêm:**

| Bước | Ngày | Cộng dồn |
|---|---|---|
| 6. Tab Giving Settings trong /task230, dùng lại menu ở trên | 0.15 | 0.8 |
| 7. Các ô Currency, Goal, Start/End Date và mục Tax-Deductible Donations (T1–T3), theo ảnh production | 0.25 | 1.05 |
| 8. 3 trạng thái khung (xanh, vàng, đỏ), thanh review để chuyển trạng thái | 0.25 | 1.3 |
| 9. 2 modal xin đổi, modal View Request, modal Withdraw (W3) | 0.35 | 1.65 |
| 10. Kiểm tra, ghi log | 0.1 | 1.75 |
| 11. Nút Checklist và popup tiếng Anh (anh thêm) | 0.05 | 1.8 |

Bước 6–11 đã làm xong chiều 04/12/2026. Đây là số ước lượng, em không bấm giờ thật.

**Khi anh gửi đủ G1–G7, ước lượng thêm:**

| Bước | Ngày | Cộng dồn |
|---|---|---|
| 12. Bộ chọn ngày (G1), màu nút (G2), câu lỗi (G3), toast (G4) | 0.3 | 0.3 |
| 13. Phone (G5) | 0.2 | 0.5 |
| 14. View Request khi đã duyệt hoặc bị từ chối (G6), nếu có | 0.1 | 0.6 |
| 15. Thay icon (G7), sửa theo Q1–Q8 | 0.1 | 0.7 |

## Nhật ký

- 04/12/2026: viết plan. Chưa làm.
- 04/12/2026: anh chọn phương án (a) cho icon, và chốt chỉ làm theo câu chữ vì ảnh do AI tạo, không chính xác. Giao diện khớp từng pixel với UI Agathos đang có.
  - Sửa D2.
  - Bỏ 6 mục chỉ có trong ảnh: W2, R2, S7, S8, S9, E4.
  - S6 thành "Không cần làm".
  - Thêm D5–D7, Q6, Q7.
  - Thời gian theo D1 giảm từ 0.65 xuống 0.55 ngày.
  - Chưa làm.
- 04/12/2026: anh giao URL /task230, chỉ làm trên màn hình đã có, làm xong hết rồi dừng.
  - Đổi tên plan từ `docs/manage-page-improvements-plan.md` thành `docs/task230-plan.md`. File cũ chưa từng đưa vào git.
  - Thêm D8 (dựng /task230 bằng cách dùng lại `financial-report.js`) và D9 (thanh review).
  - Thời gian phần đã có thành 0.65 ngày, vì thêm bước dựng trang /task230.
  - **Đã làm:**
    - Tạo `task230.html`, `assets/task230.js`, `assets/task230.css`.
    - Thêm 10 dòng, sửa 2 dòng trong `assets/financial-report.js`.
    - Sửa mục 5.2, 5.3, 5.5, 9 và dòng "Last updated" của `PRD-change-requests.md`.
  - **Đã kiểm:** xem mục "Kiểm tra nghiệm thu".
  - **Chưa làm, đang chờ:**
    - Giving Settings và các trạng thái của luồng xin đổi: chờ ảnh của anh.
    - Q1–Q7: chờ anh hoặc team trả lời.
    - Icon production của 3 mục: chờ anh, nếu có (D5).
  - Chưa xem bằng mắt.
- 04/12/2026 chiều: anh gửi 6 ảnh Giving Settings (3 production, 3 Figma). Anh dặn Figma có thể là bản cũ, kích thước theo production.
  - **Đã làm:**
    - Tab Giving Settings trên /task230: thẻ, 3 khung, 4 modal, nút State trên thanh review.
    - Nút Checklist ở góc phải thanh review, mở bảng tiếng Anh.
    - Thêm chỗ móc trong `assets/financial-report.js`, tổng cộng 20 dòng thêm, 7 dòng bỏ.
    - Thêm D10–D15, Q8, mục "Anh cần gửi thêm" (G1–G8).
  - **Đã kiểm:** xem "Kiểm tra nghiệm thu", lần 2.
  - Anh nhắc không đo ảnh kỹ quá với thay đổi cơ bản. Em ghi vào memory, và dừng đo thêm.
  - Anh sửa popup Checklist: bỏ trạng thái "Waiting on screenshots", bỏ cột PRD, bỏ chữ "Image only", ghi Before → After. Em đã sửa. Popup giờ tóm tắt: Done 25, Waiting on a decision 6, Kept as is 6, Already in place 2.
  - Anh chốt S7: "Back to Project page" → "Back to Project Page". Em đã sửa. Tóm tắt thành Done 26, Waiting on a decision 5, Kept as is 5, Already in place 2.
  - Anh chốt G2: nút bấm được dùng xanh đậm primary. Code đã dùng `#2254AC`, không phải sửa. G3 viết lại thành 7 trường hợp cụ thể, ghi rõ modal nào và khi nào (G3a–G3g).
  - Anh chốt làm W2, R2, S9. E4: production đã có System Messages (anh gửi ảnh), em thêm vào menu.
    - W2: tiêu đề modal Withdraw thành "Withdraw Request" (trang và PRD 5.3, 9).
    - R2: khung đỏ ghi "Reason from Agathos: “…”" (trang và PRD 5.5, 9). Email "not approved" trong PRD vốn đã ghi "Reason from Agathos".
    - S9: ẩn mũi tên cuối mục ở menu desktop, bằng CSS trong `assets/task230.css`.
    - E4: thêm "System Messages" (icon phong bì) vào nhóm Set Up của Manage Event. Bấm vào thì báo "Not part of this prototype", giống các mục khác.
    - S8 còn lại, chờ Q9.
  - Anh chốt: S8 giữ nguyên; E5, E6 không cần hỏi (giữ Orders cuối Event Day, giữ "Scan Ticket"). Popup Checklist: Done 30, Waiting on a decision 1 (M4), Kept as is 1 (S8), Already in place 2.
  - Anh chốt T2: ô Tax vẫn nhận 0, bỏ câu hỏi Q2.
  - Popup Checklist giờ tóm tắt: Done 30, Waiting on a decision 3, Kept as is 1, Already in place 2.
  - Chưa xem bằng mắt.
- 04/12/2026 chiều: anh ra lệnh commit và push. Toàn bộ phần /task230 (6 file: `task230.html`, `assets/task230.js`, `assets/task230.css`, `assets/financial-report.js`, `PRD-change-requests.md`, plan này) đưa lên main trong một commit, cùng với dòng log này. Vercel tự deploy. Chưa xem bằng mắt trên trình duyệt.
