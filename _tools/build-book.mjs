// Build the bilingual book site from the git.ir transcript in source-pdf/.
//
// What it does (idempotent, re-run any time):
//   1. Scans transcript headings (`## ...`; chapter numerals are letter-spaced, e.g. "T W O").
//      Ch6 and Part II lost their headings in OCR, so they are keyed off known content headings.
//   2. Splits content into pages: one page per book section (~5-15 book pages each), plus a
//      chapter-intro page per chapter and a part-intro page per part.
//   3. Emits site/chXX/<slug>.md where EVERY paragraph/list/pull-quote is its own <Parallel>
//      block with the EN text and a pending VI slot (<!-- vi-pending -->), so translation can
//      be done paragraph by paragraph, in context. Code fences are shared via <CodeCaption>.
//   4. Images become site/public/figs/chXX/fig-X-Y.png with <figure id="fig-X-Y" data-figs="X.Y">
//      and EN caption + pending VI caption; in-text "Figure X.Y" mentions become <FigRef>.
//   5. Regenerates config.mts (sidebar via bi()), data/chapters.json, index.md roadmap and
//      _work/book-map.json.
// Pages already hand-translated (no vi-pending marker left) are never overwritten.
import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '..');
const siteDir = path.join(rootDir, 'site');
const srcDir = path.join(rootDir, 'source-pdf');

const srcFile = fs
  .readdirSync(srcDir)
  .filter((f) => f.endsWith('.md') && f.toLowerCase().includes('evans'))
  .map((f) => path.join(srcDir, f))[0];
if (!srcFile) throw new Error('Transcript .md not found in source-pdf/');
const lines = fs.readFileSync(srcFile, 'utf8').split(/\r?\n/);

const CHAPTER_WORDS = {
  ONE: 'ch01', TWO: 'ch02', THREE: 'ch03', FOUR: 'ch04', FIVE: 'ch05',
  SEVEN: 'ch07', EIGHT: 'ch08', NINE: 'ch09', TEN: 'ch10', ELEVEN: 'ch11',
  TWELVE: 'ch12', THIRTEEN: 'ch13', FOURTEEN: 'ch14', FIFTEEN: 'ch15',
  SIXTEEN: 'ch16', SEVENTEEN: 'ch17', APPENDIX: 'ch18',
};
const CH00_SECTIONS = {
  FOREWORD: { slug: 'foreword', en: 'Foreword', vi: 'Lời tựa (Foreword)' },
  PREFACE: { slug: 'preface', en: 'Preface', vi: 'Lời nói đầu (Preface)' },
  ACKNOWLEDGMENTS: { slug: 'acknowledgments', en: 'Acknowledgments', vi: 'Lời cảm ơn' },
};
const CH18_SECTIONS = {
  GLOSSARY: { slug: 'glossary', en: 'Glossary', vi: 'Bảng thuật ngữ (Glossary)' },
  REFERENCES: { slug: 'references', en: 'References', vi: 'Tài liệu tham khảo (References)' },
};
const STOP_AFTER_CH18 = new Set(['INDEX', 'PHOTOCREDITS']);

function spacedWord(text) {
  const t = text.trim();
  if (!/[A-Z] [A-Z]/.test(t)) return null;
  if (!/^[A-Z\s]+$/.test(t)) return null;
  const word = t.replace(/\s+/g, '');
  return /^[A-Z]{3,}$/.test(word) ? word : null;
}

