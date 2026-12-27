import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

const parts = {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
}
const draw = (content = '') =>
  mount(
    {
      components: parts,
      template: `<Sheet><SheetTrigger>Filter</SheetTrigger><SheetContent ${content}>
        <SheetHeader><SheetTitle>Filter the jobs</SheetTitle>
        <SheetDescription>A change applies at once.</SheetDescription></SheetHeader>
        <SheetFooter><SheetClose>Show 6 jobs</SheetClose></SheetFooter>
      </SheetContent></Sheet>`,
    },
    { attachTo: document.body },
  )
const sheet = () => document.querySelector<HTMLElement>('[role="dialog"]')
const button = (name: string) =>
  [...document.querySelectorAll('button')].find(
    (one) => (one.getAttribute('aria-label') ?? one.textContent) === name,
  )!

let page: ReturnType<typeof draw>
afterEach(() => page.unmount())

describe('Sheet', () => {
  it('opens as a dialog with its title and its description', async () => {
    page = draw('side="bottom"')
    expect(sheet()).toBeNull()
    await page.get('button').trigger('click')
    const named = (attribute: string) =>
      document.getElementById(sheet()!.getAttribute(attribute)!)?.textContent
    expect(named('aria-labelledby')).toBe('Filter the jobs')
    expect(named('aria-describedby')).toBe('A change applies at once.')
    expect(sheet()!.dataset.side).toBe('bottom')
  })

  it.each([
    ['its Close button', () => button('Close').click()],
    ['a button of the caller', () => button('Show 6 jobs').click()],
    [
      'Escape',
      () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })),
    ],
  ])('closes with %s', async (_, close) => {
    page = draw()
    await page.get('button').trigger('click')
    await flushPromises()
    close()
    await flushPromises()
    expect(sheet()).toBeNull()
  })

  it('leaves the Close button out when asked to', async () => {
    page = draw(':show-close-button="false"')
    await page.get('button').trigger('click')
    expect(button('Close')).toBeUndefined()
  })
})
