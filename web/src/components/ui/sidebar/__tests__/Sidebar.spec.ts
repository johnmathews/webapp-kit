import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import * as parts from '@/components/ui/sidebar'
import { focusFrom } from '@/test/focus'
import { windowOf } from '@/test/window'

const FRAME = `<SidebarTrigger />
  <Sidebar collapsible="icon"><SidebarMenu><SidebarMenuItem>
    <SidebarMenuButton tooltip="Jobs"><span>Jobs</span></SidebarMenuButton>
  </SidebarMenuItem></SidebarMenu></Sidebar>
  <SidebarInset><input aria-label="Room" /><div role="dialog"><button id="ok">OK</button></div></SidebarInset>`

let page: ReturnType<typeof draw>
function draw(props = '', inside = FRAME) {
  const { SidebarProvider, Sidebar, SidebarInset, SidebarTrigger, SidebarMenu } = parts
  const { SidebarMenuItem, SidebarMenuButton } = parts
  return mount(
    {
      components: {
        ...{ SidebarProvider, Sidebar, SidebarInset, SidebarTrigger, SidebarMenu },
        ...{ SidebarMenuItem, SidebarMenuButton },
      },
      template: `<SidebarProvider ${props}>${inside}</SidebarProvider>`,
    },
    { attachTo: document.body },
  )
}
const state = () => page.get('[data-slot="sidebar"]').attributes('data-state')
const trigger = () => page.get('[data-slot="sidebar-trigger"]')
const over = () => document.querySelector('[role="dialog"][data-sidebar="sidebar"]')
async function press(key: string, on: Element = document.body, extra: KeyboardEventInit = {}) {
  on.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...extra }))
  await flushPromises()
}

