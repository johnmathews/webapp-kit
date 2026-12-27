import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'

import { IconButton } from '@/components/ui/icon-button'

const icon = { default: '<svg />' }

describe('IconButton', () => {
  it('has its label as its name', () => {
    const button = mount(IconButton, { props: { label: 'Close' }, slots: icon })
    expect(button.element.tagName).toBe('BUTTON')
    expect(button.attributes('aria-label')).toBe('Close')
    expect(button.attributes('data-slot')).toBe('icon-button')
    expect(button.find('svg').exists()).toBe(true)
  })

  it('is grey and square, not in the colour of the app', () => {
    const button = mount(IconButton, { props: { label: 'Close' }, slots: icon })
    expect(button.classes()).toEqual(expect.arrayContaining(['text-ink-secondary', 'size-8.5']))
    expect(button.classes()).not.toContain('text-brand')
  })

  it('takes an edge', () => {
    const button = mount(IconButton, { props: { label: 'Close', variant: 'outline' }, slots: icon })
    expect(button.classes()).toContain('border-input')
  })

  it('hands the rest to Button', async () => {
    const onClick = vi.fn()
    const button = mount(IconButton, {
      props: { label: 'Move Notes up' },
      attrs: { onClick, disabled: true, 'aria-expanded': 'true' },
      slots: icon,
    })
    await button.trigger('click')
    expect(onClick).not.toHaveBeenCalled()
    expect(button.attributes('aria-disabled')).toBe('true')
    expect(button.attributes('aria-expanded')).toBe('true')
  })
})
