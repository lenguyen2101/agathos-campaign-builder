# /task237: cách trình bày các mức Love Gift trong luồng Donate (GitLab #237)

**Trạng thái (11/12/2026):** anh duyệt plan theo mặc định D1–D6, xem và sửa qua nhiều vòng trên localhost, rồi ra lệnh commit và push lên main. Q1 huỷ: team đã giải quyết trên production (11/12/2026). Còn mở: chữ của 3 mức chờ team duyệt (D2).

**Phần 2 (11/12/2026):** khách chưa đăng nhập và khai báo khấu trừ thuế. Anh duyệt (*"start đi em"*), em dựng xong trên localhost, anh sửa qua nhiều vòng, duyệt (*"ALL GOOD"*) rồi ra lệnh commit và push lên main. Q2, Q3, Q4 huỷ: team đã giải quyết trên production (11/12/2026).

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
- **Q1.** 10/15/20 dùng ở đâu? Project HCSA dùng 5/10/15. Trang review có nút chuyển cả 2 bộ, nên câu này không chặn việc dựng. **Huỷ (11/12/2026): team đã giải quyết trên production.**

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

## Phần 2: khách chưa đăng nhập và khai báo khấu trừ thuế

### Nguồn
- **Anh giao (11/12/2026):** *"mình còn case này, sẵn làm cho full flow ở task 237, đó là guest (ko login) cũng như là cái tax claim (nếu có chọn và nếu ko chọn)"*.
- **5 ảnh production** (agathos.be/projects/HCSA-Community-Services-130753, chưa đăng nhập, desktop). Header chưa đăng nhập: "EN", "Log In", nút "Sign Up". Ô Give có pill "Tax-deductible".
  1. **Modal "Donate" của khách:** giống bản đã đăng nhập ("Donation Amount:", "Love Gift to Agathos:", "Total Donation:", "Payment Method"). Thay nút Continue bằng:
     - câu "By signing up, you help Project Owners manage donations responsibly and meet local fundraising requirements.";
     - nút xanh "Login/Sign Up to Donate" (S$0 vẫn bấm được);
     - chữ "Donate As Guest" màu nhạt (lúc S$0 và chưa chọn thanh toán).
  2. **"Claim Tax Deduction"** (nút ‹, ✕):
     - hình minh hoạ (thẻ và dấu ✓ trên vòng vàng);
     - box kem: "Your donation is eligible for tax deduction" / "Enter your full name and tax reference number exactly as they appear on your NRIC/FIN";
     - dải xanh: "Tax deductions apply to **Singapore taxpayers** only (NRIC/FIN holders).";
     - nút "Apply for Tax Deduction" và nút viền "No Thanks, Continue".
  3. **"Donate As Guest"** (nút ‹, ✕):
     - box xám: "Total Donation: S$105", "Payment Method: Credit card";
     - "We require your email address to notify you when your donation has been confirmed. We value your privacy and will not share your information with any third parties.";
     - "Email", ô "Enter your email";
     - ô tick "I want to stay updated about the project and its developments.";
     - nút "Continue To Payment" (xám, chưa bấm được).
  4–5. **"Tax Deduction Details"** (nút ‹, ✕):
     - box xám: "Donation Amount: S$100", "Love Gift to Agathos: S$5", "Total Donation: [TAX-DEDUCTIBLE] S$105", "Payment Method: Credit Card";
     - box xanh: "Fill in your details below for your donation to be recorded for tax deduction.";
     - box kem có lịch: "Each payment's tax year depends on its charge date. Payments near the Dec/Jan cutoff may fall under different Years of Assessment.";
     - "Full name (as per NRIC/FIN):", ô "Enter full name (as per NRIC/FIN)", dòng phụ "Must match your NRIC/FIN exactly.";
     - "NRIC/FIN:", ô "Enter NRIC/FIN", dòng phụ "Used only for your donation's tax deduction records and will never be shown publicly.";
     - "Email:", ô "Enter email address";
     - ô tick "I confirm this information is accurate and consent to its use for my tax deduction" và ô tick "I want to stay updated about the project and its developments.";
     - nút "Continue to Payment" (xám).

### Luồng (em suy ra từ thứ tự 5 ảnh)
- **Khách, project có khấu trừ thuế:** Donate → "Donate As Guest" → Claim Tax Deduction →
  - "Apply for Tax Deduction" → Tax Deduction Details (có Email) → "Continue to Payment" → AXS;
  - "No Thanks, Continue" → Donate As Guest (Email) → "Continue to Payment" → AXS.
- **Khách, project không có khấu trừ thuế:** Donate → "Donate As Guest" → Donate As Guest (Email) → AXS.
- **Đã đăng nhập:** chưa có ảnh (Q2). Mặc định em dựng: project có khấu trừ thuế thì Continue → Claim Tax Deduction → Apply → Tax Deduction Details **không có ô Email** (đã có email của tài khoản), No Thanks → AXS; project không có khấu trừ thuế thì như bây giờ.
- "Login/Sign Up to Donate" và mọi bước "→ AXS" chỉ hiện thông báo, giống Continue hiện nay.

