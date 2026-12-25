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

test('section navigation scrolls smoothly and role text has no pause button', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    const scroll = Element.prototype.scrollIntoView
    Element.prototype.scrollIntoView = function (options) {
      if (typeof options === 'object')
        document.documentElement.dataset.scrollBehavior = options.behavior
      scroll.call(this, options)
    }
  })
  await expect(page.getByRole('button', { name: /role animation/ })).toHaveCount(0)
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Skills' })
    .click()
  await expect(page.locator('html')).toHaveAttribute('data-scroll-behavior', 'smooth')
  await expect
    .poll(() =>
      page.locator('#skills').evaluate((el) => Math.round(el.getBoundingClientRect().top)),
    )
    .toBeLessThan(110)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Lab' })
    .click()
  await expect(page.locator('html')).toHaveAttribute('data-scroll-behavior', 'instant')
})

test('seasonal effects change by month and the stop preference persists', async ({ page }) => {
  for (const [month, season] of [
    [0, 'winter'],
    [10, 'autumn'],
  ] as const) {
    await page.clock.setFixedTime(new Date(2026, month, 15))
    await page.goto('/')
    await expect(page.locator('.seasonal-particles')).toHaveAttribute('data-season', season)
    await expect(page.locator('.seasonal-particle').first()).toHaveCSS(
      'animation-play-state',
      'running',
    )
  }
  await page.getByRole('button', { name: 'Stop seasonal particles' }).click()
  await expect(page.locator('.seasonal-particles')).toHaveAttribute('data-paused', 'true')
  await expect(page.locator('.seasonal-particle').first()).toHaveCSS(
    'animation-play-state',
    'paused',
  )
  await page.reload()
  await expect(page.getByRole('button', { name: 'Start seasonal particles' })).toBeVisible()
  await page.getByRole('button', { name: 'Start seasonal particles' }).click()
  await expect(page.locator('.seasonal-particles')).toHaveAttribute('data-paused', 'false')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.seasonal-particles')).toBeHidden()
})

test('only autumn and winter have particles, automatically, regardless of an old season selection', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(() => localStorage.setItem('portfolio-season-mode', 'summer'))
  await page.clock.setFixedTime(new Date(2026, 11, 15))
  await page.goto('/')
  const layer = page.locator('.seasonal-particles')
  await expect(layer).toHaveAttribute('data-season', 'winter')
  await expect(page.getByRole('button', { name: /Choose season/ })).toHaveCount(0)
  await page.getByRole('button', { name: 'Stop seasonal particles' }).click()
  for (const month of [3, 6]) {
    await page.clock.setFixedTime(new Date(2027, month, 15))
    await page.evaluate(() => window.dispatchEvent(new Event('focus')))
    await expect(layer).toHaveCount(0)
    await expect(page.getByRole('button', { name: /seasonal particles/ })).toHaveCount(0)
  }
  await page.clock.setFixedTime(new Date(2027, 9, 15))
  await page.evaluate(() => window.dispatchEvent(new Event('focus')))
  await expect(layer).toHaveAttribute('data-season', 'autumn')
  await expect(layer).toHaveAttribute('data-paused', 'true')
  await page.getByRole('button', { name: 'Start seasonal particles' }).click()
  await expect(layer).toHaveAttribute('data-paused', 'false')
})