const CHAPTERS = [
  { id: 'ch00', num: 0, part: 0, titleEn: 'Foreword, Preface & Acknowledgments', titleVi: 'Lời tựa, Lời nói đầu & Lời cảm ơn', start: { spaced: 'FOREWORD' }, sections: [] },
  { id: 'ch01', num: 1, part: 1, titleEn: 'Crunching Knowledge', titleVi: 'Chắt lọc tri thức', start: { spaced: 'ONE' }, sections: [
    ['Ingredients of Effective Modeling', 'Thành phần của việc mô hình hóa hiệu quả'],
    ['Knowledge Crunching', 'Chắt lọc tri thức'],
    ['Continuous Learning', 'Học tập liên tục'],
    ['Knowledge-Rich Design', 'Thiết kế giàu tri thức'],
    ['Deep Models', 'Mô hình sâu'],
  ] },
  { id: 'ch02', num: 2, part: 1, titleEn: 'Communication and the Use of Language', titleVi: 'Giao tiếp và việc sử dụng ngôn ngữ', start: { spaced: 'TWO' }, sections: [
    ['UBIQUITOUS LANGUAGE', 'Ngôn ngữ phổ quát (ubiquitous language)'],
    ['Modeling Out Loud', 'Mô hình hóa thành lời'],
    ['One Team, One Language', 'Một đội ngũ, một ngôn ngữ'],
    ['Documents and Diagrams', 'Tài liệu và sơ đồ'],
    ['Written Design Documents', 'Tài liệu thiết kế dạng văn bản'],
    ['Executable Bedrock', 'Nền móng khả thi (executable bedrock)'],
    ['Explanatory Models', 'Mô hình mang tính giải thích'],
  ] },
  { id: 'ch03', num: 3, part: 1, titleEn: 'Binding Model and Implementation', titleVi: 'Gắn kết mô hình với phần cài đặt', start: { spaced: 'THREE' }, sections: [
    ['MODEL-DRIVEN DESIGN', 'Thiết kế hướng mô hình (model-driven design)'],
    ['Modeling Paradigms and Tool Support', 'Paradigm mô hình hóa và hỗ trợ công cụ'],
    ['Letting the Bones Show: Why Models Matter to Users', 'Để lộ bộ xương: vì sao mô hình quan trọng với người dùng'],
    ['HANDS-ON MODELERS', 'Người mô hình hóa trực tiếp (hands-on modelers)'],
  ] },
  { id: 'ch04', num: 4, part: 2, titleEn: 'Isolating the Domain', titleVi: 'Cô lập tầng miền', start: { spaced: 'FOUR' }, sections: [
    ['LAYERED ARCHITECTURE', 'Kiến trúc phân lớp (layered architecture)'],
    ['THE SMART UI "ANTI-PATTERN"', '"Anti-pattern" Smart UI'],
    ['Other Kinds of Isolation', 'Các dạng cô lập khác'],
  ] },
  { id: 'ch05', num: 5, part: 2, titleEn: 'A Model Expressed in Software', titleVi: 'Diễn đạt mô hình bằng phần mềm', start: { spaced: 'FIVE' }, sections: [
    ['Associations', 'Quan hệ kết hợp (associations)'],
    ['ENTITIES (A.K.A. REFERENCE OBJECTS)', 'Entity — đối tượng tham chiếu'],
    ['VALUE OBJECTS', 'Value Object — đối tượng giá trị'],
    ['SERVICES', 'Service — dịch vụ miền'],
    ['MODULES (A.K.A. PACKAGES)', 'Module — đóng gói'],
    ['Modeling Paradigms', 'Paradigm mô hình hóa'],
  ] },
  { id: 'ch06', num: 6, part: 2, titleEn: 'The Life Cycle of a Domain Object', titleVi: 'Vòng đời của một đối tượng miền', start: { heading: 'The Life Cycle of a Domain Object' }, sections: [
    ['AGGREGATES', 'Aggregate — khối tổng hợp'],
    ['FACTORIES', 'Factory — nhà máy tạo đối tượng'],
    ['REPOSITORIES', 'Repository — kho truy xuất đối tượng'],
    ['Designing Objects for Relational Databases', 'Thiết kế đối tượng cho CSDL quan hệ'],
  ] },
  { id: 'ch07', num: 7, part: 2, titleEn: 'Using the Language: An Extended Example', titleVi: 'Sử dụng ngôn ngữ miền: một ví dụ mở rộng', start: { spaced: 'SEVEN' }, sections: [
    ['Introducing the Cargo Shipping System', 'Giới thiệu hệ thống vận tải container'],
    ['Isolating the Domain: Introducing the Applications', 'Cô lập tầng miền: giới thiệu các application'],
    ['Distinguishing ENTITIES and VALUE OBJECTS', 'Phân biệt Entity và Value Object'],
    ['Designing Associations in the Shipping Domain', 'Thiết kế quan hệ kết hợp trong miền vận tải'],
    ['AGGREGATE Boundaries', 'Ranh giới Aggregate'],
    ['Selecting REPOSITORIES', 'Lựa chọn Repository'],
    ['Walking Through Scenarios', 'Đi qua từng kịch bản mẫu'],
    ['Object Creation', 'Tạo đối tượng'],
    ['Pause for Refactoring: An Alternative Design of the Cargo AGGREGATE', 'Tạm dừng để tái cấu trúc: phương án thiết kế Aggregate khác'],
    ['MODULES in the Shipping Model', 'Module trong mô hình vận tải'],
    ['Introducing a New Feature: Allocation Checking', 'Giới thiệu tính năng mới: kiểm tra phân bổ'],
    ['Connecting the Two Systems', 'Kết nối hai hệ thống'],
    ['Enhancing the Model: Segmenting the Business', 'Làm sâu mô hình: phân khúc nghiệp vụ'],
    ['Performance Tuning', 'Tinh chỉnh hiệu năng'],
    ['A Final Look', 'Nhìn lại lần cuối'],
  ] },
  { id: 'ch08', num: 8, part: 3, titleEn: 'Breakthrough', titleVi: 'Bước đột phá', start: { spaced: 'EIGHT' }, sections: [
    ['A Decent Model, and Yet . . .', 'Một mô hình khá tốt, nhưng…'],
    ['The Breakthrough', 'Bước đột phá'],
    ['A Deeper Model', 'Một mô hình sâu hơn'],
    ['A Sobering Decision', 'Một quyết định đầy cân nhắc'],
    ['The Payoff', 'Kết quả đáng giá'],
    ['Epilogue: A Cascade of New Insights', 'Vĩ thanh: chuỗi phát hiện mới nối tiếp'],
  ] },
  { id: 'ch09', num: 9, part: 3, titleEn: 'Making Implicit Concepts Explicit', titleVi: 'Biểu hiện hóa các khái niệm ngầm', start: { spaced: 'NINE' }, sections: [
    ['Digging Out Concepts', 'Đào tìm khái niệm'],
    ['Explicit Constraints', 'Ràng buộc tường minh'],
    ['Processes as Domain Objects', 'Quy trình là đối tượng miền'],
    ['SPECIFICATION', 'Specification — đặc tả'],
    ['Applying and Implementing SPECIFICATION', 'Áp dụng và cài đặt Specification'],
  ] },
  { id: 'ch10', num: 10, part: 3, titleEn: 'Supple Design', titleVi: 'Thiết kế mềm dẻo (supple design)', start: { spaced: 'TEN' }, sections: [
    ['INTENTION-REVEALING INTERFACES', 'Giao diện bộc lộ ý định'],
    ['SIDE-EFFECT-FREE FUNCTIONS', 'Hàm không có tác dụng phụ'],
    ['ASSERTIONS', 'Assertion — khẳng định bất biến'],
    ['CONCEPTUAL CONTOURS', 'Đường bao khái niệm (conceptual contours)'],
    ['STANDALONE CLASSES', 'Lớp độc lập'],
    ['CLOSURE OF OPERATIONS', 'Tính đóng của phép toán'],
    ['Declarative Design', 'Thiết kế khai báo'],
    ['Angles of Attack', 'Các hướng khai triển'],
    ['Integrating the Patterns: Shares Math', 'Tích hợp các pattern: bài toán chia cổ phần'],
  ] },
  { id: 'ch11', num: 11, part: 3, titleEn: 'Applying Analysis Patterns', titleVi: 'Áp dụng Analysis Pattern', start: { spaced: 'ELEVEN' }, sections: [
    ['Accounting Models in Analysis Patterns', 'Mô hình kế toán trong Analysis Patterns'],
    ['Insight into the Nightly Batch', 'Góc nhìn vào tiến trình nightly batch'],
    ['Analysis Patterns Are Knowledge to Draw On', 'Analysis Pattern là tri thức để tận dụng'],
  ] },
  { id: 'ch12', num: 12, part: 3, titleEn: 'Relating Design Patterns to the Model', titleVi: 'Liên kết design pattern với mô hình', start: { spaced: 'TWELVE' }, sections: [
    ['STRATEGY (A.K.A. POLICY)', 'Strategy (a.k.a. Policy)'],
    ['COMPOSITE', 'Composite'],
    ['Why Not FLYWEIGHT?', 'Vì sao không dùng Flyweight?'],
  ] },
  { id: 'ch13', num: 13, part: 3, titleEn: 'Refactoring Toward Deeper Insight', titleVi: 'Tái cấu trúc hướng tới hiểu biết sâu hơn', start: { spaced: 'THIRTEEN' }, sections: [
    ['Initiation', 'Khởi động'],
    ['Exploration Teams', 'Các đội thăm dò'],
    ['Prior Art', 'Tài liệu tiền nhiệm'],
    ['A Design for Developers', 'Một thiết kế dành cho chính người phát triển'],
    ['Timing', 'Thời điểm'],
    ['Crisis as Opportunity', 'Khủng hoảng cũng là cơ hội'],
  ] },
  { id: 'ch14', num: 14, part: 4, titleEn: 'Maintaining Model Integrity', titleVi: 'Giữ gìn tính nguyên vẹn của mô hình', start: { spaced: 'FOURTEEN' }, sections: [
    ['BOUNDED CONTEXT', 'Bounded Context — bối cảnh giới hạn'],
    ['CONTINUOUS INTEGRATION', 'Tích hợp liên tục'],
    ['CONTEXT MAP', 'Bản đồ Context'],
    ['Relationships Between BOUNDED CONTEXTS', 'Quan hệ giữa các Bounded Context'],
    ['SHARED KERNEL', 'Shared Kernel — nhân chia sẻ'],
    ['CUSTOMER/SUPPLIER DEVELOPMENT TEAMS', 'Đôi đội phát triển khách hàng/nhà cung cấp'],
    ['CONFORMIST', 'Conformist — lấy theo mô hình khác'],
    ['ANTICORRUPTION LAYER', 'Anticorruption Layer — lớp chống ăn mòn'],
    ['SEPARATE WAYS', 'Separate Ways — chia ngã'],
    ['OPEN HOST SERVICE', 'Open Host Service'],
    ['PUBLISHED LANGUAGE', 'Published Language'],
    ['Unifying an Elephant', 'Thống nhất "con voi"'],
    ['Choosing Your Model Context Strategy', 'Chọn chiến lược bối cảnh mô hình'],
    ['Transformations', 'Các bước chuyển đổi'],
  ] },
  { id: 'ch15', num: 15, part: 4, titleEn: 'Distillation', titleVi: 'Chưng cất mô hình (distillation)', start: { spaced: 'FIFTEEN' }, sections: [
    ['CORE DOMAIN', 'Core Domain — lõi của miền'],
    ['GENERIC SUBDOMAINS', 'Generic Subdomain — miền phụ phổ thông'],
    ['DOMAIN VISION STATEMENT', 'Tuyên ngôn tầm nhìn miền'],
    ['HIGHLIGHTED CORE', 'Làm nổi bật phần Core'],
    ['COHESIVE MECHANISMS', 'Cơ chế gắn kết (cohesive mechanism)'],
    ['SEGREGATED CORE', 'Segregated Core — tách lõi'],
    ['ABSTRACT CORE', 'Abstract Core — lõi trừu tượng'],
    ['Deep Models Distill', 'Mô hình sâu là kết quả của chưng cất'],
    ['Choosing Refactoring Targets', 'Chọn mục tiêu tái cấu trúc'],
  ] },
  { id: 'ch16', num: 16, part: 4, titleEn: 'Large-Scale Structure', titleVi: 'Cấu trúc quy mô lớn', start: { spaced: 'SIXTEEN' }, sections: [
    ['EVOLVING ORDER', 'Trật tự tiến hóa'],
    ['SYSTEM METAPHOR', 'Ẩn dụ hệ thống'],
    ['RESPONSIBILITY LAYERS', 'Các lớp trách nhiệm'],
    ['KNOWLEDGE LEVEL', 'Knowledge Level — cấp tri thức'],
    ['PLUGGABLE COMPONENT FRAMEWORK', 'Khung thành phần cắm được'],
    ['How Restrictive Should a Structure Be?', 'Cấu trúc nên chặt chẽ đến đâu?'],
    ['Minimalism', 'Chủ nghĩa tối giản'],
  ] },
  { id: 'ch17', num: 17, part: 4, titleEn: 'Bringing the Strategy Together', titleVi: 'Ghép chiến lược thành một tổng thể', start: { spaced: 'SEVENTEEN' }, sections: [
    ['Combining Large-Scale Structures and BOUNDED CONTEXTS', 'Kết hợp cấu trúc quy mô lớn với Bounded Context'],
    ['Combining Large-Scale Structures and Distillation', 'Kết hợp cấu trúc quy mô lớn với chưng cất'],
    ['Assessment First', 'Đánh giá trước'],
    ['Who Sets the Strategy?', 'Ai đặt ra chiến lược?'],
    ['Conclusion', 'Kết luận'],
    ['Epilogues', 'Vĩ thanh'],
    ['Looking Forward', 'Hướng về phía trước'],
  ] },
  { id: 'ch18', num: 18, part: 5, titleEn: 'Appendix: Patterns, Glossary & References', titleVi: 'Phụ lục: Patterns, Bảng thuật ngữ & Tài liệu tham khảo', start: { spaced: 'APPENDIX' }, sections: [
    ['The Use of Patterns in This Book', 'Cách sử dụng pattern trong sách này'],
    ['GLOSSARY', 'Bảng thuật ngữ (Glossary)'],
    ['REFERENCES', 'Tài liệu tham khảo (References)'],
  ] },
];

