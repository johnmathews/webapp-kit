import { vi } from 'vitest'

/** jsdom has no keyboard, so a test says whether the focus came from one. */
export function focusFrom(keyboard: boolean): void {
  const { matches } = Element.prototype
  vi.spyOn(Element.prototype, 'matches').mockImplementation(function (this: Element, selector) {
    return selector === ':focus-visible' ? keyboard : matches.call(this, selector)
  })
}