beforeEach(() => localStorage.clear())
afterEach(() => {
  page.unmount()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('Sidebar beside the page', () => {
  beforeEach(() => void windowOf(1024))

  it('folds and unfolds with its button, which says what it does', async () => {
    page = draw()
    expect(state()).toBe('expanded')
    expect(trigger().attributes()).toMatchObject({
      'aria-label': 'Show icons only',
      'aria-expanded': 'true',
      'aria-keyshortcuts': 'M',
    })
    await trigger().trigger('click')
    expect(state()).toBe('collapsed')
    expect(trigger().attributes()).toMatchObject({
      'aria-label': 'Show the words',
      'aria-expanded': 'false',
    })
    await trigger().trigger('click')
    expect(state()).toBe('expanded')
  })

  it('remembers on this device that it was folded', async () => {
    page = draw()
    await trigger().trigger('click')
    page.unmount()
    page = draw()
    expect(state()).toBe('collapsed')
  })

  it.each([
    ['folded', 'true', 'collapsed'],
    ['open', 'false', 'expanded'],
    [null, 'false', 'collapsed'],
    [null, 'true', 'expanded'],
  ])('with %s remembered and default-open %s, it starts %s', (stored, start, expected) => {
    if (stored) localStorage.setItem('sidebar', stored)
    page = draw(`:default-open="${start}"`)
    expect(state()).toBe(expected)
  })

  it('remembers nothing when the app holds the state itself', async () => {
    page = draw(':open="true"')
    await trigger().trigger('click')
    expect(state()).toBe('expanded')
    expect(localStorage.length).toBe(0)
  })

  it('still folds when the browser stores nothing', async () => {
    const no = () => {
      throw new DOMException('no storage')
    }
    vi.stubGlobal('localStorage', { getItem: no, setItem: no, clear: () => {} })
    page = draw()
    expect(state()).toBe('expanded')
    await trigger().trigger('click')
    expect(state()).toBe('collapsed')
  })

  it('folds with M, in lower and upper case', async () => {
    page = draw()
    await press('m')
    expect(state()).toBe('collapsed')
    await press('M', document.body, { shiftKey: true })
    expect(state()).toBe('expanded')
  })

  // One press in each test: two wrong ones would fold it and unfold it again.
  it.each<[string, string, string, KeyboardEventInit]>([
    ['while somebody types', 'm', 'input', {}],
    ['in a dialog of the page', 'm', '#ok', {}],
    ['held down', 'm', 'main', { repeat: true }],
    ['with Cmd', 'm', 'main', { metaKey: true }],
    ['with Ctrl', 'm', 'main', { ctrlKey: true }],
    ['when it is Escape', 'Escape', 'main', {}],
  ])('leaves the key alone %s', async (_, key, on, extra) => {
    page = draw()
    await press(key, page.get(on).element, extra)
    expect(state()).toBe('expanded')
  })

  it('has no key when the person turned it off, and does not name one', async () => {
    page = draw(':shortcut="false"')
    await press('m')
    expect(state()).toBe('expanded')
    expect(trigger().attributes()).not.toHaveProperty('aria-keyshortcuts')
  })

  it('names an item in a tooltip only while folded', async () => {
    focusFrom(true)
    const tooltip = () => document.querySelector('[data-slot="tooltip-content"]')
    page = draw()
    const item = page.get<HTMLElement>('[data-slot="sidebar-menu-button"]')
    item.element.focus()
    await flushPromises()
    expect(tooltip()).toBeNull()
    item.element.blur()
    await press('m')
    item.element.focus()
    await flushPromises()
    expect(tooltip()?.textContent).toContain('Jobs')
    await press('m', item.element)
    expect(tooltip()).toBeNull()
  })
})

describe('Sidebar over the page', () => {
  it('opens from Menu as a dialog, and M closes it', async () => {
    windowOf(1023)
    page = draw()
    expect(over()).toBeNull()
    expect(trigger().attributes('aria-label')).toBe('Menu')
    await trigger().trigger('click')
    expect(over()).not.toBeNull()
    expect(trigger().attributes('aria-label')).toBe('Close the menu')
    await press('m', over()!)
    expect(over()).toBeNull()
  })

  it('does not change what the device remembers', async () => {
    windowOf(400)
    page = draw()
    await trigger().trigger('click')
    expect(localStorage.length).toBe(0)
  })

  it('is closed again after the window was wide for a while', async () => {
    const resize = windowOf(800)
    page = draw()
    await trigger().trigger('click')
    resize(1200)
    await flushPromises()
    expect(over()).toBeNull()
    expect(state()).toBe('expanded')
    resize(800)
    await flushPromises()
    expect(over()).toBeNull()
  })
})

describe('the parts that the kit does not use itself', () => {
  it('draws them all, for an app that needs one', () => {
    windowOf(1200)
    const {
      Sidebar,
      SidebarContent,
      SidebarFooter,
      SidebarGroup,
      SidebarGroupAction,
      SidebarGroupContent,
      SidebarGroupLabel,
      SidebarHeader,
      SidebarInput,
      SidebarMenu,
      SidebarMenuAction,
      SidebarMenuBadge,
      SidebarMenuButton,
      SidebarMenuItem,
      SidebarMenuSkeleton,
      SidebarMenuSub,
      SidebarMenuSubButton,
      SidebarMenuSubItem,
      SidebarProvider,
      SidebarRail,
      SidebarSeparator,
    } = parts
    page = mount(
      {
        components: {
          Sidebar,
          SidebarContent,
          SidebarFooter,
          SidebarGroup,
          SidebarGroupAction,
          SidebarGroupContent,
          SidebarGroupLabel,
          SidebarHeader,
          SidebarInput,
          SidebarMenu,
          SidebarMenuAction,
          SidebarMenuBadge,
          SidebarMenuButton,
          SidebarMenuItem,
          SidebarMenuSkeleton,
          SidebarMenuSub,
          SidebarMenuSubButton,
          SidebarMenuSubItem,
          SidebarProvider,
          SidebarRail,
          SidebarSeparator,
        },
        template: `<SidebarProvider :open="false"><Sidebar side="right" variant="floating">
          <SidebarHeader><SidebarInput aria-label="Search" /></SidebarHeader><SidebarSeparator />
          <SidebarContent><SidebarGroup><SidebarGroupLabel>Home</SidebarGroupLabel>
            <SidebarGroupAction aria-label="Add" /><SidebarGroupContent><SidebarMenu>
              <SidebarMenuItem><SidebarMenuButton is-active size="lg" variant="outline">Jobs</SidebarMenuButton>
                <SidebarMenuAction show-on-hover aria-label="More" /><SidebarMenuBadge>23</SidebarMenuBadge>
                <SidebarMenuSub><SidebarMenuSubItem><SidebarMenuSubButton href="/late" is-active>Overdue</SidebarMenuSubButton></SidebarMenuSubItem></SidebarMenuSub>
              </SidebarMenuItem>
              <SidebarMenuItem><SidebarMenuSkeleton show-icon /></SidebarMenuItem>
            </SidebarMenu></SidebarGroupContent></SidebarGroup></SidebarContent>
          <SidebarFooter>Foot</SidebarFooter><SidebarRail />
        </Sidebar><Sidebar collapsible="none">Always here</Sidebar></SidebarProvider>`,
      },
      { attachTo: document.body },
    ) as unknown as typeof page
    expect(state()).toBe('collapsed')
    expect(page.get('[data-slot="sidebar-menu-sub-button"]').attributes('href')).toBe('/late')
    expect(page.get('[aria-label="Add"]').element.tagName).toBe('BUTTON')
    expect(page.findAll('[data-active]')).toHaveLength(2)
    expect(page.findAll('[data-slot="skeleton"]')).toHaveLength(2)
    expect(page.find('[data-slot="separator"], [data-sidebar="separator"]').exists()).toBe(true)
    expect(page.text()).toContain('Always here')
  })
})
