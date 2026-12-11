# /task218: giúp người mua vé đăng nhập vào tài khoản được tạo sẵn (GitLab #218)

Anh nhờ (09/11/2026): team cần solution cho #218. Em viết solution bằng tiếng Anh và làm mockup dạng ảnh, để anh gửi comment vào GitLab.

## Nguồn

- **Sheet Event Feedback, dòng 3:**
  - Vấn đề: *Users who click 'view tickets' without activating account don't know how to login*
  - Hướng giải: *To check tech capabilities*
- **Issue #218, ảnh anh gửi.** Phần Update có các ý sau:
  - *Using tokenised links in the email to view tickets was deemed as insufficiently secure.*
  - 4 thay đổi nhỏ:
    1. sửa copy khi đăng ký bằng email đã có (= #228);
    2. gộp email vé và email tạo tài khoản;
    3. thêm ô đồng ý trong luồng mua vé;
    4. thêm CTA trong email (ghi là để sau).
- **Comment của Josias (5 ngày trước):** thêm nút *'First time here? Get a sign-in link'* vào luồng login. Kèm ảnh tham khảo màn "Check your email to log in", có hạn 15 phút.
- **Production, em tải về ngày 09/11/2026 bằng curl** (trang login của Keycloak là HTML render từ server):
  - **Trang Sign in:**
    - Tiêu đề: "Sign in to your account".
    - Đăng nhập mạng xã hội: "Using your social media accounts:" với nút Facebook và Google.
    - Form: "or sign in manually", ô "Username or email", ô "Password", "Remember me", link "Forgot Password?", nút "Sign In".
    - Cuối trang: "Don't have an account? Create an account".
  - **Trang Forgot Password:**
    - Tiêu đề: "Forgot Your Password?".
    - Ô "Username or email", link "« Back to Login", nút "Submit".
    - Dòng giải thích: "Enter your username or email address and we will send you instructions on how to create a new password."
  - CSS của theme agathos (`login.css`, `styles.css`, `login-custom.css`) và `logo.png`.
- **Ảnh chụp production anh gửi trước đây:**
  - Trang Register (Task 220).
  - Bước 1 của modal Get Tickets.
  - Email "Welcome to Agathos -- your account is ready" (ảnh nằm trong sheet).

## Ý chính của solution

Luồng "Forgot Password?" đang chạy đã làm đúng việc người mua cần: nhập email, nhận link, đặt mật khẩu, rồi vào được tài khoản. Vấn đề là người mua không biết đi đường đó, vì họ chưa từng có mật khẩu để mà "quên".

Vì vậy solution dùng lại đúng luồng đó, chỉ thêm lối vào và đổi chữ:
- Không thêm loại link mới trong email. Mối lo về link có token trong email vé (phần Update) không áp dụng.
- Dev chủ yếu sửa theme Keycloak và template email.

## Mockup (ảnh) sẽ làm

| # | Màn | Có gì | Dựa vào |
|---|---|---|---|
| 1 | Sign in | Một box "First time here?" ngay dưới tiêu đề, có nút "Get a sign-in link" (vòng 3: "Bought a ticket?", nằm cuối thẻ) | HTML và CSS production, khung Keycloak của Task 220 |
| 1b | Popup force login (vòng 3) | Popup production khi trang cần đăng nhập, chữ cho ngữ cảnh mở vé từ email, thêm box "Bought a ticket? Get a sign-in link" (vòng 4: "Don't have your login details? Get a sign-in link"). Trên trang là Image 2, các ảnh sau lùi 1 số | 2 ảnh chụp production (Josias và anh gửi 04/12) |
| 2 | Get a sign-in link | Trang Forgot Password đổi chữ để hợp cả 2 trường hợp: nhập email, nhận link để đặt mật khẩu và đăng nhập | HTML và CSS production |
| 3 | Check your email | Báo đã gửi link, cho biết thời hạn của link, có "send it again" và "« Back to Login" | Ảnh tham khảo của Josias, dựng theo theme Keycloak của Agathos |
| 4 | Email chứa link | Tiêu đề, một câu, nút "Set Password & Sign In", thời hạn của link | Khung email thông báo (các email change request, không có ảnh banner) |
| 5 | Email gộp: vé và tài khoản | Email vé giữ nguyên, thêm khung "Your Agathos account", nút đổi thành "Set Password & View Tickets" | File `agathos-email-event-ticket.html` anh gửi |
| 6 | Get Tickets, bước 3 Checkout | Dòng báo tạo tài khoản đã có sẵn. Chỉ thêm một ô marketing riêng, không tick sẵn | Ảnh Figma "Step checkout - Opt. 2" anh gửi (khung bên phải, đã điền) |
| 7 | Register (#228) | Câu lỗi mới, có 2 link Logging In và Resetting Your Password | Trang Register đã dựng ở Task 220 |

## Mặc định em chọn (anh đổi được)

- **D1. Giữ câu "First time here? Get a sign-in link" của Josias** (anh chốt 09/11). **Đã đổi ở vòng 3 (04/12/2026):** Josias đề nghị "Bought a ticket?", xem phần Vòng 3.
  - Lý do anh đưa: không chỉ người mua vé, người donate cũng được tạo tài khoản tự động.
  - Dòng phụ trong box nhắc cả 2 trường hợp: "If you've bought a ticket or donated, your account is ready."
- **D2. Cách xuất ảnh:** mỗi khung trên trang `/task218` có nút "Download PNG". Nút này dựng ảnh ngay trong trình duyệt của anh, bằng thư viện html-to-image (bản cố định, tải từ CDN). Em không chạy Chromium headless.
  - Cách khác 1: anh tự chụp màn hình từng khung.
  - Cách khác 2: em dựng ảnh bằng WebKit của macOS. Cách này cần anh cho phép, vì nó gần với luật không chạy trình duyệt headless.
- **D3. Mockup 5 và 6 dựng từ tài liệu anh gửi ngày 09/11:**
  - Mockup 5 dựng từ file email vé anh gửi.
  - Mockup 6 đặt ở bước 3 Checkout, vì bước 2 (Registration Form) không phải event nào cũng có: Event Owner có thể bỏ qua khi tạo event. Bước 2 cũng có thể hỏi thông tin theo từng vé, hoặc chỉ hỏi người mua.
- **D4. Kích thước khung:**
  - Màn Keycloak dựng ở bản desktop, đúng số đo của production.
  - Email dựng ở chiều rộng 600px, là chiều rộng thường dùng cho email.
  - Không làm bản mobile, trừ khi anh cần.

## Phạm vi theo file

Chỉ tạo file mới, không sửa file nào có sẵn:
- `task218.html`
- `assets/task218.css`
- `assets/task218.js`
- `assets/img/task218/`: logo, ảnh banner event và 3 icon mạng xã hội, lấy từ file email vé anh gửi.
- Khung Keycloak dùng logo `assets/img/home/agathos-logo.png`, giống Task 220.

## Kiểm tra nghiệm thu

- Chữ trên các màn Keycloak giống production, trừ những chỗ solution đổi.
- Chạy `node --check`, dùng script node đếm số khung, dùng curl kiểm tra trang trả về 200.
- Không cuộn ngang ở chiều rộng 1440.
- Nút "Download PNG" tải được ảnh đúng khung. Anh bấm thử trên trình duyệt của anh.

## Ước lượng thời gian

| Bước | Ngày | Cộng dồn |
|---|---|---|
| 1. Plan này và bản nháp comment tiếng Anh | 0.2 | 0.2 |
| 2. Khung Keycloak theo CSS production (logo, card, font) | 0.2 | 0.4 |
| 3. Mockup 1: Sign in có box cho người mua vé | 0.15 | 0.55 |
| 4. Mockup 2 và 3: Get a sign-in link, Check your email | 0.2 | 0.75 |
| 5. Mockup 4: email chứa link | 0.2 | 0.95 |
| 6. Mockup 7: Register (#228) | 0.1 | 1.05 |
| 7. Nút Download PNG, kiểm tra | 0.15 | 1.2 |
| 8. Mockup 5: email gộp (khi có ảnh) | 0.3 | 1.5 |
| 9. Mockup 6: Get Tickets bước 2 (khi có ảnh) | 0.3 | 1.8 |

## Bản nháp comment cho GitLab (tiếng Anh)

Gửi cho team Agathos (Josias, dev). Chỗ ghi [Image n] là nơi gắn ảnh mockup.

> **Proposal for #218: help ticket buyers sign in to the account we created for them**
>
> **Why people get stuck**
> When someone buys a ticket without an Agathos account, we create one with no password and send two emails: the tickets, and "Activate my account". If they press "View tickets" first, they land on "Sign in to your account" with no password to type. "Create an account" says the email already exists (#228). "Forgot Password?" would work, but nothing points them there: they never had a password to forget.
>
> **Proposal**
> This reuses the "Forgot Password?" flow Keycloak already runs. It adds no new kind of email link, so the concern about tokenised ticket links doesn't apply.
>
> 1. **"Bought a ticket? Get a sign-in link" on Sign in** (Josias's idea) [Image 1]
>    The page in order of importance: sign in first, then Facebook and Google, then one box at the bottom with the two ways in without a password: "Bought a ticket? Get a sign-in link" ("We set up your account at checkout. Donated? This works too.") and "Don't have an account? Create an account".
>    The same box goes on the log in pop-up, which is the first thing people see when they open their tickets from the email. [Image 2]
> 2. **The same page as "Forgot Password?", reworded to fit both cases** [Image 3]
>    Enter your email, and we send a link to set a password and sign in. The next screen says the same thing whether or not the email has an account, as "Forgot Password?" does today. [Image 4]
>    The buyer opens the email [Image 5], sets a password, and is signed in and back on their tickets.
> 3. **One email after a successful purchase, with the tickets and the account set-up together** (Update, point 2) [Image 6]
>    The tickets email stays as it is, with a "Your Agathos account" box. New accounts get "Set Password & View Tickets". Existing accounts keep "View Your Tickets".
>    This email only goes out after payment succeeds, so the "your account is ready" email no longer reaches people whose payment failed (#226).
> 4. **Checkout asks about marketing emails separately** (Update, point 3) [Image 7]
>    Checkout already says "We'll create an Agathos account with these details…". We add a tick box inside that note, ticked by default: "Send me news about events and causes on Agathos." Buyers can untick it. It goes on step 3, because step 2 (Registration Form) is optional for each event. The donation checkout needs the same box.
>    Singapore's PDPA (s 14(2)–(3)) does not let us make consent beyond what's needed to sell the ticket a condition of buying, so marketing has to stay optional. To confirm with whoever handles legal.
> 5. **"Email already exists" on sign up links to Log in and Reset password** (#228, Update point 1) [Image 8]
>
> Not in this proposal: Update point 4 (more prompts in emails, for later), and changing names (#220).
>
> **For dev to check**
> - After setting a password from the link, is the buyer signed in and sent back to their tickets? Does that still happen when the link is opened on another device?
> - The pop-up's "Get a sign-in link" opens Keycloak's reset page directly, with `client_id` and `redirect_uri` (the tickets page). The `redirect_uri` must be in the client's allowed redirect URIs.
> - How long the link lasts (Realm settings › Tokens). Josias's reference uses 15 minutes.
> - Can "Check your email" be its own screen? Today Keycloak goes back to Sign in with a short message.
> - Account creation only after the payment webhook (#226). With point 3 the email no longer goes out after a failed payment, but the account itself is still created.

## Nhật ký

**09/11/2026:**
- Đã đọc issue #218 và comment của Josias.
- Đã tải HTML và CSS production của trang Sign in và trang Forgot Password.
- Đã viết plan này và bản nháp comment.
- Chưa dựng mockup. Đang chờ anh duyệt D1–D4, và chờ ảnh cho mockup 5 và 6.

**09/11/2026, sau khi anh trả lời:**
- Anh gửi:
  - file email vé;
  - ảnh Figma "Step checkout - Opt. 2";
  - ảnh bước 2 (Registration Form) và màn tạo event.
- Anh chốt giữ câu "First time here?".
- Đã dựng đủ 7 mockup ở `/task218` (3 file mới).
  - Ảnh của email lấy từ file anh gửi, để trong `assets/img/task218/`.
  - Đã commit trong `4a812da`.
- Đã kiểm tra:
  - `node --check` không báo lỗi.
  - Script node: 29/29 mục đạt. Có đủ 7 khung và 7 nút tải ảnh, đúng các câu chữ chính, thẻ div đóng mở khớp nhau.
  - curl trả về 200 cho trang, file js, file css và 6 ảnh.
- Chưa kiểm tra:
  - Giao diện trên trình duyệt.
  - Nút Download PNG. Nút này chạy trong trình duyệt của anh, em không chạy Chromium headless.

**09/11/2026, anh review:**
- Anh nhận xét "tốt".
- Bỏ hết nút Download PNG, kể cả "Download all PNG". Gỡ luôn thư viện html-to-image, phần code tải ảnh và toast. D2 bỏ: anh tự chụp ảnh từng khung.
- Khung "Your Agathos Account" trong email vé (mockup 5) đổi sang nền vàng nhạt `#FFF8E1`, viền `#F3D98B`, để nổi hơn.
- Đã kiểm tra:
  - `node --check` không báo lỗi.
  - Script node đạt 29/29, có thêm mục kiểm tra không còn nút tải ảnh.
  - Grep không còn `htmlToImage`, `Download`, `data-dl` trong 3 file.
  - Trang trả về 200.

## Vòng 2: feedback của team (13/11/2026)

Anh chuyển lại feedback, viết sau buổi call:
- **Image 1 (login):** *"As there are now multiple actions that the user can take, it can be quite overwhelming. Please update the design so that the options are clearer for the user in order of importance."*
- **Image 6 (get ticket):** *"Checkbox should default to ticked. Checkbox feels out of place as well. Try integrating into the yellow box."*

### Image 6: đã làm (không có gì phải chọn)
- Ô "Send me news about events and causes on Agathos" chuyển vào trong box vàng, ngay dưới câu "We'll create an Agathos account…". Ô được tick sẵn, màu xanh của checkout `#354FA2`.
- Đã sửa mô tả dưới khung trên trang `/task218`, và đoạn 4 trong bản nháp comment ("ticked by default… Buyers can untick it").
- **Cần team lưu ý:**
  - Theo GDPR (châu Âu), ô tick sẵn không được tính là đồng ý nhận marketing.
  - Với PDPA Singapore em không chắc.
  - Comment đã ghi "To confirm with whoever handles legal", nên em giữ nguyên câu đó.

### Image 1: cần anh chọn
Màn hiện tại có 7 lựa chọn, xếp từ trên xuống:
1. box "First time here?" có nút;
2. Facebook;
3. Google;
4. form và nút Sign In;
5. Remember me;
6. Forgot Password?;
7. Create an account.

Trong đó, box mới nằm trên cùng và tranh chỗ với việc chính của trang là đăng nhập.

Thứ tự em đề xuất theo mức quan trọng:
1. Đăng nhập bằng email và mật khẩu. Đây là việc của đa số người dùng, nên nút Sign In là nút đặc duy nhất.
2. Facebook và Google.
3. Hai lối cho người chưa có mật khẩu: "First time here? Get a sign-in link" và "Create an account".

Email vé mới (Image 5) đã có nút "Set Password & View Tickets". Vì vậy người mua vé ít khi phải tự tìm box "First time here?" nữa.

**Phương án:**

- **A (em đề xuất).** Form lên đầu. Facebook và Google nằm dưới dòng "or". Cuối thẻ là một khung chứa 2 lối cho người chưa có mật khẩu, mỗi lối một dòng: "First time here? Get a sign-in link" kèm câu phụ của D1, và "Don't have an account? Create an account".
  - Ưu điểm: chỉ còn một nút đặc. Đặt hai lối cạnh nhau thì người dùng thấy ngay chỗ khác nhau: tài khoản đã có sẵn, hay tạo tài khoản mới.
  - Nhược điểm: box "First time here?" xuống dưới, kém nổi hơn bản trước.
  - Dev: sửa theme Keycloak (`login.ftl`), đổi thứ tự khối, không đổi luồng.
- **B.** Như A, nhưng "First time here?" vẫn nằm trên form và thu gọn còn một dòng chữ có link.
  - Ưu điểm: người mua vé thấy ngay.
  - Nhược điểm: trên form vẫn còn một lựa chọn, tức là giảm "overwhelming" ít hơn A.
- **C.** Hỏi email trước, bấm "Continue" rồi mới hiện bước tiếp theo: mật khẩu, gửi link, hoặc tạo tài khoản.
  - Ưu điểm: mỗi bước chỉ có một lựa chọn chính.
  - Nhược điểm: Keycloak phải đổi luồng đăng nhập (identity-first) và cần code riêng để quyết định bước sau. Dev tốn nhiều hơn A và B hẳn, và màn này có thể cho người lạ biết một email đã có tài khoản hay chưa.

Cả 3 phương án đều giữ nguyên câu chữ đã duyệt: "First time here? Get a sign-in link" và câu phụ của D1.

**Ước lượng thời gian:**

| Bước | Ngày | Cộng dồn |
|---|---|---|
| 1. Image 6: ô tick trong box vàng (đã xong) | 0.05 | 0.05 |
| 2. Image 1 theo phương án anh chọn (A hoặc B) | 0.15 | 0.2 |
| 3. Kiểm tra (node, curl), cập nhật mô tả khung và bản nháp comment | 0.05 | 0.25 |
| 4. Bản nháp trả lời team trên GitLab (tiếng Anh, ngắn) | 0.05 | 0.3 |

Phương án C cần thêm 2 khung (bước email, bước mật khẩu), khoảng +0.2 ngày.

### Nhật ký vòng 2
- 13/11/2026: Image 6 đã sửa ở `assets/task218.js` và `assets/task218.css`. Đã viết phần plan này. Anh đã chọn A. Đã commit trong `2ba7e0f`.
- 13/11/2026: anh duyệt Image 6 ("done") và bảo "Try A cho anh xem".
  - **Đã làm Image 1 theo A:**
    - Thứ tự từ trên xuống: tiêu đề, form (Username or email, Password), Remember me và Forgot Password?, nút Sign In, dòng "or", Facebook và Google.
    - Cuối thẻ là một khung nền xám nhạt có 2 dòng, ngăn bằng một đường kẻ:
      - "First time here? Get a sign-in link", kèm câu phụ của D1;
      - "Don't have an account? Create an account".
    - Sign In là nút đặc duy nhất. Hai câu "Using your social media accounts:" và "or sign in manually" thay bằng một dòng "or", vì form đã lên trước.
    - Box xanh cũ và style `.kc-first`, `.kc-signup` đã bỏ. Khung Register vẫn giữ chữ như production.
    - Đã sửa mô tả dưới khung và đoạn 1 trong bản nháp comment.
  - **Đã kiểm tra:**
    - `node --check` không báo lỗi.
    - Script node: thứ tự 10 thành phần đúng; chỉ có 1 nút đặc; câu chữ D1 giữ nguyên; thẻ đóng mở khớp; không còn style cũ.
    - curl trả về 200.
  - Chưa xem bằng mắt. Đã commit và push trong `2ba7e0f` (13/11/2026), theo lệnh của anh.

## Vòng 3: feedback của Josias trên Prototype v2 (04/12/2026)

Anh gửi 2 ảnh comment GitLab của Josias:
1. *"Change 'First time here?' to 'Bought a ticket?'"*. Lý do: người đến từ luồng mua vé sẽ tìm đúng điểm vào của họ (mua vé). *"Change subtitle accordingly."*
2. Khi mở vé từ email, màn đầu tiên người dùng gặp là popup force login (*"You will need to log in or sign up for an account to access this page"*, nút Log In / Sign Up). Họ có thể kẹt ở đây và bỏ đi. *"Could we add a similar 'Get a sign-in link' action here? Is this supported on key cloak?"*, *"Update copy as well"*.

Anh nói thêm: ảnh 2 là popup force login, câu chữ của nó đổi theo ngữ cảnh. Anh gửi thêm ảnh production cùng popup đó ở trang Events ("Create an account to start your event now!", câu phụ, Log In / Sign Up).

### Đã làm
- **Image 1 (Sign in):**
  - "First time here?" → **"Bought a ticket?"**.
  - Câu phụ "If you've bought a ticket or donated, your account is ready." → **"We set up your account at checkout. Donated? This works too."** Câu phụ cũ lặp lại ý "bought a ticket" của tiêu đề mới, nên câu mới nói lý do link dùng được (tài khoản đã tạo lúc checkout), và vẫn nhắc người donate (lý do của D1).
- **Image 2 (mới): popup force login, ngữ cảnh mở vé từ email.** Bố cục theo ảnh production thứ 2 (avatar, tiêu đề đậm, câu phụ, Log In / Sign Up, nút X). Số đo lấy từ ảnh: rộng 580, nút cao 52, cách nhau 20.
  - Tiêu đề: **"Log in to see your tickets"**.
  - Câu phụ: **"Your tickets are saved in your Agathos account."**
  - Log In và Sign Up giữ nguyên.
  - Dưới 2 nút là box giống Sign in: **"Bought a ticket? Get a sign-in link"** và cùng câu phụ. Box này giống nhau ở mọi ngữ cảnh của popup; chỉ tiêu đề và câu phụ đổi theo trang.
- **Sửa đi kèm (cùng câu chữ):**
  - Email vé (Image 6): "go to Sign in and choose First time here?" → "Bought a ticket?".
  - Mô tả dưới khung Sign in và Get a sign-in link (giờ nói cả popup cũng mở trang này).
  - Header của 2 file: "Seven mockups" → "Eight mockups".
- **Plan:** D1, bảng mockup (thêm dòng 1b), bản nháp comment (điểm 1, thêm Image 2, các ảnh sau lùi 1 số, thêm 1 dòng cho dev).
- Không sửa `assets/event-research.js` dòng 38, dù có câu "First time here? Get a sign-in link". Đó là trang research khác, anh không nhắc tới.

### Keycloak có hỗ trợ không: có
Bằng chứng: mã nguồn Keycloak, `services/.../resources/LoginActionsService.java` (nhánh main, tải ngày 04/12/2026), hàm `resetCredentialsGET`:
- Có comment *"we allow applications to link to reset credentials without going through OAuth or SAML handshakes"*.
- Khi chưa có phiên đăng nhập, Keycloak tạo phiên mới cho `client_id` và mở thẳng trang reset (chính là trang "Get a sign-in link", Image 3).
- `redirect_uri` được đọc và kiểm tra với danh sách redirect URI của client. Hợp lệ thì sau khi đặt mật khẩu người dùng quay về đó (trang vé). Không truyền thì luồng dừng sau khi đặt mật khẩu, không quay về app.
- Điều kiện: realm bật "Forgot password" (`isResetPasswordAllowed`), client tồn tại và đang bật.
- **Chưa kiểm:** chưa chạy thử trên Keycloak của Agathos; chưa đọc quy tắc so khớp của `RedirectUtils.verifyRedirectUri` (wildcard...). Dev cần thử.

### Mặc định em chọn (anh đổi được)
- **D16.** Câu phụ mới: "We set up your account at checkout. Donated? This works too." **Đã đổi ở vòng 4 (Josias):** "We set up your account when you purchased a ticket previously."
- **D17.** Chữ của popup cho ngữ cảnh vé: "Log in to see your tickets" / "Your tickets are saved in your Agathos account."
- **D18.** Box "Bought a ticket?" giống nhau ở mọi ngữ cảnh của popup (kể cả popup Create Event), không làm bản riêng cho từng trang.
- **D19.** Popup đặt làm Image 2 (ngay sau Sign in, theo thứ tự luồng). Các ảnh sau lùi 1 số; số ảnh cũ team đã nhắc trong thread (vd. "Image 6" = checkout) giờ là Image 7.

### Ước lượng thời gian
| Bước | Ngày | Cộng dồn |
|---|---|---|
| 1. Image 1: "Bought a ticket?", câu phụ, câu trong email vé | 0.05 | 0.05 |
| 2. Image 2: popup force login theo ảnh production, thêm box | 0.15 | 0.2 |
| 3. Kiểm mã nguồn Keycloak (link thẳng tới trang reset) | 0.05 | 0.25 |
| 4. Plan, bản nháp trả lời, kiểm tra (node, curl) | 0.05 | 0.3 |

### Bản nháp trả lời Josias trên GitLab (tiếng Anh)
> Thanks @josiasding. Prototype v3: https://agathos-campaign-builder.vercel.app/task218
>
> 1. **Sign in** [Image 1]: "First time here?" is now "Bought a ticket?". New subtitle: "We set up your account at checkout. Donated? This works too." (donors get an account the same way).
> 2. **Log in pop-up** [Image 2]: the version for the tickets link now says "Log in to see your tickets" / "Your tickets are saved in your Agathos account." Under Log In and Sign Up there is the same "Bought a ticket? Get a sign-in link" box as on Sign in, on every version of the pop-up. It opens the "Get a sign-in link" page [Image 3].
>
> **Keycloak:** yes. Keycloak lets a website link straight to its reset page, with no sign-in step first. With `redirect_uri` set to the tickets page, the buyer lands back on their tickets after setting a password. For dev: the tickets URL must be in the client's allowed redirect URIs, and "Forgot password" must be on in the realm.
>
> Image numbers moved by one from Image 2 onwards.

### Nhật ký vòng 3
- 04/12/2026: đã sửa `assets/task218.js`, `assets/task218.css` và plan này.
  - **Đã kiểm tra:**
    - `node --check` không báo lỗi.
    - Render bằng node: đủ 8 khung, popup là Image 2; không còn "First time here"; câu phụ mới có ở cả Sign in và popup; thẻ div 146 mở / 146 đóng.
    - curl local: trang, file js, file css trả về 200; file js phục vụ ra có câu mới.
  - Chưa xem bằng mắt trên trình duyệt.
- 04/12/2026: anh ra lệnh commit và push. 3 file (`assets/task218.js`, `assets/task218.css`, plan này) đưa lên main trong một commit, cùng với dòng log này. Vercel tự deploy.

## Vòng 4: feedback của Josias trên Prototype v3 (anh gửi 11/12/2026)

Anh gửi 4 ảnh từ thread GitLab #218 (Josias viết "6 days ago"):
1. **Sign in:** *"Change subtitle copy to "We set up your account when you purchased a ticket previously." (remove "Donated?" onwards)"*
2. **Popup force login:**
   - *""Bought a ticket?" is a repeat since the user will only reach this screen if they bought a ticket."*
   - *"Change copy to "Don't have your login details? Get a sign-in link""*
   - *"Change subtitle copy to: "We set up your account when you purchased a ticket previously." (remove "Donated?" onwards)"*
3. **Get a sign-in link:** *"Change copy to "Enter your email used to purchase your tickets." The rest of the sentence remains the same."*
4. **Phần Update của issue:** mục 1 (#228) và mục 3 (ô đồng ý trong luồng mua vé) đã được tick xong. Mục 2 và 4 chưa tick. Ảnh này không có yêu cầu sửa nào.

### Đã làm (chỉ `assets/task218.js`)
- **Image 1 (Sign in):** câu phụ → **"We set up your account when you purchased a ticket previously."** Giữ "Bought a ticket? Get a sign-in link".
- **Image 2 (popup):** "Bought a ticket?" → **"Don't have your login details?"**, giữ "Get a sign-in link". Câu phụ giống Image 1.
  - Box ở popup giờ khác box ở Sign in, nên tách thành 2 biến (`BOUGHT`, `NO_LOGIN`) dùng chung câu phụ `LINK_SUB`.
- **Image 3 (Get a sign-in link):** → **"Enter your email used to purchase your tickets. We'll send you a link to set a password and sign in."**
- **Mô tả dưới khung:**
  - Image 2: tả box mới. Vẫn ghi "on every version of the pop-up" (D18 giữ nguyên).
  - Image 3: "reworded to fit both cases" → "reworded for ticket buyers", vì câu mới chỉ nói tới người mua vé.
- Câu phụ mới không còn nhắc người donate (lý do gốc của D1), vì Josias bảo bỏ "Donated?".
- Không sửa câu trong email vé (Image 6) "go to Sign in and choose **Bought a ticket?**". Sign in vẫn giữ đúng chữ đó.

### Câu hỏi cho anh (em đã làm đúng chữ của Josias, chưa đổi gì theo các câu dưới)
- **Q1.** Link "Forgot Password?" trên Sign in cũng mở trang Image 3, vì Keycloak chỉ có một trang reset. Vì vậy người thường quên mật khẩu giờ sẽ đọc "Enter your email used to purchase your tickets." Có cần báo Josias không?
- **Q2.** D18 cho box hiện ở mọi phiên bản của popup, kể cả popup Create Event. Ở đó người dùng có thể chưa từng mua vé, mà câu phụ lại nói "when you purchased a ticket previously". Có giữ box ở popup Create Event không, hay chỉ để ở phiên bản popup vé?

### Ước lượng thời gian
| Bước | Ngày | Cộng dồn |
|---|---|---|
| 1. Sửa chữ ở Image 1, 2, 3 và mô tả dưới khung | 0.02 | 0.02 |
| 2. Plan, bản nháp trả lời, kiểm tra bằng node | 0.02 | 0.04 |

### Bản nháp trả lời Josias trên GitLab (tiếng Anh)
> Updated, @josiasding: https://agathos-campaign-builder.vercel.app/task218
> - Image 1 and 2: subtitle is now "We set up your account when you purchased a ticket previously."
> - Image 2: "Don't have your login details? Get a sign-in link".
> - Image 3: "Enter your email used to purchase your tickets. We'll send you a link to set a password and sign in."

### Nhật ký vòng 4
- 11/12/2026: đã sửa `assets/task218.js` và plan này.
  - **Đã kiểm tra:**
    - `node --check` không báo lỗi.
    - Render bằng node: đủ 8 khung. Sign in có "Bought a ticket?" và câu phụ mới. Popup có "Don't have your login details?" và câu phụ mới. Image 3 có câu mới. Không còn "Donated?" hay "at checkout" ở 3 khung này. Thẻ div 146 mở / 146 đóng.
    - curl local (cổng 3018, không cache): trang trả về 200, file js phục vụ ra có đủ 3 câu mới.
  - Em không xem bằng mắt. Anh xem trên localhost.
- 11/12/2026: anh ra lệnh commit và push. 2 file (`assets/task218.js`, plan này) đưa lên main trong một commit, cùng với dòng log này. Vercel tự deploy.
- 11/12/2026, anh góp ý Image 7 (Get Tickets, bước 3): dòng đầu của khung báo tạo tài khoản ("We'll create an Agathos account…") trông giống hệt dòng ô marketing bên dưới, cần đậm hơn. Em đã sửa `assets/task218.css`: dòng đầu lên `font-weight:500`, dòng ô marketing giữ 400. Anh xem rồi bảo lên 600: đã đổi thành `font-weight:600`, bằng nhãn "Your name" / "Email" phía trên (Be Vietnam Pro 600 đã có font trong `assets/fonts`). Anh ra lệnh commit và push: 2 file (`assets/task218.css`, plan này) đưa lên main trong một commit, cùng với dòng log này. Vercel tự deploy.
