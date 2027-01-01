# Tiến độ dự án: Website Sách song ngữ Domain-Driven Design (VitePress)

- **Sách:** *Domain-Driven Design: Tackling Complexity in the Heart of Software* — Eric Evans
- **Nguồn nội dung:** bản transcript `source-pdf/5891424-...Evans Eric-git.ir.md` (~986 KB) kèm 214 ảnh gốc trong `source-pdf/images/`. File PDF thật không có (chỉ `dummy-book.pdf`), mọi trích xuất dựa trên transcript.
- **Kiến trúc:** VitePress tĩnh, 1 URL duy nhất dùng khối `<Parallel>` Anh–Việt, 3 chế độ `VI | EN | 2 cột`, PWA offline.

---

## ✅ Trạng thái dịch (slot `vi-pending`)

| Chương | Trang còn slot | Khối còn dịch |
|---|---|---|
| `ch00` mở đầu, `ch01`–`ch13`, `ch15`, `ch17`, `ch18` | **0** — đã dịch hết (gồm trọn `ch10` và `ch15` kể từ hai kỳ gần nhất) |
| `ch14` (Giữ gìn tính nguyên vẹn của model) | 15 | 307 |
| `ch16` (Cấu trúc quy mô lớn) | 8 | 227 |

Tổng còn lại: **23 trang, 534 khối `<Parallel>` chờ dịch**. Caption figure `(chưa dịch)` còn nằm ở `ch14` (8) và `ch16` (16); mọi chương đã dịch đều sạch caption.

---

## ✅ Kỳ mới nhất: dịch trọn `ch15` — Chưng cất model — Chưng cất model (7 trang, 131 khối):** `domain-vision-statement` (27 khối, gồm hai bộ ví dụ tuyên ngôn đặt vé máy bay và tự động hóa nhà máy bán dẫn), `highlighted-core` (31 khối: tài liệu chưng cất, Core đánh dấu, tài liệu chưng cất như công cụ quy trình), `cohesive-mechanisms` (23 khối: ví dụ framework duyệt đồ thị cho sơ đồ tổ chức, phân biệt GENERIC SUBDOMAIN và COHESIVE MECHANISM, vòng tròn khép kín tái hấp thụ MECHANISM), `segregated-core` (29 khối kèm 2 caption hình 15.3/15.4 — ví dụ tách CORE Delivery của model vận tải cargo), `abstract-core` (12 khối, cắt bỏ một khối artifact `formula-not-decoded`), `choosing-refactoring-targets` (7 khối, bỏ trang trắng), và `deep-models-distill` (2 khối).
2. **Quy trình không đổi:** mỗi trang một bản kế hoạch `_work/translations/ch15-*.json` rồi chạy `node _tools/fill-pending.mjs`; một lần thiếu phần tử cho khối trang trắng trong `choosing-refactoring-targets.md` đã bị công cụ chặn ngay (đếm lệch slot) và được bổ sung trước khi ghi file.
3. **Kiểm chứng cuối kỳ:** `npm run check` **xanh 100%** — `sync-figs` 112 figure, `vitepress build` 139 trang + trang chủ, `check-site`: 2.470 khối `<Parallel>` cân bằng #en/#vi, 126 `<FigRef>` khớp danh mục, 100% ảnh tồn tại. Quét ký tự lạ (Cyrillic/CJK) trên toàn bộ nội dung sách, bản dịch JSON và `progress.md`/`translate.md`: sạch.

---

## ✅ Kỳ trước đó: dịch trọn `ch10` — Thiết kế mềm dẻo — Thiết kế mềm dẻo (8 trang, 197 khối):** `side-effect-free-functions`, `standalone-classes` (cắt bỏ khối artifact `formula-not-decoded`), `closure-of-operations`, `conceptual-contours` (kèm các hình 10.12/10.13), `assertions` (trọn ví dụ pha sơn và method kiểm thử JUnit), `integrating-the-patterns-shares-math` (toàn bộ chuỗi Share Pie: tách lệnh khỏi hàm, Share Pie thành VALUE OBJECT, CLOSURE OF OPERATIONS, các ASSERTION và ví dụ deviation), `angles-of-attack`, và `declarative-design` (62 khối — gồm Domain-Specific Language, mở rộng SPECIFICATION bằng AND/OR/NOT, bảng stack COMPOSITE SPECIFICATION, mục Subsumption, Aristotle; hai khối artifact công thức bị cắt bỏ). Caption hình của `ch10` dịch hết (10.2–10.20).
2. **Vẫn dùng chuỗi công cụ chuẩn:** viết kế hoạch `_work/translations/ch10-*.json` rồi chạy `node _tools/fill-pending.mjs <trang> <json>` từng trang một; công cụ tự fail nếu số bản dịch lệch số slot, sót marker, hoặc thiếu caption — nhờ vậy bắt được ngay mọi lỗi lệch khối.
3. **Dọn caption sót của các chương đã dịch:** `ch08` (4 caption trong `a-deeper-model.md` và `the-breakthrough.md`), `ch15/chapter-intro.md` (1 caption). Lưu ý quy trình: bản đồ `captions` phải tách theo từng file, vì công cụ yêu cầu mọi mã hình trong bản đồ phải tồn tại đúng trong file đang xử lý.
4. **Sửa một lỗi cú pháp do chính đợt dịch này:** tiêu đề `BiHeading` chứa dấu ngoặc kép (`"Container rẻ"`) làm Vue build đỏ — đã đổi thành chuỗi không ngoặc kép trong `declarative-design.md`; rút kinh nghiệm: chuỗi gán vào thuộc tính `vi`/`en` của `BiHeading` phải tránh `"` và `<`.

---

## ⏳ Tiếp theo

0. **Đã xử lý yêu cầu làm đẹp khối code (kỳ này):** viết thêm `_tools/reformat-code.mjs`, chạy toàn `site/ch*/`: tách dòng sau `{`/`;` và trước `}`, thụt lề theo độ sâu, thêm dòng trống giữa các method, tách code bị `//` comment của transcript nuốt, gỡ escape `&#123;`/`&#125;` và các mẩu văn xuôi dính sau `}` — tổng cộng trên 80 khối code tại 17 file giờ đọc như Java thật; không còn khối code nào có dòng dài hơn 230 ký tự, và `npm run check` vẫn xanh.
1. **Dịch 2 chương cuối theo cùng quy trình, theo thứ tự đọc:** `ch16` (8 trang, 227 khối) → `ch14` (15 trang, 307 khối). Với mỗi trang: viết `_work/translations/chXX-<slug>.json` (mảng `vi` đúng số slot + `headings`/`captions`/`replace`), chạy `node _tools/fill-pending.mjs`, sau mỗi chương chạy `npm run check`.
2. **Việt hóa ảnh hàng loạt khi có bản dịch:** ghi đè đúng tên file trong `site/public/figs-vi/chXX/`, chạy `npm run sync-figs` (trạng thái `pending → localized` tự cập nhật; hiện 112 figure đều `pending`).
3. Sau mỗi chương dịch xong: chạy `npm run check` rồi `npm run dev` để chủ sách đọc thử 3 chế độ VI/EN/2 cột.
