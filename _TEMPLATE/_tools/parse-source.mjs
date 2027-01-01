// Parse source MD (output từ docling) và hình ảnh trong source/ để chuẩn bị build.
// Usage: node _tools/parse-source.mjs
//
// Đầu vào (source/):
//   source/<book-slug>.md      — file markdown do docling sinh ra
//   source/images/             — thư mục ảnh đi kèm (jpg/png/...)
//
// Đầu ra (_work/):
//   _work/text/book-full.md    — nội dung markdown đã chuẩn hóa
//   _work/chapters/chXX.md     — từng chương đã tách (dựa trên _work/book-map.json)
//   site/public/figs/chXX/     — ảnh đã copy & đổi tên chuẩn fig-X-Y.ext
//
// Bước thực hiện:
//   1. Đọc source/*.md (tự tìm file .md đầu tiên trong source/)
//   2. Chuẩn hóa line ending, gộp dòng gạch nối (soft-hyphen), loại bỏ artifact OCR
//   3. Tách chương theo _work/book-map.json (trường "markers")
//   4. Copy ảnh từ source/images/ sang site/public/figs/chXX/ theo bảng ánh xạ

import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '..');
const sourceDir = path.join(rootDir, 'source');
const workDir = path.join(rootDir, '_work');
const textDir = path.join(workDir, 'text');
const chaptersDir = path.join(workDir, 'chapters');
const publicDir = path.join(rootDir, 'site', 'public');

fs.mkdirSync(textDir, { recursive: true });
fs.mkdirSync(chaptersDir, { recursive: true });

// ── 1. Tìm file .md trong source/ ──────────────────────────────────────────
const mdFiles = fs.readdirSync(sourceDir).filter((f) => f.endsWith('.md'));
if (mdFiles.length === 0) {
  throw new Error('Không tìm thấy file .md trong source/. Chạy docling trước rồi đặt output vào source/.');
}
if (mdFiles.length > 1) {
  console.warn(`[parse-source] Tìm thấy ${mdFiles.length} file .md — dùng file đầu tiên: ${mdFiles[0]}`);
}
const sourceMdPath = path.join(sourceDir, mdFiles[0]);
console.log(`[parse-source] Đọc: ${sourceMdPath}`);
let fullText = fs.readFileSync(sourceMdPath, 'utf8');

// ── 2. Chuẩn hóa cơ bản ────────────────────────────────────────────────────
// Chuẩn hóa line ending
fullText = fullText.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

// Gộp từ bị ngắt dòng bởi soft-hyphen (‐ U+2010 hoặc - cuối dòng trong đoạn văn)
// Chỉ gộp khi dòng tiếp theo không phải heading/list/blank
fullText = fullText.replace(/(\w)-\n([a-z])/g, '$1$2');

// Loại bỏ form feed (\f) thường gặp trong docling output
fullText = fullText.replace(/\f/g, '\n\n');

// Chuẩn hóa nhiều dòng trắng liên tiếp → tối đa 2
fullText = fullText.replace(/\n{3,}/g, '\n\n');

// Ghi file tổng hợp đã chuẩn hóa
fs.writeFileSync(path.join(textDir, 'book-full.md'), fullText, 'utf8');
console.log(`[parse-source] Đã ghi _work/text/book-full.md (${fullText.length} ký tự)`);

// ── 3. Tách chương theo book-map.json ──────────────────────────────────────
const mapPath = path.join(workDir, 'book-map.json');
if (!fs.existsSync(mapPath)) {
  console.warn(
    '[parse-source] Chưa có _work/book-map.json — bỏ qua bước tách chương.\n' +
    '  Copy _work/book-map.TEMPLATE.json → _work/book-map.json và điền markers trước.'
  );
  process.exit(0);
}

const { markers, trimEnd } = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
if (!Array.isArray(markers) || markers.length === 0) {
  throw new Error('_work/book-map.json phải có mảng "markers" không rỗng.');
}

const indices = markers.map((m) => {
  const idx = fullText.indexOf(m.start);
  if (idx === -1) {
    throw new Error(`Không tìm thấy marker cho ${m.id}: "${m.start}"`);
  }
  return { ...m, idx };
});

for (let i = 0; i < indices.length; i++) {
  const cur = indices[i];
  const end = i + 1 < indices.length ? indices[i + 1].idx : fullText.length;
  let slice = fullText.slice(cur.idx, end).trim();
  if (trimEnd && i === indices.length - 1) {
    const endIdx = slice.indexOf(trimEnd);
    if (endIdx !== -1) slice = slice.slice(0, endIdx).trim();
  }
  const outPath = path.join(chaptersDir, `${cur.id}.md`);
  fs.writeFileSync(outPath, slice + '\n', 'utf8');
  console.log(`[parse-source] ${cur.id} (${cur.slug}): ${slice.split('\n').length} dòng`);
}

// ── 4. Copy ảnh từ source/images/ → site/public/figs/ ─────────────────────
const imagesDir = path.join(sourceDir, 'images');
if (!fs.existsSync(imagesDir)) {
  console.warn('[parse-source] Không có source/images/ — bỏ qua bước copy ảnh.');
  process.exit(0);
}

// Đọc bảng ánh xạ ảnh nếu có: _work/image-map.json
// Format: [{ "src": "image_000001_xxx.png", "ch": "ch01", "fig": "fig-1-1" }, ...]
const imageMapPath = path.join(workDir, 'image-map.json');
if (!fs.existsSync(imageMapPath)) {
  console.warn(
    '[parse-source] Chưa có _work/image-map.json — bỏ qua bước đổi tên và phân loại ảnh.\n' +
    '  Điền _work/image-map.json rồi chạy lại để copy ảnh vào site/public/figs/chXX/.'
  );
  process.exit(0);
}

const imageMap = JSON.parse(fs.readFileSync(imageMapPath, 'utf8'));
let copied = 0;
for (const entry of imageMap) {
  const srcFile = path.join(imagesDir, entry.src);
  if (!fs.existsSync(srcFile)) {
    console.warn(`  [WARN] Không tìm thấy: ${entry.src}`);
    continue;
  }
  const ext = path.extname(entry.src);
  const dstDir = path.join(publicDir, 'figs', entry.ch);
  fs.mkdirSync(dstDir, { recursive: true });
  const dstFile = path.join(dstDir, `${entry.fig}${ext}`);
  fs.copyFileSync(srcFile, dstFile);
  copied++;
}
console.log(`[parse-source] Đã copy ${copied} ảnh vào site/public/figs/`);