const PARTS = {
  1: { titleEn: 'Part I: Putting the Domain Model to Work', titleVi: 'Phần I: Đưa mô hình miền vào vận hành', marker: 'I Putting the Domain Model to Work' },
  2: { titleEn: 'Part II: The Building Blocks of a Model-Driven Design', titleVi: 'Phần II: Các khối xây dựng của thiết kế hướng mô hình', marker: null },
  3: { titleEn: 'Part III: Refactoring Toward Deeper Insight', titleVi: 'Phần III: Tái cấu trúc hướng tới hiểu biết sâu hơn', marker: 'III' },
  4: { titleEn: 'Part IV: Strategic Design', titleVi: 'Phần IV: Thiết kế chiến lược', marker: 'IV Strategic Design' },
};

function slugify(s) {
  return s.toLowerCase().replace(/['"]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 72);
}

// ---------------- Pass 1: heading events + content blocks ----------------
const events = [];
for (let i = 0; i < lines.length; i++) {
  const m = /^##\s+(.*)$/.exec(lines[i]);
  if (m) events.push({ idx: i, text: m[1].trim(), word: spacedWord(m[1]), consumed: false });
}

const pages = [];
const partBlocks = new Map();
let curChapter = null;
let curPage = null;
let introPage = null;
let partBuffer = null;
let ptr = 0;

function pageTarget() {
  return curPage || partBuffer || introPage;
}
function newPage(chapter, slug, h1, h2) {
  const page = { chapter, slug, h1, h2, blocks: [] };
  pages.push(page);
  return page;
}
function closePartBuffer() {
  if (partBuffer) {
    if (!partBlocks.has(partBuffer.part) && partBuffer.blocks.length) {
      partBlocks.set(partBuffer.part, partBuffer.blocks);
    }
    partBuffer = null;
  }
}

function collectContent(from, to) {
  const target = pageTarget();
  if (!target) return;
  let i = from;
  while (i < to) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed || /^page \d+\s*$/i.test(trimmed) || usedCaptionIdx.has(i)) { i++; continue; }
    if (/^```/.test(trimmed)) {
      const fence = [line];
      i++;
      while (i < to && !/^```/.test(lines[i].trim())) { fence.push(lines[i]); i++; }
      if (i < to) fence.push(lines[i]);
      i++;
      target.blocks.push({ type: 'code', text: fence.join('\n') });
      continue;
    }
    const img = /^!\[[^\]]*\]\((images\/[^)\s]+)\)\s*$/.exec(trimmed);
    if (img) {
      const rec = resolveFigure(i, from, to);
      target.blocks.push({ type: 'image', file: img[1], code: rec.code, captionEn: rec.captionEn });
      i = rec.nextIdx;
      continue;
    }
    const buf = [line];
    i++;
    while (i < to) {
      const l = lines[i];
      const t = l.trim();
      if (!t || /^```/.test(t) || /^!\[[^\]]*\]\(images\//.test(t)) break;
      buf.push(l);
      i++;
    }
    target.blocks.push({ type: 'text', text: buf.join('\n').trim() });
  }
}

// Figure captions in this transcript float around the images (sometimes before, sometimes
// after), so pairing is done by "closest unused caption line within the same content span".
const captionIndex = [];
for (let i = 0; i < lines.length; i++) {
  const m = /^Figure\s+(\d+)\.(\d+)(.*)$/.exec(lines[i].trim());
  if (m) captionIndex.push({ idx: i, code: `${m[1]}.${m[2]}`, rest: m[3].trim() });
}
const usedCaptionIdx = new Set();

function resolveFigure(imgIdx, from, to) {
  let best = null;
  for (const cap of captionIndex) {
    if (cap.idx < from || cap.idx >= to) continue;
    if (usedCaptionIdx.has(cap.idx)) continue;
    const dist = Math.abs(cap.idx - imgIdx);
    if (dist > 14) continue;
    if (!best || dist < Math.abs(best.idx - imgIdx)) best = cap;
  }
  if (!best) return { code: null, captionEn: '', nextIdx: imgIdx + 1 };
  usedCaptionIdx.add(best.idx);
  return { code: best.code, captionEn: best.rest, nextIdx: imgIdx + 1 };
}

function interiorHeading(text) {
  const target = pageTarget();
  if (!target) return;
  const isQuote =
    text.length > 76 ||
    /[.!?;:,]$/.test(text) ||
    /^["'\[\d]/.test(text) ||
    /^Table:/.test(text) ||
    /^Figure\s+\d+\.\d+/.test(text) ||
    /^(This|These|Most|Integration|Map|Use|7\.)/.test(text);
  target.blocks.push(isQuote ? { type: 'quote', text } : { type: 'heading', text });
}

function startChapter(ch) {
  closePartBuffer();
  curChapter = ch;
  ptr = 0;
  curPage = null;
  introPage = newPage(ch, 'chapter-intro', {
    anchor: `${ch.id}-title`,
    en: ch.num === 0 ? ch.titleEn : `Chapter ${ch.num}: ${ch.titleEn}`,
    vi: ch.num === 0 ? ch.titleVi : `Chương ${ch.num}: ${ch.titleVi}`,
  }, null);
}

let stopped = false;
for (let e = 0; e < events.length && !stopped; e++) {
  const ev = events[e];
  collectContent(e === 0 ? 0 : events[e - 1].idx + 1, ev.idx);

  const word = ev.word;
  if (word && STOP_AFTER_CH18.has(word) && curChapter?.id === 'ch18') { stopped = true; break; }

  if (word && CHAPTER_WORDS[word]) {
    const ch = CHAPTERS.find((c) => c.id === CHAPTER_WORDS[word]);
    if (ch.part === 2) {
      // Part II divider lost by OCR: open its buffer right before chapter 4.
      closePartBuffer();
      curChapter = null; curPage = null; introPage = null;
      partBuffer = { part: 2, blocks: [] };
    }
    startChapter(ch);
    if (ch.id !== 'ch18' && events[e + 1]) events[e + 1].consumed = true; // chapter title line
    continue;
  }
  if (word && CH00_SECTIONS[word]) {
    closePartBuffer();
    startChapter(CHAPTERS[0]);
    const s = CH00_SECTIONS[word];
    introPage = null;
    curPage = newPage(CHAPTERS[0], s.slug, null, { en: s.en, vi: s.vi });
    continue;
  }
  if (word && CH18_SECTIONS[word]) {
    const ch = CHAPTERS.find((c) => c.id === 'ch18');
    startChapter(ch);
    const s = CH18_SECTIONS[word];
    introPage = null;
    curPage = newPage(ch, s.slug, null, { en: s.en, vi: s.vi });
    continue;
  }
  if (ev.consumed) continue;

  if (ev.text === PARTS[1].marker || ev.text === PARTS[3].marker || ev.text === PARTS[4].marker) {
    const part = ev.text === PARTS[1].marker ? 1 : ev.text === PARTS[3].marker ? 3 : 4;
    closePartBuffer();
    curChapter = null; curPage = null; introPage = null;
    partBuffer = { part, blocks: [] };
    if (part === 3 && events[e + 1]) events[e + 1].consumed = true; // part title line
    continue;
  }

  // Section boundary inside the current chapter.
  if (curChapter && curChapter.sections.length) {
    const expected = curChapter.sections[ptr];
    if (expected && ev.text === expected[0]) {
      ptr += 1;
      partBuffer = null;
      curPage = newPage(curChapter, slugify(expected[0]), null, { en: expected[0], vi: expected[1] });
      introPage = null;
      continue;
    }
  }
  if (curChapter?.id === 'ch18' && ev.text === 'The Use of Patterns in This Book') {
    curPage = newPage(curChapter, slugify(ev.text), null, { en: ev.text, vi: 'Cách sử dụng pattern trong sách này' });
    introPage = null;
    continue;
  }

  // ch6 start: its numeral heading was lost; its title heading doubles as chapter marker.
  if ((!curChapter || curChapter.id === 'ch05') && ev.text === CHAPTERS.find((c) => c.id === 'ch06').titleEn) {
    startChapter(CHAPTERS.find((c) => c.id === 'ch06'));
    continue;
  }

  interiorHeading(ev.text);
}
closePartBuffer();

// Insert part-intro pages before the first page of each part's first chapter.
for (const partId of [1, 2, 3, 4]) {
  const blocks = partBlocks.get(partId);
  const firstCh = CHAPTERS.find((c) => c.part === partId && c.sections.length);
  if (!firstCh || !blocks || !blocks.length) continue;
  const page = {
    chapter: firstCh,
    slug: `part-${partId}-intro`,
    h1: { anchor: `part-${partId}-intro`, en: PARTS[partId].titleEn, vi: PARTS[partId].titleVi },
    h2: null,
    blocks,
  };
  const firstIdx = pages.findIndex((p) => p.chapter === firstCh);
  pages.splice(firstIdx < 0 ? 0 : firstIdx, 0, page);
}
// Drop chapter-intro pages that ended up empty.
for (let i = pages.length - 1; i >= 0; i--) {
  if (pages[i].slug === 'chapter-intro' && !pages[i].blocks.length) pages.splice(i, 1);
}
// Order pages by book chapter order.
const chOrder = new Map(CHAPTERS.map((c, i) => [c.id, i]));
pages.sort((a, b) => chOrder.get(a.chapter.id) - chOrder.get(b.chapter.id));

// ---------------- Pass 2: images -> figs/chXX ----------------
const usedCodes = new Map();
const figCodeSet = new Set();
let miscSeq = 0;
for (const page of pages) {
  for (const block of page.blocks) {
    if (block.type !== 'image') continue;
    const srcAbs = path.join(srcDir, block.file.replace(/\//g, path.sep));
    if (!fs.existsSync(srcAbs)) { block.missing = true; continue; }
    const ext = path.extname(block.file) || '.png';
    const chId = page.chapter.id;
    if (block.code) {
      const n = (usedCodes.get(block.code) || 0) + 1;
      usedCodes.set(block.code, n);
      const suffix = n === 1 ? '' : `-${String.fromCharCode(96 + n)}`;
      block.figId = `fig-${block.code.replace('.', '-')}${suffix}`;
      block.dataFigs = n === 1 ? block.code : `${block.code}${String.fromCharCode(64 + n)}`;
      figCodeSet.add(block.code);
      figCodeSet.add(block.dataFigs);
      block.dest = `/figs/${chId}/${block.figId}${ext}`;
    } else {
      miscSeq += 1;
      block.figId = null;
      block.dest = `/figs/${chId}/misc-${String(miscSeq).padStart(3, '0')}${ext}`;
    }
    const destAbs = path.join(siteDir, 'public', block.dest.replace(/^\//, ''));
    fs.mkdirSync(path.dirname(destAbs), { recursive: true });
    fs.copyFileSync(srcAbs, destAbs);
  }
}

// ---------------- Pass 3: render markdown pages ----------------
function esc(s) {
  return s
    .replace(/\uFFFD/g, ' -> ')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ')
    .replace(/<(?=[A-Za-z\/!])/g, '&lt;')
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;')
    .replace(/\$/g, '\\$');
}
function wrapFigRefs(s) {
  return s.replace(/\b(Figures?)\s+(\d+\.\d+)/g, (m, figWord, code) =>
    figCodeSet.has(code) ? `<FigRef figs="${code}">${figWord} ${code}</FigRef>` : m
  );
}
function transformText(s) {
  const fixedLinks = s.replace(
    /\]\((?:\.\.\/)+(www\.[^)\s]+)\)/g,
    '](http://$1)'
  );
  const withUrls = fixedLinks.replace(/(^|[\s(\[])(www\.[A-Za-z0-9.-]+(?:\/[^\s)\]]*)?)/g, '$1http://$2');
  return wrapFigRefs(esc(withUrls));
}
function escapeAttr(s) { return s.replace(/"/g, '&quot;'); }
function escapeHtml(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

const rendered = pages.map((page) => {
  const ch = page.chapter;
  const titleEn = page.h2 ? page.h2.en : page.h1 ? page.h1.en : ch.titleEn;
  const titleVi = page.h2 ? page.h2.vi : page.h1 ? page.h1.vi : ch.titleVi;
  const body = [];
  if (page.h1) {
    body.push(`<BiHeading :level="1" anchor="${page.h1.anchor}" en="${escapeAttr(page.h1.en)}" vi="${escapeAttr(page.h1.vi)}" />`);
    body.push('');
  }
  if (page.h2) {
    body.push(`<BiHeading anchor="${slugify(titleEn)}" en="${escapeAttr(titleEn)}" vi="${escapeAttr(titleVi)}" />`);
    body.push('');
  }
  let hs = 0;
  for (const block of page.blocks) {
    if (block.type === 'heading') {
      hs += 1;
      body.push(`<BiHeading anchor="${slugify(titleEn)}-s${hs}" en="${escapeAttr(block.text)}" vi="${escapeAttr(block.text)}" />`);
      body.push('');
    } else if (block.type === 'quote') {
      emitParallel(body, `**${transformText(block.text)}**`);
    } else if (block.type === 'text') {
      emitParallel(body, transformText(block.text));
    } else if (block.type === 'code') {
      body.push('<CodeCaption en="Code" vi="Mã lệnh" />');
      body.push('');
      body.push(block.text);
      body.push('');
    } else if (block.type === 'image' && !block.missing) {
      if (block.code) {
        const capEn = block.captionEn || '';
        body.push(`<figure id="${block.figId}" data-figs="${block.dataFigs}">`);
        body.push(`  <img src="${block.dest}" alt="Fig. ${block.code}" />`);
        body.push(`  <figcaption><strong>Fig. ${block.code}</strong> ${escapeHtml(capEn)}<br><strong>Hình ${block.code}</strong> <em>(chưa dịch)${capEn ? ' ' + escapeHtml(capEn) : ''}</em></figcaption>`);
        body.push('</figure>');
        body.push('');
      } else {
        body.push(`<img class="fig-inline" src="${block.dest}" alt="illustration" />`);
        body.push('');
      }
    }
  }
  return { chapter: ch, slug: page.slug, titleEn, titleVi, body };
});

function emitParallel(body, enText) {
  body.push('<Parallel>');
  body.push('<template #en>');
  body.push('');
  body.push(enText);
  body.push('');
  body.push('</template>');
  body.push('<template #vi>');
  body.push('');
  body.push('<!-- vi-pending -->');
  body.push('');
  body.push('</template>');
  body.push('</Parallel>');
  body.push('');
}

// Frontmatter with prev/next across the whole ordered page list.
const ordered = rendered;
for (let i = 0; i < ordered.length; i++) {
  const p = ordered[i];
  const prev = i === 0 ? { vi: 'Trang chủ', en: 'Home', link: '/' } : pageNav(ordered[i - 1]);
  const next = i === ordered.length - 1 ? { vi: 'Trang chủ', en: 'Home', link: '/' } : pageNav(ordered[i + 1]);
  const q = (s) => s.replace(/\\/g, '\\\\').replace(/"/g, '&quot;');
  const fm = [
    '---',
    `title: "${p.titleEn.replace(/"/g, "'")}"`,
    `description: "${p.titleVi.replace(/"/g, "'")}"`,
    'aside: false',
    `prev:\n  text: "<span class=\\"nav-bi\\"><span class=\\"nav-vi\\">${q(prev.vi)}</span><span class=\\"nav-en\\">${q(prev.en)}</span></span>"\n  link: "${prev.link}"`,
    `next:\n  text: "<span class=\\"nav-bi\\"><span class=\\"nav-vi\\">${q(next.vi)}</span><span class=\\"nav-en\\">${q(next.en)}</span></span>"\n  link: "${next.link}"`,
    '---',
  ];
  p.content = fm.join('\n') + '\n\n' + p.body.join('\n') + '\n';
}
function pageNav(p) {
  return { vi: p.titleVi, en: p.titleEn, link: `/${p.chapter.id}/${p.slug}` };
}