### Thiết kế đề xuất
- **Desktop, bước đầu của khách:** cột phải (dưới Total) có câu "By signing up…", nút "Login/Sign Up to Donate", rồi nút phụ "Donate As Guest". Nút này bấm được khi có số tiền và đã chọn thanh toán, giống điều kiện của Continue.
- **Các bước sau nằm trong cùng panel**, không mở modal mới:
  - Header: nút ‹ và tên bước ("Claim Tax Deduction", "Tax Deduction Details", "Donate As Guest").
  - Cột trái: nội dung của bước.
  - Cột phải giữ ảnh project, Giving Guarantee và phần tổng, thêm dòng "Payment Method". Trên đường Apply có tag "TAX-DEDUCTIBLE" cạnh Total như production (Q3).
  - Nút của bước nằm ở góc dưới phải, như Continue bây giờ. Bước Claim có 2 nút: "Apply for Tax Deduction" và "No Thanks, Continue".
    - **Sau khi xem, anh đổi (11/12/2026):** 2 nút của bước Claim nằm ngay dưới phần thông tin của bước (như production), không nằm ở cột phải. Các bước Email và Details vẫn để nút ở cột phải.
  - Box xám tóm tắt của production không lặp lại trên desktop, vì cột phải đã có đủ.
  - Ô nhập dùng kiểu ô của panel mới (như ô Donation Amount), không dùng gạch đứt của production. Chữ giữ đúng production.
- **Điện thoại:** cùng các bước, phủ toàn màn hình.
  - Bước đầu của khách: câu "By signing up…" nằm cuối form; thanh đáy có Total, nút "Login/Sign Up to Donate" và chữ "Donate As Guest" bên dưới.
    - **Sau khi xem, anh không duyệt và chọn (11/12/2026):** thanh đáy xếp 3 hàng: "Total Donation … S$105", nút "Login/Sign Up to Donate" rộng hết, nút viền "Donate As Guest" rộng hết.
  - Các bước sau: box tóm tắt gọn ở đầu bước (vì thanh đáy chỉ có Total), nút của bước dính ở đáy.
- **Nút ‹** quay lại bước trước, giữ nguyên những gì đã nhập. ✕ đóng panel; mở lại thì về bước đầu, trống như bây giờ.
- **Thanh review** thêm 2 nút chuyển: **Guest / Signed in** và **Tax-deductible: On / Off**. Khung điện thoại dùng theo.
  - Guest: header đổi sang "EN", "Log In", "Sign Up" như production.
  - Tax-deductible On: ô Give của trang project có pill "Tax-deductible" như production (đây là chỗ thứ 4 khác /task219).

### Anh chọn giúp (em ghi mặc định)
- **D7. Chỗ của các nút khách trên desktop:** cột phải dưới Total (mặc định), cho đúng quy tắc nút cuối nằm góc dưới phải. Hoặc: cuối form bên trái, như production.
- **D8. Các bước sau:** cùng panel, đổi nội dung cột trái, cột phải giữ phần tổng (mặc định). Hoặc: mỗi bước một modal nhỏ như production (ít việc hơn khoảng 0.1 ngày, nhưng không khớp panel mới).
- **D9. Bước Claim Tax Deduction:** giữ thành một bước riêng như production (mặc định), vì màn đầu đã nhiều thứ. Hoặc: một ô chọn "Claim tax deduction" ngay trong form, chọn thì xổ ô nhập ra. Bớt 1 lần bấm nhưng form dài thêm khoảng 300px trên điện thoại.
- **D10. Trạng thái khi mở trang review:** Guest + Tax-deductible On (mặc định), để thấy ngay luồng mới. Link #/donate và khung điện thoại giữ như cũ.
- **D11. Điều kiện bật "Continue to Payment":**
  - Donate As Guest: email có dạng a@b.c.
  - Tax Deduction Details: có họ tên, có NRIC/FIN, email hợp lệ (khách), đã tick ô "I confirm…".
  - Ô "I want to stay updated…" không bắt buộc.
  - Không kiểm dạng NRIC/FIN (Q4).
- **Thống nhất chữ** (em làm luôn, không hỏi): production ghi lẫn "Credit card"/"Credit Card" và "Continue To Payment"/"Continue to Payment". Em dùng "Credit card" (như danh sách thanh toán) và "Continue to Payment" (cùng kiểu với "Apply for Tax Deduction").

### Câu hỏi
- **Q2.** Người đã đăng nhập có thấy bước Claim Tax Deduction không? Tax Deduction Details của họ có ô Email không? Chưa có câu trả lời thì em dựng theo mặc định ở trên. **Huỷ (11/12/2026): team đã giải quyết trên production.**
- **Q3.** Tag "TAX-DEDUCTIBLE" của production nằm cạnh Total, mà Total gồm cả Love Gift cho Agathos. Love Gift có được khấu trừ thuế không? Mặc định em giữ như production. **Huỷ (11/12/2026): team đã giải quyết trên production.**
- **Q4.** Production có kiểm dạng NRIC/FIN (ví dụ S1234567A) không? Mặc định em chỉ kiểm có nhập. **Huỷ (11/12/2026): team đã giải quyết trên production.**

### File sẽ sửa
| File | Nội dung |
|---|---|
| `task237.html` | Thêm header chưa đăng nhập ("EN", "Log In", "Sign Up") |
| `assets/task237.js` | Nút chuyển Guest/Signed in và Tax-deductible, pill trên ô Give, các nút khách, 3 bước mới, nút ‹, điều kiện bật nút |
| `assets/task237.css` | Style 3 bước, nút khách, header chưa đăng nhập, bản điện thoại |
| `assets/img/task237/tax-claim.png` | Hình minh hoạ bước Claim, cắt từ ảnh anh chụp |

File của /task219 vẫn không sửa.

