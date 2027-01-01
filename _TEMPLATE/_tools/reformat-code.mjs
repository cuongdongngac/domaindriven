// Reformat single-line Java-like fenced code blocks into readable multi-line code.
// Usage: node _tools/reformat-code.mjs [site-dir]
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const siteDir = process.argv[2] ?? 'site';
const chDirs = readdirSync(siteDir).filter((d) => /^ch\d\d$/.test(d));

const looksLikeCode = (body) => {
  const b = body.replace(/&#123;/g, '{').replace(/&#125;/g, '}');
  if (/\w\s*:=/.test(b)) return false;
  return /\b(public|private|class|interface)\b/.test(b) || /[;{}]/.test(b);
};

const CODE_TOKEN =
  /\b(?:public|private|protected|class|interface|return|String|Set|Map|Iterator|ResultSet|boolean|void|double|assert\w*|new)\b|\b[A-Za-z_]\w*\s+[A-Za-z_]\w*\s*=\s*new\b|\b[A-Za-z_]\w*\.[A-Za-z_]\w*\s*\(/;

function rescueCommentedCode(seg) {
  // A squashed transcript line sometimes puts real code after a trailing "//" comment.
  if (!seg.startsWith('//')) return [seg];
  if (!/[;{}]/.test(seg)) return [seg];
  const m = seg.slice(2).match(CODE_TOKEN);
  if (!m || m.index === undefined) return [seg];
  const cut = 2 + m.index;
  const comment = seg.slice(0, cut).trimEnd();
  const code = seg.slice(cut).trim();
  if (!code || !/[;{}]/.test(code)) return [seg];
  return [comment, ...splitSegments(code)];
}

function splitSegments(src) {
  const segs = [];
  let cur = '';
  let inStr = false;
  let inLineComment = false;
  let inBlockComment = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    const n = src[i + 1];
    if (inLineComment) {
      cur += c;
      if (c === '\n') inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      cur += c;
      if (c === '*' && n === '/') {
        cur += n;
        i++;
        inBlockComment = false;
      }
      continue;
    }
    if (inStr) {
      cur += c;
      if (c === '\\') {
        cur += n ?? '';
        i++;
      } else if (c === '"') inStr = false;
      continue;
    }
    if (c === '/' && n === '/') {
      inLineComment = true;
      cur += c;
      continue;
    }
    if (c === '/' && n === '*') {
      inBlockComment = true;
      cur += c;
      continue;
    }
    if (c === '"') {
      inStr = true;
      cur += c;
      continue;
    }
    if (c === '{' || c === ';') {
      cur += c;
      segs.push(cur);
      cur = '';
      continue;
    }
    if (c === '}') {
      if (cur.trim()) segs.push(cur);
      cur = '}';
      // absorb runs of closing braces one per line
      segs.push(cur);
      cur = '';
      continue;
    }
    cur += c;
  }
  if (cur.trim()) segs.push(cur);
  return segs.map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

function expand(segs) {
  const out = [];
  for (const seg of segs) {
    const rescued = rescueCommentedCode(seg);
    if (rescued.length === 1) {
      out.push(rescued[0]);
      continue;
    }
    out.push(rescued[0]);
    out.push(...expand(rescued.slice(1)));
  }
  return out;
}

function format(src) {
  const segs = expand(splitSegments(src))
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const out = [];
  let depth = 0;
  segs.forEach((seg, idx) => {
    let line = seg;
    if (line.startsWith('}')) depth = Math.max(0, depth - 1);
    out.push(('    '.repeat(depth) + line).trimEnd());
    depth += (line.match(/\{/g) || []).length - (line.match(/\}/g) || []).length;
    if (depth < 0) depth = 0;
    const next = segs[idx + 1];
    if (next === undefined) return;
    const blankAfter =
      line.endsWith('}') &&
      depth <= 1 &&
      !next.startsWith('}');
    if (blankAfter) out.push('');
  });
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function deGlueProse(src) {
  return src
    .replace(/\}\s*(Client code now looks like this:)/g, '}\n\n$1\n')
    .replace(/\}\s*(Here is sample client code[^;]*)/g, '}\n\n$1\n')
    .replace(/(\S)\s+(\. \. \. )/g, '$1\n$2');
}

let changedFiles = 0;
let changedBlocks = 0;
for (const dir of chDirs) {
  for (const file of readdirSync(join(siteDir, dir))) {
    if (!file.endsWith('.md')) continue;
    const p = join(siteDir, dir, file);
    let md = readFileSync(p, 'utf8');
    let blocks = 0;
    md = md.replace(/```[^\n]*\n([\s\S]*?)```/g, (m, body) => {
      if (!looksLikeCode(body)) return m;
      const trimmed = body.trim();
      const lines = trimmed.split('\n');
      const longest = Math.max(...lines.map((l) => l.length));
      if (lines.length > 2 && longest < 140) return m;
      const prepared = deGlueProse(
        trimmed.replace(/&#123;/g, '{').replace(/&#125;/g, '}'),
      );
      const formatted = format(prepared);
      if (formatted === trimmed) return m;
      blocks++;
      return m.replace(body, `${formatted}\n`);
    });
    if (blocks) {
      writeFileSync(p, md);
      changedFiles++;
      changedBlocks += blocks;
      console.log(`${dir}/${file}: ${blocks} code block(s) reformatted`);
    }
  }
}
console.log(`Total: ${changedBlocks} block(s) in ${changedFiles} file(s)`);
