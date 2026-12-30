import { test, expect, type Page, type Locator } from '@playwright/test'

const storageKey = 'path-to-rise-program-progress-v1'
const taskId = 'day-1-evening-03-five-things-grateful-for'
const entries = Array.from({ length: 5 }, (_, i) => `Synthetic gratitude ${i + 1}`)
const blank = entries.map(() => '')
const unrelated = { 'day-2:task-day-2-reflection-end-of-day': 'Synthetic unrelated reflection' }
const keys = entries.map((_, i) => `day-1:task-${taskId}:field-${i + 1}`)

function savedFields(values: string[]) {
  return Object.fromEntries(values.flatMap((value, i) => value ? [[keys[i], value]] : []))
}

async function progress(page: Page) {
  return page.evaluate(key => JSON.parse(localStorage.getItem(key)!), storageKey)
}

async function openFields(page: Page, id = taskId) {
  await page.getByRole('button', { name: 'Open Day 1', exact: true }).first().click()
  await page.getByRole('button', { name: 'Today’s Tasks', exact: true }).click()
  const card = page.locator(`[data-task-id="${id}"]`)
  await card.locator('button[aria-expanded]').click()
  return card
}

async function fillFields(card: Locator, values: string[]) {
  const fields = card.locator('textarea')
  await expect(fields).toHaveCount(values.length)
  for (const [index, value] of values.entries()) await fields.nth(index).fill(value)
}

async function expectFields(card: Locator, values: string[]) {
  await expect(card.locator('textarea')).toHaveCount(values.length)
  expect(await card.locator('textarea').evaluateAll((fields: HTMLTextAreaElement[]) => fields.map(f => f.value))).toEqual(values)
}

// Seed only once, so a reload tests persistence instead of recreating the fixture.
async function seed(page: Page, values: string[]) {
  await page.goto('./#path')
  await page.waitForFunction(key => localStorage.getItem(key) !== null, storageKey)
  const initial = {
    ...await progress(page),
    status: 'in_progress',
    dayTaskProgress: { '1': ['day-1-morning-03-mirror-breathwork'] },
    savedReflections: { ...unrelated, ...savedFields(values) },
  }
  await page.evaluate(({ key, data }) => localStorage.setItem(key, JSON.stringify(data)), { key: storageKey, data: initial })
  await page.reload()
  return initial
}

test('save all five, reload, delete together and reload without losing other writing or progress', async ({ page }) => {
  const initial = await seed(page, blank)
  const card = await openFields(page)
  await fillFields(card, entries)
  await card.getByRole('button', { name: 'Save fields locally' }).click()
  await page.reload()
  await openFields(page)
  await expectFields(card, entries)
  expect(await progress(page)).toEqual({ ...initial, savedReflections: { ...unrelated, ...savedFields(entries) } })

  let confirmations = 0
  page.on('dialog', async dialog => { confirmations++; await dialog.accept() })
  await card.getByRole('button', { name: 'Delete saved fields' }).click()
  await expectFields(card, blank)
  await page.reload()
  await openFields(page)
  await expectFields(card, blank)
  await expect(card.getByRole('button', { name: 'Delete saved fields' })).toHaveCount(0)
  expect(await progress(page)).toEqual(initial)
  expect(confirmations).toBe(1)
})

test('deleting five existing fields works independently of the save action and can be cancelled', async ({ page }) => {
  const initial = await seed(page, entries)
  const card = await openFields(page)
  await expectFields(card, entries)
  const remove = card.getByRole('button', { name: 'Delete saved fields' })
  let accept = false
  let confirmations = 0
  page.on('dialog', async dialog => {
    confirmations++
    if (accept) await dialog.accept()
    else await dialog.dismiss()
  })
  await remove.click()
  await expectFields(card, entries)
  expect(await progress(page)).toEqual(initial)
  accept = true
  await remove.click()
  await page.reload()
  await openFields(page)
  await expectFields(card, blank)
  expect(await progress(page)).toEqual({ ...initial, savedReflections: unrelated })
  expect(confirmations).toBe(2)
})

test('saving edits and cleared fields is all or nothing, with no prompts for never-saved blanks', async ({ page }) => {
  const initial = await seed(page, blank)
  const card = await openFields(page)
  const partial = ['First', '', 'Third', '', 'Fifth']
  let confirmations = 0
  page.on('dialog', async dialog => {
    confirmations++
    if (confirmations === 1) await dialog.dismiss()
    else await dialog.accept()
  })
  const save = card.getByRole('button', { name: 'Save fields locally' })
  await fillFields(card, partial)
  await save.click()
  expect(confirmations).toBe(0)
  const edits = ['Edited', 'Second', '  ', 'Fourth', '']
  await fillFields(card, edits)
  await save.click()
  await expectFields(card, edits)
  expect(await progress(page)).toEqual({ ...initial, savedReflections: { ...unrelated, ...savedFields(partial) } })
  await save.click()
  await page.reload()
  await openFields(page)
  const expected = edits.map(value => value.trimEnd())
  await expectFields(card, expected)
  expect(await progress(page)).toEqual({ ...initial, savedReflections: { ...unrelated, ...savedFields(expected) } })
  expect(confirmations).toBe(2)
})

test('failed writes keep drafts visible and leave previously saved fields intact', async ({ page }) => {
  const initial = await seed(page, entries)
  const card = await openFields(page)
  const edits = entries.map(value => value + ' edited')
  await fillFields(card, edits)
  await page.evaluate(key => {
    const set = Storage.prototype.setItem
    Storage.prototype.setItem = function (name, value) {
      if (name === key) throw new DOMException('Synthetic write failure', 'QuotaExceededError')
      return set.call(this, name, value)
    }
  }, storageKey)
  await card.getByRole('button', { name: 'Save fields locally' }).click()
  await expect(page.locator('.storage-status.warning')).toContainText('could not be saved')
  await expectFields(card, edits)
  page.on('dialog', dialog => dialog.accept())
  await card.getByRole('button', { name: 'Delete saved fields' }).click()
  await expect(page.locator('.storage-status.warning')).toContainText('could not be deleted')
  await expectFields(card, edits)
  await page.reload()
  await openFields(page)
  await expectFields(card, entries)
  expect(await progress(page)).toEqual(initial)
})
