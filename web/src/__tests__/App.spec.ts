import { readFileSync } from 'node:fs'
import { mount } from '@vue/test-utils'
import { afterEach, expect, it, vi } from 'vitest'

import { APP_NAME } from '@/app'
import App from '@/App.vue'
import { windowOf } from '@/test/window'

afterEach(() => vi.unstubAllGlobals())

it('shows the name of the app, which is also the title of the page', () => {
  windowOf(1280)
  const app = mount(App)
  expect(app.get('[data-slot="sidebar-header"]').text()).toBe(APP_NAME)
  expect(app.get('h1').text()).toBe('Overview')
  expect(readFileSync('index.html', 'utf8')).toContain(`<title>${APP_NAME}</title>`)
})
