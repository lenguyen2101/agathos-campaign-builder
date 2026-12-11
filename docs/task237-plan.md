# /task237: cách trình bày các mức Love Gift trong luồng Donate (GitLab #237)

**Trạng thái (11/12/2026):** anh duyệt plan theo mặc định D1–D6, xem và sửa qua nhiều vòng trên localhost, rồi ra lệnh commit và push lên main. Còn mở: Q1 (bộ 10/15/20 dùng ở đâu), chữ của 3 mức chờ team duyệt (D2).

## Nguồn

- **Issue #237** "Improving representation of love gift tiering" (Josias):
  - *"Give.asia has made changes to their UI lately. The team feels that the way they have represented the tiering of their love gifts is more meaningful and grounds the love gift amount for the donor."*
  - *"Study in-depth the changes Give.asia made to its UI and see what we can adapt"*
  - *"Design an improved UI to represent our current love gift tiers (10/15/20 & 5/10/15) that fits with our current donation UI and flow."*
- **Anh giao (11/12/2026):** *"A gửi step by step donation flow, em làm pixel perfect giúp anh, task #237. Bản web code còn xấu lắm, em mới cho đẹp và học hỏi Give Asia luôn đi, đừng bị gò bó popup Donation phải nhỏ hay gì hết, cứ sáng tạo"*.

### Luồng Donate trên production (7 ảnh anh chụp, agathos.be/projects/HCSA-Community-Services-130753, desktop)
1. **Trang project:** "324 days to go", pill "Tax-deductible", "S$990 Raised", 4 người donate, nút "Give", "Breakdown of total raised ▾". Khung "Our Giving Guarantee". "Recent Donations": wobblywombat S$20 (05/12/2026), guest S$950 (01/12/2026), guest S$10 (01/12/2026). Tên "HCSA Community Services", "by HCSA Community Services", Bookmark, Share, chip "Community-building", "Registered Charity".
2. **Modal "Donate" lúc mở:**
   - "Donation Amount:" với ô "S$ Enter amount".
   - "Love Gift to Agathos: (i)" với ô "S$" và menu "5% ▾".
   - "Total Donation: S$0".
   - "Payment Method": khung nét đứt "Click here to select payment method".
   - Nút "Continue" màu xám (chưa bấm được).
3. **Nhập 100:** love gift tự ra S$5, "Total Donation: S$105".
4. **Mở menu:** 5%, 10%, 15%, Other Amount.
5. **Bấm (i):** popup có logo, "Leave the team a love gift", "Join us in supporting more partners, with no platform fees.", ảnh team, nút "Okay! Back to page".
6. **Bấm chọn payment:** màn "Select Payment Method" (nút back, X): "Credit card" (Mastercard, Visa, American Express, UnionPay, JCB, "Powered By AXS") và "PayNow" ("For Singapore Only", "Powered By AXS").
7. **Sau khi chọn:** khung "Credit card / Powered By AXS / Change >", nút "Continue" màu xanh. Menu love gift lúc này ghi "Other", vẫn S$5.

Project này dùng bộ **5/10/15**. Em chưa thấy chỗ nào dùng bộ 10/15/20 (Q1).

### Give.asia (1 ảnh trong issue)
- Trang thanh toán chia 2 cột: bên trái là chiến dịch (ảnh, tên, "Secure donation"); bên phải là tổng tiền lớn ("SGD 112.00"), "You're purchasing", ô tip, các nút thanh toán.
- Ô "Support Give.Asia with a tip ❤️" ghi sẵn số tiền ("SGD 12.00"), bên dưới có một câu vì sao cần tip ("Charities rely on Give.Asia as a FREE platform…").
- Bấm ô tip thì mở khung bên phải:
  - ảnh team, "OUR PURPOSE", một câu sứ mệnh;
  - câu mời tip;
  - 4 mức, **mỗi mức ghi số tiền (không ghi %)**, kèm **một câu nói số tiền đó trả cho việc gì**. Mức đang chọn có viền và nền màu;
  - ô tự nhập ở cuối.
- Nút thanh toán chính là nút donate ("Donate with credit/debit card", "Donate with PayNow"…), không có màn chọn riêng.