### Kiểm tra khi xong
- Script node (thêm vào script hiện có, 143 bước cũ vẫn phải qua):
  - Guest + On: "Donate As Guest" chỉ bấm được khi có số tiền và cách thanh toán; vào Claim; Apply vào Details có Email; No Thanks vào bước Email.
  - Guest + Off: "Donate As Guest" vào thẳng bước Email.
  - Signed in + On: Continue vào Claim; Apply vào Details không có Email; No Thanks hiện thông báo AXS.
  - Signed in + Off: như bây giờ.
  - "Continue to Payment" chỉ bật khi đủ điều kiện D11.
  - Số tiền ở mọi bước khớp bước đầu; tag "TAX-DEDUCTIBLE" chỉ có trên đường Apply.
  - ‹ giữ dữ liệu đã nhập; ✕ rồi mở lại về bước đầu, trống.
  - Header và pill đổi theo nút chuyển; khung điện thoại nhận đúng trạng thái.
  - Chữ của 3 bước khớp từng chữ production (trừ 2 chỗ thống nhất ở trên).
- `node --check`, curl local 200.

### Ước lượng thời gian
| Bước | Ngày | Cộng dồn |
|---|---|---|
| 1. Nút chuyển Guest/Signed in và Tax-deductible, header chưa đăng nhập, pill, truyền sang khung điện thoại | 0.1 | 0.1 |
| 2. Nút khách ở bước đầu (desktop và điện thoại) | 0.1 | 0.2 |
| 3. Khung bước trong panel: tiêu đề, nút ‹, dòng Payment Method, tag, nút theo bước | 0.1 | 0.3 |
| 4. Bước Claim Tax Deduction | 0.1 | 0.4 |
| 5. Bước Tax Deduction Details: 3 ô, 2 box, 2 ô tick, điều kiện bật nút | 0.15 | 0.55 |
| 6. Bước Donate As Guest (Email) | 0.05 | 0.6 |
| 7. Bản điện thoại của các bước | 0.1 | 0.7 |
| 8. Kiểm tra bằng node, nhật ký, cập nhật bản nháp trả lời Josias | 0.1 | 0.8 |

## Phần 3: rà lại, đưa project lên trước và thu gọn Love Gift

**Trạng thái (11/12/2026):** anh chọn **A** (*"em làm A đi"*). Em dựng xong trên localhost, anh sửa qua nhiều vòng rồi ra lệnh commit và push lên main.

Nguồn: anh gửi 3 ảnh Give.asia: *"khoan khoan, quay lại 232 em ơi. Anh đang xem give asia, anh chưa thấy phần tip cho Give Asia nằm ở đâu cả. Họ focus vô project trước, trong khi mình làm 232, lại quá nặng về Love Gift to agathos -> điều này sẽ làm Project Owner ko vui. EM rà kĩ lại đi"*. Repo không có #232; em hiểu là #237.

### Give.asia làm theo thứ tự nào (3 ảnh)

1. **Bước 1, chỉ có project.**
   - Trái: ảnh, logo, tên project, "Secure donation".
   - Phải: "One-time / Monthly"; 4 mức tiền **cho project** (S$125 / S$100 / S$50 / S$25), mỗi mức một câu; ô "Other amount"; nút "Continue".
   - **Không có tip.**
2. **Bước 2, thông tin người donate:** "Full name", "Email address", "Donate anonymously", "Continue". **Không có tip.**
3. **Bước 3, trang thanh toán.**
   - "SGD 112.00" in lớn, rồi "You're purchasing" với mức đã chọn.
   - **"Support Give.Asia with a tip ❤️" chỉ là một ô "SGD 12.00" chọn sẵn**, kèm một dòng chữ nhỏ "Charities rely on Give.Asia as a FREE platform…".
   - Bên dưới là các nút thanh toán.
   - Bấm vào ô tip thì một ngăn trượt mở ra từ bên phải: ảnh team "OUR PURPOSE", câu mời, 4 mức (SGD 9 / 12 / 21 / 26) mỗi mức một câu, và ô tự nhập.

### Em đã học sai ở đâu

- Thẻ mức có câu giải thích và ảnh team của Give.asia **chỉ nằm trong ngăn trượt**, phải bấm mới thấy. Em lại đưa chúng ra **màn đầu** (D1, D4).
- Ở màn đầu của Give.asia, thẻ mức có câu là **cho số tiền donate vào project**, không phải cho tip.
- Tip chỉ xuất hiện ở **bước cuối**, khi người donate đã chọn xong số tiền cho project.
- Màn đầu của /task237 hiện nay:
  - Project chỉ có **1 ô nhập** "Donation Amount".
  - Love Gift có ảnh team, câu trích dẫn, **4 thẻ** (trên desktop mỗi thẻ có một câu) và ô "Other Amount".
  - Project Owner nhìn vào sẽ thấy Agathos xin tiền cho mình nhiều hơn xin cho project.
- Production đã gọn gần giống Give.asia: Love Gift là **1 dòng** (ô S$ và menu "5% ▾"), phần giải thích nằm sau nút (i). Production chỉ thiếu số tiền thật và một câu cho từng mức khi mở ra.

### Phương án

- **A (em đề xuất): Love Gift chỉ còn 1 dòng, chi tiết mở trong ngăn trượt.**
  - **Màn đầu:**
    - "Donation Amount" cho project đứng đầu và lớn nhất.
    - Love Gift chỉ còn 1 dòng: "Love Gift to Agathos" với "S$5 (5%) ▾" chọn sẵn. Dưới đó là một dòng chữ nhỏ "Join us in supporting more partners, with no platform fees." (câu production đang để trong popup (i)).
    - Sau đó là Payment Method.
  - **Khi bấm dòng Love Gift:** desktop mở ngăn trượt từ bên phải như Give.asia; điện thoại mở sheet từ đáy, giống sheet chọn thanh toán. Ngăn này có ảnh team và 3 mức + Other (số tiền thật, % nhỏ, mỗi mức một câu). Chọn xong thì ngăn đóng và dòng Love Gift đổi số.
  - **Giữ nguyên:**
    - mức chọn sẵn như production (D5);
    - câu cho từng mức (D2, vẫn chờ team duyệt);
    - luồng khách và khấu trừ thuế (Phần 2).
  - Không thêm bước nào.
