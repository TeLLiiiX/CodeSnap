import { test, expect } from '@playwright/test'

async function waitForAppReady(page) {
  await expect(page.locator('.app-loading')).toHaveCount(0, { timeout: 90_000 })
}

/** Standard-Bank: erste Karte ist Flash (AP1 · Grundlagen); Abenteuer-Modus zeigt Intro. */
async function dismissAdventureIntroIfShown(page) {
  const btn = page.getByRole('button', { name: 'Quest beginnen' })
  try {
    await btn.waitFor({ state: 'visible', timeout: 12_000 })
    await btn.click()
  } catch {
    /* Abenteuer aus oder Intro bereits geschlossen */
  }
}

test.describe('Smoke', () => {
  test('Hub, Einstellungen, Lern-Session', async ({ page }) => {
    await page.goto('/')
    await waitForAppReady(page)

    await expect(page.locator('#main-content')).toBeVisible()
    await expect(page.locator('h1.hub__title')).toBeVisible()

    await page.goto('/einstellungen')
    await waitForAppReady(page)
    await expect(page.getByRole('heading', { name: 'Einstellungen' })).toBeVisible()

    await page.goto('/lernen/session')
    await waitForAppReady(page)
    await expect(page.locator('article.lernen--session')).toBeVisible()
    await expect(page.locator('p.lernen__mode-eyebrow--learn')).toContainText(/Lernmodus/)
  })

  test('Lern-Session: Flash aufdecken, gewusst, SRS „Gut“, nächste Runde', async ({ page }) => {
    await page.goto('/lernen/session')
    await waitForAppReady(page)
    await expect(page.locator('article.lernen--session')).toBeVisible()

    await dismissAdventureIntroIfShown(page)

    const flash = page.locator('.study-card--flash')
    await expect(flash).toBeVisible({ timeout: 25_000 })
    await flash.click()

    await page.getByRole('button', { name: /Ja, gewusst/ }).click()

    await expect(page.locator('#srs-correct-grade-title')).toBeVisible({ timeout: 15_000 })
    await page.locator('button.srs-correct-grade__btn.btn--primary').click()

    await expect(page.getByText(/Runde 2\//)).toBeVisible({ timeout: 25_000 })
  })

  test('Lern-Session: Flash „Nein“, Intervall 1 Min, Tutorial überspringen', async ({ page }) => {
    await page.goto('/lernen/session')
    await waitForAppReady(page)
    await expect(page.locator('article.lernen--session')).toBeVisible()

    await dismissAdventureIntroIfShown(page)

    const flash = page.locator('.study-card--flash')
    await expect(flash).toBeVisible({ timeout: 25_000 })
    await flash.click()

    await page.getByRole('button', { name: /Nein – Schritt für Schritt/ }).click()

    await expect(page.locator('#srs-wrong-interval-title')).toBeVisible({ timeout: 15_000 })
    await page.getByRole('button', { name: '1 Min' }).click()

    await expect(page.getByRole('button', { name: 'Überspringen' })).toBeVisible({ timeout: 20_000 })
    await page.getByRole('button', { name: 'Überspringen' }).click()

    await expect(page.locator('#srs-wrong-interval-title')).toHaveCount(0)
    await expect(page.getByText(/Runde 2\//)).toBeVisible({ timeout: 25_000 })
  })
})
