# Agathos redesign concept

Bản concept redesign phía donor (Home, Project, Organisation, luồng Donate), chuyển từ bản xem thử sang đúng cấu trúc của repo này: HTML, CSS, JS tĩnh, không có bước build, không có thư viện ngoài, không gọi ra mạng.

## Các trang

| Trang | File | Ghi chú |
| --- | --- | --- |
| Home | `redesign.html` | Hero và nav lấy từ `home.html`, Agathos Impact ở vị trí 2, Trusted by our partners |
| Project | `redesign-project.html` | Theo cấu trúc trang project Nepal thật: 4 tab, Introduction, Background & Context, Scope & Activities, Breakdowns, Similar Projects, dải season |
| Organisation | `redesign-organisation.html` | Theo cấu trúc trang The Treasure Box Singapore thật |
| Donate | `redesign-donate.html` | Theo đúng bản task 237 trên `main` (`task237.html`, sau vòng góp ý của Josias 18/12): Donate, Love Gift, Claim Tax Deduction, Tax Deduction Details, Donate As Guest. Chỉ phần nhìn là của redesign |
| Campaign | `redesign-campaign.html` | Đúng nội dung trang campaign thật "Hidden Causes. Visible Impact." (agathos.be/campaigns/Hidden-Causes-Visible-Impact-1) |
| Support a Cause | `redesign-support-a-cause.html` | Đúng cấu trúc trang Support a Cause thật: tab Projects / Organizations, lọc, Load More, tham số URL |
| Bộ nút | `redesign-buttons.html` | Mọi loại nút ở mọi trạng thái, đặt trong ngữ cảnh, desktop và điện thoại; tab Current / New để so bộ cũ với bộ mới |

Mỗi trang tự đổi giữa desktop và mobile theo chiều rộng cửa sổ, không có file mobile riêng.

Danh sách mọi trang của agathos.be cần redesign cho 2027, kèm trạng thái từng trang: [redesign-sitemap.md](redesign-sitemap.md).

## Chạy trên máy

```
python3 -m http.server 3000
```

Rồi mở `http://localhost:3000/redesign.html`. Mở thẳng file bằng `file://` cũng chạy, vì mọi đường dẫn đều là tương đối.

Trên Vercel (`cleanUrls` đang bật) các trang nằm ở `/redesign`, `/redesign-project`, `/redesign-organisation`, `/redesign-donate`, `/redesign-campaign`, `/redesign-support-a-cause`.

## File

```
redesign.html                      Home
redesign-project.html              Project
redesign-organisation.html         Organisation
redesign-donate.html               Donate
redesign-campaign.html             Campaign
redesign-support-a-cause.html      Support a Cause
redesign-buttons.html              trang mẫu bộ nút (Current / New)
assets/redesign.css                style dùng chung: font, màu, nav, footer, nút, hình vẽ tay
assets/redesign-<trang>.css        style riêng từng trang
assets/redesign.js                 runtime dùng chung (RD)
assets/redesign-<trang>.js         dữ liệu và trạng thái của từng trang
assets/redesign-cards.css|js       thẻ project và organization, chip lọc, ô chọn, hộp mời đăng nhập (Campaign, Support a Cause)
assets/redesign-sac-data.js        dữ liệu công khai chép từ agathos.be ngày 21/12/2026
assets/img/redesign/sac/           ảnh project, banner và logo organization của dữ liệu trên (90 file)
assets/img/redesign/               ảnh project, logo, logo đối tác
assets/fonts/bricolage-grotesque-* font tiêu đề (Be Vietnam Pro dùng lại file có sẵn)
```

Không sửa file nào đang có trong repo.

## Cách một trang hoạt động

Markup của trang nằm trong `<script type="text/html" id="rd-page">`. File `assets/redesign-<trang>.js` khai báo một class có `renderVals()` trả về dữ liệu, rồi gọi `RD.mount(...)`. `this.setState({...})` vẽ lại, và runtime chỉ vá những chỗ thay đổi trên DOM nên ô đang gõ không mất focus.

Cú pháp template:

