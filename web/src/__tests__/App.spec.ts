import { readFileSync } from 'node:fs'
import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import { APP_NAME } from '@/app'
import App from '@/App.vue'

it('shows the name of the app, which is also the title of the page', () => {
  expect(mount(App).get('h1').text()).toBe(APP_NAME)
  expect(readFileSync('index.html', 'utf8')).toContain(`<title>${APP_NAME}</title>`)
})
