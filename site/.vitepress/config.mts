import { defineConfig } from 'vitepress';

function bi(vi: string, en: string): string {
  return `<span class="nav-bi"><span class="nav-vi">${vi}</span><span class="nav-en">${en}</span></span>`;
}

export default defineConfig({
  lang: 'vi-VN',
  title: 'Domain-Driven Design',
  description: 'Tackling Complexity in the Heart of Software — Eric Evans · Song ngữ Anh–Việt',
  cleanUrls: true,
  lastUpdated: false,
  ignoreDeadLinks: false,

  head: [
    ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#0d7a5f' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'DDD Song ngữ' }],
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
    math: true,
  },

  transformHtml(code) {
    return code.replace(
      /<meta name="viewport" content="width=device-width,initial-scale=1">/,
      '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
    );
  },

  themeConfig: {
    siteTitle: 'Domain-Driven Design',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Tìm kiếm',
            buttonAriaLabel: 'Tìm kiếm nội dung sách',
          },
          modal: {
            noResultsText: 'Không tìm thấy kết quả cho',
            resetButtonTitle: 'Xóa từ khóa',
            footer: {
              selectText: 'Chọn',
              navigateText: 'Di chuyển',
              closeText: 'Đóng',
            },
          },
        },
      },
    },

    outline: {
      level: [2, 3],
      label: 'Trong trang này',
    },

    docFooter: {
      prev: bi('Mục trước', 'Previous'),
      next: bi('Mục tiếp theo', 'Next'),
    },

    sidebarMenuLabel: 'Mục lục chương',
    returnToTopLabel: 'Lên đầu trang',
    darkModeSwitchLabel: 'Giao diện',
    lightModeSwitchTitle: 'Chuyển sang giao diện sáng',
    darkModeSwitchTitle: 'Chuyển sang giao diện tối',

    sidebar: {
      '/ch00/': [
        {
          text: bi("Mở đầu sách", "Front Matter"),
          items: [
            { text: bi("Lời tựa (Foreword)", "Foreword"), link: '/ch00/foreword' },
            { text: bi("Lời nói đầu (Preface)", "Preface"), link: '/ch00/preface' },
            { text: bi("Lời cảm ơn", "Acknowledgments"), link: '/ch00/acknowledgments' },
          ],
        },
      ],
      '/ch01/': [
        {
          text: bi("Chương 1 · Chắt lọc tri thức", "Chapter 1 · Crunching Knowledge"),
          items: [
            { text: bi("Phần I: Đưa mô hình miền vào vận hành", "Part I: Putting the Domain Model to Work"), link: '/ch01/part-1-intro' },
            { text: bi("Chương 1: Chắt lọc tri thức", "Chapter 1: Crunching Knowledge"), link: '/ch01/chapter-intro' },
            { text: bi("Thành phần của việc mô hình hóa hiệu quả", "Ingredients of Effective Modeling"), link: '/ch01/ingredients-of-effective-modeling' },
            { text: bi("Chắt lọc tri thức", "Knowledge Crunching"), link: '/ch01/knowledge-crunching' },
            { text: bi("Học tập liên tục", "Continuous Learning"), link: '/ch01/continuous-learning' },
            { text: bi("Thiết kế giàu tri thức", "Knowledge-Rich Design"), link: '/ch01/knowledge-rich-design' },
            { text: bi("Mô hình sâu", "Deep Models"), link: '/ch01/deep-models' },
          ],
        },
      ],
      '/ch02/': [
        {
          text: bi("Chương 2 · Giao tiếp và việc sử dụng ngôn ngữ", "Chapter 2 · Communication and the Use of Language"),
          items: [
            { text: bi("Chương 2: Giao tiếp và việc sử dụng ngôn ngữ", "Chapter 2: Communication and the Use of Language"), link: '/ch02/chapter-intro' },
            { text: bi("Ngôn ngữ phổ quát (ubiquitous language)", "UBIQUITOUS LANGUAGE"), link: '/ch02/ubiquitous-language' },
            { text: bi("Mô hình hóa thành lời", "Modeling Out Loud"), link: '/ch02/modeling-out-loud' },
            { text: bi("Một đội ngũ, một ngôn ngữ", "One Team, One Language"), link: '/ch02/one-team-one-language' },
            { text: bi("Tài liệu và sơ đồ", "Documents and Diagrams"), link: '/ch02/documents-and-diagrams' },
            { text: bi("Tài liệu thiết kế dạng văn bản", "Written Design Documents"), link: '/ch02/written-design-documents' },
            { text: bi("Nền móng khả thi (executable bedrock)", "Executable Bedrock"), link: '/ch02/executable-bedrock' },
            { text: bi("Mô hình mang tính giải thích", "Explanatory Models"), link: '/ch02/explanatory-models' },
          ],
        },
      ],
      '/ch03/': [
        {
          text: bi("Chương 3 · Gắn kết mô hình với phần cài đặt", "Chapter 3 · Binding Model and Implementation"),
          items: [
            { text: bi("Chương 3: Gắn kết mô hình với phần cài đặt", "Chapter 3: Binding Model and Implementation"), link: '/ch03/chapter-intro' },
            { text: bi("Thiết kế hướng mô hình (model-driven design)", "MODEL-DRIVEN DESIGN"), link: '/ch03/model-driven-design' },
            { text: bi("Paradigm mô hình hóa và hỗ trợ công cụ", "Modeling Paradigms and Tool Support"), link: '/ch03/modeling-paradigms-and-tool-support' },
            { text: bi("Để lộ bộ xương: vì sao mô hình quan trọng với người dùng", "Letting the Bones Show: Why Models Matter to Users"), link: '/ch03/letting-the-bones-show-why-models-matter-to-users' },
            { text: bi("Người mô hình hóa trực tiếp (hands-on modelers)", "HANDS-ON MODELERS"), link: '/ch03/hands-on-modelers' },
          ],
        },
      ],
      '/ch04/': [
        {
          text: bi("Chương 4 · Cô lập tầng miền", "Chapter 4 · Isolating the Domain"),
          items: [
            { text: bi("Chương 4: Cô lập tầng miền", "Chapter 4: Isolating the Domain"), link: '/ch04/chapter-intro' },
            { text: bi("Kiến trúc phân lớp (layered architecture)", "LAYERED ARCHITECTURE"), link: '/ch04/layered-architecture' },
            { text: bi("\"Anti-pattern\" Smart UI", "THE SMART UI \"ANTI-PATTERN\""), link: '/ch04/the-smart-ui-anti-pattern' },
            { text: bi("Các dạng cô lập khác", "Other Kinds of Isolation"), link: '/ch04/other-kinds-of-isolation' },
          ],
        },
      ],
      '/ch05/': [
        {
          text: bi("Chương 5 · Diễn đạt mô hình bằng phần mềm", "Chapter 5 · A Model Expressed in Software"),
          items: [
            { text: bi("Chương 5: Diễn đạt mô hình bằng phần mềm", "Chapter 5: A Model Expressed in Software"), link: '/ch05/chapter-intro' },
            { text: bi("Quan hệ kết hợp (associations)", "Associations"), link: '/ch05/associations' },
            { text: bi("Entity — đối tượng tham chiếu", "ENTITIES (A.K.A. REFERENCE OBJECTS)"), link: '/ch05/entities-a-k-a-reference-objects' },
            { text: bi("Value Object — đối tượng giá trị", "VALUE OBJECTS"), link: '/ch05/value-objects' },
            { text: bi("Service — dịch vụ miền", "SERVICES"), link: '/ch05/services' },
            { text: bi("Module — đóng gói", "MODULES (A.K.A. PACKAGES)"), link: '/ch05/modules-a-k-a-packages' },
            { text: bi("Paradigm mô hình hóa", "Modeling Paradigms"), link: '/ch05/modeling-paradigms' },
          ],
        },
      ],
      '/ch06/': [
        {
          text: bi("Chương 6 · Vòng đời của một đối tượng miền", "Chapter 6 · The Life Cycle of a Domain Object"),
          items: [
            { text: bi("Chương 6: Vòng đời của một đối tượng miền", "Chapter 6: The Life Cycle of a Domain Object"), link: '/ch06/chapter-intro' },
            { text: bi("Aggregate — khối tổng hợp", "AGGREGATES"), link: '/ch06/aggregates' },
            { text: bi("Factory — nhà máy tạo đối tượng", "FACTORIES"), link: '/ch06/factories' },
            { text: bi("Repository — kho truy xuất đối tượng", "REPOSITORIES"), link: '/ch06/repositories' },
            { text: bi("Thiết kế đối tượng cho CSDL quan hệ", "Designing Objects for Relational Databases"), link: '/ch06/designing-objects-for-relational-databases' },
          ],
        },
      ],
      '/ch07/': [
        {
          text: bi("Chương 7 · Sử dụng ngôn ngữ miền: một ví dụ mở rộng", "Chapter 7 · Using the Language: An Extended Example"),
          items: [
            { text: bi("Chương 7: Sử dụng ngôn ngữ miền: một ví dụ mở rộng", "Chapter 7: Using the Language: An Extended Example"), link: '/ch07/chapter-intro' },
            { text: bi("Giới thiệu hệ thống vận tải container", "Introducing the Cargo Shipping System"), link: '/ch07/introducing-the-cargo-shipping-system' },
            { text: bi("Cô lập tầng miền: giới thiệu các application", "Isolating the Domain: Introducing the Applications"), link: '/ch07/isolating-the-domain-introducing-the-applications' },
            { text: bi("Phân biệt Entity và Value Object", "Distinguishing ENTITIES and VALUE OBJECTS"), link: '/ch07/distinguishing-entities-and-value-objects' },
            { text: bi("Thiết kế quan hệ kết hợp trong miền vận tải", "Designing Associations in the Shipping Domain"), link: '/ch07/designing-associations-in-the-shipping-domain' },
            { text: bi("Ranh giới Aggregate", "AGGREGATE Boundaries"), link: '/ch07/aggregate-boundaries' },
            { text: bi("Lựa chọn Repository", "Selecting REPOSITORIES"), link: '/ch07/selecting-repositories' },
            { text: bi("Đi qua từng kịch bản mẫu", "Walking Through Scenarios"), link: '/ch07/walking-through-scenarios' },
            { text: bi("Tạo đối tượng", "Object Creation"), link: '/ch07/object-creation' },
            { text: bi("Tạm dừng để tái cấu trúc: phương án thiết kế Aggregate khác", "Pause for Refactoring: An Alternative Design of the Cargo AGGREGATE"), link: '/ch07/pause-for-refactoring-an-alternative-design-of-the-cargo-aggregate' },
            { text: bi("Module trong mô hình vận tải", "MODULES in the Shipping Model"), link: '/ch07/modules-in-the-shipping-model' },
            { text: bi("Giới thiệu tính năng mới: kiểm tra phân bổ", "Introducing a New Feature: Allocation Checking"), link: '/ch07/introducing-a-new-feature-allocation-checking' },
            { text: bi("Kết nối hai hệ thống", "Connecting the Two Systems"), link: '/ch07/connecting-the-two-systems' },
            { text: bi("Làm sâu mô hình: phân khúc nghiệp vụ", "Enhancing the Model: Segmenting the Business"), link: '/ch07/enhancing-the-model-segmenting-the-business' },
            { text: bi("Tinh chỉnh hiệu năng", "Performance Tuning"), link: '/ch07/performance-tuning' },
            { text: bi("Nhìn lại lần cuối", "A Final Look"), link: '/ch07/a-final-look' },
          ],
        },
      ],
      '/ch08/': [
        {
          text: bi("Chương 8 · Bước đột phá", "Chapter 8 · Breakthrough"),
          items: [
            { text: bi("Phần III: Tái cấu trúc hướng tới hiểu biết sâu hơn", "Part III: Refactoring Toward Deeper Insight"), link: '/ch08/part-3-intro' },
            { text: bi("Chương 8: Bước đột phá", "Chapter 8: Breakthrough"), link: '/ch08/chapter-intro' },
            { text: bi("Một mô hình khá tốt, nhưng…", "A Decent Model, and Yet . . ."), link: '/ch08/a-decent-model-and-yet' },
            { text: bi("Bước đột phá", "The Breakthrough"), link: '/ch08/the-breakthrough' },
            { text: bi("Một mô hình sâu hơn", "A Deeper Model"), link: '/ch08/a-deeper-model' },
            { text: bi("Một quyết định đầy cân nhắc", "A Sobering Decision"), link: '/ch08/a-sobering-decision' },
            { text: bi("Kết quả đáng giá", "The Payoff"), link: '/ch08/the-payoff' },
            { text: bi("Vĩ thanh: chuỗi phát hiện mới nối tiếp", "Epilogue: A Cascade of New Insights"), link: '/ch08/epilogue-a-cascade-of-new-insights' },
          ],
        },
      ],
      '/ch09/': [
        {
          text: bi("Chương 9 · Biểu hiện hóa các khái niệm ngầm", "Chapter 9 · Making Implicit Concepts Explicit"),
          items: [
            { text: bi("Chương 9: Biểu hiện hóa các khái niệm ngầm", "Chapter 9: Making Implicit Concepts Explicit"), link: '/ch09/chapter-intro' },
            { text: bi("Đào tìm khái niệm", "Digging Out Concepts"), link: '/ch09/digging-out-concepts' },
            { text: bi("Ràng buộc tường minh", "Explicit Constraints"), link: '/ch09/explicit-constraints' },
            { text: bi("Quy trình là đối tượng miền", "Processes as Domain Objects"), link: '/ch09/processes-as-domain-objects' },
            { text: bi("Specification — đặc tả", "SPECIFICATION"), link: '/ch09/specification' },
            { text: bi("Áp dụng và cài đặt Specification", "Applying and Implementing SPECIFICATION"), link: '/ch09/applying-and-implementing-specification' },
          ],
        },
      ],
      '/ch10/': [
        {
          text: bi("Chương 10 · Thiết kế mềm dẻo", "Chapter 10 · Supple Design"),
          items: [
            { text: bi("Chương 10: Thiết kế mềm dẻo (supple design)", "Chapter 10: Supple Design"), link: '/ch10/chapter-intro' },
            { text: bi("Giao diện bộc lộ ý định", "INTENTION-REVEALING INTERFACES"), link: '/ch10/intention-revealing-interfaces' },
            { text: bi("Hàm không có tác dụng phụ", "SIDE-EFFECT-FREE FUNCTIONS"), link: '/ch10/side-effect-free-functions' },
            { text: bi("Assertion — khẳng định bất biến", "ASSERTIONS"), link: '/ch10/assertions' },
            { text: bi("Đường bao khái niệm (conceptual contours)", "CONCEPTUAL CONTOURS"), link: '/ch10/conceptual-contours' },
            { text: bi("Lớp độc lập", "STANDALONE CLASSES"), link: '/ch10/standalone-classes' },
            { text: bi("Tính đóng của phép toán", "CLOSURE OF OPERATIONS"), link: '/ch10/closure-of-operations' },
            { text: bi("Thiết kế khai báo", "Declarative Design"), link: '/ch10/declarative-design' },
            { text: bi("Các hướng khai triển", "Angles of Attack"), link: '/ch10/angles-of-attack' },
            { text: bi("Tích hợp các pattern: bài toán chia cổ phần", "Integrating the Patterns: Shares Math"), link: '/ch10/integrating-the-patterns-shares-math' },
          ],
        },
      ],
      '/ch11/': [
        {
          text: bi("Chương 11 · Áp dụng Analysis Pattern", "Chapter 11 · Applying Analysis Patterns"),
          items: [
            { text: bi("Chương 11: Áp dụng Analysis Pattern", "Chapter 11: Applying Analysis Patterns"), link: '/ch11/chapter-intro' },
            { text: bi("Mô hình kế toán trong Analysis Patterns", "Accounting Models in Analysis Patterns"), link: '/ch11/accounting-models-in-analysis-patterns' },
            { text: bi("Góc nhìn vào tiến trình nightly batch", "Insight into the Nightly Batch"), link: '/ch11/insight-into-the-nightly-batch' },
            { text: bi("Analysis Pattern là tri thức để tận dụng", "Analysis Patterns Are Knowledge to Draw On"), link: '/ch11/analysis-patterns-are-knowledge-to-draw-on' },
          ],
        },
      ],
      '/ch12/': [
        {
          text: bi("Chương 12 · Liên kết design pattern với mô hình", "Chapter 12 · Relating Design Patterns to the Model"),
          items: [
            { text: bi("Chương 12: Liên kết design pattern với mô hình", "Chapter 12: Relating Design Patterns to the Model"), link: '/ch12/chapter-intro' },
            { text: bi("Strategy (a.k.a. Policy)", "STRATEGY (A.K.A. POLICY)"), link: '/ch12/strategy-a-k-a-policy' },
            { text: bi("Composite", "COMPOSITE"), link: '/ch12/composite' },
            { text: bi("Vì sao không dùng Flyweight?", "Why Not FLYWEIGHT?"), link: '/ch12/why-not-flyweight' },
          ],
        },
      ],
      '/ch13/': [
        {
          text: bi("Chương 13 · Tái cấu trúc hướng tới hiểu biết sâu hơn", "Chapter 13 · Refactoring Toward Deeper Insight"),
          items: [
            { text: bi("Chương 13: Tái cấu trúc hướng tới hiểu biết sâu hơn", "Chapter 13: Refactoring Toward Deeper Insight"), link: '/ch13/chapter-intro' },
            { text: bi("Khởi động", "Initiation"), link: '/ch13/initiation' },
            { text: bi("Các đội thăm dò", "Exploration Teams"), link: '/ch13/exploration-teams' },
            { text: bi("Tài liệu tiền nhiệm", "Prior Art"), link: '/ch13/prior-art' },
            { text: bi("Một thiết kế dành cho chính người phát triển", "A Design for Developers"), link: '/ch13/a-design-for-developers' },
            { text: bi("Thời điểm", "Timing"), link: '/ch13/timing' },
            { text: bi("Khủng hoảng cũng là cơ hội", "Crisis as Opportunity"), link: '/ch13/crisis-as-opportunity' },
          ],
        },
      ],
      '/ch14/': [
        {
          text: bi("Chương 14 · Giữ gìn tính nguyên vẹn của mô hình", "Chapter 14 · Maintaining Model Integrity"),
          items: [
            { text: bi("Phần IV: Thiết kế chiến lược", "Part IV: Strategic Design"), link: '/ch14/part-4-intro' },
            { text: bi("Chương 14: Giữ gìn tính nguyên vẹn của mô hình", "Chapter 14: Maintaining Model Integrity"), link: '/ch14/chapter-intro' },
            { text: bi("Bounded Context — bối cảnh giới hạn", "BOUNDED CONTEXT"), link: '/ch14/bounded-context' },
            { text: bi("Tích hợp liên tục", "CONTINUOUS INTEGRATION"), link: '/ch14/continuous-integration' },
            { text: bi("Bản đồ Context", "CONTEXT MAP"), link: '/ch14/context-map' },
            { text: bi("Quan hệ giữa các Bounded Context", "Relationships Between BOUNDED CONTEXTS"), link: '/ch14/relationships-between-bounded-contexts' },
            { text: bi("Shared Kernel — nhân chia sẻ", "SHARED KERNEL"), link: '/ch14/shared-kernel' },
            { text: bi("Đôi đội phát triển khách hàng/nhà cung cấp", "CUSTOMER/SUPPLIER DEVELOPMENT TEAMS"), link: '/ch14/customer-supplier-development-teams' },
            { text: bi("Conformist — lấy theo mô hình khác", "CONFORMIST"), link: '/ch14/conformist' },
            { text: bi("Anticorruption Layer — lớp chống ăn mòn", "ANTICORRUPTION LAYER"), link: '/ch14/anticorruption-layer' },
            { text: bi("Separate Ways — chia ngã", "SEPARATE WAYS"), link: '/ch14/separate-ways' },
            { text: bi("Open Host Service", "OPEN HOST SERVICE"), link: '/ch14/open-host-service' },
            { text: bi("Published Language", "PUBLISHED LANGUAGE"), link: '/ch14/published-language' },
            { text: bi("Thống nhất \"con voi\"", "Unifying an Elephant"), link: '/ch14/unifying-an-elephant' },
            { text: bi("Chọn chiến lược bối cảnh mô hình", "Choosing Your Model Context Strategy"), link: '/ch14/choosing-your-model-context-strategy' },
            { text: bi("Các bước chuyển đổi", "Transformations"), link: '/ch14/transformations' },
          ],
        },
      ],
      '/ch15/': [
        {
          text: bi("Chương 15 · Chưng cất mô hình", "Chapter 15 · Distillation"),
          items: [
            { text: bi("Chương 15: Chưng cất mô hình (distillation)", "Chapter 15: Distillation"), link: '/ch15/chapter-intro' },
            { text: bi("Core Domain — lõi của miền", "CORE DOMAIN"), link: '/ch15/core-domain' },
            { text: bi("Generic Subdomain — miền phụ phổ thông", "GENERIC SUBDOMAINS"), link: '/ch15/generic-subdomains' },
            { text: bi("Tuyên ngôn tầm nhìn miền", "DOMAIN VISION STATEMENT"), link: '/ch15/domain-vision-statement' },
            { text: bi("Làm nổi bật phần Core", "HIGHLIGHTED CORE"), link: '/ch15/highlighted-core' },
            { text: bi("Cơ chế gắn kết (cohesive mechanism)", "COHESIVE MECHANISMS"), link: '/ch15/cohesive-mechanisms' },
            { text: bi("Segregated Core — tách lõi", "SEGREGATED CORE"), link: '/ch15/segregated-core' },
            { text: bi("Abstract Core — lõi trừu tượng", "ABSTRACT CORE"), link: '/ch15/abstract-core' },
            { text: bi("Mô hình sâu là kết quả của chưng cất", "Deep Models Distill"), link: '/ch15/deep-models-distill' },
            { text: bi("Chọn mục tiêu tái cấu trúc", "Choosing Refactoring Targets"), link: '/ch15/choosing-refactoring-targets' },
          ],
        },
      ],
      '/ch16/': [
        {
          text: bi("Chương 16 · Cấu trúc quy mô lớn", "Chapter 16 · Large-Scale Structure"),
          items: [
            { text: bi("Chương 16: Cấu trúc quy mô lớn", "Chapter 16: Large-Scale Structure"), link: '/ch16/chapter-intro' },
            { text: bi("Trật tự tiến hóa", "EVOLVING ORDER"), link: '/ch16/evolving-order' },
            { text: bi("Ẩn dụ hệ thống", "SYSTEM METAPHOR"), link: '/ch16/system-metaphor' },
            { text: bi("Các lớp trách nhiệm", "RESPONSIBILITY LAYERS"), link: '/ch16/responsibility-layers' },
            { text: bi("Knowledge Level — cấp tri thức", "KNOWLEDGE LEVEL"), link: '/ch16/knowledge-level' },
            { text: bi("Khung thành phần cắm được", "PLUGGABLE COMPONENT FRAMEWORK"), link: '/ch16/pluggable-component-framework' },
            { text: bi("Cấu trúc nên chặt chẽ đến đâu?", "How Restrictive Should a Structure Be?"), link: '/ch16/how-restrictive-should-a-structure-be' },
            { text: bi("Chủ nghĩa tối giản", "Minimalism"), link: '/ch16/minimalism' },
          ],
        },
      ],
      '/ch17/': [
        {
          text: bi("Chương 17 · Ghép chiến lược thành một tổng thể", "Chapter 17 · Bringing the Strategy Together"),
          items: [
            { text: bi("Chương 17: Ghép chiến lược thành một tổng thể", "Chapter 17: Bringing the Strategy Together"), link: '/ch17/chapter-intro' },
            { text: bi("Kết hợp cấu trúc quy mô lớn với Bounded Context", "Combining Large-Scale Structures and BOUNDED CONTEXTS"), link: '/ch17/combining-large-scale-structures-and-bounded-contexts' },
            { text: bi("Kết hợp cấu trúc quy mô lớn với chưng cất", "Combining Large-Scale Structures and Distillation"), link: '/ch17/combining-large-scale-structures-and-distillation' },
            { text: bi("Đánh giá trước", "Assessment First"), link: '/ch17/assessment-first' },
            { text: bi("Ai đặt ra chiến lược?", "Who Sets the Strategy?"), link: '/ch17/who-sets-the-strategy' },
            { text: bi("Kết luận", "Conclusion"), link: '/ch17/conclusion' },
            { text: bi("Vĩ thanh", "Epilogues"), link: '/ch17/epilogues' },
            { text: bi("Hướng về phía trước", "Looking Forward"), link: '/ch17/looking-forward' },
          ],
        },
      ],
      '/ch18/': [
        {
          text: bi("Phụ lục", "Appendix"),
          items: [
            { text: bi("Cách sử dụng pattern trong sách này", "The Use of Patterns in This Book"), link: '/ch18/the-use-of-patterns-in-this-book' },
            { text: bi("Bảng thuật ngữ (Glossary)", "Glossary"), link: '/ch18/glossary' },
            { text: bi("Tài liệu tham khảo (References)", "References"), link: '/ch18/references' },
          ],
        },
      ],
    },
  },
});
