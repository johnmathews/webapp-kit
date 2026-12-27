import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { focusFrom } from '@/test/focus'

const parts = { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
const ONE = `<Tooltip><TooltipTrigger as-child><button>Remove</button></TooltipTrigger>
  <TooltipContent>Its jobs stay.</TooltipContent></Tooltip>`
const draw = (template: string) =>
  mount({ components: parts, template }, { attachTo: document.body })
const shown = () => document.querySelector('[data-slot="tooltip-content"]')

describe('Tooltip', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('shows at once on keyboard focus, and describes its control', async () => {
    focusFrom(true)
    const page = draw(ONE)
    const button = page.get('button')
    expect(shown()).toBeNull()
    button.element.focus()
    await flushPromises()
    expect(shown()?.textContent).toContain('Its jobs stay.')
    expect(button.attributes('aria-describedby')).toBeTruthy()
    page.unmount()
  })

  it('stays away when the focus came back after a mouse press', async () => {
    focusFrom(false)
    const page = draw(ONE)
    page.get('button').element.focus()
    await flushPromises()
    expect(shown()).toBeNull()
    page.unmount()
  })

  it.each([
    ['alone', ONE],
    ['in a provider', `<TooltipProvider>${ONE}</TooltipProvider>`],
  ])('waits 400ms under the pointer, %s', async (_, template) => {
    const page = draw(template)
    await page.get('button').trigger('pointermove', { pointerType: 'mouse' })
    await vi.advanceTimersByTimeAsync(390)
    expect(shown()).toBeNull()
    await vi.advanceTimersByTimeAsync(20)
    expect(shown()).not.toBeNull()
    page.unmount()
  })

  it('goes when it is switched off while it shows, and does not come back by itself', async () => {
    focusFrom(true)
    const page = mount(
      {
        components: parts,
        data: () => ({ off: false, open: false }),
        template: ONE.replace('<Tooltip>', '<Tooltip v-model:open="open" :disabled="off">'),
      },
      { attachTo: document.body },
    )
    page.get('button').element.focus()
    await flushPromises()
    expect(shown()).not.toBeNull()
    await page.setData({ off: true })
    await flushPromises()
    expect(shown()).toBeNull()
    expect(page.vm.open).toBe(false)
    await page.setData({ off: false })
    await flushPromises()
    expect(shown()).toBeNull()
    page.unmount()
  })

  it('can be switched off', async () => {
    focusFrom(true)
    const page = draw(ONE.replace('<Tooltip>', '<Tooltip disabled>'))
    page.get('button').element.focus()
    await flushPromises()
    expect(shown()).toBeNull()
    page.unmount()
  })
})