test('snow and leaves respond to pointer repulsion and attraction', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  for (const month of [0, 10]) {
    await page.clock.setFixedTime(new Date(2026, month, 15))
    await page.goto('/')
    await page.locator('.seasonal-particle').first().waitFor()
    const target = await page.locator('.seasonal-particle').evaluateAll((elements) => {
      for (const element of elements)
        for (const animation of element.getAnimations()) animation.pause()
      const index = elements.findIndex((element) => {
        const rect = element.getBoundingClientRect()
        return (
          rect.left > 180 &&
          rect.right < innerWidth - 80 &&
          rect.top > 180 &&
          rect.bottom < innerHeight - 100
        )
      })
      const rect = elements[index].getBoundingClientRect()
      return { index, x: rect.left + rect.width / 2 - 45, y: rect.top + rect.height / 2 }
    })
    const particle = page.locator('.seasonal-particle').nth(target.index)
    await page.mouse.move(target.x, target.y)
    await expect
      .poll(() => particle.evaluate((element: HTMLElement) => parseFloat(element.style.translate)))
      .toBeGreaterThan(10)
    await page.evaluate(
      ({ x, y }) =>
        window.dispatchEvent(
          new PointerEvent('pointerdown', {
            pointerType: 'mouse',
            button: 0,
            clientX: x,
            clientY: y,
          }),
        ),
      target,
    )
    await expect
      .poll(() => particle.evaluate((element: HTMLElement) => parseFloat(element.style.translate)))
      .toBeLessThan(-5)
    await page.evaluate(() =>
      window.dispatchEvent(new PointerEvent('pointerup', { pointerType: 'mouse' })),
    )
    await page.mouse.move(0, 0)
    await expect
      .poll(() => particle.evaluate((element: HTMLElement) => element.style.translate))
      .toBe('')
  }
})

test('skills display the core stack, additional groups and learning tracks', async ({ page }) => {
  await page.goto('/#skills')
  const skills = page.locator('#skills')
  for (const name of [
    'Primary stack',
    'Backend & APIs',
    'Frontend & mobile',
    'Data & engineering tools',
    'Currently learning',
  ]) {
    await expect(skills.getByRole('heading', { name, exact: true })).toBeVisible()
  }
  for (const name of ['Java', 'React', 'Docker', 'Kubernetes', 'GCP', 'OCI'])
    await expect(skills.getByText(name, { exact: true })).toBeVisible()
  const learning = skills
    .getByRole('heading', { name: 'Currently learning', exact: true })
    .locator('xpath=following-sibling::ul/li')
  await expect(learning).toHaveText(['GCP', 'OCI'])
})

test('portrait and sanitized résumé are available with the supplied profile links', async ({
  page,
  request,
}) => {
  await page.goto('/')
  const portrait = page.getByRole('img', { name: 'Portrait of Piyush Jain' })
  await expect(portrait).toBeVisible()
  await expect(portrait).toHaveAttribute('srcset', /384w.*608w/)
  await expect
    .poll(() => portrait.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0)
  const resume = page.getByRole('link', { name: 'Download résumé' }).first()
  const path = await resume.getAttribute('href')
  expect(path).toBe('/resume/piyush-jain-resume.pdf')
  const response = await request.get(path!)
  expect(response.ok()).toBe(true)
  expect(response.headers()['content-type']).toContain('application/pdf')
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
  const profiles = page.getByRole('navigation', { name: 'Professional profiles' })
  for (const label of ['LinkedIn', 'GitHub', 'LeetCode']) {
    await expect(profiles.getByRole('link', { name: label })).toHaveAttribute('href', /^https:\/\//)
  }
  await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]')).toHaveCount(0)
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

test('homepage reflows at 320px with enlarged default text', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('/')
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '32px'
  })
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  )
})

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
test('prerendered pages hydrate in place without errors in both themes', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  // Trailing slashes load each page's own HTML; vite preview otherwise falls back to the homepage.
  // Tag the static markup before the app module runs. Hydration keeps the node; a re-render drops it.
  await page.addInitScript(() => {
    document.addEventListener('readystatechange', () => {
      if (document.readyState === 'interactive')
        document.querySelector('h1')?.setAttribute('data-static', '')
    })
  })
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    for (const path of ['/', '/work/fidaware/', '/work/carebuzz/']) {
      await page.goto(path)
      await expect(
        page.getByRole('button', {
          name: colorScheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
        }),
      ).toBeVisible()
      await expect(page.locator('footer')).toContainText(String(new Date().getFullYear()))
      await expect(page.locator('h1[data-static]')).toHaveCount(1)
    }
  }
  expect(errors).toEqual([])
})