- `{{ten}}`, `{{item.ten}}`: chữ, hoặc cả giá trị của một attribute
- `<rd-if value="{{dieuKien}}">…</rd-if>`
- `<rd-for list="{{danhSach}}" as="it">…</rd-for>`
- `onClick="{{ham}}"`, `onChange="{{ham}}"`, `ref="{{ham}}"`

Đây là runtime tối giản để prototype chạy được mà không cần build. Khi đưa vào sản phẩm thật, phần markup và CSS chuyển sang component của frontend, không cần giữ runtime này.

## Responsive

- Từ 820px trở xuống: bố cục mobile. Phần tử gốc `.agx` có thêm class `m`, CSS mobile viết dạng `.agx.m …`. Cột mobile rộng tối đa 600px, canh giữa.
- Từ 1280px trở lên: bố cục desktop, cột nội dung 1200px.
- Từ 821 đến 1279px: dùng bố cục desktop thu nhỏ cho vừa màn hình. Chưa có bố cục riêng cho tablet.

Hai mốc này là `MOBILE_MAX` và `DESKTOP_MIN` ở đầu `assets/redesign.js`.

## Xem nhanh từng bước của Donate

Thêm tham số vào `redesign-donate.html`:

| Tham số | Màn |
| --- | --- |
| `?state=filled` | Donate đã điền (S$100, mức 5%, Credit card) |
| `?state=love` | Ngăn Love Gift đang mở |
| `?state=other` | Ngăn Love Gift mở, đã chọn Other Amount (ô điền sẵn số của mức đầu) |
| `?state=claim` | Claim Tax Deduction |
| `?state=details` | Tax Deduction Details |
| `?state=guest` | Donate As Guest |
| `?user=in` | Người dùng đã đăng nhập |
| `?tax=off` | Project không có khấu trừ thuế |
| `?tiers=10` | Bộ mức 10/15/20% (mặc định 5/10/15%) |

Ba công tắc ở đầu trang Donate (bộ mức, khách hay đã đăng nhập, bật tắt khấu trừ thuế) chỉ để xem thử, không thuộc thiết kế. Đổi khách hay khấu trừ thuế thì panel về màn đầu, như task 237.

## Màu và chữ

- Màu thương hiệu: `#5FB5F9` (xanh logo), `#F7CE54` (vàng logo), `#354FA2` (xanh đậm primary).
- Chữ trung tính: `#1F2433`, `#646E85`.
- Tiêu đề, tên project và số tiền màu `#1F2433`. Navy `#354FA2` dành cho nút, chip, link, tab đang chọn, số %, số đếm (contributions, days to go, seasons) và tên tổ chức.
- Không còn màu đỏ báo lỗi: Donate khoá nút của bước (màu xám) cho đến khi điền đủ, như task 237.
- Be Vietnam Pro cho chữ, giao diện và con số. Nút (cả nút viền) và con số 700, chữ thường 400.
- Nút: Main gradient navy với vệt sáng (xanh, vàng, trắng) chạy quanh viền liên tục; Yellow gradient vàng; Outline viền gradient xanh → navy; White trên ảnh; Soft nền xanh nhạt. Hover: nhích lên, vệt sáng lướt qua, các nút không phải Main sáng viền. Bấm: nhún. Tab: vòng sáng xanh. Khoá: xám phẳng. Máy bật giảm chuyển động thì đứng yên.
- Bricolage Grotesque cho tiêu đề, nét 600.

## Quy tắc đã chốt qua các vòng góp ý

- Ảnh project thật là chính, để nguyên màu, không phủ tối.
- Con số luôn dùng sans, không dùng serif.
- Hình vẽ tay là của platform, chỉ dùng ba màu thương hiệu, chỉ đặt trên phần chữ cố định do platform viết.
- Không gạch chân vàng và không đặt hình vẽ cạnh nội dung do PO nhập (tên project, tên tổ chức, đoạn mô tả), vì độ dài không kiểm soát được.
- Tag nằm dưới ảnh, không đè lên ảnh.
- Từ 3 season trở lên: dải season cuộn ngang, danh sách hiện 4 và bấm để xem hết.

## Dữ liệu mẫu