- **B: làm A, rồi dời dòng Love Gift xuống bước cuối trước khi thanh toán.** Đây là cách giống Give.asia nhất: người donate chọn tiền cho project trước, thấy Love Gift sau.
  - Đổi lại: người đã đăng nhập, với project không có khấu trừ thuế, hiện đi thẳng từ màn đầu sang AXS. Họ sẽ phải qua thêm một bước "xem lại và thanh toán" (+1 lần bấm).
  - Lần trước anh đã không chọn hướng chia bước (Y).
- **C (tách riêng, cần team quyết): mức tiền gợi ý cho project**, như bước 1 của Give.asia (ví dụ S$25 / 50 / 100 / 125, mỗi mức một câu).
  - Production chưa có các mức này, cũng chưa có chỗ để Project Owner nhập số tiền và câu.
  - Đây là tính năng mới. Em không dựng khi team chưa quyết (Q5).

### Anh chọn A, và cách mở ngăn chọn mức (11/12/2026)

Anh gửi thêm ảnh Give.asia trên điện thoại: *"tôi thấy là khi edit thì họ mới hiện drawer (side popup). Lưu ý chúng ta đang modal popup sẵn, thì hãy mở ngăn trượt sao cho khéo léo"*. Ảnh đó có "Tip amount" là 1 ô "S$2 · EDIT" ngay dưới "Donation amount", và 1 dòng chữ nhỏ bên dưới.

- **D12. Ngăn mở bên trong modal, không mở thêm một modal thứ hai.**
  - **Desktop:** ngăn trượt từ mép phải, phủ đúng cột bên phải của panel (ảnh project, Giving Guarantee, tổng tiền). Ngăn rộng 360px, ở màn 900–1100px thì 320px. Form bên trái vẫn thấy, chỉ phủ một lớp mờ rất nhẹ; dòng Love Gift bên trái đổi số ngay khi chọn. Header của panel (tên bước, ×) giữ nguyên.
  - **Điện thoại:** sheet mở từ đáy, giống sheet "Select Payment Method" anh đã duyệt (khoảng trống đáy 48px).
- **D13. Chọn S$5 / S$10 / S$15 thì ngăn đóng ngay**, như khi chọn trong sheet thanh toán (anh chọn cách 1). Chọn Other Amount thì ngăn vẫn mở để gõ số. Ngăn cũng đóng bằng ×, phím Esc, hoặc bấm ra vùng mờ. Đóng xong, con trỏ về lại dòng Love Gift. (Bản đầu em để ngăn mở sau khi chọn; anh hỏi *"Tại sao chọn qua option khác thì nó vẫn giữ drawer nhỉ"*.)
- **D14. Dòng Love Gift trong form:** nút "S$5 · 5% · Change ›". Chữ "Change ›" lấy từ dòng phương thức thanh toán của production. Chưa nhập số tiền thì dòng ghi "5%". Chọn Other thì ghi "Other", như menu production. Dưới dòng là câu "Join us in supporting more partners, with no platform fees."
- **Trong ngăn:**
  - Ảnh team, rồi các mức. Desktop không có tiêu đề và nút × (anh bỏ); điện thoại giữ tiêu đề "Love Gift to Agathos" và ×, như sheet chọn thanh toán.
  - Desktop: mỗi mức một hàng, kèm câu của mức đó, như ngăn tip của Give.asia. Ô nhập Other Amount nằm trong thẻ, như anh dặn.
  - Điện thoại: giữ 2×2 và câu của mức đang chọn trong khung vàng đậm. Ô Other Amount xổ ra khi chọn, như anh đã duyệt.
  - Điện thoại khác desktop: chọn mức thì sheet vẫn mở để đổi; nút **Save** ở cuối lưu và đóng; ×, bấm ra ngoài hoặc Esc thì đóng và trả lại mức cũ.

### Ước lượng thời gian (phương án A)

| Bước | Ngày | Cộng dồn |
|---|---|---|
| 1. Dòng Love Gift 1 dòng ở màn đầu (desktop và điện thoại) | 0.1 | 0.1 |
| 2. Ngăn trượt desktop và sheet điện thoại; chuyển 3 mức + Other vào đó | 0.15 | 0.25 |
| 3. Sửa script kiểm (các bước kiểm Love Gift đổi chỗ) và chạy lại | 0.1 | 0.35 |
| 4. Ghi plan, gửi link localhost | 0.05 | 0.4 |

Phương án B: cộng thêm khoảng 0.25 ngày (bước xem lại cho các tổ hợp khách / đã đăng nhập và có / không khấu trừ thuế, cùng phần kiểm), tổng khoảng 0.65 ngày.

### Câu hỏi

