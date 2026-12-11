# Onboarding v1.5 — nâng cấp giao diện (Task #185)

> Trạng thái (11/12/2026): anh duyệt theo mặc định D1–D6 ("làm đi rồi đưa link anh coi"). Phase 1 đã dựng, anh xem trên localhost và duyệt ("tốt rồi"), rồi ra lệnh commit và push. Phase 2 chưa làm.
> Nguồn: anh góp ý 11/12/2026: "nó đang kiểu function quá, mà thiếu đi user friendly, UI, graphics. Can you enhance?"
> Bản hiện tại: v1.4, commit `301ad6d` (16/10/2026), trang `/onboarding`.

## 1. Hiện trạng (đọc từ code, em chưa xem bằng mắt)

- 22 đường dẫn (route), một số có nhiều màn con (luồng build có 6 bước: proposal, page, goal, team, launch, done).
- **Cả luồng chỉ có 1 ảnh**: logo trong khung xem trước email (`grep -c "<img" assets/onboarding.js` = 1). Không có ảnh, minh hoạ hay logo tổ chức ở màn nào khác.
- Mọi màn dùng chung một khuôn:
  - nền xám `#F6F8FC`, header chữ (kicker, tiêu đề, 1 câu);
  - cột trái: danh sách bước đánh số 1, 2, 3…;
  - bên phải: thẻ trắng chứa form, nút ở cuối.
- Step 0: 2 nút dạng dòng (icon nhỏ, tên, mô tả, mũi tên) và một khung chữ "How pages fit together" vẽ bằng chữ.
- Màn "Submitted" và "Your project is live": 1 icon trong vòng tròn + chữ. Không có minh hoạ, không có hiệu ứng.
- Đổi bước: trang tải lại ngay, không có chuyển động.

## 2. Nguyên tắc của lần này

- **Chỉ nâng giao diện.** Không thêm field, không thêm tính năng, không đổi luồng.
- **Chữ giữ nguyên từng chữ.** Thấy chữ nào nên gọn hơn, em ghi vào mục 7 để anh chọn, không tự sửa.
- Dùng màu và font đang có của Agathos (navy, sky, gold, cream, Be Vietnam Pro). `home.css` không đổi vì trang khác dùng chung.
- Các câu hỏi còn mở từ v1.4 (Q1–Q5) vẫn chờ team, lần này không đụng.
- `/onboarding-matrix` không đổi.

## 3. Đề xuất

### Lớp 1 — Khung chung (áp cho mọi màn có form)
- **Header:** dải header nền cream nhạt, bên phải có minh hoạ nhỏ theo luồng (cause / event / organisation). Chữ giữ nguyên.
- **Cột bước:** thành một thẻ, trên cùng có vòng tiến độ ("2/6"). Bước đang làm có nền nổi, bước xong có dấu ✓. Ô "Leave any time" có icon.
- **Thẻ form:** đầu thẻ có ô minh hoạ (icon lớn nhiều lớp) theo từng bước, rồi tiêu đề và câu dẫn.
- **Nút:** trên điện thoại, thanh nút dính ở đáy màn hình.
- **Điện thoại:** thanh tiến độ gọn dính trên đầu thay cho thẻ "Step 2 of 6" hiện tại.

### Lớp 2 — Các màn quan trọng
- **Step 0:** 2 thẻ lớn có ảnh thật, thay cho 2 nút dạng dòng. "How pages fit together" thành sơ đồ hình: thẻ trang tổ chức nối xuống các thẻ project và event nhỏ.
- **Account / Check your inbox:** minh hoạ phong bì.
- **Who is raising:** 2 thẻ chọn có minh hoạ lớn hơn (tổ chức / cá nhân).
- **Tải file:** ô kéo thả viền nét đứt có minh hoạ; file đã tải hiện như một thẻ file.
- **Review & submit:** mỗi phần là một thẻ có icon, nút Edit ở góc.
- **Submitted:** 3 bước "what happens next" (chữ đã có) thành dòng thời gian có minh hoạ.
- **Your project is live:** hiệu ứng pháo giấy nhẹ, link project thành thẻ xem trước.

