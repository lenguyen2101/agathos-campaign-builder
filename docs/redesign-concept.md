# Agathos redesign concept

Bản concept redesign phía donor (Home, Project, Organisation, luồng Donate), chuyển từ bản xem thử sang đúng cấu trúc của repo này: HTML, CSS, JS tĩnh, không có bước build, không có thư viện ngoài, không gọi ra mạng.

## Các trang

| Trang | File | Ghi chú |
| --- | --- | --- |
| Home | `redesign.html` | Hero và nav lấy từ `home.html`, Agathos Impact ở vị trí 2, Trusted by our partners |
| Project | `redesign-project.html` | Theo cấu trúc trang project Nepal thật: 4 tab, Introduction, Background & Context, Scope & Activities, Breakdowns, Similar Projects, chọn season |
| Project private | `redesign-project-private.html` | Đúng nội dung project thật "Please Support agathos" (agathos.be/projects/Please-Support-agathos-34751), có dòng Private Project và popup mới |
| Organisation | `redesign-organisation.html` | Theo cấu trúc trang The Treasure Box Singapore thật |
| Donate | `redesign-donate.html` | Theo đúng bản task 237 trên `main` (`task237.html`, sau vòng góp ý của Josias 18/12): Donate, Love Gift, Claim Tax Deduction, Tax Deduction Details, Donate As Guest. Chỉ phần nhìn là của redesign |
| Campaign | `redesign-campaign.html` | Đúng nội dung trang campaign thật "Hidden Causes. Visible Impact." (agathos.be/campaigns/Hidden-Causes-Visible-Impact-1) |
| Support a Cause | `redesign-support-a-cause.html` | Đúng cấu trúc trang Support a Cause thật: tab Projects / Organizations, lọc, Load More, tham số URL |
| Join an Event | `redesign-events.html` | Đúng cấu trúc trang Events thật (agathos.be/events): tab Upcoming / Past, danh sách theo ngày, bộ lọc, See more, thẻ Create Event |
| Admin: Homepage Hero | `redesign-admin-hero.html` | GitLab #244, xem [task244-plan.md](task244-plan.md) |
| Admin: Generous Givers | `redesign-admin-givers.html` | GitLab #246, xem [task246-plan.md](task246-plan.md) |
| Manage Project: Giving Settings | `redesign-manage-giving.html` | GitLab #245, xem [task245-plan.md](task245-plan.md) |
| Bộ nút | `redesign-buttons.html` | Mọi loại nút ở mọi trạng thái, đặt trong ngữ cảnh, desktop và điện thoại; tab Current / New để so bộ cũ với bộ mới |

Mỗi trang tự đổi giữa desktop và mobile theo chiều rộng cửa sổ, không có file mobile riêng.

Danh sách mọi trang của agathos.be cần redesign cho 2027, kèm trạng thái từng trang: [redesign-sitemap.md](redesign-sitemap.md).

## Chạy trên máy

```
python3 -m http.server 3000
```

Rồi mở `http://localhost:3000/redesign.html`. Mở thẳng file bằng `file://` cũng chạy, vì mọi đường dẫn đều là tương đối.

Trên Vercel (`cleanUrls` đang bật) các trang nằm ở `/redesign`, `/redesign-project`, `/redesign-organisation`, `/redesign-donate`, `/redesign-campaign`, `/redesign-support-a-cause`, `/redesign-events`.

## File

