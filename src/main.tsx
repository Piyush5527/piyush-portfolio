import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@/styles/index.css'
import { App } from '@/app/App'
import { applyTheme, initialTheme } from '@/providers/theme-context'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'

// Normally a no-op after theme-init.js; keeps the theme correct if that script is blocked.
applyTheme(initialTheme())

// Reuse prerendered markup only when it belongs to this URL. Development and
// not-found fallbacks render from scratch.
if (root.dataset.prerendered === currentPath) hydrateRoot(root, app)
else createRoot(root).render(app)
