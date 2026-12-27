import { flushPromises, mount } from '@vue/test-utils'
import { DropdownMenuRoot, DropdownMenuTrigger } from 'reka-ui'
import { describe, expect, it, vi } from 'vitest'

import { IconButton } from '@/components/ui/icon-button'
import { focusFrom } from '@/test/focus'

const icon = { default: '<svg />' }
/** The button itself: beside it stands the place where its tooltip opens. */
const draw = (options: Parameters<typeof mount<typeof IconButton>>[1]) =>
  mount(IconButton, { slots: icon, ...options }).get('button')

describe('IconButton', () => {
  it('has its label as its name', () => {
    const button = draw({ props: { label: 'Close' } })
    expect(button.element.tagName).toBe('BUTTON')
    expect(button.attributes('aria-label')).toBe('Close')
    expect(button.attributes('data-slot')).toBe('icon-button')
    expect(button.find('svg').exists()).toBe(true)
  })

  it('is grey and square, not in the colour of the app', () => {
    const button = draw({ props: { label: 'Close' } })
    expect(button.classes()).toEqual(expect.arrayContaining(['text-ink-secondary', 'size-8.5']))
    expect(button.classes()).not.toContain('text-brand')
  })

  it('takes an edge', () => {
    const button = draw({ props: { label: 'Close', variant: 'outline' } })
    expect(button.classes()).toContain('border-input')
  })

  it('hands the rest to Button', async () => {
    const onClick = vi.fn()
    const button = draw({
      props: { label: 'Move Notes up' },
      attrs: { onClick, disabled: true, 'aria-expanded': 'true' },
    })
    await button.trigger('click')
    expect(onClick).not.toHaveBeenCalled()
    expect(button.attributes('aria-disabled')).toBe('true')
    expect(button.attributes('aria-expanded')).toBe('true')
  })

  it('says its label in a tooltip, or other words', async () => {
    const words = async (tooltip?: string | false) => {
      const page = mount(IconButton, {
        props: { label: 'Menu', tooltip },
        slots: icon,
        attachTo: document.body,
      })
      page.get('button').element.focus()
      await flushPromises()
      const says = document.querySelector('[data-slot="tooltip-content"]')?.textContent
      page.unmount()
      return says
    }
    focusFrom(true)
    expect(await words()).toContain('Menu')
    expect(await words('Menu (M)')).toContain('Menu (M)')
    expect(await words(false)).toBeUndefined()
    vi.restoreAllMocks()
  })

  it('opens a menu as its trigger, like any other button', async () => {
    const menu = mount(
      {
        components: { IconButton, DropdownMenuRoot, DropdownMenuTrigger },
        template:
          '<DropdownMenuRoot><DropdownMenuTrigger as-child><IconButton label="More"><svg /></IconButton></DropdownMenuTrigger></DropdownMenuRoot>',
      },
      { attachTo: document.body },
    )
    const button = menu.get('button')
    expect(button.attributes('aria-haspopup')).toBe('menu')
    await button.trigger('keydown', { key: 'Enter' })
    expect(button.attributes('aria-expanded')).toBe('true')
    menu.unmount()
  })
})