```
redesign.html                      Home
redesign-project.html              Project
redesign-project-private.html      Project private (Please Support agathos)
redesign-organisation.html         Organisation
redesign-donate.html               Donate
redesign-campaign.html             Campaign
redesign-support-a-cause.html      Support a Cause
redesign-events.html               Join an Event
redesign-admin-hero.html           Admin, Homepage Hero (#244)
redesign-admin-givers.html         Admin, Generous Givers (#246)
redesign-manage-giving.html        Manage Project, Giving Settings (#245)
redesign-buttons.html              trang mẫu bộ nút (Current / New)
assets/redesign.css                style dùng chung: font, màu, nav, footer, nút, hình vẽ tay
assets/redesign-<trang>.css        style riêng từng trang
assets/redesign.js                 runtime dùng chung (RD)
assets/redesign-<trang>.js         dữ liệu và trạng thái của từng trang
assets/redesign-console.css|js     khung chung của trang Admin và Manage Project: header, menu, ô nhập, hộp thoại
assets/task244-data.js             chữ, luật, dữ liệu mẫu của #244; #245 và #246 tương tự, dùng chung với bản /task24x
assets/redesign-cards.css|js       thẻ project và organization, chip lọc, ô chọn, hộp mời đăng nhập (Campaign, Support a Cause)
assets/redesign-sac-data.js        dữ liệu công khai chép từ agathos.be ngày 21/12/2026
assets/img/redesign/sac/           ảnh project, banner và logo organization của dữ liệu trên (90 file)
assets/redesign-events-data.js     dữ liệu Join an Event chép từ agathos.be ngày 21/12/2026
assets/img/redesign/ev/            ảnh 22 event; banner Events ở assets/img/redesign/events-banner.jpg
assets/img/redesign/causes/        icon cause của agathos.be, đặt tên theo mã cause (23 file)
assets/img/redesign/badges/        icon agathos Trustmark và Registered Charity của agathos.be
assets/img/redesign/social/        icon X, Instagram, Facebook, LinkedIn (pill Who We Are) và Facebook, WhatsApp (modal Share) của agathos.be
assets/img/redesign/share/         mã QR của link chia sẻ project Nepal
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
- Trang Project chỉ có chữ "season" khi PO đã mở season mới và Agathos đã duyệt (từ 29/12/2026, xem `task240-plan.md`). Khi đó đầu trang hiện season đang chọn, bấm để mở danh sách.

## Dữ liệu mẫu

Campaign và Support a Cause dùng dữ liệu thật, chép từ API công khai của agathos.be ngày 21/12/2026 (`assets/redesign-sac-data.js`): campaign 1, 57 project (24 Ongoing, 33 Completed), 28 organization, số đếm theo category, organization theo category và theo nước. Chỉ giữ trường mà thẻ trên trang thật hiện; không có email, số điện thoại hay tên người liên hệ.

Join an Event cũng dùng dữ liệu thật chép ngày 21/12/2026 (`assets/redesign-events-data.js`): 4 event Upcoming, 18 Past, giá vé thấp nhất của vé đang bán, ảnh đầu của từng event. Giờ hiện theo giờ Singapore. "Hôm nay" của trang cố định là 21/12/2026, nên trang không đổi theo ngày xem.

Những phần sau là mẫu, chưa phải nội dung thật:

- Season 2 của project Nepal, và số donor đã nhận email, đã vào trang, đã cho lại.
- Mốc gây quỹ và khoản "Brought in by Agathos" S$5,000 của project Nepal. Tổng S$17,417 và 65 lượt góp vẫn là số thật.
- Nội dung tab Message Board và Updates.
- Dòng địa điểm Singapore ở trang Organisation (trang thật để trống).
- Đoạn giới thiệu Agathos trên ảnh team trong ngăn Love Gift: chữ tạm lấy câu của team trên trang chủ, có nhãn "Placeholder copy", chờ chữ thật (như task 237).
- Câu dưới mỗi mức Love Gift: bản nháp cho team (như task 237).
- Tên người cho và số tiền trong các danh sách.

## Chưa có trong nhánh này

- Các trang admin khác và các mục khác của Manage Project (danh sách: [redesign-sitemap.md](redesign-sitemap.md)).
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
- 21/12/2026, anh: *"Dựng tiếp trang Join an Event"*. `redesign-events.html`, theo trang agathos.be/events:
  - Banner Events với câu mô tả (điện thoại không có câu mô tả, như trang thật); tab Upcoming / Past; event xếp theo ngày dạng dòng thời gian, mỗi event có giờ, địa chỉ, tên, người tổ chức và giá ("From S$…", "Free", "Sold Out", "Event Ended"); See more 6 event một lần.
  - Bộ lọc Location (Singapore), Date (Today, This weekend, This month), Ticket Type (Free, Paid), Clear All: cột trái trên desktop, sheet từ đáy trên điện thoại với nút "Filter (by Location, Data..)" có số bộ lọc đang chọn. Chọn lại lần nữa thì bỏ chọn. Đổi tab thì bộ lọc về trống.
  - Thẻ Create Event bên phải (dưới danh sách trên điện thoại), nút Create Event mở hộp mời đăng nhập "Create an account to start your event now!", link Learn about events.
  - Luật lấy đúng từ code trang thật: Upcoming là event ONGOING, Past là COMPLETED; cả hai tab lấy 6 event một lần theo giờ bắt đầu tăng dần, rồi nhóm theo ngày (Upcoming cũ trước, Past mới trước); event trả phí không còn vé đang bán hiện "Sold Out", event đã xong hiện "Event Ended"; "This weekend" thực ra là cả tuần Chủ nhật đến thứ Bảy; lọc ngày nghĩa là event bắt đầu và kết thúc trong khoảng đó.
  - Giữ đúng như trang thật dù có thể muốn sửa trong redesign: nút lọc ghi "Data.." (đúng ra là "Date"); tab Past mở ra là 6 event cũ nhất (2025 đến 03/2026), phải bấm See more mới tới event gần đây; "This weekend" lọc cả tuần.
  - Khác trang thật: tab nằm trên URL dạng `?tab=past` thay cho `/events/past`; tiêu đề "Filters" chỉ hiện một lần trong sheet điện thoại (trang thật hiện hai lần); event chưa trỏ đi đâu vì chưa có trang concept chi tiết event.
  - Link Join an Event trên nav, menu điện thoại và footer của Home, Project, Organisation, Campaign, Support a Cause giờ trỏ sang `redesign-events.html`.
  - Kiểm tra: jsdom desktop và điện thoại **93/93 qua** (giờ và nhóm ngày đối chiếu tay với dữ liệu API, trạng thái vé, See more, mọi bộ lọc, khoảng ngày thử bằng 3 event giả trong tháng 12, sheet và hộp mời đóng bằng ×, vùng mờ, Esc, URL); các trang khác vẫn qua: 188/188, 34/34, Donate 88/88, nút 20/20; server local trả 200 cho mọi file mới và 22 ảnh. Đo bằng file font: nút lọc và dòng ngày dài nhất vừa một dòng ở máy 320px. Chưa xem bằng mắt.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.
- 21/12/2026, anh (kèm 5 ảnh, rồi thêm 6 tin nhắn trong lúc làm): *"Trong project details sao thiếu cái tính năng này rồi? / Sửa các tab khác nó bị chưa align top, đồng bộ lại cho đẹp / Enhance cái season bar cho đẹp hơn đi em"*, *"Cái box Who We Are là phải làm kĩ mấy cái pill social nữa em"*, *"mấy cái badge này em đang để ở đâu"*, *"Làm đẹp bộ badge luôn nha em"*, *"Sửa lại ảnh thumbnail cho đúng production đi"*, *"làm modal Share luôn nha"*, *"Bỏ cục này đi, thừa quá"* (khối "6 seasons / one page").
  - Dữ liệu lấy từ trang và API công khai của agathos.be ngày 21/12: project 102475, tổ chức 574 (NCFN), code của trang project.
  - Ảnh: 10 ảnh trên trang concept đúng là 10 ảnh thật nhưng sai thứ tự; giờ theo thứ tự thật (ảnh bìa là khu phố bị lũ). Chú thích ảnh trước đây do concept tự viết; giờ chỉ ảnh 10 có chú thích, đúng như trang thật: "NCF Nepal initially visited to Nuwakot flood area." Thẻ Nepal trên Home đổi sang ảnh bìa thật và chữ "N" thay cho logo cờ Nepal (NCFN không có ảnh đại diện trên production).
  - Hộp xem ảnh toàn màn hình: bấm ảnh hoặc nút phóng to; số thứ tự, nút đóng, mũi tên, phím ← → và Esc, dải ảnh nhỏ, chú thích nếu ảnh có. Đóng lại thì trang ở đúng ảnh vừa xem.
  - Breakdown of total raised: đóng sẵn, bấm mở ra Online S$17,417 và Offline S$0, như trang thật (ô Processing chỉ hiện khi lớn hơn 0; project này là 0).
  - Tab Message Board, Updates, Contributions: trước đây cột phải dài hơn nội dung tab nên lưới giãn hàng, đẩy nội dung xuống dưới thanh tab. Giờ hai cột tách riêng, nội dung tab nào cũng nằm sát dưới thanh tab.
  - Dải season: nền trắng có viền; số season đổi màu theo trạng thái (đang mở: navy có vòng sáng; sắp mở: vàng; dự kiến: viền nét đứt); dấu chấm trạng thái; season đang chọn có viền xanh; nút mũi tên tròn, tắt ở đầu và cuối; mờ dần ở mép. Bỏ khối "6 seasons / one page" theo lời anh.
  - Who We Are: chữ "N" như trang thật; đoạn giới thiệu là nguyên văn của tổ chức (trước đây concept rút gọn), hiện 5 dòng, Read more mở hộp đọc toàn bộ như trang thật; pill mạng xã hội. NCFN chỉ có một link, loại Website trỏ tới facebook.com/ncfnepals, nên trang thật và concept đều ghi "www.facebook.com" với icon quả cầu.
  - Modal Share: ảnh bìa, tên, "by N National Churches Fellowship of Nepal", link `https://agathos.be/projects-template/Nepal-Flash-Flood-Relief-Program-102475` (đúng link trang thật đưa ra), Copy đổi thành Copied 2 giây, mã QR, Save QR Code tải ảnh QR với tên file như trang thật, nút Facebook và WhatsApp. Trên điện thoại là sheet từ đáy.
  - Bộ badge: badge cause có icon thật của agathos.be trên mọi thẻ và dưới tên project; agathos Trustmark (nền xanh nhạt, vệt sáng chạy qua như trang thật) và Registered Charity (nền xanh lá nhạt) có icon thật; badge cause trên thẻ tổ chức cũng đổi sang kiểu này. Project Nepal không có trust mark trên production (API trả về rỗng) nên trang Project không hiện. Trang mẫu nút có thêm mục Badges để xem đủ các loại.
  - Kiểm tra: jsdom desktop và điện thoại **138/138 qua** (thứ tự ảnh, chú thích, hộp xem ảnh, Breakdown, 4 tab, dải season, Who We Are, Share, badge trên Home, Support a Cause, Campaign). Các bài cũ vẫn qua: 34/34, 188/188, 93/93, 88/88, 20/20. Đo bằng file font: tên season dài nhất vừa một dòng (210.5px trong 214px trên desktop; 196.4px trong 202px trên điện thoại). Mã QR tạo từ đúng link bằng thư viện segno, chưa quét thử bằng điện thoại. Chưa xem bằng mắt trên trình duyệt.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.
