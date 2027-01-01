// Fill VI translations into a generated page.
// Usage: node _tools/fill-pending.mjs <md-file> <json-file>
// JSON schema:
// {
//   "vi": ["translation for pending slot #1", ...],        // file order, required
//   "headings": { "<anchor>": "<VI heading>" },             // BiHeading vi fixes
//   "captions": { "9.1": "<VI caption text>" },            // figure caption fixes
//   "replace": [ { "old": "...", "new": "..." } ]           // raw exact swaps
// }
import { readFileSync, writeFileSync } from 'node:fs';

const [, , mdPath, jsonPath] = process.argv;
if (!mdPath || !jsonPath) {
  console.error('Usage: node _tools/fill-pending.mjs <md-file> <json-file>');
  process.exit(1);
}
const plan = JSON.parse(readFileSync(jsonPath, 'utf8'));
let md = readFileSync(mdPath, 'utf8');

const marker = /<!-- vi-pending -->/;
let idx = 0;
md = md.replace(new RegExp(marker.source, 'g'), () => {
  if (idx >= plan.vi.length) {
    throw new Error(`More pending slots than translations (${idx + 1}) in ${mdPath}`);
  }
  return plan.vi[idx++];
});
if (idx !== plan.vi.length) {
  throw new Error(`Translation count mismatch: used ${idx}, provided ${plan.vi.length} in ${mdPath}`);
}

for (const [anchor, vi] of Object.entries(plan.headings ?? {})) {
  const re = new RegExp(`(<BiHeading[^>]*anchor="${anchor}"[^>]*vi=")[^"]*(")`);
  if (!re.test(md)) throw new Error(`Heading anchor not found: ${anchor}`);
  md = md.replace(re, `$1${vi}$2`);
}

for (const [code, vi] of Object.entries(plan.captions ?? {})) {
  const re = new RegExp(
    `(<strong>Hình ${code.replace('.', '\\.')}<\\/strong>)\\s*(?:<em>\\(chưa dịch[^<]*<\\/em>)?`,
  );
  if (!re.test(md)) throw new Error(`Caption not found for Fig ${code}`);
  md = md.replace(re, `$1 ${vi}`);
}

for (const entry of plan.replace ?? []) {
  if (entry.re) {
    const re = new RegExp(entry.re, 's');
    if (!re.test(md)) throw new Error(`Regex replacement source not found: ${entry.re}`);
    md = md.replace(re, entry.new);
    continue;
  }
  const { old: o, new: n } = entry;
  if (!md.includes(o)) throw new Error(`Raw replacement source not found: ${o.slice(0, 80)}`);
  md = md.replace(o, n);
}

if (/<!-- vi-pending -->|chưa dịch/.test(md)) {
  throw new Error(`Leftover pending/untranslated markers in ${mdPath}`);
}
writeFileSync(mdPath, md);
console.log(`OK ${mdPath}: filled ${idx} slots`);
