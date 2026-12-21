import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('navigation, direct details, 404, keyboard and theme persistence', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Building reliable enterprise software, from API to interface.',
  )
  await page.keyboard.press('Tab')
  await expect(page.getByText('Skip to content')).toBeFocused()
  await page.getByRole('link', { name: 'Read Fidaware case study' }).click()
  await expect(page).toHaveURL(/work\/fidaware/)
  await expect(page).toHaveTitle('Fidaware | Piyush Jain')
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Fidaware', exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'All work' }).click()
  await expect(page).toHaveURL(/#work/)
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveClass('dark')
  await page.goto('/work/unknown')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  expect(errors).toEqual([])
})
test('mobile menu and system preference with reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('html')).toHaveClass('dark')
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page
    .getByRole('navigation', { name: 'Mobile navigation' })
    .getByRole('link', { name: 'Skills' })
    .click()
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await expect(page).toHaveURL(/#skills/)
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
})
for (const width of [320, 360, 390, 720, 768, 1024, 1440]) {
  test('responsive layout at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    for (const theme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme: theme as 'light' | 'dark' })
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      ).toBe(true)
    }
  })
}

test('all public case studies survive direct loading and browser history', async ({ page }) => {
  await page.goto('/')
  const paths = await page
    .locator('main a[href^="/work/"]')
    .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute('href')!))])
  expect(paths).toHaveLength(5)
  for (const path of paths) {
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('link', { name: 'All work' })).toBeVisible()
  }
  await page.goto('/')
  await page.getByRole('link', { name: 'Read Fidaware case study' }).click()
  await page.goBack()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Building reliable enterprise software, from API to interface.',
  )
})
test('axe checks homepage and case study in both themes', async ({ page }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    for (const path of ['/', '/work/fidaware']) {
      await page.goto(path)
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze()
      expect(results.violations).toEqual([])
    }
  }
})
