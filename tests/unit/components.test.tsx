import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ThemeProvider } from '@/providers/ThemeProvider'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { ProjectCard } from '@/components/shared/ProjectCard'
import { publishedProjects } from '@/content/projects'
import { AppRoutes } from '@/app/AppRoutes'
import { expect, test } from 'vitest'
import { profile } from '@/content/profile'
import { themeKey, initialTheme } from '@/providers/theme-context'

test('system theme initializes and explicit preference persists', async () => {
  expect(initialTheme()).toBe('light')
  render(
    <ThemeProvider>
      <TooltipProvider>
        <ThemeToggle />
      </TooltipProvider>
    </ThemeProvider>,
  )
  await userEvent.tab()
  await userEvent.keyboard('{Enter}')
  expect(document.documentElement).toHaveClass('dark')
  expect(localStorage.getItem(themeKey)).toBe('dark')
  expect(initialTheme()).toBe('dark')
  expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeVisible()
})
test('project card links to the relevant details', () => {
  const project = publishedProjects[0]
  render(
    <MemoryRouter>
      <ProjectCard project={project} />
    </MemoryRouter>,
  )
  expect(screen.getByText(project.title)).toBeVisible()
  expect(
    screen.getByRole('link', { name: 'Read ' + project.title + ' case study' }),
  ).toHaveAttribute('href', '/work/' + project.slug)
})
test('home omits missing optional assets and unknown route has recovery link', () => {
  const { unmount } = render(
    <ThemeProvider>
      <TooltipProvider>
        <MemoryRouter>
          <AppRoutes />
        </MemoryRouter>
      </TooltipProvider>
    </ThemeProvider>,
  )
  if (!profile.resume)
    expect(screen.queryByRole('link', { name: /download résumé/i })).not.toBeInTheDocument()
  if (!profile.email)
    expect(screen.queryByRole('link', { name: /email me/i })).not.toBeInTheDocument()
  unmount()
  render(
    <ThemeProvider>
      <TooltipProvider>
        <MemoryRouter initialEntries={['/work/unknown']}>
          <AppRoutes />
        </MemoryRouter>
      </TooltipProvider>
    </ThemeProvider>,
  )
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/')
})