Campaign và Support a Cause dùng dữ liệu thật, chép từ API công khai của agathos.be ngày 21/12/2026 (`assets/redesign-sac-data.js`): campaign 1, 57 project (24 Ongoing, 33 Completed), 28 organization, số đếm theo category, organization theo category và theo nước. Chỉ giữ trường mà thẻ trên trang thật hiện; không có email, số điện thoại hay tên người liên hệ.

Những phần sau là mẫu, chưa phải nội dung thật:

- Season 3 đến 6 của project Nepal.
- Nội dung tab Message Board và Updates.
- Dòng địa điểm Singapore ở trang Organisation (trang thật để trống).
- Đoạn giới thiệu Agathos trên ảnh team trong ngăn Love Gift: chữ tạm lấy câu của team trên trang chủ, có nhãn "Placeholder copy", chờ chữ thật (như task 237).
- Câu dưới mỗi mức Love Gift: bản nháp cho team (như task 237).
- Tên người cho và số tiền trong các danh sách.

## Chưa có trong nhánh này

- Hai màn admin của bản concept.
- Màn đăng nhập và trang thanh toán AXS. Như task 237, nút cuối hiện dòng báo "Opens the AXS payment page, as today", nút Login/Sign Up to Donate hiện "Opens Log In / Sign Up, as today".
- Bố cục riêng cho tablet.
- Bản dựng này mới được kiểm bằng test tự động (render, bấm qua các luồng, tải đủ file) và so ảnh dựng tĩnh với bản đã duyệt. Chưa được xem trên trình duyệt thật, nên chuyển động và hover cần anh xem lại.

## Nhật ký

- 21/12/2026, anh: *"Donate đã sửa (và đẩy lên vercel mới nhất) là đúng ý Josias rồi, giữ theo bản đó để làm redesign concept"*. Donate của redesign giờ theo đúng luồng, chữ và luật của `task237.html` trên `main` (commit `a24e195`); màu, font, bo góc vẫn là của redesign. Chỉ sửa `redesign-donate.html`, `assets/redesign-donate.js`, `assets/redesign-donate.css` và file này.
  - Vòng góp ý của Josias (18/12): số tiền mỗi mức Love Gift làm tròn tới đô nguyên (S$111 ở 15% là S$17); ô Other Amount ẩn đến khi chọn, rồi hiện ra điền sẵn số của mức đầu, con trỏ ở cuối số, số đã tự gõ được giữ; dòng "Join us…" nằm giữa nhãn Love Gift và ô Love Gift; đoạn giới thiệu Agathos có nhãn Placeholder nằm trên ảnh team.
  - Bỏ những phần task 237 không có: mức tối thiểu khấu trừ thuế S$50 và các gợi ý theo mức đó, thông báo lỗi đỏ, kiểm định dạng NRIC/FIN, màn Secure Payment. Thay bằng: nút của bước bị khoá đến khi điền đủ, và dòng báo ở nút cuối.
  - Theo task 237: ngăn Love Gift trên desktop không có tiêu đề và nút ×, đóng bằng cách chọn một mức, bấm ra vùng mờ hoặc Esc; ảnh team hiện nguyên tấm; ngăn và sheet trượt ra khi đóng; đổi bước thì nội dung trượt vào theo hướng đi. Dòng Love Gift ghi "Other" sau khi chọn Other Amount. Dòng thanh toán có icon thẻ và QR; trên sheet điện thoại thẻ có đủ 5 logo. Tag ghi "TAX-DEDUCTIBLE". Thêm bộ mức 10/15/20% vào thanh xem thử.
  - Điện thoại theo task 237: các mức xếp lưới 2 × 2, chỉ ghi số tiền và %, câu của mức đang chọn nằm một lần dưới lưới; ô Other dưới lưới; project hiện ở đầu mọi bước; khách đọc câu "By signing up…" ở cuối form; tóm tắt đầu bước Donate As Guest chỉ có Total Donation và Payment Method; thanh đáy dính đáy màn hình, cách đáy 24px; Save và sheet thanh toán cách đáy 48px.
  - Khác task 237, giữ theo redesign: thanh đáy điện thoại luôn xếp 2 hàng (tổng tiền một hàng, nút rộng hết bên dưới) ở mọi bước; task 237 đặt tổng tiền và nút cạnh nhau khi đã đăng nhập và ở 2 bước sau. Lý do: đo bằng file font ở máy 320px, "Total Donation" + "S$1,234.50" + nút "Continue to Payment" không vừa một hàng.
  - Đo bằng file font (Be Vietnam Pro): tổng tiền từ S$1,000 nhỏ lại (desktop 24px, thanh đáy điện thoại 21px) để "Total Donation S$12,345.50" vừa một dòng; "Other Amount" 14px trong thẻ 2 × 2 (13px ở máy ≤360px); dòng Love Gift "S$12,345.50 · Other · Change" vừa một dòng ở 320px. Thanh xem thử tách 2 hàng vì một hàng cần khoảng 1190px, panel rộng 1080px.
  - Kiểm tra: script node + jsdom ở chế độ desktop và điện thoại, **88/88 qua** (làm tròn, ô Other điền sẵn và giữ số đã gõ, thứ tự dòng Join us, đoạn giới thiệu trên ảnh, nút khoá và mở theo từng bước, đường đi khách/đăng nhập × có/không khấu trừ thuế, Back, Esc, vùng mờ, Save và × trên điện thoại, sheet thanh toán, thứ tự tóm tắt). Cùng script chạy trên bản cũ thì trượt ngay từ những bước đầu. `node --check` qua, CSS cân ngoặc, curl local trả 200 cho trang, js, css, ảnh và font. Chưa xem bằng mắt trên trình duyệt thật.
  - 21/12/2026, anh: *"commit và push nhánh redesign-concept đi"*. Commit 4 file trên và push lên nhánh `redesign-concept`; `main` không đổi.
