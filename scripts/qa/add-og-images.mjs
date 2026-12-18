// One-off codemod: give every static page an `images: ogImage(title, route)` in openGraph/twitter.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
const files = execSync('git ls-files "app/**/page.tsx"').toString().trim().split('\n');
const LIT = String.raw`(?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\`[^\`]*\`|[A-Za-z_$][\w$.]*)`;
const routeOf = f => '/' + f.replace(/^app\//, '').replace(/\/?page\.tsx$/, '').split('/').filter(p => !/^\(.*\)$/.test(p)).join('/');
const stats = { og: 0, tw: 0, added: 0, skipGen: 0, skipNoMeta: 0, fail: [] };
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8');
  if (/generateMetadata/.test(s)) { stats.skipGen++; continue; }
  const m = s.match(/export const metadata(?::\s*Metadata)?\s*=\s*\{/);
  if (!m) { stats.skipNoMeta++; continue; }
  if (s.includes('ogImage(')) continue;
  const route = routeOf(f);
  const metaStart = m.index + m[0].length;
  const block = (key) => { const i = s.indexOf(key + ': {', metaStart); return i; };
  const titleIn = (from) => { const r = new RegExp(String.raw`\btitle:\s*(` + LIT + ')'); const mm = s.slice(from, from + 1500).match(r); return mm ? mm[1] : null; };
  let changed = false;
  for (const key of ['openGraph', 'twitter']) {
    const i = block(key);
    if (i < 0) continue;
    const open = i + (key + ': {').length;
    // only if this block has no images already (look until its first closing at same depth – approximate 1200 chars)
    let depth = 1, j = open; for (; j < s.length && depth; j++) { if (s[j] === '{') depth++; else if (s[j] === '}') depth--; }
    const inner = s.slice(open, j);
    if (/\bimages\s*:/.test(inner)) continue;
    let t = titleIn(open); if (!t || s.indexOf(t, open) > j) t = null;
    if (!t) { // fall back to the page title
      const tm = s.slice(metaStart).match(new RegExp(String.raw`\btitle:\s*(?:\{\s*absolute:\s*)?(` + LIT + ')'));
      t = tm ? tm[1] : null;
    }
    if (!t) { stats.fail.push(f + ' ' + key); continue; }
    s = s.slice(0, open) + `\n    images: ogImage(${t}, '${route}'),` + s.slice(open);
    stats[key === 'openGraph' ? 'og' : 'tw']++; changed = true;
  }
  if (block('openGraph') < 0) {
    const tm = s.slice(metaStart).match(new RegExp(String.raw`\btitle:\s*(?:\{\s*absolute:\s*)?(` + LIT + ')'));
    const dm = s.slice(metaStart).match(new RegExp(String.raw`\bdescription:\s*(` + LIT + ')'));
    if (tm) {
      const add = `\n  openGraph: {\n    title: ${tm[1]},${dm ? `\n    description: ${dm[1]},` : ''}\n    url: '${route}',\n    siteName: 'Syntecho',\n    type: 'website',\n    images: ogImage(${tm[1]}, '${route}'),\n  },`;
      s = s.slice(0, metaStart) + add + s.slice(metaStart);
      stats.added++; changed = true;
    } else stats.fail.push(f + ' no title');
  }
  if (changed) {
    // import after the last top-level import
    const imports = [...s.matchAll(/^import[^\n]*(?:\n(?!import|export|const|function|\/\/|\n)[^\n]*)*from\s+['"][^'"]+['"];?\s*$/gm)];
    const last = imports.length ? imports[imports.length - 1] : null;
    const at = last ? last.index + last[0].length : (s.startsWith("'use") ? s.indexOf('\n') + 1 : 0);
    s = s.slice(0, at) + (last ? '\n' : '') + "import { ogImage } from '@/lib/og'" + (last ? '' : '\n') + s.slice(at);
    fs.writeFileSync(f, s);
  }
}
console.log(stats);