- **Q5 (Product):** có muốn có mức tiền gợi ý cho project (C) không? Nếu có thì ai đặt số tiền và viết câu: Project Owner hay Agathos? **Huỷ (11/12/2026): team đã giải quyết trên production.**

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
- 11/12/2026, anh gửi 5 ảnh production (khách chưa đăng nhập, Claim Tax Deduction, Donate As Guest, Tax Deduction Details): *"mình còn case này, sẵn làm cho full flow ở task 237, đó là guest (ko login) cũng như là cái tax claim (nếu có chọn và nếu ko chọn)"*. Viết Phần 2 của plan. Chưa sửa code, chưa commit.
- 11/12/2026, anh: *"start đi em"* (duyệt Phần 2 theo mặc định D7–D11). Dựng:
  - `task237.html`: header khách ("EN", "Log In", "Sign Up"), bật tắt theo nút Guest/Signed in.
  - `assets/task237.js`: nút chuyển Account (Guest/Signed in) và Tax-deductible (On/Off) trên thanh review, truyền sang khung điện thoại (`?user=in`, `?tax=off`); pill "Tax-deductible" trên ô Give khi On; nút khách ở bước đầu; 3 bước mới trong cùng panel (tiêu đề, nút ‹, nội dung cột trái, nút theo bước); dòng "Payment Method" và tag "TAX-DEDUCTIBLE" ở phần tổng; box tóm tắt ở đầu bước trên điện thoại; điều kiện bật nút theo D11. Đổi bước chỉ thay tiêu đề, cột trái và nút, nên panel không chạy lại hiệu ứng mở.
  - `assets/task237.css`: style các phần trên, bản điện thoại.
  - `assets/img/task237/tax-claim.png`: hình minh hoạ bước Claim, cắt từ ảnh anh chụp.
  - Nhãn ô nhập bỏ dấu ":" cuối ("Full name (as per NRIC/FIN)", "NRIC/FIN", "Email") cho cùng kiểu với "Donation Amount" của panel; phần còn lại giữ đúng chữ production. "Credit card" và "Continue to Payment" thống nhất như plan.
- 11/12/2026, anh (ảnh bước Claim): *"UX chỗ này anh thấy chưa ổn bởi vì information 1 bên mà nút bấm 1 bên"*. 2 nút "Apply for Tax Deduction" và "No Thanks, Continue" chuyển vào ngay dưới dải xanh của bước Claim (desktop và điện thoại); cột phải của bước này chỉ còn phần tổng; trên điện thoại bước này không còn thanh đáy.
- 11/12/2026, anh (ảnh tag TAX-DEDUCTIBLE bị xuống 2 dòng, "Total Donation" cũng xuống 2 dòng): *"UI pill ở đây xấu và thô quá, anh rất ghét chữ bị xuống hàng nhé"*. Tag thành pill xanh nhạt có dấu ✓, chữ xanh đậm, nằm một dòng riêng dưới số tổng (cả box tóm tắt trên điện thoại); "Total Donation", số tổng và tag không xuống dòng. Đo bằng file font:
  - desktop cột 360px (rộng trong 276px): "Total Donation" + S$999.99 ở 28px cần 267.6px; từ S$1,000 số tổng dùng 23px, S$12,345.50 cần 274.1px;
  - desktop màn 900–1100px (cột 320px, rộng trong 236px): nhãn 14px, số 22px, từ S$1,000 là 18px; S$999.99 cần khoảng 230px, S$12,345.50 khoảng 234px;
  - điện thoại, box tóm tắt (rộng trong 326px): trước khi sửa, dòng Total có tag cần 336.3px với S$1,234.50, nên mới đưa tag xuống dòng riêng.
