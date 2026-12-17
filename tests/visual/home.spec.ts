import { test, expect, type Page, type TestInfo } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'

/* ── Homepage: layout on every device + a performance probe ───────────────────
   Layout: walks the page section by section, saves a viewport screenshot of
   each to tests/visual/__shots__/<device>/ (review them side by side), and
   fails on horizontal overflow, page errors or console errors.

   Performance: scrolls the whole page the way a person does and records
   frame times, long tasks, JS heap and the number of live canvases, into
   tests/visual/__shots__/perf.json. WebGL animates constantly, so pixel
   diffs would be noise — these are review shots plus hard assertions. */

const SHOTS = path.join(__dirname, '__shots__')

// anchors in page order; the hero is the top of the page
const SECTIONS: [string, string][] = [
  ['hero', 'body'],
  ['proof', '[aria-labelledby="proof-h"]'],
  ['problem', '[aria-labelledby="hx-problem-title"]'],
  ['solution', '[aria-labelledby="sol-h"]'],
  ['network', '#connect'],
  ['services', '#services'],
  ['work', '#work'],
  ['industries', '#industries'],
  ['process', '#process'],
  ['faq', '#faq'],
  ['closing', '[aria-labelledby="closing-title"]'],
]

/** Wait for the preloader to lift (it unlocks scrolling when done). */
async function ready(page: Page) {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await page.waitForFunction(
    () => document.documentElement.style.overflow === '' && !document.querySelector('.hx-pre-line'),
    null,
    { timeout: 60_000 }
  )
  await page.waitForTimeout(600)
}

async function throttle(page: Page, info: TestInfo) {
  const rate = (info.project.metadata as { cpuThrottle?: number } | undefined)?.cpuThrottle
  if (!rate || info.project.use.browserName !== 'chromium') return
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setCPUThrottlingRate', { rate })
}

function collectErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  page.on('console', (m) => {
    if (m.type() !== 'error') return
    const t = m.text()
    // analytics/call-tracking are not configured in local dev
    if (/googletagmanager|tctm\.co|status of 404/i.test(t)) return
    errors.push(`console: ${t}`)
  })
  return errors
}

test('layout holds on this device', async ({ page }, info) => {
  const errors = collectErrors(page)
  await throttle(page, info)
  await ready(page)

  const dir = path.join(SHOTS, info.project.name)
  fs.mkdirSync(dir, { recursive: true })

  for (const [i, [name, selector]] of SECTIONS.entries()) {
    if (name === 'hero') await page.evaluate(() => window.scrollTo(0, 0))
    else {
      const el = page.locator(selector).first()
      await expect(el, `${name} is in the page`).toBeAttached()
      const top = await el.evaluate((n) => n.getBoundingClientRect().top + window.scrollY)
      await page.evaluate((y) => window.scrollTo(0, y), top)
    }
    // let reveal animations, lazy GL mounts and pins settle
    await page.waitForTimeout(1400)

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect.soft(overflow, `${name}: no horizontal scroll (overflow ${overflow}px)`).toBeLessThanOrEqual(1)

    await page.screenshot({ path: path.join(dir, `${String(i + 1).padStart(2, '0')}-${name}.png`) })
  }

  expect(errors, errors.join('\n')).toEqual([])
})