Chưa có (không chặn việc dựng): Give.asia trên điện thoại, khi donate số tiền khác, cuối khung tip. Luồng mua vé event (Get Tickets) có Love Gift.

## Học được gì, dùng vào đâu

| Give.asia | Agathos hiện tại | Đề xuất |
|---|---|---|
| Mỗi mức ghi **số tiền** | Ghi **%**, số tiền nằm ở ô bên cạnh | Mỗi mức ghi số tiền lớn, % nhỏ bên cạnh ("S$10 · 10%"). Chưa nhập số tiền donate thì chỉ hiện %. |
| Mỗi mức có **một câu nói tiền đó dùng vào việc gì** | Không có | Mỗi mức một câu (D2, chờ team duyệt chữ). |
| Các mức là **thẻ nằm sẵn**, thấy hết cùng lúc | Menu thả xuống | Thẻ chọn, thấy hết cùng lúc (D1). |
| Ảnh team và câu sứ mệnh nằm ngay chỗ chọn tip | Nằm trong popup (i), phải bấm mới thấy | Đưa ảnh team, "Leave the team a love gift" và câu "Join us in supporting more partners, with no platform fees." vào ngay đầu phần Love Gift (D4). |
| Tổng tiền lớn, dễ thấy | "Total Donation" cỡ chữ thường | Khung tổng: Donation Amount, Love Gift to Agathos, Total Donation in lớn. |
| Chọn cách thanh toán ngay trên trang | Màn "Select Payment Method" riêng | 2 thẻ Credit card / PayNow nằm ngay trong panel (D3). |

Giữ nguyên chữ của production: "Donate", "Donation Amount", "Love Gift to Agathos", "Total Donation", "Payment Method", "Credit card", "PayNow", "For Singapore Only", "Powered By AXS", "Other Amount", "Continue".

## Thiết kế đề xuất

**Desktop:** panel Donate rộng khoảng 1000px, 2 cột (anh cho phép không giữ modal nhỏ).
```
┌──────────────────────────────────────────────────────────────────────────┐
│ Donate                                                                ✕ │
├───────────────────────────┬──────────────────────────────────────────────┤
│ [ảnh project]             │ Donation Amount                              │
│ HCSA Community Services   │ S$ [ 100                                   ] │
│ by HCSA Community Services│                                              │
│ ✓ Tax-deductible          │ Love Gift to Agathos                         │
│ 🛡 Our Giving Guarantee…   │ ┌[ảnh team] Leave the team a love gift ────┐ │
│                           │ │ Join us in supporting more partners,     │ │
│                           │ │ with no platform fees.                   │ │
│                           │ └──────────────────────────────────────────┘ │
│                           │ ┌ S$5   · 5%  ─ <câu mức 1> ───────────────┐ │
│                           │ ┃ S$10  · 10% ─ <câu mức 2>     (đang chọn)┃ │
│                           │ └ S$15  · 15% ─ <câu mức 3> ───────────────┘ │
│                           │ ┌ Other Amount   S$ [      ] ──────────────┐ │
│                           │                                              │
│                           │ Donation Amount                      S$100   │
│                           │ Love Gift to Agathos                  S$10   │
│                           │ Total Donation                       S$110   │
│                           │                                              │
│                           │ Payment Method                               │
│                           │ [Credit card ▣▣▣▣▣]  [PayNow  SG only]       │
│                           │ [               Continue                   ] │
└───────────────────────────┴──────────────────────────────────────────────┘
```
**Điện thoại:** panel phủ toàn màn hình, 1 cột, nút Continue và Total Donation dính ở đáy.

**Trang /task237:**
- Trang project: dùng nguyên trang của /task219 (Sayang Kalimantan 2026), theo lời anh lúc đang dựng. Chỉ khác 3 chỗ: nút "Give" mở panel mới; câu trong badge Giving Guarantee (anh đổi); ảnh slide không còn 2 nút mũi tên (anh bỏ). Bấm badge mở cửa sổ Giving Guarantee như /task219.
- Bấm "Give" mở panel mới và chạy thật: nhập số tiền, chọn mức, Other Amount, chọn cách thanh toán, Continue. Continue chỉ hiện thông báo "Opens the AXS payment page, as today".
- Thanh review: chuyển bộ mức **5/10/15** ↔ **10/15/20**; chuyển **Desktop** ↔ **Phone** (khung điện thoại).