- 11/12/2026, anh (ảnh thanh đáy điện thoại của khách): *"chỗ này trên mobile cũng không ổn luôn, anh sẽ ko duyệt đâu"*. Em hỏi 2 hướng (sheet khi bấm Continue / thanh đáy xếp 3 hàng), anh chọn **xếp 3 hàng**: "Total Donation … S$105" một hàng, nút "Login/Sign Up to Donate" rộng hết, nút viền "Donate As Guest" rộng hết. Thanh đáy cao khoảng 160px (ước từ CSS, chưa đo trên máy). Desktop giữ nguyên.
- 11/12/2026, anh (ảnh khung điện thoại): *"sao anh ko scroll được nhỉ"*. Nguyên nhân: trên điện thoại vùng cuộn là `.dn-body` (xếp cột dọc), nhưng `.dn-main` và `.dn-side` vẫn giữ `min-height:0` của bản desktop, nên khi nội dung cao hơn màn hình chúng bị co lại thay vì đẩy vùng cuộn dài ra; phần cuối form (câu "By signing up…") nằm khuất sau thanh đáy, không cuộn tới được. Lỗi có từ trước Phần 2 nhưng chưa lộ vì form gần vừa màn hình; thanh đáy 3 hàng và câu ở cuối form làm nó lộ ra. Sửa: trên điện thoại `.dn-main` và `.dn-side` giữ đủ chiều cao (`flex:none;min-height:auto`). Chỉ sửa CSS; chưa xem bằng mắt.
- 11/12/2026, anh (ảnh thanh đáy khách): *"Bản này tốt hơn rồi, em cho spacing bottom cách tầm 24px nha, đừng sát mép device quá"*. Thanh đáy trên điện thoại: khoảng dưới từ 12px lên 24px (cộng vùng an toàn của máy). Áp cho thanh đáy ở mọi bước (khách, đã đăng nhập, Email, Details) vì là cùng một thanh. Chỉ sửa CSS; chưa xem bằng mắt.
- 11/12/2026, anh (ảnh thanh đáy bước Details trên điện thoại, tag dưới Total chen cạnh nút): *"Lỗi UI nè, remove pill ở dưới này đi vì ở trên đã có rồi"*. Nguyên nhân: luật ẩn tag ở thanh đáy điện thoại (`.dn-foot .tx`) yếu hơn luật hiện tag của desktop (`.dn-sum .t dd.tx{display:flex}`), nên tag vẫn hiện. Sửa: luật ẩn thành `.dn-foot .dn-sum .t dd.tx`; tag chỉ còn trong box tóm tắt ở đầu bước. Chỉ sửa CSS; chưa xem bằng mắt.
- 11/12/2026, anh (ảnh tiêu đề "Tax Deduction Details" trên điện thoại): *"Title thô và bold quá, nhỏ lại và giảm weight"*. Tiêu đề panel ("Donate" và tên các bước, cùng một thành phần): điện thoại 20px xuống 17px, desktop 22px xuống 19px; độ đậm 700 xuống 600 ở cả hai. Chỉ sửa CSS; chưa xem bằng mắt.
- Kiểm tra: script node **233/233 qua** (143 bước cũ chạy ở chế độ Signed in + Tax-deductible Off, tức luồng cũ, vẫn qua; thêm 90 bước cho Phần 2: 4 tổ hợp Guest/Signed in × On/Off, điều kiện bật nút, nút ‹ giữ dữ liệu, ✕ rồi mở lại về bước đầu, chữ production của 3 bước, pill trên trang project, nút chuyển giữ nhau trong link). `node --check` qua, CSS cân ngoặc, curl local trả về 200 cho trang, js, css và ảnh mới. Chưa xem bằng mắt.
- 11/12/2026, anh: *"ALL GOOD. Commit và push đi em"*. Commit 5 file: `task237.html`, `assets/task237.js`, `assets/task237.css`, `assets/img/task237/tax-claim.png`, plan này.
- 11/12/2026, anh gửi 3 ảnh Give.asia: *"Họ focus vô project trước … quá nặng về Love Gift to agathos … EM rà kĩ lại đi"*. Viết Phần 3: so lại thứ tự của Give.asia, chỉ ra chỗ em học sai (đưa nội dung trong ngăn trượt tip ra màn đầu), 3 phương án A/B/C. Chưa sửa code.
- 11/12/2026, anh gửi ảnh Give.asia trên điện thoại ("Tip amount" 1 ô có EDIT): *"khi edit thì họ mới hiện drawer … hãy mở ngăn trượt sao cho khéo léo"*, rồi *"em làm A đi"*. Dựng A theo D12–D14:
  - Box vàng ở màn đầu bỏ. Thay bằng 1 dòng Love Gift có "Change ›" và câu production bên dưới.
  - Các mức chuyển vào ngăn: desktop trượt phủ cột phải của panel, điện thoại là sheet từ đáy.
  - Viền thẻ mức đổi từ màu be (hợp với nền vàng) sang xám `#E3E8F0` như các dòng thanh toán, vì thẻ giờ nằm trên nền trắng.
  - Đo bằng file font: dòng Love Gift trên điện thoại vừa 1 hàng ở máy 360px, kể cả trường hợp xấu "S$12,345.50 · Other" (cần 255.9px, có 293px). Ban đầu em định ghi "Other Amount" thì trường hợp đó cần 307.7px, không vừa, nên dùng "Other" như production.
  - Kiểm tra: script node **254/254 qua** (trước là 233; các bước kiểm box vàng đổi thành kiểm dòng Love Gift và ngăn), curl local thấy js và css mới. Chưa xem bằng mắt.
- 11/12/2026, anh (ảnh team trong ngăn bị cắt đầu và chân): *"Tăng height picture lên cho thấy đủ người"*. Ảnh team trong ngăn giờ hiện nguyên tấm, theo đúng tỉ lệ ảnh 1600 × 1027:
  - desktop cao khoảng 203px (ngăn 360px), ở màn 900–1100px khoảng 177px; trước là 110px;
  - điện thoại máy 375px cao khoảng 218px; trước là 96px.
  - Ngăn desktop trên laptop thấp có thể phải cuộn một chút mới tới thẻ Other Amount.
  - Chỉ sửa CSS. Chưa xem bằng mắt.
- 11/12/2026, anh: *"Tại sao chọn qua option khác thì nó vẫn giữ drawer nhỉ"*. Em giải thích (D13 em tự chọn) và đưa 2 cách; anh chọn *"sửa cách 1"*:
  - Chọn một mức thì ngăn đóng ngay, ở cả desktop lẫn điện thoại, và con trỏ về dòng Love Gift.
  - Other Amount giữ ngăn mở để gõ số.
  - Script node **257/257 qua** (thêm kiểm: chọn mức thì đóng, con trỏ về dòng Love Gift, Other giữ ngăn mở). curl local thấy js mới. Chưa xem bằng mắt.
- 11/12/2026, anh: *"sao lúc đóng drawer ko có animation css gì vậy, nó cụt quá"*.
  - Nguyên nhân: lúc mở có animation trượt vào, nhưng lúc đóng code bỏ ngăn ngay, không có bước trượt ra.
  - Sửa: lúc đóng, ngăn ở lại 0.2 giây để chạy ngược animation mở, rồi mới mất. Desktop: trượt ra mép phải. Điện thoại: trượt xuống đáy. Vùng mờ nhạt dần. Mở lại giữa chừng thì dừng animation đóng.
  - Sheet chọn thanh toán trên điện thoại cũng đóng cụt y như vậy. Đây là bản sinh đôi, nên em sửa luôn theo cùng cách.
  - Máy bật giảm chuyển động thì đóng ngay, không có animation.
- 11/12/2026, anh (ảnh khung Giving Guarantee trong panel): *"remove box này vì ko cần thiết, ở ngoài page có là đủ rồi"*. Bỏ khung Giving Guarantee khỏi panel Donate, cùng style của nó. Badge trên trang project giữ nguyên.
  - Kiểm tra cho cả 2 việc: script node **260/260 qua**. Thêm kiểm lớp đóng của ngăn và sheet, và kiểm panel không còn khung. curl local thấy js và css mới. Chưa xem bằng mắt.