// ---------------- Write pages (skip already-translated ones) ----------------
let written = 0;
let skipped = 0;
for (const ch of CHAPTERS) {
  const dir = path.join(siteDir, ch.id);
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.md')) continue;
    const raw = fs.readFileSync(path.join(dir, f), 'utf8');
    const hasParallel = /<Parallel>/.test(raw);
    const untranslated = !hasParallel || /vi-pending|được cập nhật/.test(raw);
    if (untranslated) fs.rmSync(path.join(dir, f));
  }
}
for (const p of ordered) {
  const file = path.join(siteDir, p.chapter.id, `${p.slug}.md`);
  if (fs.existsSync(file)) { skipped++; continue; }
  fs.writeFileSync(file, p.content, 'utf8');
  written++;
}

// ---------------- data/chapters.json ----------------
const chapterItems = [
  {
    id: 'home', shortVi: 'Trang chủ', shortEn: 'Home',
    labelVi: 'Trang chủ · Lộ trình', labelEn: 'Home · Roadmap',
    titleVi: 'Lộ trình toàn sách', titleEn: 'Book Roadmap',
    prefix: '/', link: '/', ready: true,
  },
];
for (const ch of CHAPTERS) {
  const chPages = ordered.filter((p) => p.chapter === ch);
  if (!chPages.length) continue;
  const first = chPages.find((p) => p.slug.startsWith('part-')) || chPages.find((p) => p.slug === 'chapter-intro') || chPages.find((p) => p.slug === 'foreword') || chPages[0];
  const shortVi = ch.num === 0 ? 'Mở đầu' : ch.num === 18 ? 'Phụ lục' : `Ch ${ch.num}`;
  chapterItems.push({
    id: ch.id,
    shortVi,
    shortEn: shortVi,
    labelVi: `${shortVi} · ${ch.titleVi.split(' (')[0]}`,
    labelEn: `${shortVi} · ${ch.titleEn.split(':')[0]}`,
    titleVi: `Chương ${ch.num}: ${ch.titleVi}`,
    titleEn: `Chapter ${ch.num}: ${ch.titleEn}`,
    prefix: `/${ch.id}/`,
    link: `/${ch.id}/${first.slug}`,
    ready: true,
  });
}
fs.mkdirSync(path.join(siteDir, '.vitepress', 'data'), { recursive: true });
fs.writeFileSync(
  path.join(siteDir, '.vitepress', 'data', 'chapters.json'),
  JSON.stringify(chapterItems, null, 2) + '\n',
  'utf8'
);

