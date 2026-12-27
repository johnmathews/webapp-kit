import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'

import { Button } from '@/components/ui/button'

describe('Button', () => {
  it('is the main button, and never submits a form by accident', () => {
    const button = mount(Button, { slots: { default: 'Add a job' } })
    expect(button.element.tagName).toBe('BUTTON')
    expect(button.attributes('type')).toBe('button')
    expect(button.classes()).toContain('bg-primary')
    expect(button.text()).toBe('Add a job')
    expect(button.attributes()).not.toHaveProperty('aria-busy')
    expect(button.attributes()).not.toHaveProperty('aria-disabled')
  })

  it('submits when asked to', () => {
    expect(mount(Button, { props: { type: 'submit' } }).attributes('type')).toBe('submit')
  })

  it('passes a press on', async () => {
    const onClick = vi.fn()
    await mount(Button, { attrs: { onClick } }).trigger('click')
    expect(onClick).toHaveBeenCalledOnce()
  })

  it.each([
    ['disabled', { disabled: true }, 'aria-disabled'],
    ['busy', { busy: true }, 'aria-busy'],
  ])('stops a press while %s, and stays in the Tab order', async (_, props, attribute) => {
    const onClick = vi.fn()
    const button = mount(Button, { props, attrs: { onClick }, attachTo: document.body })
    await button.trigger('click')
    expect(onClick).not.toHaveBeenCalled()
    expect(button.attributes(attribute)).toBe('true')
    expect(button.attributes()).not.toHaveProperty('disabled')
    button.element.focus()
    expect(document.activeElement).toBe(button.element)
    button.unmount()
  })

  it('does not submit the form while busy', async () => {
    const onSubmit = vi.fn((event: Event) => event.preventDefault())
    const form = mount(
      {
        components: { Button },
        props: { busy: Boolean },
        emits: ['submit'],
        template:
          '<form @submit="$emit(\'submit\', $event)"><Button type="submit" :busy="busy">Save</Button></form>',
      },
      { props: { busy: true, onSubmit }, attachTo: document.body },
    )
    form.get('button').element.click()
    expect(onSubmit).not.toHaveBeenCalled()
    await form.setProps({ busy: false })
    form.get('button').element.click()
    expect(onSubmit).toHaveBeenCalledOnce()
    form.unmount()
  })

  it('is not faded while busy, also when it is unavailable as well', () => {
    const button = mount(Button, { props: { busy: true, disabled: true } })
    expect(button.attributes('aria-busy')).toBe('true')
    expect(button.attributes()).not.toHaveProperty('aria-disabled')
  })

  it('can be a link, which takes no type', () => {
    const link = mount(Button, { props: { as: 'a' }, attrs: { href: '/jobs' } })
    expect(link.element.tagName).toBe('A')
    expect(link.attributes('href')).toBe('/jobs')
    expect(link.attributes()).not.toHaveProperty('type')
  })

  it('gives its look to a child', () => {
    const child = mount(Button, {
      props: { asChild: true, variant: 'outline' },
      slots: { default: '<a href="/jobs">Jobs</a>' },
    })
    expect(child.element.tagName).toBe('A')
    expect(child.classes()).toContain('border-input')
    expect(child.attributes()).not.toHaveProperty('type')
  })

  it('lets a class of the caller win', () => {
    const button = mount(Button, { props: { class: 'px-6' } })
    expect(button.classes()).toContain('px-6')
    expect(button.classes()).not.toContain('px-3')
  })
})