## Anh chọn giúp (em ghi mặc định)

- **D1. Cách hiện các mức:**
  - **Thẻ dọc như Give.asia (mặc định).** Sau khi xem, anh đổi (11/12/2026): 4 lựa chọn xếp 2×2, nằm trong box vàng.
  - Hoặc 4 nút ngang (5% · 10% · 15% · Other), chỉ hiện câu của mức đang chọn: gọn hơn, nhưng không thấy hết các câu cùng lúc.
- **D2. Câu cho từng mức.** Em viết nháp, dựa trên chữ đã có trên production (trang chủ: *"Agathos doesn't charge platform fees. We depend on love gifts from donors like you so that we can continue supporting our partners."*; popup: *"Join us in supporting more partners, with no platform fees."*):
  - Mức 1: "Keeps Agathos free of platform fees for every cause."
  - Mức 2: "Helps our team check and support each project on Agathos."
  - Mức 3: "Helps us bring more partners and causes onto Agathos."
  - Em không viết câu kiểu "trả phí thẻ", vì phí thanh toán đang trừ vào tiền của project, nên câu đó sẽ sai. Chữ cuối cùng cần team duyệt.
- **D3. Chọn cách thanh toán ngay trong panel** (2 thẻ), bỏ màn "Select Payment Method" riêng (mặc định). Bấm Continue vẫn đi tiếp sang AXS như hiện tại.
- **D4. Đưa nội dung popup (i) vào ngay đầu phần Love Gift**, bỏ nút (i) (mặc định).
- **D5. Mức chọn sẵn:** mức đầu tiên, giống production (5% hoặc 10%).
- **D6. Chỉ làm luồng donate project.** Luồng mua vé event chờ ảnh của anh.

### Câu hỏi
- **Q1.** 10/15/20 dùng ở đâu? Project HCSA dùng 5/10/15. Trang review có nút chuyển cả 2 bộ, nên câu này không chặn việc dựng.

## File sẽ tạo

| File | Nội dung |
|---|---|
| `task237.html` | Trang review |
| `assets/task237.js` | Trang project (markup chép từ /task219), panel Donate, thanh review |
| `assets/task237.css` | Style của panel Donate, thanh review, header. Trang project dùng thẳng `task219.css` |
| `assets/img/task237/` | Logo thẻ và PayNow, avatar trên header, cắt từ ảnh chụp của anh. Ảnh slide Kalimantan bỏ 2 mũi tên (bản của /task219 giữ nguyên). Ảnh team dùng ảnh đã có (`assets/img/home/team.jpg`) |

## Kiểm tra khi xong
- Script node (không dùng trình duyệt headless):
  - tiền love gift = % × số tiền donate, làm tròn 2 số lẻ;
  - Total Donation = Donation Amount + Love Gift;
  - đổi bộ mức thì số tiền đổi theo;
  - Other Amount dùng số tự nhập;
  - Continue chỉ bấm được khi có số tiền donate và đã chọn cách thanh toán (giống production).
- `node --check`, curl local trả về 200.
- Trang project in ra giống hệt /task219, trừ nút Give và badge.

## Ước lượng thời gian

| Bước | Ngày | Cộng dồn |
|---|---|---|
| 1. Trang project: dùng lại /task219 (trước khi anh đổi: dựng HCSA, 0.25) | 0.05 | 0.05 |
| 2. Panel Donate desktop: số tiền, phần Love Gift, các mức, tổng, thanh toán, các trạng thái | 0.4 | 0.45 |
| 3. Bản điện thoại | 0.15 | 0.6 |
| 4. Thanh review (bộ mức, Desktop/Phone) | 0.05 | 0.65 |
| 5. Kiểm tra bằng node, plan, bản nháp trả lời Josias | 0.1 | 0.75 |