// ---------------- config.mts ----------------
const sidebarEntries = [];
for (const ch of CHAPTERS) {
  const chPages = ordered.filter((p) => p.chapter === ch);
  if (!chPages.length) continue;
  const items = chPages.map((p) => ({
    text: `bi(${JSON.stringify(p.titleVi)}, ${JSON.stringify(p.titleEn)})`,
    link: `/${ch.id}/${p.slug}`,
  }));
  const groupVi = ch.num === 0 ? 'Mở đầu sách' : ch.num === 18 ? 'Phụ lục' : `Chương ${ch.num} · ${ch.titleVi.split(' (')[0]}`;
  const groupEn = ch.num === 0 ? 'Front Matter' : ch.num === 18 ? 'Appendix' : `Chapter ${ch.num} · ${ch.titleEn}`;
  sidebarEntries.push({
    prefix: `/${ch.id}/`,
    text: `bi(${JSON.stringify(groupVi)}, ${JSON.stringify(groupEn)})`,
    items,
  });
}
const sidebarMts = sidebarEntries
  .map((g) =>
    `      '${g.prefix}': [\n        {\n          text: ${g.text},\n          items: [\n` +
    g.items.map((it) => `            { text: ${it.text}, link: '${it.link}' },`).join('\n') +
    `\n          ],\n        },\n      ],`
  )
  .join('\n');

