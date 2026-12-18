/**
 * Whole-site check: walks every URL in /sitemap.xml (plus extras) in ONE
 * headless Chrome, at each width, and writes a report.
 *
 *   node scripts/crawl.mjs [base=http://localhost:3211] [--widths=390,1440] [--only=substr] [--wait=4500]
 *
 * Per page: HTTP status, horizontal overflow, headings over 3 lines (text
 * lines only), console errors / exceptions, and old-style leftovers visible
 * on screen (bold headings, uppercase tracked labels, gradient text).
 * Report: scripts/.cache/crawl-report.json + a short summary on stdout.
 */
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import net from 'node:net'
import os from 'node:os'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const args = process.argv.slice(2)
const base = (args.find((a) => !a.startsWith('--')) || 'http://localhost:3211').replace(/\/$/, '')
const flag = (n, d) => (args.find((a) => a.startsWith(`--${n}=`)) || '').split('=').slice(1).join('=') || d
const widths = flag('widths', '390,1440').split(',').map(Number)
const only = flag('only', '')
const wait = Number(flag('wait', 4500))

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text()
let urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
urls.push('/this-page-does-not-exist', '/privacy-policy', '/terms-of-service', '/sitemap-page')
urls = [...new Set(urls)].filter((u) => !only || u.includes(only)).sort()
console.log(`${urls.length} urls × ${widths.length} widths`)

const port = await new Promise((res, rej) => {
  const s = net.createServer()
  s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => res(port)) })
  s.on('error', rej)
})
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'crawl-'))
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
  '--disable-extensions', `--remote-debugging-port=${port}`, '--remote-allow-origins=*', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' })

let ws
for (let i = 0; i < 60 && !ws; i++) {
  try {
    const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page')
    if (page) {
      ws = new WebSocket(page.webSocketDebuggerUrl)
      await new Promise((r, j) => { ws.addEventListener('open', r, { once: true }); ws.addEventListener('error', j, { once: true }) })
    }
  } catch { ws = undefined }
  if (!ws) await sleep(250)
}

let id = 0
const pending = new Map()
let errors = []
let status = 0
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data)
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params?.exceptionDetails?.exception?.description?.split('\n')[0] || 'exception')
  else if (m.method === 'Runtime.consoleAPICalled' && m.params?.type === 'error') errors.push((m.params.args || []).map((a) => a.value ?? a.description).join(' ').split('\n')[0])
  else if (m.method === 'Network.responseReceived' && m.params?.type === 'Document') status = m.params.response.status
  else if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result) }
})
const send = (method, params = {}, timeout = 60000) => new Promise((res, rej) => {
  const mid = ++id
  const t = setTimeout(() => { pending.delete(mid); rej(new Error(`${method} timeout`)) }, timeout)
  pending.set(mid, { res: (r) => { clearTimeout(t); res(r) }, rej: (e) => { clearTimeout(t); rej(e) } })
  ws.send(JSON.stringify({ id: mid, method, params }))
})
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true }))?.result?.value

await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable')

const PROBE = `(() => {
  const vis = (el) => el.offsetParent !== null || getComputedStyle(el).position === 'fixed'
  const lines = (h) => { const t = new Set(); const w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); const r = document.createRange()
    for (let n = w.nextNode(); n; n = w.nextNode()) { if (!n.textContent.trim()) continue; r.selectNodeContents(n)
      for (const x of r.getClientRects()) if (x.width > 1) t.add(Math.round(x.top / 4)) } return t.size }
  const heads = [...document.querySelectorAll('h1,h2,h3')].filter((h) => vis(h) && h.textContent.trim() && !h.closest('header,nav'))
  const tall = heads.map((h) => ({ t: h.tagName, l: lines(h), s: h.textContent.trim().slice(0, 60) })).filter((x) => x.l > 3)
  const bold = heads.filter((h) => +getComputedStyle(h).fontWeight >= 700).map((h) => h.textContent.trim().slice(0, 50))
  const caps = [...document.querySelectorAll('main *, section *')].filter((e) => e.children.length === 0 && vis(e) && getComputedStyle(e).textTransform === 'uppercase' && e.textContent.trim().length > 2).length
  const gradText = [...document.querySelectorAll('*')].filter((e) => getComputedStyle(e).webkitTextFillColor === 'rgba(0, 0, 0, 0)' && e.textContent.trim()).length
  const de = document.documentElement
  return { overflow: Math.max(de.scrollWidth, document.body.scrollWidth) - de.clientWidth, tall, bold: bold.slice(0, 5), caps, gradText,
    h1: document.querySelectorAll('h1').length, title: document.title.slice(0, 80) }
})()`

const report = []
const t0 = Date.now()
for (const w of widths) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: w < 600 ? 844 : 900, deviceScaleFactor: 1, mobile: w < 600 })
  for (const [i, u] of urls.entries()) {
    errors = []; status = 0
    try {
      await send('Page.navigate', { url: base + u })
      await sleep(wait)
      // scroll through once so scroll-triggered content renders, then measure at the top
      await evaluate(`(async()=>{for(let y=0;y<document.body.scrollHeight;y+=900){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0)})()`)
      await sleep(400)
      const r = await evaluate(PROBE)
      report.push({ url: u, width: w, status, errors: [...new Set(errors)].slice(0, 5), ...r })
    } catch (e) {
      report.push({ url: u, width: w, status, fail: e.message })
    }
    if ((i + 1) % 25 === 0) {
      fs.writeFileSync('scripts/.cache/crawl-report.json', JSON.stringify(report, null, 1))
      console.log(`  ${w}px ${i + 1}/${urls.length}  (${Math.round((Date.now() - t0) / 60000)} min)`)
    }
  }
}
fs.writeFileSync('scripts/.cache/crawl-report.json', JSON.stringify(report, null, 1))
chrome.kill()

const bad = (k, f) => report.filter(f).map((r) => `${r.width} ${r.url}${k ? ' ' + k(r) : ''}`)
const sections = {
  'HTTP not 200 (404 page excluded)': bad((r) => r.status, (r) => r.status !== 200 && r.url !== '/this-page-does-not-exist'),
  'horizontal overflow': bad((r) => `+${r.overflow}px`, (r) => r.overflow > 1),
  'headings over 3 lines': bad((r) => r.tall.map((t) => `${t.t}:${t.l} "${t.s}"`).join(' | '), (r) => r.tall?.length),
  'console errors': bad((r) => r.errors.join(' | ').slice(0, 160), (r) => r.errors?.length),
  'bold headings (old style)': bad((r) => r.bold.join(' | '), (r) => r.bold?.length),
  'uppercase labels (old style)': bad((r) => r.caps, (r) => r.caps > 0),
  'gradient text (old style)': bad((r) => r.gradText, (r) => r.gradText > 0),
  'no h1 / several h1': bad((r) => r.h1, (r) => r.h1 !== undefined && r.h1 !== 1),
}
for (const [k, v] of Object.entries(sections)) {
  console.log(`\n${k}: ${v.length}`)
  v.slice(0, 40).forEach((l) => console.log('  ' + l))
}
process.exit(0)
