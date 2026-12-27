import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { AppShell } from '@/components/ui/app-shell'
import { windowOf } from '@/test/window'

const icon = { template: '<svg />' }
const onSelect = vi.fn()
const props = {
  name: 'Home Upkeep',
  sections: [
    [
      { label: 'Overview', icon, href: '/' },
      { label: 'Jobs', icon, href: '/jobs' },
    ],
    [{ label: 'Rooms', icon, href: '/rooms' }],
  ],
  foot: [
    { label: 'Settings', icon, href: '/settings' },
    { label: 'Sign out', icon, onSelect },
  ],
  current: '/jobs',
}
const draw = (extra = {}) =>
  mount(AppShell, {
    props: { ...props, ...extra },
    slots: { default: '<h1>Jobs</h1>', mark: '<i />' },
    attachTo: document.body,
  })
let shell: ReturnType<typeof draw>
const row = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('nav a, nav button')].find(
    (one) => one.textContent === name,
  )!
/** Presses a row, and stops the browser from leaving the page. */
function press(name: string, extra: MouseEventInit = {}) {
  const event = new MouseEvent('click', { bubbles: true, cancelable: true, ...extra })
  addEventListener('click', (e) => e.preventDefault(), { once: true })
  row(name).dispatchEvent(event)
  return flushPromises()
}

afterEach(() => {
  shell.unmount()
  localStorage.clear()
  onSelect.mockClear()
  vi.unstubAllGlobals()
})

describe('AppShell', () => {
  it('has the name, the sections in groups, the foot and the page', () => {
    windowOf(1280)
    shell = draw()
    expect(shell.get('[data-slot="sidebar-header"]').text()).toBe('Home Upkeep')
    expect(shell.findAll('nav[aria-label="Main"] ul').map((list) => list.text())).toEqual([
      'OverviewJobs',
      'Rooms',
      'SettingsSign out',
    ])
    expect(shell.get('main').text()).toBe('Jobs')
  })

  it('marks the one section that is on the screen', () => {
    windowOf(1280)
    shell = draw()
    expect(shell.findAll('[aria-current="page"]').map((one) => one.text())).toEqual(['Jobs'])
    expect(row('Jobs').getAttribute('href')).toBe('/jobs')
  })

  it('has no foot and no line above it without rows for it', () => {
    windowOf(1280)
    shell = draw({ foot: undefined })
    expect(shell.find('[data-slot="sidebar-footer"]').exists()).toBe(false)
  })

  it('tells the app which section was picked, for its router', async () => {
    windowOf(1280)
    shell = draw()
    await press('Rooms')
    expect(shell.emitted('navigate')).toEqual([['/rooms', expect.any(MouseEvent)]])
  })

  it('leaves a press that opens a new tab to the browser', async () => {
    windowOf(1280)
    shell = draw()
    await press('Rooms', { metaKey: true })
    await press('Rooms', { ctrlKey: true })
    expect(shell.emitted('navigate')).toBeUndefined()
  })

  it('does what a row without an address says', async () => {
    windowOf(1280)
    shell = draw()
    await press('Sign out')
    expect(row('Sign out').tagName).toBe('BUTTON')
    expect(onSelect).toHaveBeenCalledOnce()
    expect(shell.emitted('navigate')).toBeUndefined()
  })

  it('runs an action once the focus is back on Menu, so that a dialog can return it', async () => {
    windowOf(800)
    shell = draw()
    const menu = shell.get<HTMLElement>('[data-slot="sidebar-trigger"]')
    menu.element.focus()
    await menu.trigger('click')
    await flushPromises()
    let focused: Element | null = null
    onSelect.mockImplementationOnce(() => (focused = document.activeElement))
    await press('Sign out')
    await vi.waitFor(() => expect(onSelect).toHaveBeenCalledOnce())
    expect(focused).toBe(menu.element)
  })

  it('still runs an action when the sidebar opens again before it has closed', async () => {
    windowOf(800)
    shell = draw()
    await shell.get('[data-slot="sidebar-trigger"]').trigger('click')
    await flushPromises()
    row('Sign out').click()
    document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'm', bubbles: true }))
    await flushPromises()
    expect(document.querySelector('[role="dialog"]')).not.toBeNull()
    expect(onSelect).toHaveBeenCalledOnce()
  })

  it.each(['Rooms', 'Sign out'])('closes over the page after a press on %s', async (name) => {
    windowOf(800)
    shell = draw()
    await shell.get('[data-slot="sidebar-trigger"]').trigger('click')
    await flushPromises()
    expect(document.querySelectorAll('[data-slot="sidebar-trigger"]')).toHaveLength(2)
    await press(name)
    expect(document.querySelector('[role="dialog"]')).toBeNull()
  })
})