- 21/12/2026, anh: *"remake bộ button sao cho thật đẹp đi … gradient, có viền sáng animation"*. Em dựng trang mẫu 3 hướng (A Aurora, B Sky Glow, C Calm Sheen); anh chọn A, bỏ loại nút Sky (*"ko cần cái này"*), *"apply thử đi"*. Plan: `docs/redesign-buttons-plan.md`.
  - Bộ nút A vào `assets/redesign.css`; bỏ `.btn-k`. Log In / Sign Up trên header 3 trang thành nút Main cỡ nhỏ; trên điện thoại vẫn là link chữ.
  - Nút viền lên 700 (cả + Create trong menu điện thoại). Nút notify của Project bỏ style inline: Yellow khi chưa bấm, Soft khi đã bấm. Donate bỏ rule nút khoá riêng, dùng của bộ chung.
  - Kiểm tra: 4 trang × desktop/điện thoại render trong jsdom, không còn nút Sky hay nút tô inline, Log In là Main, nút notify đổi Yellow ↔ Soft: 34/34 qua. Donate 88/88 vẫn qua. Trang mẫu 20/20. Chưa xem bằng mắt.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.
- 21/12/2026, anh (kèm ảnh 3 thẻ project trên Home): *"Anh nghĩ chỉ hiện country thôi em"*. Thẻ project chỉ ghi nước, lấy từ trường country của project: Home 4 thẻ, Similar Projects trên Project 3 thẻ, danh sách project trên Organisation 5 thẻ ("Singapore, SG" → "Singapore"). Giữ nguyên dòng địa điểm ở đầu trang Project ("Rasuwa District, Nepal") và ở đầu trang Organisation. Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.
- 21/12/2026, anh: *"Có đang bị xanh quá ko em? … đổi tiêu đề, tên project và số tiền sang #1F2433 đi"*. 29 rule đổi màu chữ từ navy sang `#1F2433` trên cả 4 trang:
  - Tiêu đề: tiêu đề trang và section, tiêu đề phần của Project, tiêu đề cột bên, tiêu đề các mục trong Breakdowns, Scope & Activities và timeline, Our Giving Guarantee, "No events yet", tiêu đề các bước và ngăn của Donate.
  - Tên project: trên thẻ và ở Donate.
  - Số tiền: trên thẻ, ở đầu Project, Recent Donations, Breakdowns; Donate có tổng tiền, các mức Love Gift và dòng Love Gift.
  - Chữ navy giảm từ 82 xuống 53 chỗ.
  - Không đổi: hero, nav, footer, câu Kinh Thánh lớn trên Home, số %, ba số dưới tổng tiền của Project, tên tổ chức, nút, chip, link, tab.
  - Kiểm tra: 4 trang 34/34, Donate 88/88.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.
