# /task245: Giving milestones (GitLab #245)

**Trạng thái (29/12/2026):** xong bản Current và bản redesign, đã tự kiểm trên trình duyệt. Anh đã xem, đã commit và push lên main. Chờ Josias xem.

## Nguồn
- **Josias, #245:** chia goal thành các mốc để thấy dễ đạt hơn, từng mốc đầy dần khi có tiền vào. PO sửa được số mốc (có giới hạn), số tiền và chữ. UI gọn và rõ; give.asia hơi rối.
- **Anh (29/12/2026):** giải quyết bằng design, không hỏi ngược lại Josias.

## Quyết định thiết kế
| # | Quyết định | Vì sao |
|---|---|---|
| D1 | Vẫn một thanh tiến độ, chia đoạn. Bên dưới là một hàng 2 dòng về mốc đang đầy; bấm vào thì danh sách hiện thay chỗ phần đó | Gọn hơn give.asia: mỗi lúc chỉ một việc để nhìn, không thông tin nào hiện hai lần |
| D2 | Độ rộng đoạn theo số tiền thật | Chia đều thì thanh tô 34% khi mới đạt 23.5% |
| D3 | Mốc cộng dồn, mốc cuối luôn bằng goal và không gõ tay | Không có trạng thái mốc lệch goal |
| D4 | 2 đến 5 mốc, chữ tối đa 60 ký tự | Hơn 5 đoạn thì thanh ở 390px không đọc được |
| D5 | Mốc đã đầy: khoá số tiền, không xoá được, vẫn sửa được chữ | Donor đã thấy mốc đó đạt |
| D6 | PO sửa mốc không cần Agathos duyệt | PRD chỉ bắt duyệt goal và ngày kết thúc |
| D7 | Mỗi season có goal và mốc riêng. Giving Settings có thêm hàng chọn season | Trả lời luôn chỗ #240 còn thiếu: PO đặt goal của season ở đâu |
| D8 | Season chưa mở: PO sửa goal trực tiếp. Season đang mở: đổi goal phải gửi duyệt như #230 | PRD: chỉ project đã có donor mới phải duyệt |

## Các trường hợp
| Trường hợp | Xử lý |
|---|---|
| Chưa đặt mốc | Khung Give như cũ |
| Chưa có tiền | Mốc 1 là mốc kế tiếp, thanh trống |
| Đang đầy dở | Thanh, mốc kế tiếp, số còn thiếu |
| Đủ hết | "All … milestones reached", nút Give còn nguyên |
| Vượt goal | Thanh đầy, % báo thật |
| Đổi goal đang chờ duyệt | Mốc theo goal cũ, PO thấy câu báo |
| Tăng goal | Mốc cuối dời theo. Nếu đã đầy hết thì mốc cuối cũ giữ nguyên và thêm mốc mới; đang đủ 5 thì mốc cuối dời |
| Giảm goal | Mốc bằng hoặc cao hơn goal mới bị bỏ; hộp đổi goal báo trước mốc nào mất |
| Chữ dài | Xuống dòng, không cắt |