- 11/12/2026, anh (ảnh đầu ngăn desktop): *"remove cái này trong side drawer"*.
  - Bỏ tiêu đề "Love Gift to Agathos" và nút × trên đầu ngăn desktop. Ngăn đóng bằng cách chọn một mức, bấm ra vùng mờ, hoặc Esc.
  - Mở ngăn thì con trỏ đặt vào mức đang chọn, vì trên desktop không còn nút ×.
  - Sheet trên điện thoại giữ tiêu đề và ×, như sheet chọn thanh toán.
  - Script node **260/260 qua**, curl local thấy css mới. Chưa xem bằng mắt.
- 11/12/2026, anh (ảnh bước Claim và bước Donate): *"nếu được thì làm thêm css animation khi chuyển từ state này sang state khác"*.
  - Khi đổi bước, nội dung cột trái trượt vào theo hướng đi: đi tới (Donate → Claim → Details / Email) từ bên phải, nút ‹ từ bên trái. Thời gian 0.26 giây.
  - Nút của bước hiện dần lên. Dòng Payment Method và tag TAX-DEDUCTIBLE ở cột tóm tắt mờ dần vào khi xuất hiện.
  - Cột trái không cho cuộn ngang, để lúc nội dung trượt vào không hiện thanh cuộn ngang. Máy bật giảm chuyển động thì không có animation.
  - Script node **262/262 qua** (thêm kiểm hướng: đi tới và quay lại). curl local thấy js và css mới. Chưa xem bằng mắt.
- 11/12/2026, anh (ảnh sheet trên điện thoại): *"Mobile thì nên khác Desktop chỗ này. Tức là có thể đổi option được và có button save ở cuối. Tăng spacing bottom khoảng 48px cho phần dưới thoáng hơn"*.
  - Điện thoại: chọn mức không đóng sheet. Nút "Save" lưu và đóng. ×, bấm ra ngoài hoặc Esc thì trả lại mức và số Other Amount như lúc mở.
  - Desktop giữ như cũ: chọn mức là đóng.
  - Thanh Save đứng yên ở đáy sheet, có đường kẻ trên. Bên dưới là khoảng trống 48px, cộng vùng an toàn ở đáy máy nếu có. Ảnh và các mức cuộn phía trên nếu dài quá màn hình.
  - Lý do khoảng trống dưới trông hẹp trong ảnh của anh: sheet dài hơn màn hình nên phần thân cuộn, và khoảng 48px nằm ở cuối phần cuộn.
- 11/12/2026, anh (ảnh câu dưới dòng Love Gift trên điện thoại): *"dòng này trên mobile cho thẳng hết width đi, đừng có xuống hàng như bản cũ"*.
  - Bỏ chỗ ngắt cố định trước "with".
  - Đo bằng file font: ở 13px câu rộng 367.7px, trong khi điện thoại chỉ còn 354px (khung review 390px) hoặc 339px (máy 375px). Nên cỡ chữ trên điện thoại co theo bề rộng màn hình, tối đa 13px: khoảng 12.5px ở 390px, 11.9px ở 375px, 11.4px ở 360px. Câu nằm 1 dòng ở cả 3 cỡ.
  - Desktop giữ 13.5px, vẫn 1 dòng.
  - Kiểm tra cho cả 2 việc: script node **268/268 qua** (thêm kiểm Save và × trên điện thoại). curl local thấy js và css mới. Chưa xem bằng mắt.
- 11/12/2026, anh (ảnh 2 khung điện thoại): *"tôi ko phải là app mà chỉ là web responsive nên chắc em add thêm chrome top thử xem sao"*.
  - 2 khung điện thoại giờ có thanh trình duyệt ở trên: thanh trạng thái (9:41, sóng, wifi, pin) và thanh địa chỉ (ổ khoá, "agathos.be", ô số tab, nút ⋮).
  - Trang web nằm bên dưới, cao 748px thay vì 844px. Khung ngoài vẫn 410 × 864px.
  - Panel Donate mở bên trong trang, nằm dưới thanh địa chỉ, như web thật trên điện thoại.
  - Thanh địa chỉ chỉ ghi tên miền, không bịa đường dẫn của project.
  - Ảnh anh gửi lần này là bản trước khi sửa câu "Join us…": chữ trong ảnh cỡ 13px và ngắt trước "with", trong khi file đang chạy đã bỏ chỗ ngắt và co chữ.
- 11/12/2026, anh (ảnh icon QR của PayNow): *"đổi icon QR Code khác cho đẹp hơn đi"*. Icon mới vẽ cùng kiểu với icon thẻ bên cạnh (màu `#1F1F1F`, góc bo): 3 góc định vị bo tròn có chấm giữa, và 5 chấm dữ liệu ở góc thứ tư. Em xuất icon ra ảnh bằng QuickLook để xem hình dáng.
  - Kiểm tra cho cả 2 việc: script node **271/271 qua** (thêm kiểm thanh trình duyệt ở cả 2 khung). curl local thấy js và css mới. Chưa xem trang bằng mắt.
- 11/12/2026, anh (ảnh thanh điều hướng production trên Chrome desktop): *"bổ sung thêm bóng nhẹ ở bottom cho pixel perfect với production"*.
  - Thanh điều hướng của trang (logo, Log In, Sign Up, menu) có thêm bóng mờ nhẹ ở đáy, có sẵn ngay ở đầu trang như production: `0 2px 8px` màu đen 10%.
  - Áp dụng cho cả desktop và 2 khung điện thoại. Chỉ sửa `task237.css`; `home.css` không đổi.
  - Ảnh production không lưu thành file nên em không đo được bóng bằng pixel; độ đậm em ước theo ảnh. Chưa xem bằng mắt.
