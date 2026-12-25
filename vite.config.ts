import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'

const frameworkModule =
  /\/node_modules\/(?:react|react-dom|react-router|react-router-dom|scheduler)\//

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: isSsrBuild
        ? {}
        : {
            // Framework code changes rarely, so it stays cached across content releases.
            manualChunks: (id) => (frameworkModule.test(id) ? 'framework' : undefined),
          },
    },
  },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    environment: 'jsdom',
    pool: 'threads',
    maxWorkers: 1,
    isolate: false,
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/unit/**/*.test.{ts,tsx}'],
  },
}))
