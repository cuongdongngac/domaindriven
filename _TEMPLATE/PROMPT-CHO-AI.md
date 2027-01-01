# PROMPT CHO AI — Khởi động dự án web sách song ngữ

> Đọc file này từ đầu đến cuối trước khi làm bất cứ việc gì. Toàn bộ kiến trúc, quy trình
> và quy chuẩn đã được thiết kế sẵn — AI chỉ cần làm đúng theo thứ tự, không tự sáng tác thêm.

---

## Bối cảnh dự án

Khung này xây một **website sách song ngữ** (ngôn ngữ gốc + Tiếng Việt) bằng VitePress. Nguồn nội dung là:
- **`source/<ten-sach>.md`** — file Markdown do **docling** sinh ra từ PDF gốc
- **`source/images/`** — thư mục ảnh đi kèm do docling trích xuất

Mục tiêu: chuyển toàn bộ nội dung thành các trang `.md` trong `site/chXX/`, mỗi trang có đủ
cột ngôn ngữ gốc (`#en`) và Tiếng Việt (`#vi`) trong các khối `<Parallel>`, ảnh đúng chuẩn, build xanh 100%.

**Triết lý quy trình:** Hoàn thiện toàn bộ nội dung ngôn ngữ gốc (`#en`) và kiểm tra build xanh trước. Dịch sang Tiếng Việt là bước sau cùng, làm từng chương sau khi cột `#en` của chương đó đã ổn định.

---

## Thứ tự thực hiện (không được bỏ bước)

### Bước 0 — Cài dependencies
```powershell
npm --prefix site install
```

### Bước 1 — Điền các placeholder trong config
Mở các file `.TEMPLATE.` và điền đầy đủ các `{{PLACEHOLDER}}`:

| File | Placeholder cần điền |
|---|---|
| `site/.vitepress/config.TEMPLATE.mts` → đổi tên thành `config.mts` | `BOOK_TITLE`, `BOOK_DESCRIPTION`, `THEME_COLOR`, `APP_SHORT_NAME`, toàn bộ `sidebar` |
| `site/.vitepress/data/chapters.TEMPLATE.json` → `chapters.json` | `labelVi`, `labelEn`, `path` cho mọi chương |
| `site/public/manifest.TEMPLATE.webmanifest` → `manifest.webmanifest` | `BOOK_FULL_NAME`, `APP_SHORT_NAME`, `BOOK_DESCRIPTION`, `THEME_COLOR` |
| `site/index.TEMPLATE.md` → `index.md` | `BOOK_TITLE`, `BOOK_DESCRIPTION`, `BOOK_TAGLINE`, link trang đầu |
| `site/public/sw.js` | đổi `CACHE_NAME` thành tên cache riêng của sách, vd `'ten-sach-v1'` |
| `wrangler.toml` | `CLOUDFLARE_PROJECT_NAME` |

### Bước 2 — Khảo sát nguồn
Đọc `source/<ten-sach>.md` để nắm:
- Cấu trúc heading (H1/H2/H3) → xác định ranh giới chương và tiểu mục
- Số lượng ảnh trong `source/images/` và quy luật đặt tên của docling

### Bước 3 — Điền book-map.json
Copy `_work/book-map.TEMPLATE.json` → `_work/book-map.json`, điền `markers`:
- `start`: chuỗi ký tự xuất hiện ngay đầu chương trong file `.md` (dùng heading H1 độc nhất)
- Thứ tự: mọi chương từ đầu đến cuối sách

### Bước 4 — Điền image-map.json
Copy `_work/image-map.TEMPLATE.json` → `_work/image-map.json`, ánh xạ từng ảnh docling sang
tên chuẩn `fig-X-Y`:
- `src`: tên file gốc trong `source/images/` (vd `image_000023_abc123.png`)
- `ch`: thư mục chương đích (vd `ch03`)
- `fig`: tên đích không có extension (vd `fig-3-2`)

### Bước 5 — Chạy parse-source
```powershell
npm run parse-source
```
Lệnh này sẽ:
1. Chuẩn hóa và ghi `_work/text/book-full.md`
2. Tách từng chương vào `_work/chapters/chXX.md`
3. Copy và đổi tên ảnh vào `site/public/figs/chXX/`

### Bước 6 — Tạo các trang `.md` trong `site/chXX/` — chỉ điền ngôn ngữ gốc trước
Với mỗi chương, đọc `_work/chapters/chXX.md` rồi tạo các file `site/chXX/<slug>.md`
theo mẫu trong `MAU-TRANG-SACH.md`. Ở bước này **chỉ điền `<template #en>`** (hoặc ngôn ngữ gốc
nếu sách không phải tiếng Anh); slot `<template #vi>` để placeholder `<!-- vi-pending -->`.