- 21/12/2026, anh: *"Dựng thêm cho anh trang campaign details, dùng y chang content của https://agathos.be/campaigns/Hidden-Causes-Visible-Impact-1 … THAM VỌNG CỦA ANH LÀ REDESIGN TOÀN BỘ AGATHOS THEO CONCEPT MỚI, 2027 (nên là em phải nhớ, tạo sitemap cho thông minh, follow các lệnh của anh)"* và *"Dựng lại luôn cho anh"* hai link Support a Cause (tab Projects, tab Organizations).
  - Nội dung và luật lấy từ trang thật: API công khai, chữ trong bundle, thứ tự component, luật lọc và tham số URL. Không bịa chữ nào.
  - `redesign-campaign.html`: banner desktop/điện thoại, eyebrow, tiêu đề, phụ đề; thẻ tổng S$6,881 "raised together across this campaign", 3 Causes, 29 Donors (campaign tắt hiện mục tiêu nên không có thanh); About this campaign với 2 đoạn và link FAQ; Spotlight HCSA Community Services (nước, category, Registered Charity, nút Main "Give to this cause"); "In this campaign" 3 thẻ; thanh nổi "3 Causes · Start Giving" hiện khi banner khuất quá nửa và ẩn khi đang thấy phần thẻ, như trang thật.
  - `redesign-support-a-cause.html`: tiêu đề, mô tả (bản desktop và bản điện thoại khác nhau như trang thật), tab Projects / Organizations. Projects: chip category kèm số, Status Ongoing / Completed, Country; 6 thẻ một lần, Load More. Organizations: chip category, Country, nút Create Organization mở hộp mời đăng nhập (Log In, Sign Up); thẻ organization; "No Organizations". Đổi status hay nước thì category về All; đổi tab thì bộ lọc của tab về mặc định; tham số URL giống trang thật.
  - Thẻ project theo luật của thẻ thật: số tiền chỉ ở trang Appeal có fund (kèm "of S$…" khi có mục tiêu); trang Introductory có nút Find Out More; trang đã xong hoặc không có fund có nút View Details; Tax-deductible và Completed trên ảnh; trust mark dưới tên người tạo (trừ Introductory). Theo concept: chỉ ghi nước, thanh và % như thẻ ở Home.
  - Khác trang thật: ô Country chỉ liệt kê nước có trong dữ liệu (trang thật liệt kê mọi nước); trên điện thoại chip category cuộn ngang thay cho nút "+N more" mở sheet; thẻ và nút Give to this cause trỏ `#` vì chưa có trang concept cho từng project; Campaign chưa có cột Events vì campaign 1 không có event.
  - Sửa thêm cho khớp: link Support a Cause trên nav, menu điện thoại và footer của Home, Project, Organisation, và breadcrumb của Project, giờ trỏ sang `redesign-support-a-cause.html`; nút "View Campaign" của slide campaign trên hero Home trỏ sang `redesign-campaign.html` (các slide khác giữ link cũ).
  - Sitemap: `docs/redesign-sitemap.md`, 35 route cấp 1 của agathos.be, 6 trang đã có concept.
  - Kiểm tra: jsdom desktop và điện thoại cho 2 trang mới, **188/188 qua** (đúng chữ trang thật, đúng luật thẻ trên cả 57 project, lọc, Load More, tham số URL, hộp mời đăng nhập đóng bằng ×, vùng mờ, Esc, thanh nổi); 4 trang cũ 34/34, Donate 88/88, trang mẫu nút 20/20; server local trả 200 cho mọi file mới và 90 ảnh. Chưa xem bằng mắt.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.