const configMts = `import { defineConfig } from 'vitepress';

function bi(vi: string, en: string): string {
  return \`<span class="nav-bi"><span class="nav-vi">\${vi}</span><span class="nav-en">\${en}</span></span>\`;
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
      \`(function(){try{var m=localStorage.getItem('bilingual-book-mode');if(m!=='vi'&&m!=='en'&&m!=='both')m='vi';document.documentElement.dataset.bilingualMode=m;document.documentElement.classList.add('bilingual-mode-'+m);}catch(e){document.documentElement.dataset.bilingualMode='vi';document.documentElement.classList.add('bilingual-mode-vi');}window.__pwaDeferredPrompt=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__pwaDeferredPrompt=e;window.dispatchEvent(new Event('pwa-prompt-ready'));});window.addEventListener('appinstalled',function(){window.__pwaDeferredPrompt=null;window.dispatchEvent(new Event('pwa-app-installed'));});})();\`,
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
${sidebarMts}
    },
  },
});
`;
fs.writeFileSync(path.join(siteDir, '.vitepress', 'config.mts'), configMts, 'utf8');

// ---------------- index.md ----------------
function roadmapRows(partId) {
  const chs = CHAPTERS.filter((c) => c.part === partId && ordered.some((p) => p.chapter === c));
  return chs
    .map((ch) => {
      const link = chapterItems.find((c) => c.id === ch.id).link;
      const vi = ch.num === 0 ? 'Mở đầu: Foreword · Preface · Acknowledgments' : ch.titleVi;
      return `| **${ch.num === 0 ? 'Mở đầu' : ch.num === 18 ? 'Phụ lục' : 'Ch ' + ch.num}** | [${ch.titleEn}](${link}) | ${vi} | 🇬🇧 EN sẵn · ⏳ chờ dịch |`;
    })
    .join('\n');
}
const indexMd = `---
title: "Domain-Driven Design — Sách Song ngữ Anh–Việt"
description: "Tackling Complexity in the Heart of Software — Eric Evans, học song ngữ Anh–Việt"
layout: doc
sidebar: false
aside: false
---

<div class="book-hero">
  <div class="book-hero-cover">
    <img src="/figs/cover.jpg" alt="Domain-Driven Design book cover" />
  </div>
  <div class="book-hero-info">
    <div class="book-hero-badge">4 phần · 17 chương + Phụ lục · Song ngữ Anh–Việt · Offline PWA</div>
    <h1>Domain-Driven Design</h1>
    <p class="book-hero-sub">Tackling Complexity in the Heart of Software — <strong>Eric Evans</strong></p>
    <p class="book-hero-desc">
      Học sách song ngữ trên 1 URL duy nhất với 3 chế độ <strong>VI</strong> (mặc định, 1 cột tiếng Việt), <strong>EN</strong> (nguyên bản tiếng Anh) và <strong>2 cột</strong> (đối chiếu song ngữ) — chuyển chế độ <em>không nhảy trang</em>. Khi đọc 1 cột, bấm nút <code>+ EN</code> / <code>+ VI</code> hoặc <strong>nhấp đúp</strong> vào đoạn bất kỳ để mở đối chiếu ngay bên dưới. Toàn bộ đoạn tiếng Anh đã được tách thành từng khối <code>&lt;Parallel&gt;</code> riêng theo đoạn văn để việc dịch từng đoạn được trực quan.
    </p>
    <div class="book-hero-actions">
      <a class="hero-btn primary" href="/ch00/foreword">Đọc từ phần Mở đầu →</a>
      <a class="hero-btn secondary" href="/ch01/chapter-intro">Vào ngay Chương 1 →</a>
    </div>
  </div>
</div>

<h2 class="part-title">Book Roadmap</h2>
<p class="section-subtitle-vi">Lộ trình toàn bộ cuốn sách</p>

<h3 class="part-title">${PARTS[1].titleEn}</h3>
<p class="section-subtitle-vi">${PARTS[1].titleVi}</p>

| Chương | Tên gốc (EN) | Tên tiếng Việt | Trạng thái |
|---|---|---|---|
${roadmapRows(0)}
${roadmapRows(1)}

<h3 class="part-title">${PARTS[2].titleEn}</h3>
<p class="section-subtitle-vi">${PARTS[2].titleVi}</p>

| Chương | Tên gốc (EN) | Tên tiếng Việt | Trạng thái |
|---|---|---|---|
${roadmapRows(2)}

<h3 class="part-title">${PARTS[3].titleEn}</h3>
<p class="section-subtitle-vi">${PARTS[3].titleVi}</p>

| Chương | Tên gốc (EN) | Tên tiếng Việt | Trạng thái |
|---|---|---|---|
${roadmapRows(3)}

<h3 class="part-title">${PARTS[4].titleEn}</h3>
<p class="section-subtitle-vi">${PARTS[4].titleVi}</p>

| Chương | Tên gốc (EN) | Tên tiếng Việt | Trạng thái |
|---|---|---|---|
${roadmapRows(4)}

<h3 class="part-title">Appendix · Phụ lục</h3>
<p class="section-subtitle-vi">Pattern, Bảng thuật ngữ &amp; Tài liệu tham khảo</p>

| Mục | Tên gốc (EN) | Tên tiếng Việt | Trạng thái |
|---|---|---|---|
${roadmapRows(5)}

<style>
.book-hero {
  display: grid;
  grid-template-columns: 210px minmax(0, 1fr);
  gap: 28px;
  align-items: center;
  padding: 24px;
  margin-bottom: 32px;
  max-width: 100%;
  box-sizing: border-box;
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
}
.book-hero-info { min-width: 0; }
.book-hero-cover img { width: 100%; border-radius: 10px; box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2); }
.book-hero-badge {
  display: inline-block; font-size: 12px; font-weight: 700;
  color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft);
  padding: 3px 10px; border-radius: 999px; margin-bottom: 10px;
}
.book-hero-info h1 { margin: 0 0 8px; font-size: 30px; line-height: 1.2; }
.book-hero-sub { margin: 0 0 12px; font-size: 15px; color: var(--vp-c-text-2); }
.book-hero-desc { margin: 0 0 18px; font-size: 14.5px; line-height: 1.65; }
.book-hero-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.hero-btn {
  display: inline-flex; align-items: center; padding: 9px 16px; border-radius: 9px;
  font-size: 14px; font-weight: 600; text-decoration: none !important;
  transition: all 0.15s ease;
}
.hero-btn.primary { background: var(--vp-c-brand-1); color: #fff !important; }
.hero-btn.primary:hover { background: var(--vp-c-brand-2); }
.hero-btn.secondary {
  background: var(--vp-c-bg); color: var(--vp-c-text-1) !important;
  border: 1px solid var(--vp-c-divider);
}
.hero-btn.secondary:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1) !important; }
@media (max-width: 720px) {
  .book-hero { grid-template-columns: minmax(0, 1fr); gap: 18px; padding: 18px 16px; text-align: center; }
  .book-hero-cover { max-width: 160px; margin: 0 auto; }
  .book-hero-info h1 { font-size: 24px; }
  .book-hero-actions { justify-content: center; }
}
</style>
`;
fs.writeFileSync(path.join(siteDir, 'index.md'), indexMd, 'utf8');

