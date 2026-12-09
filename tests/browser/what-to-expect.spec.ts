import { test, expect } from '@playwright/test'
import { dayRoadmaps } from '../../src/dayRoadmap'

const title = 'What to Expect on Your Path to Rise'

const labels = ['🟢 The Good — Small shifts you might notice', '🟠 The Bad — When the plan meets real life', '🔴 The Ugly — When something hits closer to home', '🧭 How the Four Weeks Unfold']

for (const width of [320, 390, 1280]) {
  test(`all four sections open downward and collapse at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('./#what-to-expect')
    const rows = page.locator('.expect-section')
    await expect(rows).toHaveCount(4)
    await expect(rows.locator('summary')).toHaveText(labels)
    for (let i = 0; i < 4; i++) {
      const row = rows.nth(i), summary = row.locator('summary'), panel = row.locator('.expect-content')
      await expect(row).not.toHaveAttribute('open', '')
      await summary.click()
      await expect(panel).toBeVisible()
      await expect.poll(async () => summary.evaluate(el => el.getBoundingClientRect().top >= -1)).toBe(true)
      const geometry = await row.evaluate(el => {
        const s = el.querySelector('summary')!.getBoundingClientRect()
        const p = el.querySelector('.expect-content')!.getBoundingClientRect()
        const next = el.nextElementSibling!.getBoundingClientRect()
        return { height: s.height, gap: p.top - s.bottom, after: next.top - p.bottom, left: p.left, right: p.right }
      })
      expect(geometry.height).toBeGreaterThanOrEqual(44)
      expect(geometry.gap).toBeGreaterThanOrEqual(-1)
      expect(geometry.after).toBeGreaterThanOrEqual(-1)
      expect(geometry.left).toBeGreaterThanOrEqual(0)
      expect(geometry.right).toBeLessThanOrEqual(width + 1)
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
      await summary.click()
      await expect(panel).not.toBeVisible()
    }
    await page.screenshot({ path: `evidence/what-to-expect/page-${testInfo.project.name}-${width}.png`, fullPage: true })
  })
}

test('copy matches actual counts, optional use and completion semantics without mutating saved data', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('./#today')
  await expect.poll(() => page.evaluate(() => localStorage.getItem('path-to-rise-program-progress-v1'))).not.toBeNull()
  const saved = await page.evaluate(() => JSON.stringify({ ...localStorage }))
  await page.getByRole('button', { name: 'What to Expect', exact: true }).click()
  for (const roadmap of dayRoadmaps) expect(roadmap.expectedWins).toMatchObject({ morning: 5, daily: 6, evening: 5, total: 16 })
  const before = page.locator('.expect-before')
  await expect(before).toContainText('16 checklist practices')
  await expect(before).toContainText('4 p.m.')
  await expect(before).toContainText('Optional')
  await expect(before).toContainText('15-minute walk plus 5 minutes of stretching')
  for (const summary of await page.locator('.expect-section summary').all()) await summary.click()
  const content = page.locator('.what-to-expect')
  for (const copy of ['first unfinished day', 'Mark as Done', 'no partial credit', 'You can skip a question, stop a practice, or come back later.', 'You never have to describe a call or revisit a memory to take part.', 'Week 1 · Stabilize', 'Week 2 · Awareness & Honesty', 'Week 3 · Acceptance & Letting Go', 'Week 4 · Identity & Purpose', 'By Day 28, choose one thing that helped you and decide when you’ll use it again in your everyday life.']) await expect(content).toContainText(copy)
  expect(await page.evaluate(() => JSON.stringify({ ...localStorage }))).toBe(saved)
  await page.getByRole('button', { name: 'Connect With Support', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Need urgent help?', exact: true })).toBeVisible()
  expect(await page.evaluate(() => JSON.stringify({ ...localStorage }))).toBe(saved)
  expect(errors).toEqual([])
})

test('deep links, reload, browser back and keyboard disclosure work', async ({ page }) => {
  await page.goto('./#today')
  await page.getByRole('button', { name: 'What to Expect', exact: true }).click()
  await page.reload()
  await expect(page.getByRole('heading', { name: title, exact: true })).toBeFocused()
  const first = page.locator('.expect-section').first()
  await first.locator('summary').focus()
  await page.keyboard.press('Enter')
  await expect(first.locator('.expect-content')).toBeVisible()
  await page.keyboard.press('Space')
  await expect(first.locator('.expect-content')).not.toBeVisible()
  await page.goBack()
  await expect(page.getByRole('button', { name: 'What to Expect', exact: true })).toBeVisible()
  await page.goForward()
  await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible()
})


test('one homepage entry opens the expectation page and returns home', async ({ page }) => {
  await page.goto('./#today')
  const entry = page.getByRole('button', { name: 'What to Expect', exact: true })
  await expect(entry).toHaveCount(1)
  const within = await page.getByRole('region', { name: 'Today supporting actions' }).boundingBox()
  const button = await entry.boundingBox()
  expect(button!.y).toBeGreaterThanOrEqual(within!.y + within!.height)
  await entry.click()
  await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible()
  await expect(page.getByText('The Good, the Bad, and the Ugly of the 28-Day Nervous System Reset', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Before You Begin', exact: true })).toBeVisible()
  await expect(page).toHaveURL(/#what-to-expect$/)
  await page.getByRole('button', { name: 'Back to Home', exact: true }).click()
  await expect(entry).toBeVisible()
  await expect(entry).toBeFocused()
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('button')).toHaveCount(4)
})
