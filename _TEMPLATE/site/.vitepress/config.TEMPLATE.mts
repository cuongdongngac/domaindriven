import { defineConfig } from 'vitepress';

// Helper: tạo nhãn song ngữ cho sidebar/nav
function bi(vi: string, en: string): string {
  return `<span class="nav-bi"><span class="nav-vi">${vi}</span><span class="nav-en">${en}</span></span>`;
}

export default defineConfig({
  lang: 'vi-VN',
  title: '{{BOOK_TITLE}}',                          // TODO: tên sách, vd "Gray's Anatomy"
  description: '{{BOOK_DESCRIPTION}}',              // TODO: mô tả ngắn song ngữ
  cleanUrls: true,
  lastUpdated: false,
  ignoreDeadLinks: false,

  head: [
    ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
    ['meta', { name: 'theme-color', content: '{{THEME_COLOR}}' }],   // TODO: vd '#0d7a5f'
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: '{{APP_SHORT_NAME}}' }],  // TODO
    ['link', { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/icons/icon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/icon-32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icons/icon-192.png' }],
    [
      'script',
      {},
      `(function(){try{var m=localStorage.getItem('bilingual-book-mode');if(m!=='vi'&&m!=='en'&&m!=='both')m='vi';document.documentElement.dataset.bilingualMode=m;document.documentElement.classList.add('bilingual-mode-'+m);}catch(e){document.documentElement.dataset.bilingualMode='vi';document.documentElement.classList.add('bilingual-mode-vi');}window.__pwaDeferredPrompt=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__pwaDeferredPrompt=e;window.dispatchEvent(new Event('pwa-prompt-ready'));});window.addEventListener('appinstalled',function(){window.__pwaDeferredPrompt=null;window.dispatchEvent(new Event('pwa-app-installed'));});})();`,
    ],
  ],

  markdown: {
    math: true,  // cần markdown-it-mathjax3 — bỏ nếu sách không có công thức
  },

  transformHtml(code) {
    return code.replace(
      /<meta name="viewport" content="width=device-width,initial-scale=1">/,
      '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
    );
  },

  themeConfig: {
    siteTitle: '{{BOOK_TITLE}}',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Tìm kiếm', buttonAriaLabel: 'Tìm kiếm nội dung sách' },
          modal: {
            noResultsText: 'Không tìm thấy kết quả cho',
            resetButtonTitle: 'Xóa từ khóa',
            footer: { selectText: 'Chọn', navigateText: 'Di chuyển', closeText: 'Đóng' },
          },
        },
      },
    },

    outline: { level: [2, 3], label: 'Trong trang này' },
    docFooter: {
      prev: bi('Mục trước', 'Previous'),
      next: bi('Mục tiếp theo', 'Next'),
    },
    sidebarMenuLabel: 'Mục lục chương',
    returnToTopLabel: 'Lên đầu trang',
    darkModeSwitchLabel: 'Giao diện',
    lightModeSwitchTitle: 'Chuyển sang giao diện sáng',
    darkModeSwitchTitle: 'Chuyển sang giao diện tối',

    // TODO: điền đầy đủ sidebar cho mọi chương theo mẫu dưới
    sidebar: {
      '/ch00/': [
        {
          text: bi('Mở đầu sách', 'Front Matter'),
          items: [
            { text: bi('{{VI_TITLE}}', '{{EN_TITLE}}'), link: '/ch00/{{slug}}' },
          ],
        },
      ],
      '/ch01/': [
        {
          text: bi('Chương 1 · {{VI_TITLE}}', 'Chapter 1 · {{EN_TITLE}}'),
          items: [
            { text: bi('{{VI_TITLE}}', '{{EN_TITLE}}'), link: '/ch01/{{slug}}' },
          ],
        },
      ],
      // thêm /ch02/ ... /chNN/ theo cùng mẫu
    },
  },
});