// ---------------- _work/book-map.json ----------------
const bookMap = {
  bookTitleEn: 'Domain-Driven Design: Tackling Complexity in the Heart of Software',
  bookTitleVi: 'Domain-Driven Design: Xử lý sự phức tạp ở cốt lõi phần mềm',
  author: 'Eric Evans',
  parts: [1, 2, 3, 4].map((p) => ({ id: p, titleEn: PARTS[p].titleEn, titleVi: PARTS[p].titleVi })),
  chapters: CHAPTERS.map((ch) => ({
    id: ch.id,
    part: ch.part,
    titleEn: ch.titleEn,
    titleVi: ch.titleVi,
    sections: ordered
      .filter((p) => p.chapter === ch && p.slug !== 'chapter-intro' && !p.slug.startsWith('part-'))
      .map((p) => ({ slug: p.slug, titleEn: p.titleEn, titleVi: p.titleVi })),
  })),
};
fs.mkdirSync(path.join(rootDir, '_work'), { recursive: true });
fs.writeFileSync(path.join(rootDir, '_work', 'book-map.json'), JSON.stringify(bookMap, null, 2) + '\n', 'utf8');

const stats = {
  pages: ordered.length,
  written,
  skippedTranslated: skipped,
  parallels: 0,
  figures: 0,
  codeBlocks: 0,
};
for (const page of pages) {
  for (const b of page.blocks) {
    if (b.type === 'image' && !b.missing && b.code) stats.figures++;
    if (b.type === 'code') stats.codeBlocks++;
    if (b.type === 'text' || b.type === 'quote') stats.parallels++;
  }
}
console.log(
  `[build-book] pages=${stats.pages} (written=${written}, kept-translated=${skipped}), parallel-slots=${stats.parallels}, figures=${stats.figures}, code-blocks=${stats.codeBlocks}, misc-images=${miscSeq}`
);