## Nhật ký
- 11/12/2026: anh gửi ảnh issue, em liệt kê ảnh cần chụp.
- 11/12/2026: anh gửi 7 ảnh luồng donate của project. Viết plan này. Chưa sửa code, chưa commit.
- 11/12/2026: anh duyệt (*"duyệt, start đi em rồi gửi anh link localhost review"*). Dựng `task237.html`, `assets/task237.js`, `assets/task237.css`, ảnh logo thanh toán trong `assets/img/task237/`.
- 11/12/2026, lúc đang dựng, anh: *"trang chi tiết dự án em có thể dùng của /task219"*. Đổi sang trang project của /task219: trang nạp `task219.css`; markup trang chép sang `task237.js` vì script của task219 không cho gọi từ ngoài. File của task219 không sửa. Panel bên trái giờ là Sayang Kalimantan 2026, by wallytham; bỏ pill Tax-deductible vì trang /task219 không có. Xoá 5 ảnh HCSA đã cắt (chưa track, không còn chỗ nào dùng).
- Kiểm tra: script node với DOM giả **92/92 qua**. Nó kiểm:
  - trang project giống /task219 trừ nút Give và badge;
  - S$100 ra S$5/S$10/S$15 và S$10/S$15/S$20, Total S$105 (khớp production);
  - Other Amount S$7.50; 15% của S$12.34 làm tròn S$1.85;
  - Continue chỉ bấm được khi có số tiền và cách thanh toán;
  - Esc và × đóng, mở lại thì trống;
  - khung điện thoại thứ 2 mở sẵn S$100;
  - mọi ảnh có trên ổ.
  
  curl local: trang, css, js và ảnh đều 200. Chưa xem bằng mắt.
