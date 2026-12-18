# Agathos redesign concept

Bản concept redesign phía donor (Home, Project, Organisation, luồng Donate), chuyển từ bản xem thử sang đúng cấu trúc của repo này: HTML, CSS, JS tĩnh, không có bước build, không có thư viện ngoài, không gọi ra mạng.

## Các trang

| Trang | File | Ghi chú |
| --- | --- | --- |
| Home | `redesign.html` | Hero và nav lấy từ `home.html`, Agathos Impact ở vị trí 2, Trusted by our partners |
| Project | `redesign-project.html` | Theo cấu trúc trang project Nepal thật: 4 tab, Introduction, Background & Context, Scope & Activities, Breakdowns, Similar Projects, dải season |
| Organisation | `redesign-organisation.html` | Theo cấu trúc trang The Treasure Box Singapore thật |
| Donate | `redesign-donate.html` | Theo luồng task 237: Donate, Love Gift, Claim Tax Deduction, Tax Deduction Details, Donate As Guest |

Mỗi trang tự đổi giữa desktop và mobile theo chiều rộng cửa sổ, không có file mobile riêng.

## Chạy trên máy

```
python3 -m http.server 3000
```

Rồi mở `http://localhost:3000/redesign.html`. Mở thẳng file bằng `file://` cũng chạy, vì mọi đường dẫn đều là tương đối.

Trên Vercel (`cleanUrls` đang bật) các trang nằm ở `/redesign`, `/redesign-project`, `/redesign-organisation`, `/redesign-donate`.

## File

```
redesign.html                      Home
redesign-project.html              Project
redesign-organisation.html         Organisation
redesign-donate.html               Donate
assets/redesign.css                style dùng chung: font, màu, nav, footer, nút, hình vẽ tay
assets/redesign-<trang>.css        style riêng từng trang
assets/redesign.js                 runtime dùng chung (RD)
assets/redesign-<trang>.js         dữ liệu và trạng thái của từng trang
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
| `?state=filled` | Donate đã điền |
| `?state=errors` | Donate với thông báo lỗi |
| `?state=min` | Số tiền dưới mức tối thiểu khấu trừ thuế |
| `?state=love` | Ngăn Love Gift đang mở |
| `?state=claim` | Claim Tax Deduction |
| `?state=details` | Tax Deduction Details |
| `?state=details-errors` | Tax Deduction Details với thông báo lỗi |
| `?state=guest` | Donate As Guest |
| `?user=in` | Người dùng đã đăng nhập |
| `?tax=off` | Project không có khấu trừ thuế |

Hai công tắc ở đầu trang Donate (khách hay đã đăng nhập, bật tắt khấu trừ thuế) chỉ để xem thử, không thuộc thiết kế.

## Màu và chữ

- Màu thương hiệu: `#5FB5F9` (xanh logo), `#F7CE54` (vàng logo), `#354FA2` (xanh đậm primary).
- Chữ trung tính: `#1F2433`, `#646E85`.
- Đỏ báo lỗi `#B42A20` và `#C6362B` nằm ngoài ba màu thương hiệu, cần team duyệt.
- Be Vietnam Pro cho chữ, giao diện và con số. Nút và con số 700, nút phụ 600, chữ thường 400.
- Bricolage Grotesque cho tiêu đề, nét 600.

## Quy tắc đã chốt qua các vòng góp ý

- Ảnh project thật là chính, để nguyên màu, không phủ tối.
- Con số luôn dùng sans, không dùng serif.
- Hình vẽ tay là của platform, chỉ dùng ba màu thương hiệu, chỉ đặt trên phần chữ cố định do platform viết.
- Không gạch chân vàng và không đặt hình vẽ cạnh nội dung do PO nhập (tên project, tên tổ chức, đoạn mô tả), vì độ dài không kiểm soát được.
- Tag nằm dưới ảnh, không đè lên ảnh.
- Từ 3 season trở lên: dải season cuộn ngang, danh sách hiện 4 và bấm để xem hết.

## Dữ liệu mẫu

Những phần sau là mẫu, chưa phải nội dung thật:

- Season 3 đến 6 của project Nepal.
- Nội dung tab Message Board và Updates.
- Dòng địa điểm Singapore ở trang Organisation (trang thật để trống).
- Mức tối thiểu khấu trừ thuế S$50, câu chữ về mức tối thiểu và câu chữ các thông báo lỗi ở Donate.
- Tên người cho và số tiền trong các danh sách.

## Chưa có trong nhánh này

- Hai màn admin của bản concept.
- Màn đăng nhập và trang thanh toán AXS. Luồng Donate dừng ở màn Secure Payment mô phỏng.
- Bố cục riêng cho tablet.
- Bản dựng này mới được kiểm bằng test tự động (render, bấm qua các luồng, tải đủ file) và so ảnh dựng tĩnh với bản đã duyệt. Chưa được xem trên trình duyệt thật, nên chuyển động và hover cần anh xem lại.