### Lớp 3 — Các màn đã đăng nhập (Phase 2)
- Danh sách tổ chức (entry), trang trạng thái tổ chức / cá nhân, trang tổ chức, các bước build, dashboard, quyền truy cập.
- Dùng logo thật có sẵn trong repo cho 2 tổ chức mẫu: `assets/img/partners/Antioch21.png`, `assets/img/partners/The Treasure Box.png`.

### Chuyển động
- Đổi bước: nội dung trượt vào như panel Donate của #237 (đi tới từ phải, quay lại từ trái).
- Dấu ✓ của bước vừa xong hiện có hiệu ứng.
- Máy bật giảm chuyển động thì tắt hết.

## 4. Quyết định (mặc định trong ngoặc)

- **D1. Phạm vi:** (A — Phase 1 trước: Lớp 1 + Lớp 2, dừng cho anh duyệt; rồi mới làm Phase 2) / B — làm hết một lần.
- **D2. Đồ hoạ:** (G3 — kết hợp: ảnh thật ở Step 0 và màn kết quả; minh hoạ SVG em vẽ theo màu Agathos cho từng bước form; logo thật cho tổ chức mẫu) / G1 — chỉ SVG / G2 — chỉ ảnh thật (repo chỉ có 6 ảnh hero, 3 ảnh project, 1 ảnh team).
- **D3. Chữ:** (giữ nguyên 100%; đề xuất sửa chữ ghi riêng ở mục 7).
- **D4. Cột bước trên desktop:** (giữ cột trái, làm lại thành thẻ có vòng tiến độ) / đổi thành thanh bước ngang trên đầu.
- **D5. Chuyển động:** (trượt khi đổi bước + pháo giấy ở màn "live") / không có pháo giấy.
- **D6. Phiên bản:** (v1.5, thêm vào What's new của panel Demo; ghi số #185 trong commit).

## 5. Thứ tự và thời gian

| Bước | Việc | Ngày | Cộng dồn |
|---|---|---|---|
| 1 | Khung chung: header, cột bước, thẻ form, thanh nút, tiến độ trên điện thoại | 0.40 | 0.40 |
| 2 | Bộ minh hoạ SVG (~10: phong bì, toà nhà, người, giấy tờ, khiên, ngân hàng, checklist, đồng hồ, lịch, trái tim) | 0.40 | 0.80 |
| 3 | Step 0: thẻ ảnh + sơ đồ trang | 0.20 | 1.00 |
| 4 | Control form: thẻ chọn, ô tải file, review | 0.30 | 1.30 |
| 5 | Submitted + Your project is live | 0.20 | 1.50 |
| 6 | Chuyển động + rà điện thoại | 0.20 | 1.70 |
| 7 | Kiểm tra + nhật ký | 0.15 | **1.85 (hết Phase 1)** |
| 8 | Phase 2: entry, trang tổ chức, build, dashboard, quyền | 0.80 | **2.65** |

## 6. Kiểm tra trước khi báo xong

- Script node render mọi route ở mọi kịch bản demo, trước và sau khi sửa. **Chữ hiển thị phải giống hệt** (so từng màn), trừ chỗ anh đã duyệt.
- Mọi nút và đường dẫn cũ vẫn đi đúng màn (so danh sách `data-go` / `data-act` trước và sau).
- `home.css`, `onboarding-matrix.html` không đổi (`git diff`).
- curl local: trang, js, css, ảnh trả về 200.
- Em không xem được bằng mắt (không dùng headless Chromium), anh xem giúp trên localhost.

## 7. Đề xuất sửa chữ (chưa làm, chờ anh chọn)

- (trống, sẽ ghi khi gặp lúc dựng)

## 8. Nhật ký

- 11/12/2026: viết plan. Chưa sửa code.
- 11/12/2026, anh duyệt: "làm đi rồi đưa link anh coi". Dựng Phase 1 theo mặc định D1–D6:
  - `assets/onboarding.js`: thêm 16 minh hoạ SVG (`ART`) và bảng bước → minh hoạ (`STEP_ART`); khung chung có header nền cream, vòng tiến độ, icon ở ô "Leave any time", minh hoạ ở góc thẻ form; Step 0 có 2 thẻ ảnh và sơ đồ trang vẽ bằng hình; thẻ "Who is raising" có minh hoạ; màn Submitted có máy bay giấy; màn "live" có tên lửa, ổ khoá ở ô link và pháo giấy; đổi bước có hướng trượt (`stepDir`); thanh nút có Skip được đánh dấu `has-skip`; phiên bản v1.5 và mục What's new.
  - `assets/onboarding.css`: thêm một khối "v1.5 — visual layer" ở cuối file. Không sửa dòng cũ nào.
  - Ảnh mới: `assets/img/onboarding/path-cause.jpg` (66 KB, cắt từ hero-3) và `path-event.jpg` (36 KB, cắt từ hero-4), rộng 880px.
  - Các bước build (proposal, page, goal, team, launch) dùng chung khung nên cũng đã có header, vòng tiến độ và minh hoạ. Nội dung bên trong các bước này và các màn đã đăng nhập còn lại vẫn để Phase 2.
  - Đo bằng file font: cột bước rộng 272px không đủ cho nhãn dài nhất "Update: risk declaration" (cần 175.7px, chỉ có 174px) nên nới lên 288px; trên điện thoại nhãn và "Step X of N" xếp 2 dòng (nếu xếp ngang, nhãn đó cần 256px, chỉ có 240px ở máy 360px); hàng nút có "Skip for now" cần 331px, chỉ có 324px, nên hàng đó xuống 2 dòng như cũ, các hàng khác vừa 1 dòng.
  - Kiểm tra: script render 3,360 lần (7 kịch bản demo × 3 luồng × 5 trạng thái × 32 đường dẫn), chữ, nút, đường dẫn, menu và panel Demo giống hệt v1.4 (trừ nhãn phiên bản v1.4 → v1.5); 0 lần render lệch thẻ `div`; 21 lỗi có sẵn từ v1.4 vẫn y nguyên. curl local: trang, js, css, 2 ảnh trả về 200. `home.css`, `onboarding-matrix.html` không đổi. Chưa xem bằng mắt.
- 11/12/2026, anh góp ý (ảnh "Who is raising", chọn qua lại): "css animation làm hơi lố nên thấy bị giựt". Nguyên nhân: chọn một thẻ thì trang render lại thẻ form, mà lớp trượt của lần đổi bước trước vẫn còn trên vùng nội dung, nên cả thẻ trượt vào lại mỗi lần bấm; minh hoạ ở góc thẻ cũng nhảy về đầu hiệu ứng lơ lửng. Sửa: render lại trên cùng một bước thì bỏ lớp trượt (chỉ đổi bước mới trượt); bỏ hiệu ứng lơ lửng của minh hoạ ở góc thẻ (giữ ở màn Submitted / live). Kiểm tra: script ghi nhận account→type có lớp `go-fwd`, render lại cùng bước không còn lớp nào, type→account có `go-back`; 3,360 lần render chữ vẫn giống v1.4. Chưa xem bằng mắt.
- 11/12/2026: anh vẫn thấy flash khi đổi lựa chọn. Log server cho thấy trình duyệt tải trang lần cuối lúc 15:50:31, trước bản sửa (15:50:42), nên đang chạy bản cũ. Anh tải lại (Cmd+Shift+R) và xác nhận "tốt rồi". Hướng "chỉ đổi đúng thẻ, không vẽ lại cả vùng" chưa làm vì không cần.
- 11/12/2026, anh: "commit và push đi". Commit Phase 1: `assets/onboarding.js`, `assets/onboarding.css`, `assets/img/onboarding/path-cause.jpg`, `assets/img/onboarding/path-event.jpg`, plan này. Trước khi commit chạy lại script so chữ.