- 21/12/2026, anh (ảnh cụm lọc Support a Cause, sau khi chê tab, segment và nút đang chọn trông y như nút chính): *"Redesign cho WOW mà thông minh hơn coi"*. Dựng lại cụm lọc Support a Cause, logic lọc và URL giữ đúng trang thật:
  - Nguyên tắc: nền navy đặc chỉ dành cho nút hành động. Cái gì đang lọc (chip, ô Status/Country khác mặc định, nút "+N more" đang mở) đều cùng một kiểu: nền xanh rất nhạt, viền navy 1.5px.
  - Tab Projects / Organizations: chữ lớn, gạch chân gradient xanh trời → navy mọc ra khi chọn, nằm ở đáy dải đầu trang. Lớp dùng chung `utab` trong `redesign.css`; tab Upcoming / Past trang Join an Event dùng chung lớp này.
  - Ô Status / Country chuyển lên cùng hàng với tab, bên phải; hiện nhãn xám + giá trị đậm ("Status Ongoing"). Trang tổ chức: ô Country + nút Create Organization.
  - Chip category có icon cause thật của agathos.be, số đếm trong bong bóng trắng. Desktop: một hàng, hiện số chip vừa một dòng + "+N more" mở bảng "All Categories" 3 cột (icon, tên, số, dấu ✓ ở mục đang chọn). Chọn một mục đang ẩn thì nó thế vào chỗ chip cuối cùng của hàng, giống cách trang thật làm trên điện thoại. Điện thoại: mọi chip trong một hàng cuộn ngang, có mờ ở mép phải, chip đang chọn tự cuộn vào tầm nhìn.
  - Từ 5 hàng điều khiển xuống 2 hàng trên desktop.
  - Đo bằng file font: Projects Ongoing hiện 5/14 chip + "+9 more" (1067px trong 1200px), Completed 5/11 + "+6 more" (1041px), Organizations 5/17 + "+12 more" (1165px). Hàng rộng nhất trong bảng 308px trong ô 384px. Ô "Country United States" 218px trong 232px. Tab "Organizations" trên máy 320px: 115px trong 142px.
  - Kiểm tra: jsdom desktop và điện thoại 208/208 (thêm bài đo chip giả lập 1200px: số chip hiện, "+N more", mở/đóng bảng bằng ×, Esc, bấm ra ngoài, chọn mục ẩn thế chỗ chip cuối, đổi tab thì bảng đóng và chip tính lại). Các bài cũ vẫn qua: 93/93, 34/34, 138/138, 88/88, 20/20. Chưa xem bằng mắt trên trình duyệt.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.