- 11/12/2026, anh gửi ảnh box vàng: *"Em update câu chữ box vàng thành như trong hình giúp a"*. Câu trong box Giving Guarantee đổi thành "Give with confidence. Every donation is protected for 12 months." Box trên trang project và box trong panel Donate dùng chung câu này nên cả hai đổi. /task219 giữ câu cũ. Kiểm tra: node 95/95 (thêm 3 bước: câu mới ở cả 2 box, câu cũ không còn); curl local thấy js mới. Chưa xem bằng mắt.
- 11/12/2026, anh: *"em lỗi popup của 219 qua luôn được ko em, anh mún demo trọn vẹn"*. Chép cửa sổ Giving Guarantee của /task219 sang `task237.js`: câu chữ, 3 hình minh hoạ, markup, cách mở và đóng. Style dùng `task219.css` đã nạp sẵn, nên trên điện thoại cửa sổ mở dạng sheet từ đáy như /task219. Bấm badge mở cửa sổ; đóng bằng ×, Esc hoặc bấm ra ngoài. Bỏ thông báo "The Giving Guarantee window is in Task #219". File task219 không sửa. Kiểm tra: node 106/106 (thêm: cửa sổ in ra giống hệt /task219; mở, khoá cuộn trang; Esc, × và bấm nền đều đóng; focus về lại badge; Esc trên cửa sổ không đóng panel); curl local thấy js mới. Chưa xem bằng mắt.
- 11/12/2026, anh: *"remove 2 cái button arrow đi em"*. 2 mũi tên nằm sẵn trong ảnh `slide-kalimantan.png` (ảnh chụp màn hình), không phải nút HTML, và repo không có bản ảnh gốc không mũi tên. Tạo `assets/img/task237/slide-kalimantan.png`: ffmpeg `delogo` lấp 2 vùng 108×110px quanh 2 vòng tròn (tâm khoảng (81, 526) và (1542, 526) trên ảnh 1621×1040), chỉ dán 2 miếng đó lên ảnh gốc nên phần còn lại giữ nguyên từng pixel. Ảnh gốc đục hoàn toàn (alpha thấp nhất 255) nên lưu RGB không đổi gì. Bên trái còn vài vệt ngang mờ do lấp từ mép vào. Trang project và ảnh trong panel Donate dùng ảnh mới; ảnh của /task219 không sửa. "1/5" và pill "Kalimantan, Indonesia" vẫn nằm trong ảnh. Kiểm tra: node 108/108; curl local ảnh mới 200. Chưa xem bằng mắt trên trang.
- 11/12/2026, anh xem panel: *"UI mới quá đẹp, hiện đại"*; lo 2 điểm: có hơn 2 cách thanh toán thì sao, và người dùng có bị ngộp trên điện thoại (team không muốn cuộn dài). Em đưa phương án A/B (thanh toán) và X/Y (điện thoại), ước chiều cao từ CSS, chưa đo thật: panel điện thoại khoảng 1,100px, màn hiện khoảng 710px. Anh chưa chọn.
- 11/12/2026, anh: *"anh đề xuất gom lại thành 2x2 cho gọn, thay vì 4 rows. 2x2 và đem vào inside box vàng thử"*. 3 mức và Other Amount xếp 2×2 (cả desktop lẫn điện thoại), nằm trong box vàng ngay dưới dòng ảnh team và "Leave the team a love gift". Mỗi ô: chấm chọn, số tiền và %, câu giải thích bên dưới; ô Other có ô nhập bên dưới. Phần thanh toán chưa đổi (chờ anh chọn A hoặc B). Kiểm tra: node 111/111 (thêm: box vàng chứa dòng team, 4 lựa chọn, đóng trước Payment Method); curl local thấy css mới. Chưa xem bằng mắt.
- 11/12/2026, anh: *"Về component thanh toán: Em thử A xem sao, và maybe B cho mobile"*. Desktop (A): mỗi cách thanh toán 1 dòng cao khoảng 60px (chấm chọn, icon, tên, "For Singapore Only · Powered By AXS", logo bên phải), thêm cách mới chỉ thêm 1 dòng. Điện thoại (B, chữ của production): 1 dòng nét đứt "Click here to select payment method"; bấm mở sheet "Select Payment Method" từ đáy với đúng các dòng của A; chọn xong sheet đóng, dòng đổi thành tên cách thanh toán, "Powered By AXS", "Change". Sheet đóng bằng ×, Esc hoặc bấm nền; Esc trên sheet không đóng panel. Bỏ dấu tick ở góc thẻ cũ (chấm chọn thay). Kiểm tra: node 123/123 (thêm: dòng điện thoại lúc đầu và sau khi chọn, mở/đóng sheet, chọn trong sheet; script giả DOM sửa lại để mỗi phần tử giữ riêng phần đã phân tích); curl local thấy js và css mới. Chưa xem bằng mắt.
- 11/12/2026, anh hỏi cột trái (ảnh project, Giving Guarantee, tổng, Continue) đặt bên phải có thuận mắt hơn không. Em trả lời: nên chuyển sang phải, vì nút Continue nên nằm góc dưới phải, chỗ mắt dừng cuối cùng.
- 11/12/2026, anh: *"Text quá rối trên mobile em ơi -> shorter hoặc có cách nào đó chứ nhìn rối mắt quá"*. Không đổi câu chữ (vẫn là nháp chờ team duyệt). Trên điện thoại: 4 ô chỉ còn số tiền và %, câu của mức đang chọn hiện một lần dưới lưới 2×2, trong box vàng; chọn Other Amount thì không có câu. Desktop giữ câu trong từng ô.
- 11/12/2026, anh: *"cột tóm tắt chuyển sang bên phải đi em"*. Desktop: form (số tiền, love gift, thanh toán) sang trái, cột tóm tắt (ảnh project, Giving Guarantee, tổng, Continue) sang phải, rộng 360px (320px khi màn 900–1100px). Thứ tự trong markup giữ nguyên nên điện thoại không đổi. Kiểm tra: node 127/127 (thêm: câu dưới lưới theo mức đang chọn, ẩn khi chọn Other, nằm trong box vàng); curl local thấy css mới. Chưa xem bằng mắt.
- 11/12/2026, anh xem cột tóm tắt bên phải: *"Yes, cảm thấy better đó em. Mobile còn hơi bị sát top, em cho margin 20px nhé"*. Điện thoại: panel Donate cách mép trên 20px (nền mờ hiện ở khoảng đó), 2 góc trên bo 20px. Chỉ sửa CSS. curl local thấy css mới. Chưa xem bằng mắt.
- 11/12/2026, anh: *"cho 4 button là như nhau, Other Amount không để input sẵn, chỉ khi user chọn Other Amount mình mới xổ input ở bên dưới thôi em"*. Desktop và điện thoại: ô Other Amount thành nút giống 3 ô kia (chấm chọn, chữ "Other Amount"). Chọn Other Amount thì ô nhập "S$ Enter amount" xổ ra dưới lưới 2×2, rộng hết box vàng, con trỏ đặt sẵn trong ô; chọn lại mức khác thì ô ẩn, số đã nhập vẫn giữ. Kiểm tra: node 135/135 (thêm: ô nhập ẩn lúc đầu, hiện và nhận con trỏ khi chọn Other, chưa nhập thì love gift S$0, ẩn khi chọn mức khác, giữ số đã nhập, ô Other không chứa ô nhập, ô nhập nằm dưới 4 lựa chọn); curl local thấy js mới. Chưa xem bằng mắt.
- 11/12/2026, anh: *"box nó lại rồi cho nó ở trên 1 cái nền vàng đậm hơn cái vàng đằng sau thử, text vẫn màu đen or xám đậm"*. Điện thoại: câu của mức đang chọn nằm trong khung bo 10px, nền #F7E8C2 (box vàng phía sau là #FFF9EF), chữ #333. Chỉ sửa CSS. curl local thấy css mới. Chưa xem bằng mắt.
- 11/12/2026, anh: *"Remove dòng xanh vì trùng với label rồi"*. Bỏ dòng "Leave the team a love gift" trong box vàng (desktop và điện thoại dùng chung), giữ ảnh team và câu "Join us in supporting more partners, with no platform fees."; bỏ style không còn dùng. Kiểm tra: node 135/135 (đổi 1 bước: dòng đó không còn trong panel); curl local thấy js mới. Chưa xem bằng mắt.
- 11/12/2026, anh: *"cho màu đen để tạo cảm giác đậm lên 1 xíu vì muốn user đọc"*. Câu của mức đang chọn (điện thoại) đổi từ #333 sang #1F1F1F, màu đen của các nhãn trong panel; độ đậm chữ giữ nguyên. Chỉ sửa CSS. Chưa xem bằng mắt.
- 11/12/2026, anh: *"Nâng spacing bottom lên tầm 48px. Với lại sao mở Select Payment Method thì popup đằng sau nó bị giật vậy (giống như bị reopen)"*. Đáy sheet "Select Payment Method" từ 18px lên 48px (cộng vùng an toàn của máy). Nguyên nhân giật: mở sheet thì code đặt con trỏ vào nút × bằng `focus()` (`assets/task237.js`, hàm sheetOpen) đúng lúc sheet còn nằm dưới mép panel (animation `t37-up` bắt đầu từ `translateY(100%)`); `.dn` có `overflow:hidden` nhưng vẫn cuộn được, nên trình duyệt cuộn cả panel lên để thấy nút rồi tụt về khi sheet trượt xong. Sửa: `focus({preventScroll:true})`. Chưa thấy tận mắt trên trình duyệt, chờ anh tải lại xem còn giật không.
- 11/12/2026, anh: *"Fontsize to hơn xíu, chữ \"with\" xuống hàng 2"*. Câu "Join us in supporting more partners, with no platform fees.": điện thoại 12.5px lên 14px, desktop 13.5px lên 14.5px; "with no platform fees." giữ liền một khối nên khi xuống dòng thì "with" luôn mở đầu dòng 2 (desktop vừa 1 dòng thì vẫn 1 dòng). Ước từ ảnh của anh, chưa đo thật: phần đầu câu ở 14px khoảng 240px, chỗ trống trên điện thoại khoảng 246–266px. Kiểm tra: node 136/136 (thêm: mở sheet đặt con trỏ mà không cuộn); curl local thấy js và css mới. Chưa xem bằng mắt.
- 11/12/2026, anh: *"Very good! Commit và push"*. Commit và push lên main: `task237.html`, `assets/task237.js`, `assets/task237.css`, 8 ảnh trong `assets/img/task237/`, plan này.
- 11/12/2026 (sau commit 31eefcd), anh: *"cái dòng 'Join us in supporting more partners, with no platform fees.' làm dạng quote sao cho đẹp tí được không vì đang đặt kế bên image, nó chưa đủ độ mạnh và ấn tượng to read"*. Câu thành dạng trích dẫn: huy hiệu tròn vàng (#FFC838) có dấu “ màu navy gắn ở góc trên phải ảnh team (như team đang nói); chữ đậm 600, màu navy #12275E; desktop 18px, điện thoại 14px; ảnh team trên điện thoại 72×54 xuống 64×48 để chữ có chỗ. Đo bằng file font của trang (script node đọc woff2, không tính kerning nên số hơi lớn hơn thật): cột chữ điện thoại 248px trước, 256px sau (khớp ảnh cũ của anh: ở 12.5px "…partners, with" 246.4px vừa, "…with no" 264.5px không vừa); "Join us in supporting more partners," ở 600/14px 249.5px nên vừa 1 dòng; desktop cột 478px, cả câu ở 18px khoảng 512px nên xuống 2 dòng, "with" mở đầu dòng 2. Kiểm tra: node 137/137 (thêm: huy hiệu nằm trên ảnh team); curl local thấy css mới. Chưa xem bằng mắt.
- 11/12/2026, anh: *"che mặt vậy ko được"* (huy hiệu trích dẫn đè lên mặt người trong ảnh team). Bỏ huy hiệu; thay bằng dấu “ vàng đậm (#F2B21B) treo ở khe giữa ảnh và chữ, sát đầu dòng 1. Đo bằng file font: dấu “ đậm 800 rộng 15.0px ở 32px (desktop, khe 20px) và 11.3px ở 24px (điện thoại, khe 15px), nên không chạm ảnh, không chạm chữ. Cột chữ điện thoại còn 253px, vẫn lớn hơn 249.5px của "Join us in supporting more partners,".
- 11/12/2026, anh: *"giữ input của Other Amount cho desktop nha (như bản trước á), mobile thì tốt rồi"*. Desktop: ô nhập S$ nằm lại trong thẻ Other Amount như bản trước; điện thoại: thẻ Other Amount như 3 thẻ kia, ô nhập xổ ra dưới lưới khi chọn. Hai ô nhập giữ cùng một số. Thẻ Other Amount là thẻ div (chứa ô nhập) nên thêm phím Enter và Space để chọn như nút. Kiểm tra: node 143/143 (thêm: con trỏ vào ô trong thẻ trên desktop, vào ô xổ ra trên điện thoại; 2 ô giữ cùng số; Enter, Space chọn Other; không còn gì trên ảnh team); curl local thấy js và css mới. Chưa xem bằng mắt.
- 11/12/2026, anh: *"tốt, cho quote cách tấm hình tầm 16px đi em, đang sát quá"* (ảnh desktop). Desktop: khe ảnh–chữ 20px lên 34px, dấu “ cách ảnh 16px, cách chữ 3px; cột chữ 460px, câu vẫn 2 dòng ("with" mở đầu dòng 2). Điện thoại chưa đổi, chờ anh chọn (cột chữ chỉ dư 3.5px). Chỉ sửa CSS. Chưa xem bằng mắt.
- 11/12/2026, anh chọn *"M2"* cho điện thoại: chữ 14px xuống 13px, ảnh giữ 64×48, khe ảnh–chữ 15px lên 30px, dấu “ (24px, rộng 11.3px) cách ảnh 16px. Đo bằng file font: cột chữ 238px; "Join us in supporting more partners," ở 600/13px rộng 231.6px nên vừa 1 dòng; thêm "with" là 263.2px nên "with" xuống dòng 2. Chỉ sửa CSS. Chưa xem bằng mắt.
- 11/12/2026, anh: *"commit và push"*. Commit và push lên main các sửa sau commit 31eefcd: câu team dạng trích dẫn, dấu “ cách ảnh 16px, chữ 13px trên điện thoại (M2), ô nhập Other Amount trong thẻ trên desktop. File: `assets/task237.js`, `assets/task237.css`, plan này.

## Bản nháp trả lời Josias (tiếng Anh, chờ anh duyệt)
> Draft for the love gift tiers is on /task237. Each tier now shows the amount it adds, with the % beside it, and one line on what it supports; the team photo and message from the (i) pop-up sit above the tiers, and the payment method is picked in the same panel.
> The three tier lines are drafts for the team to confirm. I couldn't find where 10/15/20 is used, so the page has a switch for both sets.
