import { chromium } from 'playwright'
import { getRoadmapForDay } from '../../src/dayRoadmap.ts'
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'

const base = process.argv[2] ?? 'http://127.0.0.1:4189/'
const browser = await chromium.launch({ channel: 'chromium' })
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  await page.goto(base + '#today')
  await page.getByRole('button', { name: 'What to Expect', exact: true }).waitFor()
  const task = getRoadmapForDay(1).morningActions[1].id
  await page.evaluate(task => {
    const key = 'path-to-rise-program-progress-v1'
    const data = JSON.parse(localStorage.getItem(key))
    data.status = 'in_progress'
    data.lastReturn = 'after_break'
    data.dayTaskProgress = { '1': [task] }
    data.savedReflections = { 'day-1:day-section-01-today-s-focus': 'Synthetic test writing, not user data.' }
    localStorage.setItem(key, JSON.stringify(data))
  }, task)
  await page.reload()
  await page.getByRole('button', { name: 'What to Expect', exact: true }).waitFor()
  const before = await page.evaluate(() => JSON.stringify({ ...localStorage }))
  await page.getByRole('button', { name: 'What to Expect', exact: true }).click()
  for (const summary of await page.locator('.expect-section summary').all()) await summary.click()
  await page.getByRole('button', { name: 'Real-Time Support', exact: true }).click()
  await page.getByRole('button', { name: 'Exit Real-Time Support', exact: true }).click()
  await page.getByRole('button', { name: 'Connect With Support', exact: true }).click()
  await page.getByRole('heading', { name: 'Need urgent help?', exact: true }).waitFor()
  await page.goBack()
  await page.getByRole('button', { name: 'Back to Home', exact: true }).click()
  assert.equal(await page.evaluate(() => JSON.stringify({ ...localStorage })), before)
  await page.getByRole('button', { name: /Continue Day 1/, exact: false }).click()
  await page.getByRole('button', { name: /Today’s Tasks/ }).waitFor()
  const after = await page.evaluate(() => JSON.parse(localStorage.getItem('path-to-rise-program-progress-v1')))
  assert.deepEqual(after.dayTaskProgress['1'], [task])
  assert.equal(after.savedReflections['day-1:day-section-01-today-s-focus'], 'Synthetic test writing, not user data.')
  assert.deepEqual(errors, [])
  const result = { base, passed: true, syntheticSavedWritingPreserved: true, partialProgressPreserved: true, missedDayResume: 'Day 1', supportOverlayAndNavigation: true, pageErrors: errors }
  writeFileSync(process.argv[3] ?? 'evidence/what-to-expect/state-results.json', JSON.stringify(result, null, 2))
  console.log(JSON.stringify(result))
} finally { await browser.close() }
