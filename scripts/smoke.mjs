import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'

await mkdir('qa-screenshots', { recursive: true })

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  headless: true,
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--enable-webgl',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
  ],
})

const base = process.env.BASE_URL || 'http://127.0.0.1:4173'

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))

  await page.goto(base)
  await page.getByRole('heading', { name: /Ideas into useful tech/ }).waitFor()
  await page.waitForTimeout(2200)
  await page.screenshot({ path: 'qa-screenshots/hero-desktop.png' })

  await page.locator('#work').scrollIntoViewIfNeeded()
  await page.waitForTimeout(1100)
  await page.screenshot({ path: 'qa-screenshots/work-desktop.png' })
  assert.equal(await page.locator('.project-card').count(), 6)

  await page.locator('.project-card img').evaluateAll((imgs) => imgs.forEach((i) => (i.loading = 'eager')))
  await page.waitForFunction(() =>
    [...document.querySelectorAll('.project-card img')].every((i) => i.complete && i.naturalWidth > 0)
  )

  await page.getByRole('button', { name: 'Commercial & in development' }).click()
  assert.equal(await page.locator('.project-card').count(), 2)
  await page.getByRole('button', { name: 'Interactive demos' }).click()
  assert.equal(await page.locator('.project-card').count(), 4)
  await page.getByRole('button', { name: 'All projects' }).click()
  assert.equal(await page.locator('.project-card').count(), 6)

  await page.getByRole('button', { name: 'View VonTrade project details' }).click()
  await page.getByRole('dialog').waitFor()
  assert.equal(
    await page.getByRole('link', { name: 'Open live project' }).getAttribute('href'),
    'https://vontrades.tymawan02.workers.dev/'
  )
  await page.keyboard.press('Escape')
  await page.getByRole('dialog').waitFor({ state: 'hidden' })

  // Tabbed services check (Software & Digital + PC & Hardware)
  await page.locator('#services').scrollIntoViewIfNeeded()
  await page.waitForTimeout(900)
  assert.equal(await page.locator('.service-item').count(), 8)
  await page.getByRole('tab', { name: /Software & digital/i }).click()
  assert.equal(await page.locator('.service-item').count(), 5)
  await page.getByRole('tab', { name: /PC & hardware/i }).click()
  await page.waitForTimeout(600)
  assert.equal(await page.locator('.service-item').count(), 3)
  await page.screenshot({ path: 'qa-screenshots/services-hardware-desktop.png' })

  await page.getByRole('button', { name: /PC cleaning & maintenance/i }).click()
  assert.equal(
    await page.getByRole('button', { name: /PC cleaning & maintenance/i }).getAttribute('aria-expanded'),
    'true'
  )

  // Request this service pre-fills inquiry dropdown
  await page.locator('.service-item.expanded .service-cta').click()
  await page.waitForTimeout(500)
  assert.equal(await page.locator('.inquiry select').inputValue(), 'PC cleaning & maintenance')

  await page.locator('#about').scrollIntoViewIfNeeded()
  await page.locator('.portrait').waitFor()
  await page.waitForTimeout(900)
  assert.ok(await page.locator('.portrait').evaluate((i) => i.complete && i.naturalWidth > 0))
  await page.screenshot({ path: 'qa-screenshots/about-desktop.png' })

  console.log('Checking inquiry')
  await page.locator('.inquiry h3').scrollIntoViewIfNeeded()
  await page.locator('.inquiry input').nth(0).fill('Example')
  await page.locator('.inquiry input').nth(1).fill('example@example.com')
  await page.locator('.inquiry textarea').fill('Need a custom gaming PC build and thermal setup.')
  await page.locator('.inquiry select').selectOption('Custom PC building')
  assert.equal(await page.locator('.inquiry input').nth(0).inputValue(), 'Example')
  await page.evaluate(() => {
    window.open = (url) => {
      window.__inquiry = url
      return null
    }
  })
  await page.getByRole('button', { name: 'Copy email address' }).waitFor()
  await page.getByRole('button', { name: 'Copy phone number' }).waitFor()
  await page.getByRole('button', { name: 'Continue in WhatsApp' }).click()
  assert.match(await page.evaluate(() => window.__inquiry), /^https:\/\/wa\.me\/233256290435/)
  await page.waitForTimeout(700)
  await page.screenshot({ path: 'qa-screenshots/contact-desktop.png' })

  for (const width of [1440, 1280, 820, 390]) {
    await page.setViewportSize({ width, height: 900 })
    await page.reload()
    await page.locator('h1').waitFor()
    await page.waitForTimeout(1000)
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
      'page overflow ' + width
    )
    await page.locator('#work').scrollIntoViewIfNeeded()
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
      'work overflow ' + width
    )
    await page.locator('#services').scrollIntoViewIfNeeded()
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
      'services overflow ' + width
    )
  }

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.waitForTimeout(850)
  await page.screenshot({ path: 'qa-screenshots/mobile.png' })
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.locator('.nav-links').getByRole('link', { name: 'Services', exact: true }).click()
  assert.equal(await page.getByRole('button', { name: 'Open menu' }).getAttribute('aria-expanded'), 'false')

  const reduced = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
  await reduced.goto(base)
  await reduced.locator('h1').waitFor()
  assert.equal(await reduced.locator('.webgl canvas').count(), 0)
  assert.equal(await reduced.locator('.project-card').count(), 6)
  assert.equal(await reduced.locator('.service-item').count(), 8)
  await reduced.close()

  assert.deepEqual(errors, [])
  console.log(
    'Passed: 6 works, 8 tabbed services (5 software + 3 PC/hardware), service prefill, filters, project dialog, portrait, inquiry inputs, mobile nav, 4 viewport overflow checks, reduced motion, no uncaught page errors.'
  )
} finally {
  await browser.close()
}
