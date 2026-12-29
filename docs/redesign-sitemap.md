# Agathos 2027: sitemap redesign

Mục tiêu (anh, 21/12/2026): redesign **toàn bộ** Agathos theo concept mới cho năm 2027. Mọi trang concept nằm trên nhánh `redesign-concept`, dạng `redesign-<trang>.html`, dùng chung runtime và style trong `assets/redesign*.{css,js}` (xem [redesign-concept.md](redesign-concept.md)).

File này là danh sách gốc: mỗi trang thật của agathos.be là một dòng, kèm file concept và trạng thái. Làm xong trang nào thì sửa dòng của trang đó.

**Nguồn danh sách:** 35 route cấp 1 đọc từ router của agathos.be (bundle `main.b7bab311e789c41de57e`, ngày 21/12/2026). Route con của `/events` đọc từ module của nó ngày 21/12. Route con của chi tiết project, organization, `/account`, `/admin` nằm trong module con, chưa đọc hết. Đường dẫn chi tiết project lấy từ link trên thẻ project: `/projects/<slug>-<id>`.

Ký hiệu trạng thái: **Có** = đã có trang concept · **Chưa** = chưa làm · **Một phần** = mới có một phần.

## 1. Người cho (donor), công khai

| Trang thật | Route | Concept | Trạng thái | Ghi chú |
| --- | --- | --- | --- | --- |
| Home | `/` | `redesign.html` | Có | Hero và nav theo `home.html`; Agathos Impact ở vị trí 2, có Trusted by our partners |
| Support a Cause | `/support-a-cause` | `redesign-support-a-cause.html` | Có (21/12) | Hai tab Projects / Organizations, lọc, Load More, tham số URL như trang thật. Điện thoại theo UX trang thật: chip 3 hàng + "+N more" mở bottom sheet (dòng của panel desktop, 1 cột), Status / Country chung một hàng dưới chip. Country có ô gõ tìm như trang thật. Dữ liệu chép từ agathos.be ngày 21/12 |
| Campaign | `/campaigns/:campaignSlug` | `redesign-campaign.html` | Có (21/12) | Campaign 1 "Hidden Causes. Visible Impact.", đúng nội dung trang thật |
| Project (chi tiết) | `/projects/<slug>-<id>` | `redesign-project.html` | Có | Theo trang project Nepal thật. 29/12: thêm mốc gây quỹ trong khung Give (#245) và khoản "Brought in by Agathos" (#246), hai phần này là dữ liệu mẫu. Season chỉ hiện khi PO đã mở season mới (#240) |
| Project private | `/projects/<slug>-<id>` (`accessType` khác PUBLIC) | `redesign-project-private.html` | Có (22/12) | Project 34751 "Please Support agathos", mở từ nút Leave a love gift trên Home. Popup Private Project mới, chờ team duyệt chữ. Give now mở `redesign-donate.html?project=34751` |
| Donate | trong trang Project | `redesign-donate.html` | Có | Theo task 237 trên `main` (vòng Josias 18/12) |
| Organization (chi tiết) | `/organization/…` | `redesign-organisation.html` | Có (21/12) | Theo trang thật; The Treasure Box Singapore, `?id=574` NCFN; tab Projects / Events (`?tab=events`). Dữ liệu chép từ agathos.be ngày 21/12 |
| `/projects` | `/projects` | | Chưa | Chưa rõ route này có trang danh sách riêng hay chỉ chứa trang chi tiết |
| Join an Event | `/events`, `/events/past` | `redesign-events.html` | Có (21/12) | Tab Upcoming / Past, danh sách theo ngày, bộ lọc Location / Date / Ticket Type, See more, thẻ Create Event. Header làm mới theo concept (dải sáng, chip số event, hình vẽ tự vẽ). Ẩn thẻ "Antioch Campus 2027" (ảnh xấu), chip còn 3 upcoming. Dữ liệu chép từ agathos.be ngày 21/12 |
| Event (chi tiết) | `/events/:projectSlug` | | Chưa | |
| Funding box | `/funding-box/:projectSlug` | | Chưa | |
| Stories | `/stories`, `/stories/:storySlug` | | Chưa | |
| News Highlights | `/news-blog` | | Chưa | |
| Our Story | `/our-story` | | Chưa | Nhóm About Us |
| Our Team | `/our-team` | | Chưa | Nhóm About Us |
| Advisory Board | `/advisory-board` | | Chưa | Nhóm About Us |
| How It Works | `/how-it-works` | | Chưa | Nhóm About Us |
| FAQ | `/faq` | | Chưa | |
| Hồ sơ công khai | `/@:userId` | | Chưa | |
| Lời mời | `/invitation/:referralCode` | | Chưa | |
| Terms of Service | `/terms` | | Chưa | |
| Privacy Policy | `/privacy` | | Chưa | |
| `/public` | `/public` | | Chưa | Chưa rõ trang này hiện gì |

## 2. Thanh toán

| Trang thật | Route | Concept | Trạng thái | Ghi chú |
| --- | --- | --- | --- | --- |
| Thanh toán xong | `/payment/success` | | Chưa | |
| Huỷ thanh toán | `/payment/cancel` | | Chưa | |
| Lưu thẻ xong | `/payment-method/success` | | Chưa | |
| Huỷ lưu thẻ | `/payment-method/cancel` | | Chưa | |

## 3. Tài khoản

| Trang thật | Route | Concept | Trạng thái | Ghi chú |
| --- | --- | --- | --- | --- |
| Tài khoản (đăng nhập, đăng ký, cài đặt) | `/account/…` | | Chưa | Repo có `task218.html` (đăng nhập tài khoản mới) và `task220.html` (đổi tên), giao diện cũ |
| Huỷ nhận email | `/account/unsubscribe/:key?` | | Chưa | |
| Thông báo | `/notification` | | Chưa | |
| Đăng xuất | `/logout` | | Không cần | Chỉ chuyển hướng |

## 4. Người tạo trang (Project, Event, Organization)

| Trang thật | Route | Concept | Trạng thái | Ghi chú |
| --- | --- | --- | --- | --- |
| Start a Project (onboarding) | `/start-a-project` | | Chưa | Repo có `onboarding.html` (v1.5), giao diện cũ |
| Manage Project | `/manage-project/` | `redesign-manage-giving.html`, `redesign-manage-seasons.html` | Một phần (29/12) | Có Giving Settings, kèm goal và mốc cho từng season (#245), và Seasons (#240). Các mục khác trong menu chưa làm. Bản cũ: `task230.html`, `task245-settings.html` |
| Manage Event | `/manage-event` | | Chưa | Như trên |
| Create Event | `/events/create`, `/events/create/:projectId` (và các bước `add-ticket`, `registration-form`, `approval`) | | Chưa | Cần đăng nhập |
| Manage Organization | `/manage-organization` | | Chưa | |

## 5. Admin console

| Trang thật | Route | Concept | Trạng thái | Ghi chú |
| --- | --- | --- | --- | --- |
| Homepage Hero | `/admin/…` | `redesign-admin-hero.html` | Có (29/12) | #244. Bản cũ: `hero.html` (trước), `task244.html` (sau) |
| Generous Givers | chưa có trên production | `redesign-admin-givers.html` | Có (29/12) | #246, trang mới. Bản cũ: `task246.html` |
| Các trang admin khác | `/admin/…` | | Chưa | Repo có các trang admin dùng `app.css`/`shell.js`: Campaigns, Campaign builder, Homepage Hero, Other Slides, Projects, Change Requests, Financial Report, Recon Overview, Disbursement Report |

## 6. Trang hệ thống

| Trang thật | Route | Concept | Trạng thái | Ghi chú |
| --- | --- | --- | --- | --- |
| Không có quyền | `/403` | | Chưa | |
| Sắp ra mắt | `/coming-soon` | | Chưa | |

## Thành phần dùng chung

| Thành phần | Ở đâu | Trạng thái |
| --- | --- | --- |
| Header, menu điện thoại, footer | `assets/redesign.css`, chép vào từng trang | Có |
| Bộ nút (Main, Yellow, Outline, White, Soft) | `assets/redesign.css`, mẫu ở `redesign-buttons.html` | Có |
| Thẻ project, thẻ organization | `assets/redesign-cards.css`, `assets/redesign-cards.js` | Có (21/12): theo luật của thẻ trên agathos.be |
| Chip lọc, ô chọn (menu tự vẽ, không dùng dropdown của trình duyệt), Load More, hộp mời đăng nhập | `assets/redesign-cards.css` | Có (21/12) |
| Khung trang quản lý (header, menu trái, menu điện thoại, ô nhập, công tắc, hộp thoại, câu báo), dùng cho Admin và Manage Project | `assets/redesign-console.css`, `assets/redesign-console.js` | Có (29/12) |
| Dữ liệu thật chép từ agathos.be | `assets/redesign-sac-data.js`, `assets/redesign-events-data.js`, `assets/redesign-org-data.js` | Có (21/12): 57 project, 28 organization, campaign 1; 22 event (4 Upcoming, 18 Past); chi tiết 2 organization |

## Tiến độ

| Nhóm | Số trang | Đã có |
| --- | --- | --- |
| Donor, công khai | 23 | 8 |
| Thanh toán | 4 | 0 |
| Tài khoản | 4 (1 không cần làm) | 0 |
| Người tạo trang | 5 | 0 (Manage Project mới một phần) |
| Admin | chưa đếm route con | 2 |
| Hệ thống | 2 | 0 |
