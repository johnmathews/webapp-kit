import { configDefaults, defineConfig, mergeConfig } from 'vitest/config'

import viteConfig from './vite.config.ts'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      exclude: [...configDefaults.exclude, 'e2e/**'],
      coverage: {
        provider: 'v8',
        reporter: ['text'],
        include: ['src/**/*.{ts,vue}'],
        // The gallery is tested in a real browser (e2e/gallery.spec.ts).
        exclude: [
          'src/**/__tests__/**',
          'src/test/**',
          'src/main.ts',
          'src/gallery/**',
          'src/**/*.d.ts',
        ],
        thresholds: { statements: 90, branches: 90, functions: 90, lines: 90 },
      },
    },
  }),
)
