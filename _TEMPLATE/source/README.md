# source/

Đặt file Markdown do **docling** sinh ra vào đây, sau đó chạy `npm run parse-source`.

## Cấu trúc mong đợi

```
source/
  <ten-sach>.md       ← file .md duy nhất, output của docling
  images/
    image_000001_xxxx.png
    image_000002_xxxx.png
    ...
```

## Chạy docling

Cài docling (cần Python 3.10+):

```bash
pip install docling
```

Chuyển đổi PDF:

```bash
docling --output source/ --image-export-mode referenced <duong-dan-toi-file.pdf>
```

Docling sẽ sinh ra:
- 1 file `.md` chứa toàn bộ nội dung đã OCR (heading, bảng, công thức, tham chiếu ảnh)
- Thư mục `images/` chứa ảnh đã tách, tên file dạng `image_XXXXXX_<hash>.<ext>`

## Sau khi có file .md

Tiếp tục từ **Bước 2** trong `PROMPT-CHO-AI.md`.
