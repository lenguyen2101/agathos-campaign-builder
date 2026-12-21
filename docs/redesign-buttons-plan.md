# Redesign concept: bộ nút mới

**Trạng thái (21/12/2026):** anh chọn hướng A và bảo bỏ loại nút Sky (*"Anh nghĩ mình ko cần cái này này đâu em. Còn lại tốt đó, apply thử đi"*, kèm ảnh nút Sky "Log In / Sign Up"). Em đã áp vào 4 trang theo D1–D7, commit và push lên nhánh `redesign-concept` ngày 21/12/2026, theo lệnh của anh.

## Nguồn

- **Anh giao (21/12/2026), kèm ảnh cặp nút "+ Create" và "Log In / Sign Up":** *"Em ơi chắc mình remake bộ button sao cho thật đẹp đi, hiện tại button quá là quê mùa ko đẹp. Thời nay button nó gradient, có viền sáng animation này nọ đẹp lắm mà. Đầu tư time làm cho anh bộ button đẹp"*.
- **Quy tắc anh đặt cho redesign (21/12/2026):**
  - Giữ đúng 3 màu brand #5FB5F9, #F7CE54, #354FA2.
  - Nút phải đậm, không làm nhẹ đồng loạt.

## Kiểm kê: 31 nút trên 4 trang

Đếm bằng lệnh `grep -oE 'class="btn[ "][^"]*"'` trên từng trang. Kết quả: Home 7, Project 12, Organisation 4, Donate 8.

| Loại | Chữ trên nút | Số chỗ |
|---|---|---|
| Main (navy) | Explore all causes, Leave a love gift, Give now / Give monthly, Leave a message, Apply for Tax Deduction, Login/Sign Up to Donate, Continue, Continue to Payment (2 chỗ), Save | 10 |
| Sky | Log In / Sign Up trên header | 3 |
| Yellow | Let’s get in touch | 1 |
| Outline | + Create trong menu điện thoại (3 trang), Give to Season 1 now, See More, No Thanks, Continue, Donate As Guest | 7 |
| Outline nhỏ | + Create trên header (3 trang), Bookmark, Share (2 trang), Show More (2 chỗ) | 8 |
| White trên ảnh | Nút trên slide hero: Read the article, Browse Initiatives… | 1 |
| Nút tô màu inline | Tell me when it opens / You will hear first trên Project | 1 |

**Không nằm trong bộ này** (không dùng class `btn`):
- nút tròn mũi tên của carousel
- "Show more" của timeline
- công tắc Give once / Give monthly
- thẻ chọn mức Love Gift
- chip, nút menu, nút ngôn ngữ, link "Change" trong Donate

Em không đụng các mục này nếu anh không bảo.

## 3 hướng trên trang mẫu

Cả 3 hướng có chung mấy điểm sau:
- Chữ đậm 700. Nút viền hiện đang 600 sẽ lên 700.
- Hover: nút nhích lên và có một vệt sáng lướt qua.
- Bấm: nút nhún xuống.
- Tab tới bằng bàn phím: có vòng sáng xanh.
- Nút bị khoá: xám phẳng, không ánh sáng, không chuyển động.
- Máy bật giảm chuyển động: nút đứng yên.

| Hướng | Main | Các nút khác | Chuyển động |
|---|---|---|---|
| **A · Aurora** (em đề xuất) | Gradient navy, chữ trắng | Sky và Yellow gradient. Outline có viền gradient từ xanh trời sang navy | Một vệt sáng xanh, vàng, trắng chạy quanh viền nút Main liên tục. Các nút khác sáng viền khi hover |
| **B · Sky Glow** | Gradient xanh trời, chữ navy đậm | Viền xanh nhạt; hover thì có quầng sáng | Nút Main có quầng sáng nhịp thở. Không có vệt chạy quanh viền |
| **C · Calm Sheen** | Gradient navy nhẹ | Outline giữ viền xám; hover thì đổi sang viền gradient | Nút đứng yên khi không hover. Hover: vệt sáng lướt qua và một vòng sáng chạy quanh viền rồi tắt |

**Độ tương phản của chữ** (em đo từng điểm màu của gradient):

| Chữ | Nền | Tỉ lệ |
|---|---|---|
| Trắng | #4A68C6 (điểm sáng nhất của Main A) | 5.14:1 |
| Trắng | #4360B8 (điểm sáng nhất của Main C) | trên 5.14:1, vì nền tối hơn |
| Navy #18214A | #4AA3EE (Sky) | 5.73:1 |
| Navy #18214A | #EDB92E (Yellow) | 8.54:1 |

