import { test, expect } from '@playwright/test'

/**
 * Erste MC der Standard-Bank: gr-m01 („Ein Byte …“), richtige Option „8“.
 * Sprung per ?at= nur mit Vite --mode e2e (Playwright webServer).
 */
async function waitForAppReady(page) {
  await expect(page.locator('.app-loading')).toHaveCount(0, { timeout: 90_000 })
}

test.describe('Lernen MC', () => {
  test('gr-m01: Option „8“, SRS Gut', async ({ page }) => {
    await page.goto('/lernen/session?at=gr-m01')
    await waitForAppReady(page)
    await expect(page.locator('article.lernen--session')).toBeVisible()

    await expect(page.locator('.study-card--mc')).toBeVisible({ timeout: 25_000 })
    await expect(page.getByText('Ein Byte hat typischerweise')).toBeVisible()

    await page.locator('.study-card--mc').getByRole('button', { name: '8', exact: true }).click()

    await expect(page.locator('#srs-correct-grade-title')).toBeVisible({ timeout: 20_000 })
    await page.locator('button.srs-correct-grade__btn.btn--primary').click()

    await expect(page.getByText('2¹⁰ entspricht ungefähr …')).toBeVisible({ timeout: 35_000 })
  })
})
