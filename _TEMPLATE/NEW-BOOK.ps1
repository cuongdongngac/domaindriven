# NEW-BOOK.ps1 — Tạo dự án sách mới từ _TEMPLATE
# Dùng: .\NEW-BOOK.ps1 -DestDir "D:\Books\Ten-Sach-Moi" -BookSlug "ten-sach-moi"

param(
  [Parameter(Mandatory)][string]$DestDir,
  [Parameter(Mandatory)][string]$BookSlug
)

$templateDir = $PSScriptRoot

if (Test-Path $DestDir) {
  Write-Error "Thư mục đích đã tồn tại: $DestDir"
  exit 1
}

Write-Host "Tạo dự án mới tại: $DestDir"

# Copy toàn bộ template (bỏ qua node_modules, .git, _work)
$exclude = @('node_modules', '.git', '_work')
Get-ChildItem -Path $templateDir -Force | Where-Object {
  $_.Name -notin $exclude
} | ForEach-Object {
  Copy-Item -Path $_.FullName -Destination $DestDir -Recurse -Force
}

# Đổi tên các file .TEMPLATE. thành file thật
$templateFiles = @(
  @{ From = "site\.vitepress\config.TEMPLATE.mts";                To = "site\.vitepress\config.mts" },
  @{ From = "site\.vitepress\data\chapters.TEMPLATE.json";        To = "site\.vitepress\data\chapters.json" },
  @{ From = "site\public\manifest.TEMPLATE.webmanifest";          To = "site\public\manifest.webmanifest" },
  @{ From = "site\index.TEMPLATE.md";                             To = "site\index.md" }
)
foreach ($pair in $templateFiles) {
  $src = Join-Path $DestDir $pair.From
  $dst = Join-Path $DestDir $pair.To
  if (Test-Path $src) {
    Rename-Item -Path $src -NewName (Split-Path $pair.To -Leaf)
    Write-Host "  Renamed: $($pair.From) -> $($pair.To)"
  }
}

# Tạo các thư mục cần thiết
@(
  "_work\text",
  "_work\chapters",
  "_work\translations",
  "source\images",
  "site\public\figs",
  "site\public\figs-vi"
) | ForEach-Object {
  New-Item -ItemType Directory -Force -Path (Join-Path $DestDir $_) | Out-Null
}

# Copy book-map.TEMPLATE.json vào _work (giữ cả bản TEMPLATE để đối chiếu)
Copy-Item (Join-Path $DestDir "_work\book-map.TEMPLATE.json") `
          (Join-Path $DestDir "_work\book-map.TEMPLATE.json") -Force -ErrorAction SilentlyContinue
Copy-Item (Join-Path $DestDir "_work\image-map.TEMPLATE.json") `
          (Join-Path $DestDir "_work\image-map.TEMPLATE.json") -Force -ErrorAction SilentlyContinue

# Ghi BookSlug vào source/README.md để AI biết tên file cần tạo
$sourceReadme = @"
# source/

Đặt file Markdown do **docling** sinh ra vào đây:
- ``${BookSlug}.md`` — nội dung sách đã OCR
- ``images/`` — thư mục ảnh đi kèm (docling tự tạo)

Chạy lệnh docling mẫu (cần cài trước: ``pip install docling``):
``````bash
docling --output source/ --image-export-mode referenced <file.pdf>
``````
"@
Set-Content -Path (Join-Path $DestDir "source\README.md") -Value $sourceReadme -Encoding UTF8

Write-Host ""
Write-Host "Xong! Dự án mới tại: $DestDir"
Write-Host ""
Write-Host "Bước tiếp theo:"
Write-Host "  1. Chạy docling, copy output vào source/"
Write-Host "  2. Mở $DestDir bằng AI coding"
Write-Host "  3. Dán nội dung PROMPT-CHO-AI.md cho AI"