## Dữ liệu mẫu
- Goal S$74,000, đã raised S$17,417 (lấy từ #246). Mốc: S$10,000, S$30,000, S$50,000, S$74,000.
- Season 2 có goal mẫu S$60,000 chưa đặt mốc; Season 3 và 4 chưa có goal. Chỉ PO thấy các số này.
- Trang redesign là project thật (Nepal). Mốc và khoản "Brought in by Agathos" trên đó là số mẫu.

## File
- `task245.html` (donor), `task245-settings.html` (PO), `assets/task245.js`, `assets/task245-settings.js`, `assets/task245-bar.js` (thanh và danh sách mốc, hai trang dùng chung), `assets/task245.css`.
- `assets/task245-data.js`: dữ liệu, luật, chữ. Bản redesign dùng chung. Lưu ở key `agathos.milestones.v1`.
- `assets/task230.js`: chỉ thêm một dòng đưa các mảnh sẵn có (ô tiền, ô ngày, hộp thoại) ra cho trang này dùng. `/task230` không đổi.
- `redesign-manage-giving.html`, `assets/redesign-manage-giving.{js,css}`; phần donor làm thẳng vào `redesign-project.html`.

## Nhật ký

**29/12/2026.** Dựng xong hai bản.
- **Current:** `/task245` (donor) và `/task245-settings` (PO). Thanh review có nút State để xem từng trường hợp.
- **Redesign:** `/redesign-project` và `/redesign-manage-giving`. Xem từng trường hợp bằng `?state=`: donor có `part, none, zero, all, over, long`; PO có `part, none, all, pending, up, down`. `?state=part` đưa về dữ liệu mẫu.
- PO lưu mốc thì trang donor thấy theo, ở cả hai bản.
- Bản redesign không có nút Save chung ở đầu Giving Settings: ở bản Current nút này luôn khoá, vì mọi thay đổi đều lưu trong hộp thoại.
- Yêu cầu đổi ngày kết thúc chỉ giữ tới khi tải lại trang, như `/task230`. Yêu cầu đổi goal thì được lưu.
- Bốn season của project Nepal ghi "Aug to Dec 2026" ở Season 1, còn "262 days to go" là số thật chép từ agathos.be. Hai số này lệch nhau từ trước, em chưa đổi.
- **Đã kiểm:** luật 51/51, trang Current 49/49, trang redesign 47/47, luồng nối các màn 9/9.

**29/12/2026, anh góp ý lần 1: khối mốc rối, nhất là lúc mở.** Nguyên nhân: tên mốc kế tiếp hiện hai lần, và tiến độ được vẽ ba kiểu cùng lúc (thanh, vòng tròn, dòng "to go").
- **Lúc đóng:** từ 4 dòng còn 2, ví dụ "Safe shelter for 100 families" / "Milestone 2 of 4 · S$12,583 to go". Cả hàng bấm được, mũi tên bên phải giống "Breakdown of total raised".
- **Lúc mở:** hàng đó đổi thành "1 of 4 milestones reached", danh sách nằm ngay dưới. Số tiền còn thiếu nằm trong dòng của mốc đang đầy.
- **Ký hiệu:** dấu tick là đã đạt, chấm đặc là đang đầy, chấm rỗng là chưa tới. Chỉ mốc đang đầy in đậm. Bỏ vòng tròn tiến độ, bỏ đường kẻ trong khung Give, thanh ở bản Current bỏ viền.
- Danh sách ở trang PO dùng cùng ký hiệu, để PO thấy đúng cái donor thấy.
- **Bỏ chữ:** "Next milestone", "See all 4 milestones", "Hide milestones".
- **Đã kiểm:** luật 51/51, trang Current 52/52, trang redesign 47/47, trang Project redesign 25/25, luồng nối các màn 9/9, 13 màn ở 8 bề rộng 112/112, 9 màn cũ ra HTML y như trước.

**29/12/2026, theo bản redesign của #240.** Ở bản redesign, season không còn cố định 4 cái mà lấy từ trang Seasons của PO. Chưa có season mới thì Giving Settings không có hàng chọn season. Bản Current chưa đổi. Chi tiết trong `task240-plan.md`.

**29/12/2026, hai trang bản Current theo season của #240.** Anh giao: *"sửa luôn 2 trang #245 bản Current đi em"*.
- **Season lấy từ `/task240-manage`,** không còn 4 season cố định. Chưa có season mới thì hai trang không có chữ "season" nào.
- **Trang project:** khi Season 2 mở, khung Give hiện tên, goal, mốc và số tiền của Season 2, kèm dòng "Season 1 raised S$17,417 from 65 donors." Season đã đóng thì hiện lời cảm ơn và nút "Give to Season 2", không hiện mốc.
- **Giving Settings:** có từ hai season mới có hàng chọn. Season đang mở: đổi goal phải gửi yêu cầu. Season chưa mở: PO đổi goal ngay, trang Seasons đổi theo. Season đã đóng: khoá goal và mốc.
- **Thanh review:** thêm State "Season 2 open" với mốc mẫu. Bấm State khác thì về lại chưa có season, season tự tạo cũng mất.
- **Chữ mẫu:** mốc cuối đổi từ "The whole season funded" thành "The whole project funded", vì trang mặc định chưa có season.
- **File:** `assets/redesign-seasons.js` đổi tên thành `assets/task240-seasons.js`, hai bản dùng chung; thẻ script ghi `data-project` là `kalimantan` hoặc `nepal`. `assets/current-give.js` thêm một dòng chữ tuỳ chọn dưới nút Give, `/task246-project` không đổi.
- **Lệch số mẫu:** Season 1 của Sayang Kalimantan là S$73,612 từ 243 donor ở `/task240`, còn S$17,417 từ 65 donor ở `/task245`. Hai trang dùng hai bộ số mẫu từ trước (trang #245 cần số thấp để thấy mốc đang đầy dở), em giữ nguyên.
- **Lỗi tìm thấy và đã sửa:** thêm một nút State làm thanh review của Giving Settings tràn ngang ở 768 và 820px, giờ xuống dòng. Trên điện thoại, trang mở ra ngay hàng chọn season như `/task240`.
- **Đã kiểm trên Chrome:** season trên hai trang này 73/73 (luồng tạo, duyệt, mở season và 8 bề rộng 360 đến 1920px), trang Current 53/53, luật 51/51, trang redesign 47/47, #240 Current 90/90, #240 redesign 157/157, #246 70/70, 13 màn ở 8 bề rộng 112/112, luồng nối các màn 9/9. 22 trang khác có HTML giống bản trên main. Chưa kiểm Safari và điện thoại thật.
