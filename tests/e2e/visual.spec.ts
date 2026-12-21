import { expect, test } from '@playwright/test'

for (const width of [390, 1440]) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test('capture ' + width + ' ' + colorScheme, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 900 })
      await page.emulateMedia({ colorScheme })
      await page.goto('/')
      await page
        .getByRole('button', {
          name: colorScheme === 'light' ? 'Switch to dark theme' : 'Switch to light theme',
        })
        .waitFor()
      await page.evaluate(() => document.fonts.ready)
      await page.screenshot({
        path: testInfo.outputPath('home.png'),
        fullPage: true,
        animations: 'disabled',
      })
      await page.goto('/work/fidaware')
      await expect(page.getByRole('heading', { name: 'Fidaware', exact: true })).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      await page.screenshot({
        path: testInfo.outputPath('case-study.png'),
        fullPage: true,
        animations: 'disabled',
      })
    })
  }
}