Mọi điểm đều đạt mức tối thiểu 4.5:1.

## Quyết định (em đi theo mặc định nếu anh không đổi)

- **D1. Hướng:** A · Aurora.
- **D2. Vệt sáng chạy liên tục** (chỉ có ở A): chỉ trên nút Main. Các nút khác chỉ sáng khi hover. Nếu nút nào cũng chạy liên tục thì một trang có tới 6–8 vệt sáng cùng lúc, rối mắt.
- **D3. Donate dùng bộ nút mới:** có. Chỉ đổi giao diện. Logic, chữ và cách khoá nút giữ nguyên như bản theo Task 237 vừa push.
- **D4. Nút viền đậm 700:** có, theo quy tắc "nút đậm". Áp cả cho "+ Create" trong menu điện thoại.
- **D5. Nút "Tell me when it opens":** hiện được tô màu bằng style inline nên sẽ không nhận bộ mới. Em đổi sang class: Yellow khi chưa bấm, nền xanh nhạt khi đã bấm.
- **D7 (anh, 21/12). Bỏ loại nút Sky:** Log In / Sign Up trên header dùng nút Main cỡ nhỏ. Trên điện thoại vẫn là link chữ như cũ. Hệ quả của D2: header của Home, Project và Organisation có vệt sáng chạy liên tục ở nút này.
- **D6. Trang mẫu sau khi áp:** giữ lại, chỉ còn 2 tab "Current" và hướng đã chọn, để team so trước và sau.

## Các bước sau khi anh chọn

1. **`assets/redesign.css`:**
   - Chuyển CSS của hướng đã chọn từ `assets/redesign-buttons.css` vào, bỏ phạm vi `.dir-*`.
   - Xoá các rule nút cũ (dòng 57–65 và 106–108).
   - Thêm kiểu nền xanh nhạt cho nút đã bấm "Tell me when it opens".
2. **`assets/redesign-donate.css`:** bỏ 2 rule nút khoá ở dòng 88–89, vì bộ chung đã có.
3. **Menu trên điện thoại** (`.agx.m .sheet .btn` trong `redesign.css`): rule này kẻ viền dưới màu xám, đè lên viền gradient. Em sửa cho khớp bộ mới.
4. **`redesign-project.html` và `assets/redesign-project.js`:** nút notify bỏ style inline, chuyển sang class (D5).
5. **`redesign-buttons.html`:** chỉ giữ tab "Current" và hướng đã chọn (D6). Xoá `assets/redesign-buttons.css`.
6. **`docs/redesign-concept.md`:** ghi nhật ký.

## Kiểm tra

- Vẫn đủ 31 nút, đúng loại như bảng kiểm kê.
- Không chữ nào trong nút xuống dòng. Em đo bằng file font. Nút dài nhất là "Login/Sign Up to Donate": 198.6px ở cỡ 16px.
- Script kiểm tra Donate vẫn qua 88/88.
- Script kiểm tra trang mẫu qua hết. Hiện tại: 25/25.
- Server local trả 200 cho mọi file.
- Anh xem bằng mắt trên trình duyệt. Em không dùng headless Chromium.

## Thời gian

| Bước | Ngày | Cộng dồn |
|---|---|---|
| Trang mẫu 3 hướng (đã xong) | 0.5 | 0.5 |
| Áp hướng đã chọn vào `redesign.css`, dọn rule cũ, nút khoá của Donate | 0.25 | 0.75 |
| Menu điện thoại, nút notify, trang mẫu còn 2 tab | 0.25 | 1.0 |
| Kiểm tra 4 trang trên desktop và điện thoại, ghi nhật ký | 0.25 | 1.25 |

**Đã làm (21/12/2026):** bước 1–6.
- `assets/redesign.css`: bộ A, bỏ `.btn-k`, header điện thoại, menu điện thoại.
- `assets/redesign-donate.css`: bỏ 2 rule nút khoá.
- Header của 3 trang: Log In thành Main.
- Nút notify: chuyển sang class.
- Trang mẫu: còn 2 tab Current / New. Đã xoá `assets/redesign-buttons.css`.
- Nhật ký: ghi trong `docs/redesign-concept.md`.

**Kiểm tra:** 4 trang × desktop/điện thoại 34/34, Donate 88/88, trang mẫu 20/20.

**Chưa làm:** anh chưa xem bằng mắt.