- 21/12/2026, anh: *"đổi 4 mục nội dung Project sang rich text đi / rồi update mấy chỗ của Project details sao cho đồng bộ nãy giờ anh yêu cầu sửa đi, pill badge gì đâu ko thấy"*. Trang Project:
  - 4 mục Introduction, Background & Context, Scope & Activities, Breakdowns giờ là đúng rich text chủ project nhập trên production (API `projects/public/102475`): đoạn văn, chữ đậm, gạch chân, tiêu đề, danh sách; canh đều (justify) giữ như họ chọn. Bỏ font Arial dán từ Word và các thẻ bọc thừa dán từ ChatGPT trong ô Breakdowns; chữ không đổi một ký tự (giữ cả "unncessary", "evemntually"). Đã bỏ: 6 thẻ icon, hình vẽ tay cạnh Target Beneficiaries, hộp vàng, 2 thẻ Phase có vòng số và chip season. Chữ đậm không còn tô xanh.
  - Tab Project / Message Board / Updates / Contributions dùng chung kiểu tab gạch chân với Support a Cause và Join an Event. Ô season đang chọn dùng kiểu "đang chọn" mới (nền xanh rất nhạt, viền navy).
  - Badge: "Registered Charity" của NCFN (production: tổ chức là Registered Charity) hiện cạnh tên tổ chức dưới tiêu đề và trong Who We Are. Badge cause Humanitarian giữ dưới tiêu đề. Không có agathos Trustmark vì project này không có trust mark nào trên production.
  - Similar Projects dùng cùng thẻ với Support a Cause, lấy từ dữ liệu thật: số tiền đúng production (thẻ Children's Ministry trước ghi S$6,750 / S$10,000, thật là S$40 / S$14,350), tên tổ chức và tiêu đề giữ nguyên như chủ nhập.
  - "Days to go" 265 → 262, theo `daysToGo` của bản ghi thật ngày 21/12/2026.
  - Kiểm tra: trang Project 176/176 (chữ 4 mục trùng từng ký tự với trường thật, chỉ có thẻ rich text, không còn khối trang trí, tab dùng chung, 262 ngày, badge, 3 thẻ Similar đúng số). Các bài khác: Support a Cause 208/208, Events 93/93, 4 trang 34/34, Donate 88/88, bộ nút 20/20. Đo bằng file font: dòng "by National Churches Fellowship of Nepal" 315px + badge ~160px vừa một dòng trên desktop; trên điện thoại badge xuống dòng riêng. Chưa xem bằng mắt trên trình duyệt.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.
- 21/12/2026, anh: *"sửa luôn thẻ Children's Ministry trên Home đi / Nói chung remake agathos cho đẹp hơn đó em / Mình đang làm lại full Agathos mà, em phải kĩ"*.
  - Home, mục Make a difference today: 4 thẻ giờ dùng cùng thẻ với Support a Cause và Similar Projects, lấy từ dữ liệu thật (cùng 4 project, carousel giữ nguyên 384px / 298px). Thẻ Children's Ministry: S$6,750 / S$10,000 / 68% → S$40 / S$14,350 / 0%, tiêu đề đúng dấu nháy cong như chủ nhập. Thẻ Cambodia: tên tổ chức trước bị viết lại thành "Fire and Rain International Ministries", giờ đúng như chủ nhập "FIRE AND RAIN INTERNATIONAL MINISTRIES". Ảnh là ảnh bìa thật của từng project. Thẻ Nepal: chữ tắt người đăng giờ là "NC" như thẻ Nepal ở Support a Cause (trước là "N").
  - Thẻ Nepal trên Home, Support a Cause và Similar Projects giờ link sang trang Project concept (các project khác chưa có trang concept nên vẫn chưa đi đâu).
  - Rà cả site: không còn trạng thái đang chọn nào dùng nền navy của nút chính. Thẻ project trên trang Organisation khớp số tiền thật; riêng phần trăm ở đó ghi 1 chữ số thập phân (0.3%) còn thẻ chung làm tròn (0%), chưa đổi.
  - Kiểm tra: Project + Home 179/179, Support a Cause 208/208, Events 93/93, 4 trang 34/34, Donate 88/88, bộ nút 20/20. Chưa xem bằng mắt trên trình duyệt.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.
- 21/12/2026, anh: *"Dựng tiếp trang Organisation details"*. Trang Organisation dựng lại theo trang `/organization/<slug>` thật (đọc mã trang và API `organizations/public/<id>` ngày 21/12), dùng các thành phần chung:
  - Hai tổ chức, dữ liệu trong `assets/redesign-org-data.js`: không có tham số là The Treasure Box Singapore, `?id=574` là National Churches Fellowship of Nepal. Link "by National Churches Fellowship of Nepal" và khung Who We Are trên trang Project, cùng 2 thẻ tổ chức này trên Support a Cause, giờ mở đúng trang. Dữ liệu không giữ tài khoản người tạo hay thành viên.
  - Banner: ảnh banner thật hiện trọn (đặt vừa khung trên nền là chính ảnh đó làm mờ, như trang thật). Banner concept cũ bị cắt mất dòng "THE TREASURE BOX SINGAPORE". NCFN không có banner nên hiện chữ "N" trên nền xanh nhạt như thẻ tổ chức.
  - Logo: ảnh đại diện thật trên production (nền đen), trước đây là ảnh partner trên Home. NCFN không có ảnh nên hiện "NC" như thẻ tổ chức (trang thật cắt 2 ký tự đầu thành "Na").
  - Dòng địa điểm: thành phố, bang, nước của địa chỉ đầu tiên như trang thật. The Treasure Box không nhập 3 ô này nên không hiện dòng nào (concept cũ ghi "Singapore"); NCFN hiện "Nepal" (production lưu mã nước "NP", concept đổi thành tên nước).
  - Badge cause có icon thật, đúng thứ tự production. "Registered Charity" hiện với NCFN (trang Organisation thật không hiện badge này; thêm để đồng bộ với thẻ tổ chức và trang Project).
  - Who we are: nguyên văn `causeDetails`, giữ xuống dòng như tổ chức nhập; 8 dòng rồi Read more / Show less, nút chỉ hiện khi chữ dài hơn khung, như trang thật.
  - Contact: email (mở mail), số điện thoại (gọi), địa chỉ ghép như trang thật; pill mạng xã hội dùng chung (Website hiện tên miền với icon quả cầu, Instagram và Facebook có logo).
  - Tab Projects / Events dùng chung kiểu tab gạch chân, bỏ số đếm (trang thật không hiện số). `?tab=events` mở tab Events.
  - Projects: thẻ dùng chung, lấy từ dữ liệu thật, đúng thứ tự production, không có dòng "by" (trang thật không hiện). Phần trăm giờ theo thẻ chung (0.3% → 0%). Events: cả hai tổ chức chưa có event nên hiện "No Events" như trang thật; bỏ câu tự viết "Events this organisation hosts will show up here."
  - Nút Share mở modal Share như trang Project: logo, tên, link `https://agathos.be/organization/<slug>`, Copy, mã QR, Save QR Code, Facebook, WhatsApp. Không có dòng "by": trang thật lấy tên tài khoản người tạo, concept không đưa tài khoản vào. Style modal chuyển sang `redesign.css` để hai trang dùng chung.
  - Đo bằng file font: pill "www.thetreasurebox.sg" 249.6px, vừa máy 320px sau khi giảm lề card trên điện thoại còn 16px (khung 252px); badge cause dài nhất 219.8px. Email "hello@thetreasureboxsg.com" xuống 2 dòng trên máy 320px, vừa một dòng từ 360px.
  - Kiểm tra: trang Organisation 240/240 trên desktop và điện thoại cho cả hai tổ chức (từng giá trị so với API thật, tab và URL, Read more, Share, link từ Support a Cause và trang Project). Các bài cũ vẫn qua: Project + Home 179/179, Support a Cause 208/208, Events 93/93, 4 trang 34/34, Donate 88/88, bộ nút 20/20. Chưa xem bằng mắt trên trình duyệt; mã QR chưa quét thử bằng điện thoại.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.

- **21/12/2026, thẻ project bỏ thanh tiến độ và %.** Theo lệnh của anh: team đã chốt bỏ thanh tiến độ và % từ bản trước.
  - Thẻ project dùng chung (`redesign-cards.js`, `redesign-cards.css`) không còn thanh tiến độ và con số %. Dòng số tiền giữ nguyên: "S$… raised of S$…" khi có mục tiêu, "S$… raised" khi không có.
  - Áp dụng ở cả 5 trang dùng thẻ này: Home (Make a difference today), Support a Cause, Campaign (In this campaign), Project (Similar Projects), Organisation.
  - Không đổi: khung Give trên trang Project vẫn có thanh tiến độ và "23.54% of S$74,000", vì trang Project thật có thanh này (thanh online / offline / processing); thẻ tổng của Campaign vẫn giữ thanh mục tiêu, nhưng campaign đang tắt mục tiêu nên thanh không hiện.
  - Kiểm tra: không thẻ nào còn thanh hay %. Support a Cause + Campaign 208/208, Project + Home 182/182, Organisation 240/240, 4 trang 34/34, Events 93/93, Donate 88/88, bộ nút 20/20. Chưa xem bằng mắt trên trình duyệt.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.

- **21/12/2026, header mới cho trang Join an Event.** Anh yêu cầu chỉ làm mới header; phần main (cột bộ lọc, danh sách theo ngày, thẻ Create Event bên phải, bảng lọc trên điện thoại) giữ đúng bản trước, không đổi một ký tự.
  - Lần đầu em làm lại cả phần main (ô lọc dạng pill, thẻ lớn, lưới thẻ) và hero tối có gạch chân vàng; anh không chịu cả hai. Phần main đã trả về bản cũ; hero tối đã bỏ.
  - Header mới: dải sáng như Support a Cause (nền #F5FAFF sang trắng, ánh xanh và vàng nhạt phía phải), chip "4 upcoming events" (tổng số event Upcoming trên production), tiêu đề Events, câu phụ của trang thật (giờ hiện cả trên điện thoại). Bỏ ảnh banner tối của trang thật.
  - Bên phải, chỉ trên desktop: hình vẽ SVG tự vẽ bằng màu brand (tờ lịch có ngày đánh dấu, tấm vé, ghim bản đồ, nhóm người, nét mũi tên và lấp lánh vẽ tay), không chữ, không cần dữ liệu; 4 phần trôi chậm lên xuống, tắt khi máy bật giảm chuyển động. Bản trước dùng 3 thẻ event sắp tới; anh chọn đổi sang hình tự vẽ để team dev không phải đưa dữ liệu vào header.
  - Kiểm tra: trang Events 103/103 trên desktop và điện thoại. Các bài khác vẫn qua: Support a Cause + Campaign 208/208, Project + Home 182/182, Organisation 240/240, 4 trang 34/34, Donate 88/88, bộ nút 20/20. Chưa xem bằng mắt trên trình duyệt.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.

- **21/12/2026, nút chính: tắt animation, viền tĩnh xanh sang vàng.** Theo lệnh của anh. Nút chính (navy) trên mọi trang có viền 2px chuyển từ #5FB5F9 bên trái sang #F7CE54 bên phải, luôn hiện, không chạy. Các nút khác không còn viền chạy khi rê chuột. Giữ: nút nhấc lên và vệt sáng lướt qua khi rê chuột, bóng đổ, nhấn lún. Trang xem thử tạm `redesign-buttons-ring.html` đã xóa.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.

- **21/12/2026, Join an Event: ẩn thẻ "Antioch Campus 2027".** Anh (kèm ảnh thẻ): *"ẩn card này đi nhìn hình thumbnail xấu quá"*. Trang concept bỏ event id 44 khỏi danh sách (`HIDDEN` trong `assets/redesign-events.js`); file dữ liệu vẫn giữ nguyên như chép từ agathos.be. Nhóm ngày "08/01/2027-03/07/2027" mất theo vì chỉ có thẻ này. Chip đầu trang giờ đếm event Upcoming đang hiện: "3 upcoming events" (production có 4).
  - Kiểm tra: Upcoming còn 3 thẻ, nhóm đầu là 16/01/2027; Past vẫn đủ 18; lọc Paid và Singapore không còn thẻ này; không nhóm ngày nào trống. Chưa xem bằng mắt trên trình duyệt.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.

- **21/12/2026, Support a Cause: menu Status / Country tự vẽ, bỏ dropdown mặc định của trình duyệt.** Anh (kèm ảnh menu Country mặc định của Chrome): *"Component selection dropdown em phải làm luôn UI chứ ko dùng default của chrome như vậy nhé"*.
  - Rà mọi trang redesign: chỉ Support a Cause dùng `<select>` (Status và Country ở tab Projects, Country ở tab Organizations). Không trang nào khác có.
  - Pill giữ nguyên hình (chữ phụ, giá trị, mũi tên, sáng màu khi khác mặc định); giờ là nút mở menu riêng ngay dưới pill, rộng bằng pill: nền trắng bo 20px, bóng như bảng All Categories, mỗi dòng cao 40px, dòng đang chọn nền #E3F1FE chữ #354FA2 có dấu tick, rê chuột nền #F3F7FC. Mũi tên quay ngược khi mở. Menu dài quá 360px thì cuộn trong menu.
  - Hành vi như dropdown thường: mở thì focus vào mục đang chọn; mũi tên lên xuống để đi, Enter chọn, Esc hoặc Tab đóng, bấm ra ngoài đóng; chọn xong focus về lại pill. Chọn lại đúng mục đang chọn thì chỉ đóng, không reset category. Luật lọc và tham số URL không đổi.
  - Dải đầu trang có `z-index:2` để menu nằm trên các thẻ bên dưới. Style ở `assets/redesign-cards.css` (cạnh style pill), dùng lại được cho trang khác.
  - Kiểm tra: Support a Cause + Campaign 262/262 trên desktop và điện thoại (thêm bài cho menu: mở, danh sách đúng thứ tự, tick, focus, phím, đóng, chọn, URL, thẻ lọc đúng). Events 102/102 (bài cũ sửa theo thẻ đã ẩn), Project + Home 182/182, Organisation 240/240, 4 trang 34/34, Donate 88/88, bộ nút 20/20. Chưa xem bằng mắt trên trình duyệt.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.

- **21/12/2026, Support a Cause trên điện thoại theo UX của production.** Anh (kèm ảnh 2 pill xếp chồng): *"Anh nghĩ 2 filter selection này cho chung 1 row được"*, rồi kèm ảnh trang thật trên điện thoại: *"Trên mobile chắc phải follow UX của production đang có (UX chứ ko phải UI, đọc cho kĩ)"*.
  - Nguồn: module trang Support a Cause trong bundle agathos.be (`main.b7bab311e789c41de57e`, chunk 8860), đọc ngày 21/12/2026.
  - Chip category: trên điện thoại xuống dòng, tối đa 3 hàng, cuối cùng là chip "+N more"; chip đang chọn nếu bị khuất thì thay vào chỗ cuối (cùng luật với desktop, desktop vẫn 1 hàng). Bỏ hàng cuộn ngang cũ.
  - "+N more" mở bottom sheet "All Categories" như trang thật: thanh kéo, tiêu đề, không có nút ×; chọn thì lọc và đóng sheet; chạm ra ngoài hoặc Esc thì đóng; trang phía sau không cuộn khi sheet mở. Nội dung sheet: xem mục kế tiếp (đổi sang các dòng của panel desktop).
  - Hàng lọc nằm dưới dãy chip, trên các thẻ, một hàng: Status + Country (tab Projects), Country + nút Create Organization (tab Organizations). Desktop không đổi: pill vẫn ở thanh tab.
  - Pill trên điện thoại: chữ "Status" / "Country" nhỏ ở trên, giá trị ở dưới, vẫn cao 44px, vì đặt cạnh nhau thì không vừa. Đo bằng file font: "Country United States" một dòng cần 218px, mỗi pill trên máy 390px chỉ rộng 173px. Menu của pill bên phải mở canh lề phải để không tràn màn hình. Cỡ chữ giá trị: xem mục kế tiếp.
  - Country trên production cho gõ tìm và liệt kê toàn bộ các nước (`getAllCountries`). Anh quyết: làm ô gõ tìm, giữ danh sách ngắn (mục kế tiếp).
  - Kiểm tra: Support a Cause + Campaign 292/292 (thêm bài điện thoại: 3 hàng chip, "+N more", sheet, khoá cuộn, chọn trong sheet, hàng lọc dưới chip cả hai tab; desktop pill vẫn ở thanh tab). Events 102/102, Project + Home 182/182, Organisation 240/240, 4 trang 34/34, Donate 88/88, bộ nút 20/20. Chưa xem bằng mắt trên trình duyệt.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.

- **21/12/2026, sheet All Categories dùng dòng của panel desktop; Country có ô gõ tìm.** Anh (kèm ảnh sheet chip và panel desktop): *"cái này hơi xấu, dùng thử responsive của cái chúng ta làm trên desktop đi"* và *"Làm ô Country theo production đi (có ô gõ tìm), giữ danh sách ngắn"*.
  - Sheet trên điện thoại giờ dùng đúng các dòng của panel All Categories trên desktop (icon, tên, số, dấu tick, dòng chọn nền xanh nhạt viền navy), xếp 1 cột thay cho 3 cột; đầu sheet giữ thanh kéo và tiêu đề, không có ×, như trang thật. Đo bằng file font: mọi dòng vừa từ máy 334px; máy 320px riêng "Marketplace & Innovation" bị cắt "…".
  - Country (cả hai tab, desktop và điện thoại) theo `showSearch` của trang thật: bấm pill thì pill thành ô gõ, con trỏ nằm sẵn, giá trị đang chọn hiện mờ làm chữ gợi ý; gõ để lọc danh sách (không phân biệt hoa thường, khớp một phần tên); không khớp thì hiện "No data" như trang thật; Enter chọn mục đầu; mũi tên xuống vào danh sách, mũi tên lên về ô gõ; Esc / bấm ra ngoài đóng và xoá chữ đã gõ. Danh sách giữ như cũ: nước có project / organization. Status không có ô tìm, như trang thật. Trang thật lọc theo `value` nên tab Organizations gõ tên nước không ra (giá trị là mã nước); concept lọc theo tên nước.
  - Chữ giá trị trên pill điện thoại lên 16px vì iOS tự phóng to trang khi ô gõ dưới 16px. Đo bằng file font: "Completed" 90.1px vừa cả máy 320px; "United States" 111.1px vừa từ máy 358px, máy 320px bị cắt "…".
  - Kiểm tra: Support a Cause + Campaign 322/322 (thêm bài: ô gõ, lọc, No data, Enter, mũi tên, Esc, tab Organizations gõ "nep" ra Nepal, sheet dùng dòng panel). Events 102/102, Project + Home 182/182, Organisation 240/240, 4 trang 34/34, Donate 88/88, bộ nút 20/20. Chưa xem bằng mắt trên trình duyệt.
  - Commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.

- **22/12/2026, phần trăm chỉ 1 số thập phân.** Anh (kèm ảnh "23.54% of S$74,000"): *"Phần trăm 1 số thập phân thôi"*. Khung Give trên trang Project: 23.54% → 23.5% (S$17,417 / S$74,000). Rà mọi trang redesign: đây là chỗ duy nhất hiện phần trăm có số thập phân. Đã commit 22/12/2026.

- **22/12/2026, season bar có title "Project seasons".** Anh: *"Season bar vì là 1 tính năng mới, có nên thêm title nho nhỏ để người ta hiểu ko nhỉ"*, em đề xuất chữ và vị trí, anh *"ok"*. Lý do: trên thanh không có chữ "season" nào, còn khung Give ghi "Season 1 · Open now".
  - Một dòng 15px đậm 600 màu `#1F2433`, ngay trên thanh, canh trái, không khung, không câu giải thích; cả desktop và điện thoại. Phần bên dưới bị đẩy xuống 30px. Link từ danh sách season nhảy tới title này.
  - Kiểm tra: jsdom 1440px và 390px, title nằm ngay trên thanh, đủ 6 season, bấm Season 2 vẫn chọn đúng, không lỗi. Chưa xem bằng mắt trên trình duyệt. Đã commit 22/12/2026.

- **22/12/2026, bỏ badge Registered Charity trong khung Who We Are** (trang Project). Anh (kèm ảnh): *"Bỏ cái badge ở đây"*. Badge cạnh tên tổ chức ở đầu trang giữ nguyên. Đã commit 22/12/2026.

- **22/12/2026, Home có animation khi cuộn.** Anh: *"trang home ko có animation khi scroll view gì hết nhỉ"*, em đề xuất hai hiệu ứng của `home.html` cũ, anh *"ok thêm vào Home đi em"*. Chỉ Home; các trang redesign khác chưa có.
  - Hiện dần: 31 khối dưới hero (tiêu đề, thẻ, logo đối tác, ảnh team, câu Kinh Thánh) mờ dần và trượt lên 28px trong 0,7 giây khi cuộn tới, mỗi khối một lần. Các thẻ cùng hàng cách nhau 0,1 giây.
  - Số đếm lên trong 1,6 giây: 91, S$1M+, 2,500+. S$1M+ đếm theo nghìn (S$640K) rồi chốt S$1M+, bỏ dấu + lúc đang đếm vì "S$444K+" rộng 434.7px, thẻ bị cắt từ 396px; bỏ dấu + thì rộng nhất 376.4px (đo bằng file font).
  - Máy bật giảm chuyển động hoặc trình duyệt không hỗ trợ: trang hiện đủ, đứng yên.
  - Dùng Web Animations, không dùng class: hero đổi slide mỗi 5 giây làm trang render lại và xoá class thêm ngoài template. Code ở `assets/redesign-home.js`.
  - Kiểm tra: jsdom 1440px và 390px với bộ quan sát cuộn giả lập (31 khối, thứ tự trong hàng, số về đúng giá trị cuối, hero đổi slide giữa chừng không làm chạy lại, không khối nào bị ẩn sau khi cuộn hết). Chưa xem bằng mắt trên trình duyệt. Đã commit 22/12/2026.

- **22/12/2026, trang Project: badge Registered Charity lên chung hàng với badge category.** Anh (kèm ảnh): *"Tên tổ chức maybe có vài case rất dài, em đem cái badge "regis..." lên chung hàng với badge category nha em"*. Thứ tự: category, Registered Charity, địa điểm.
  - Desktop: hai badge cùng cao 36px. Điện thoại: cùng cao 32px, chữ 13px (badge category trước đây 36px) để hai badge vừa một hàng; địa điểm xuống hàng dưới.
  - Dòng "by <tổ chức>" giờ chỉ còn avatar và tên; tên dài thì xuống dòng ngay cạnh avatar, không rớt xuống dưới avatar.

- **22/12/2026, animation khi cuộn cho các trang chính còn lại.** Anh: *"thêm animation này cho các trang CHÍNH còn lại luôn đi em"*. Support a Cause, Campaign, Project, Organisation, Join an Event. Không làm: Donate (hộp form nổi trên trang Project, không phải trang cuộn) và trang mẫu nút.
  - Code chuyển từ Home sang dùng chung: `RD.reveal` và `RD.revealAdded` trong `assets/redesign.js`; mỗi trang chỉ khai báo danh sách khối. Khối hiện khi vào màn hình 48px (Home trước đó tính theo 12% chiều cao khối, đổi để đoạn văn dài không bị trống lâu).
  - Support a Cause: thẻ project / organization. Campaign: About, Spotlight, tiêu đề và thẻ "In this campaign". Project: 4 mục nội dung, Giving Guarantee, Recent Donations, Who We Are, danh sách season, Similar Projects. Organisation: Who we are, thẻ project. Events: ngày, thẻ event, khung Filters, khung Create Event.
  - Load More / See more: thẻ mới thêm cũng hiện dần. Đổi tab, đổi bộ lọc, đổi season: nội dung hiện ngay, không chạy hiệu ứng. Tab, bộ lọc, season bar, gallery, khung Give không có hiệu ứng. Số đếm lên chỉ có ở Impact trên Home.
  - Kiểm tra: jsdom 1440px và 390px với bộ quan sát cuộn giả lập, qua hết: không khối nào bị ẩn sau khi cuộn hết, Load More / See more, tab, lọc, giảm chuyển động, trình duyệt không hỗ trợ; Donate và trang mẫu nút không đổi. Chưa xem bằng mắt trên trình duyệt. Đã commit 22/12/2026.

- **22/12/2026, trang project private "Please Support agathos" và popup Private Project mới.** Anh: *"khi bấm vào love gift sẽ vào project details (mới, private) … các nội dung giống production"*, kèm task *"Revise Private Page Pop-up to be more 'friendly'"* (đang chạy quảng cáo cho project private, sợ popup làm khách bỏ đi; phải giữ ý chỉ người quen với project mới cho).
  - Nút "Leave a love gift" trên Home mở trang này.
  - Nguồn: API công khai của project 34751, danh sách đóng góp, và code trang project trong bundle `main.b7bab311e789c41de57e` (chunk 5088), đọc ngày 22/12/2026. `accessType` là `UNLISTED`.
  - Theo luật trang thật cho project private: breadcrumb không có Support a Cause, không có Similar Projects, dòng "Private Project" + "Learn more" nằm ngay trên nút Give. Không có Breakdowns (chủ project để trống), chưa có tin nhắn và update nên hiện "Log in to leave a message" và "Check back soon for updates". Không có season.
  - Popup trên trang thật tự mở mỗi lần vào trang (`useEffect` khi `accessType` khác PUBLIC) và mở lại khi bấm Learn more. Concept giữ đúng như vậy; đóng bằng nút, bấm ra ngoài hoặc Esc.
  - Chữ cũ: icon khiên đỏ có dấu chấm than, "Private Project", "For supporters who are connected to or familiar with this cause. Please proceed if you're comfortable and aligned with the project.", nút "Got It!".
  - Hình: cánh cửa mở, có người ra vẫy tay đón khách. Anh chọn hình A trong 3 hình cùng nét vẽ (*"Popup chọn hình A"*, 22/12/2026), thay hình nhóm người giơ tay ban đầu.
  - Chữ mới: nhãn "Private Project", "Welcome", "This project is shared privately with people familiar with the cause.", "New here? Feel free to explore before deciding whether to give.", nút "View Project". Tiêu đề và nội dung là chữ Josias đưa ngày 29/12/2026; cùng lúc dời tay nắm cửa sang mép mở của cánh cửa.
  - Người cho: xem mục "người cho có tên" bên dưới. Khung Give chỉ có một nút Give now, như trang thật.
  - Nút Give now: xem mục "Give now của Please Support agathos" bên dưới. Chưa nối: link hồ sơ agathos.
  - Kiểm tra: jsdom 1440px và 390px, 71/71 (chữ, số tiền, 10 lượt đóng góp so với dữ liệu thật; popup mở, đóng, khoá cuộn; tab, Share, xem ảnh). Bài animation của các trang khác và Home vẫn qua. Chưa xem bằng mắt trên trình duyệt, chưa quét thử mã QR. Đã commit 22/12/2026.

- **22/12/2026, Give Once / Monthly Donation chuyển vào popup Donate.** Anh (kèm ảnh khung Give): *"cái segment tab này nên nằm ở trong popup Donate (giống production hiện tại) chứ để ở ngoài box này vừa chật mà anh thấy ko hợp lý"*.
  - Bỏ khỏi khung Give trên trang Project và Project private: còn một nút "Give now"; bỏ luôn câu nhỏ dưới nút ("One gift to Season 1…").
  - Trong Donate: nằm đầu form, trên Donation Amount, chữ "Give Once" và "Monthly Donation" như trang thật.
  - Luật lấy từ code trang thật (chunk 3769, đọc 22/12/2026): Monthly chỉ nhận cách trả tiền có `allowRecurring` (API ngày 22/12: credit true, paynow false, cả hai project) nên còn Credit card, chọn sẵn; khách chỉ còn nút Login/Sign Up, không có Donate As Guest; tổng tiền có "/ Month"; phải tick câu "I would like to donate … today and each month thereafter…", chưa tick mà bấm Continue thì báo "Please review and click to confirm the declaration statement to proceed". Đổi về Give Once thì cách trả tiền đã chọn vẫn còn, dấu tick phải tick lại (như trang thật).
  - Trang thật chỉ hiện lựa chọn này khi project gây quỹ định kỳ, còn hơn 1 tháng và chưa đủ goal; cả hai project đều đủ điều kiện.
  - Khác trang thật: đổi qua lại thì số tiền đã nhập được giữ (trang thật xoá về trống); "/ Month" hiện cả ở bước Tax Deduction Details (trang thật chỉ hiện ở form). Chưa làm: khung nhắc "You have a donation plan for this project!" cho người đang có plan.
  - Xem nhanh: `redesign-donate.html?gift=monthly`, thêm `&user=in` để xem bản đã đăng nhập.
  - Đo bằng file font: "S$999.50 / Month" cỡ cũ rộng 349.7px trong khung 306px, nên số tổng của Monthly nhỏ lại theo độ dài (32 / 24 / 18px).

- **22/12/2026, người cho có tên trong Contributions và Recent Donations** (trang Project private và Project). Anh (kèm ảnh): *"Cho vài case người thật thay vì Suppoter (Guest) đi em"*.
  - Dòng nào có tên là theo dữ liệu thật: 10 lượt gần nhất của project private có 5 tài khoản, 4 khách, 1 offline; 3 lượt của Nepal đều là tài khoản. Khách vẫn là "A supporter".
  - Hiện username như trang thật, avatar là chữ cái đầu. **Username là mẫu**, không phải người cho thật, vì đây là tên người kèm số tiền họ cho.
  - Kiểm tra (cả hai mục): jsdom 1440px và 390px, Donate 72/72, Project 14/14. Chưa xem bằng mắt trên trình duyệt. Đã commit 22/12/2026.

- **22/12/2026, Give now của "Please Support agathos" bấm được.** Anh (kèm ảnh nút): *"Làm nút Give Now ở project Please Support agathos bấm được như thật nha, khỏi cần cái thanh bar config donation ở top"*.
  - Mở `redesign-donate.html?project=34751`: ảnh, tên project và tổ chức agathos; không có thanh "Concept preview". Trang Donate của Nepal vẫn còn thanh này.
  - Theo dữ liệu thật ngày 22/12/2026: `taxDeduction` false nên không có bước khấu trừ thuế, khách đi thẳng sang bước nhập email; `defaultLoveGiftTier` STANDARD nên mức love gift là 10 / 15 / 20%.
  - Đóng Donate (nút ×, bấm ra ngoài, Esc, nút Back của trình duyệt) thì về lại trang private và popup Private Project không bật lại, vì trên trang thật Donate là popup ngay trên trang đó. Tải lại trang thì popup vẫn bật như thường.
  - Bước cuối và nút Login/Sign Up chỉ hiện thông báo, chưa có trang thanh toán và trang đăng nhập concept.
  - Kiểm tra: jsdom 1440px và 390px, Donate 98/98, trang private 73/73. Chưa xem bằng mắt trên trình duyệt. Đã commit 22/12/2026.

- **22/12/2026, hero Home cao theo đúng luật của trang thật.** Anh (kèm ảnh slide Daniel): *"Tăng height của section hero này lên thêm tầm 80px cho tôi xem thử, vì ở production đang follow ratio nhất định, mình ko nên làm khác ratio"*; xem bản 760px xong anh chọn: *"làm hero theo đúng luật chiều cao của production đi em"*.
  - Trang thật (chunk 4500): cao `100dvh − 80px`, thấp nhất 520px, cao nhất 860px, cùng một luật cho desktop và điện thoại. Concept giờ y như vậy; trước đó desktop cố định 680px, điện thoại 580px.
  - Cửa sổ desktop hẹp hơn 1280px thì trang concept tự thu nhỏ, nên chiều cao chia cho mức thu nhỏ (`--rd-zoom` trong `assets/redesign.js`) để ra đúng số px của luật.
  - Header concept cao 88px (trang thật 80px) và có khe 4px, nên khi chưa chạm mức 860px, đáy hero nằm dưới mép cửa sổ 12px.
  - Sáu ảnh hero đều 1600 × 900 (16:9), không phải đổi ảnh. Chưa xem bằng mắt trên trình duyệt. Đã commit 22/12/2026.

- **22/12/2026, dấu cộng của nút Create là icon vẽ.** Anh (kèm ảnh nút): *"icon dấu cộng này sao nhìn nó kì kì vậy em"*. Trước đó là ký tự "+" của font: cao 42% cỡ chữ trong khi chữ C cao 76%, và tâm nằm thấp hơn tâm chữ C. Giờ là icon cao 80% cỡ chữ, nét tròn đầu, canh giữa với chữ. Đổi ở mọi trang redesign có nút này (header, menu điện thoại) và trang mẫu nút. Chưa xem bằng mắt trên trình duyệt. Đã commit 22/12/2026.

- **22/12/2026, mockup còn 4 season.** Anh: *"giảm mockup từ 6 còn 4 seasons thôi"*. Bỏ Season 5 (Livelihoods) và Season 6 (Ready for the next monsoon) ở phần chọn season và danh sách cuối trang Project. Danh sách không còn nút "Show all", nút này tự hiện lại khi project có từ 5 season. Đã commit 22/12/2026.
- **22/12/2026, dải season đổi thành "Chọn season".** Anh thấy dải season chưa ổn trên desktop lẫn điện thoại, có thể do bị nhét vào khung. Em dựng 3 hướng gắn vào trang Project thật (A. Timeline, B. Chọn season, C. Now, next, later), anh: *"anh pick B nha"*. Trang so sánh tạm đã xoá.
  - Bỏ khung, vòng số, mũi tên và dòng title "Project seasons". Thay bằng "Season 1 of 4", tên season và nút mũi tên tròn; trạng thái ("Open now · Aug to Dec 2026") nằm cạnh trên desktop, nằm dưới trên điện thoại.
  - Bấm vào mở danh sách season: desktop là menu ngay dưới nút, điện thoại là sheet từ dưới lên, tiêu đề "Project seasons". Chọn một season thì ảnh và khung Give đổi theo. Đóng bằng bấm ra ngoài hoặc Esc; đi bằng phím mũi tên được.
  - Tên season do PO nhập, nên tên quá dài thì xuống dòng, không bị cắt.
  - Kiểm tra: jsdom 1440px và 390px. Đo bằng file font: tên dài nhất 303px ở cỡ 24px, 253px ở cỡ 20px trên điện thoại. Chưa xem bằng mắt trên trình duyệt. Đã commit 22/12/2026.

- **29/12/2026, trang quản lý đầu tiên của bản mới (#244, #245, #246).** Ba trang: Homepage Hero, Generous Givers (admin) và Giving Settings (Manage Project), chung một khung `assets/redesign-console.{js,css}`.
  - Khung: header gọn (logo, tên khu, avatar), menu trái mở sẵn, điện thoại bấm nút menu. Menu admin bỏ một tầng so với bản cũ, tên mục giữ nguyên.
  - Trang đang mở và lựa chọn đang chọn dùng nền xanh nhạt; xanh đậm đặc chỉ dành cho nút hành động. Nút xoá là viền và chữ đỏ.
  - Trang Project: khung Give có thanh chia theo mốc, mốc kế tiếp và danh sách mốc; Recent Donations, Contributions, Breakdown lấy số từ dữ liệu mẫu của #246.
  - Kiểm tra: Chrome thật, 13 màn ở 8 bề rộng từ 360 đến 1920px, không tràn ngang.
- **29/12/2026, seasons theo góp ý của Josias (#240).** Bỏ 4 season mẫu. Thêm trang `redesign-manage-seasons.html` cho PO. Chi tiết trong `task240-plan.md`.