- 11/12/2026, anh: *"commit và push"*. Commit 3 file: `assets/task237.js`, `assets/task237.css`, plan này.
- 11/12/2026, anh: *"Q1 Q2 Q3 Q4 Q5 cancel hết, team giải quyết trên production rồi. Prototype task237 em làm tốt rồi, lát anh họp với team"*. Đánh dấu Q1–Q5 huỷ; bỏ chúng khỏi bản nháp trả lời Josias. Còn mở: chữ của 3 mức (D2).
- 11/12/2026, anh: *"commit và push đi"*. Commit riêng phần đánh dấu huỷ Q1–Q5, chỉ file plan này.
- 18/12/2026, Josias góp ý mới trên GitLab #237 (anh gửi 2 ảnh): *"237 có thêm comment. Sẵn em làm theo comment cho anh coi UI thử xem"*. 4 ý của Josias và cách em làm:
  - **Other Amount**: vẫn là một lựa chọn riêng, nhưng ô nhập ẩn đi. Bấm "Other Amount" thì ô hiện ra, điền sẵn số tiền của mức mặc định (mức đầu: 5% hoặc 10% tuỳ bộ mức), con trỏ ở cuối số để người cho xoá lùi và gõ số khác. Chưa nhập số tiền donate thì ô để trống. Số đã tự gõ được giữ khi chọn lại; số tự điền thì đổi theo số tiền donate. Desktop: ô nằm trong thẻ Other, chỉ hiện khi chọn. Điện thoại: ô dưới lưới các mức, cũng chỉ hiện khi chọn.
  - **Love Gift % làm tròn số nguyên như hiện tại**: các mức vốn đã ghi % nguyên (10%, 15%, 20%), nên em hiểu là số tiền của mỗi mức được làm tròn tới đô nguyên, như production đang làm. Ví dụ donate S$111: 10% = S$11, 15% = S$17 (trước là S$16.65), 20% = S$22. Số mặc định điền vào Other cũng là số tròn này. Other vẫn không ghi % (như production ghi "Other"). Đây là em suy ra, chờ Josias xác nhận.
  - **Dòng "Join us…" lên trên**: chọn cách "dưới chữ Love Gift", nằm giữa nhãn và ô Love Gift.
  - **Đoạn giới thiệu Agathos trên ảnh team**: thêm đoạn ngắn trên ảnh team trong ngăn chọn mức (desktop và điện thoại), có nhãn vàng "Placeholder copy · the team's text is pending". Chữ tạm lấy câu của team trên trang chủ, chờ copy thật.
  - "Other copy changes pending": chưa có gì để sửa.
  - Chỉ sửa `assets/task237.js`, `assets/task237.css` và plan này. Kiểm tra bằng jsdom ở 1280px và 390px: **32/32 qua** (làm tròn, tổng tiền, thứ tự dòng Join us, đoạn giới thiệu nằm trên ảnh, ô Other điền sẵn và đồng bộ 2 ô, giữ số đã gõ, số mặc định theo bộ 10%). Có bản xem thử trên claude.ai cho anh. Chưa xem bằng mắt trên trình duyệt thật. Sau khi anh kết nối GitHub, em đẩy lên nhánh `task237-josias-round`.
- 18/12/2026, anh: *"mà 237 em code kĩ mobile responsive chưa"*. Em đo trên Chromium ở 320, 375, 390px: không màn nào tràn ngang, còn 2 chỗ chưa đẹp. Anh: *"Sửa luôn"*.
  - Dòng "Join us…" (đã dời lên dưới chữ Love Gift) rớt 2 dòng ở 375/390px, chữ "fees." lẻ một mình; ở 320px chữ co còn ~11px vì công thức co chữ tính cho chỗ cũ. Giờ trên điện thoại cỡ 13px cố định, ngắt 2 dòng đều nhau (`text-wrap:balance`). Desktop vẫn 13.5px, 1 dòng.
  - Ở 320px trong sheet, "10%" rớt xuống dưới "S$10" và "Other Amount" ngắt 2 dòng (có từ trước). Thêm `@media (max-width:360px)`: thẻ mức gọn hơn (padding, chấm 16px, số 15px, nhãn % 11.5px, "Other Amount" 13px không ngắt). Đo lại: số và % cùng 1 dòng, "Other Amount" 1 dòng ở cả 320/375/390.
  - Anh: *"xong thì commit push merge vô main luôn đi"*.

## Bản nháp trả lời Josias (tiếng Anh, chờ anh duyệt)
> The love gift tiers and the full donate flow are on /task237. The donation to the project comes first; the love gift is one line under it, and Change opens the tiers in a drawer inside the panel (a sheet on phones), each tier with its amount, its % and one line on what it supports.
> The guest flow and tax deduction run in the same panel: Donate As Guest, Claim Tax Deduction, Tax Deduction Details and the email step. The review bar switches between guest and signed in, and a tax-deductible project on or off.
> Open: the three tier lines are drafts for the team.

### Trả lời góp ý 18/12 (tiếng Anh, chờ anh duyệt)
> Updated /task237 with your comments:
> - Other Amount stays as its own option, with the textbox hidden. Choosing it shows the textbox filled with the default tier's amount, so the donor backspaces to change it.
> - Love gift amounts are rounded off to whole dollars, as today (e.g. S$111 at 15% shows S$17).
> - The "Join us…" line now sits under the Love Gift label, above the amount.
> - A short paragraph on what Agathos stands for sits above the team photo, marked as placeholder until the copy is ready.
> Could you confirm the rounding is what you meant? Happy to apply the pending copy once it's in.