test('scrolls smoothly on this device', async ({ page }, info) => {
  await throttle(page, info)
  await ready(page)

  // record frame times + long tasks while scrolling the full page in steps
  await page.evaluate(() => {
    const w = window as unknown as { __frames: number[]; __long: number }
    w.__frames = []
    w.__long = 0
    let last = performance.now()
    const loop = (t: number) => {
      w.__frames.push(t - last)
      last = t
      requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
    try {
      new PerformanceObserver((l) => (w.__long += l.getEntries().length)).observe({ type: 'longtask', buffered: false })
    } catch {}
  })

  const height = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight)
  const steps = 60
  const isTouch = !!info.project.use.hasTouch
  for (let s = 1; s <= steps; s++) {
    if (isTouch) await page.evaluate((dy) => window.scrollBy(0, dy), height / steps)
    else await page.mouse.wheel(0, height / steps)
    await page.waitForTimeout(120)
  }
  await page.waitForTimeout(800)

  const m = await page.evaluate(() => {
    const w = window as unknown as { __frames: number[]; __long: number }
    const f = w.__frames.slice(5).sort((a, b) => a - b)
    const avg = f.reduce((a, b) => a + b, 0) / Math.max(1, f.length)
    const mem = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory
    return {
      fps: Math.round(1000 / avg),
      p95FrameMs: Math.round(f[Math.floor(f.length * 0.95)] ?? 0),
      longTasks: w.__long,
      heapMB: mem ? Math.round(mem.usedJSHeapSize / 1048576) : null,
      // drawing canvases only: React "slot" canvases are hidden and never get a context
      canvases: [...document.querySelectorAll('canvas')].filter((c) => getComputedStyle(c).visibility !== 'hidden').length,
    }
  })

  const file = path.join(SHOTS, 'perf.json')
  fs.mkdirSync(SHOTS, { recursive: true })
  const all = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {}
  all[info.project.name] = { ...m, at: new Date().toISOString() }
  fs.writeFileSync(file, JSON.stringify(all, null, 2))
  info.annotations.push({ type: 'perf', description: JSON.stringify(m) })

  // headless browsers render WebGL in software, so frame rates here are a
  // floor, not what a real GPU gets; the canvas cap is the hard guarantee
  expect.soft(m.canvases, 'live canvases stay bounded (lazy GL mounting)').toBeLessThanOrEqual(6)
})

test('project brief modal: opens, validates every step, closes', async ({ page }, info) => {
  const errors = collectErrors(page)
  await ready(page)

  // the first visible "start a project" button on this layout
  const trigger = page.locator('.hx a.hx-btn[href="/contact"]:visible').first()
  await trigger.click()
  const dialog = page.getByRole('dialog', { name: 'What should we build?' })
  await expect(dialog).toBeVisible()

  // step 1 — needs at least one chip
  await dialog.getByRole('button', { name: /Continue/ }).click()
  await expect(dialog.getByRole('alert')).toContainText('Pick at least one')
  await dialog.getByRole('checkbox', { name: 'AI automation' }).click()
  await expect(dialog.getByRole('checkbox', { name: 'AI automation' })).toHaveAttribute('aria-checked', 'true')
  await dialog.getByRole('button', { name: /Continue/ }).click()

  // step 2 — needs a timeline
  const step2 = page.getByRole('dialog', { name: 'When, and how big?' })
  await expect(step2).toBeVisible()
  await step2.getByRole('button', { name: /Continue/ }).click()
  await expect(step2.getByRole('alert')).toContainText('timeline')
  await step2.getByRole('radio', { name: '1–3 months' }).click()
  await step2.getByRole('button', { name: /Continue/ }).click()

  // step 3 — empty contact fields are rejected client-side (nothing is sent)
  const step3 = page.getByRole('dialog', { name: 'Where do we reach you?' })
  await expect(step3).toBeVisible()
  await step3.getByRole('button', { name: /Send brief/ }).click()
  await expect(step3.locator('.hx-field-err')).toHaveCount(3)
  await step3.getByLabel('Work email').fill('not-an-email')
  await step3.getByLabel('Phone').fill('555')
  await page.waitForTimeout(400)

  fs.mkdirSync(path.join(SHOTS, info.project.name), { recursive: true })
  await page.screenshot({ path: path.join(SHOTS, info.project.name, '99-modal.png') })

  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0, { timeout: 5_000 })
  // scroll lock released
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('')
  expect(errors, errors.join('\n')).toEqual([])
})

test('closing block has no form of its own and opens the brief dialog', async ({ page }) => {
  await ready(page)
  const closing = page.locator('[aria-labelledby="closing-title"]')
  await closing.scrollIntoViewIfNeeded()
  await expect(closing.locator('form, input, textarea')).toHaveCount(0)
  await closing.getByRole('link', { name: /Get the free assessment/ }).click()
  await expect(page.getByRole('dialog', { name: 'What should we build?' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0, { timeout: 5_000 })
})