Nguyên tắc:
- 1 tiểu mục = 1 file, dài khoảng 5–15 trang sách gốc
- Mỗi đoạn văn = 1 khối `<Parallel>`:
  ```
  <Parallel>
  <template #en>

  {{nội dung ngôn ngữ gốc, sạch, đã nối từ gạch nối xuống dòng}}

  </template>
  <template #vi>

  <!-- vi-pending -->

  </template>
  </Parallel>
  ```
- `<BiHeading>`: điền `en` đầy đủ, để `vi` là `<!-- vi-pending -->` tạm thời
- Caption figure: điền dòng ngôn ngữ gốc, dòng Tiếng Việt ghi `*(chưa dịch)*` tạm
- Tham chiếu hình trong bài bọc bằng `<FigRef figs="X.Y">...</FigRef>`
- Ảnh đặt trong `<figure id="fig-X-Y" data-figs="X.Y">` ngay sau đoạn đề cập

### Bước 7 — Kiểm tra build xanh toàn bộ ngôn ngữ gốc
Sau khi tạo xong **tất cả các chương**, chạy:
```powershell
npm run check
```
Phải xanh 100% trước khi bắt đầu dịch. Sửa hết lỗi ở đây — đừng mang lỗi sang giai đoạn dịch.
Lỗi thường gặp:
- `Parallel Slots Mismatch`: thiếu hoặc thừa `<template #en>` / `<template #vi>`
- `FigRef Unknown`: mã hình trong `<FigRef figs="...">` chưa có trong `figs.json` — chạy `sync-figs` trước
- `Image Missing`: ảnh chưa được copy vào `site/public/figs/chXX/`

### Bước 8 — Dịch sang Tiếng Việt (từng chương, sau khi Bước 7 xanh)
Với mỗi chương, dịch từng trang theo thứ tự đọc. Với mỗi slot `<!-- vi-pending -->`:
1. Viết `_work/translations/chXX-<slug>.json` theo schema của `fill-pending.mjs`
2. Chạy: `node _tools/fill-pending.mjs site/chXX/<slug>.md _work/translations/chXX-<slug>.json`
3. Chạy `npm run check` sau mỗi chương — phải xanh trước khi sang chương tiếp theo

Schema JSON:
```json
{
  "vi": ["bản dịch slot 1", "bản dịch slot 2"],
  "headings": { "anchor-id": "Tiêu đề tiếng Việt" },
  "captions": { "1.1": "Chú thích tiếng Việt hình 1.1" },
  "replace": [{ "old": "chuỗi cũ", "new": "chuỗi mới" }]
}
```

Quy tắc dịch:
- Thuật ngữ kỹ thuật lõi: giữ nguyên tiếng Anh, mở ngoặc lần đầu: *khái niệm (term)*
- Động từ, cấu trúc câu, danh từ phổ thông: Việt hóa tự nhiên
- Giá trị prop `vi` của `<BiHeading>` không được chứa dấu ngoặc kép `"` hay `<`
- Xem thêm quy tắc chi tiết trong `translate.md` (nếu có)

---

## Quy tắc quan trọng khi viết trang

1. **`aside: false`** trong frontmatter mọi trang nội dung.
2. Tiêu đề dùng **`<BiHeading>`** thay cho `#`/`##` Markdown.
3. Chuỗi frontmatter có dấu `:` phải đặt trong ngoặc kép: `description: "Chương 1: ..."`.
4. Tên `<BiHeading anchor="...">` phải khớp với `link` trong sidebar config.
5. Code dùng chung 2 cột: đặt 1 khối duy nhất sau `<CodeCaption en="..." vi="..." />`, không lặp trong `<Parallel>`.
6. Giá trị prop `vi`/`en` của `<BiHeading>` không được chứa dấu ngoặc kép `"` hay `<`.
7. Sau mỗi thay đổi lớn: chạy `npm run check`.

---

## Thứ tự ưu tiên tổng thể

```
Bước 0–5   Cấu hình & chuẩn bị nguồn
Bước 6     Tạo tất cả trang — điền #en đầy đủ, #vi để <!-- vi-pending -->
Bước 7     npm run check → xanh 100% trên toàn bộ cột ngôn ngữ gốc
Bước 8     Dịch sang Tiếng Việt từng chương, check xanh sau mỗi chương
Bước 9     Việt hóa ảnh (tùy chọn, làm sau cùng)
```

Không bắt đầu Bước 8 khi Bước 7 chưa xanh. Không bắt đầu Bước 9 khi Bước 8 chưa xong.

---

## Việt hóa ảnh — Bước 9 (làm sau khi dịch xong toàn bộ)

1. Mở `FIG_CATALOG.csv` (Excel), lọc `VI_Status = pending`.
2. Ghi đè ảnh đã Việt hóa vào đúng tên file trong `site/public/figs-vi/chXX/`.
3. Chạy `npm run sync-figs` — trạng thái tự đổi sang `localized`, không cần sửa Markdown.
