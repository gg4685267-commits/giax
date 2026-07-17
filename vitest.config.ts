import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    exclude: ['node_modules', 'tests/e2e/**'],
    alias: {
      '@': path.resolve(__dirname, './src'),
      // `server-only` is a Next build-time guard: importing it from a client
      // bundle is a build error, which is exactly why server modules declare it.
      // It has no runtime under vitest, so it maps to a no-op here rather than
      // being dropped from the modules it protects.
      'server-only': path.resolve(__dirname, './tests/stubs/server-only.ts')
    }
  }
})
