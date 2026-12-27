import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { Input } from '@/components/ui/input'

describe('Input', () => {
  it('passes on what somebody types, and shows what it is given', async () => {
    const input = mount(Input, { props: { modelValue: 'Kitchen' } })
    expect(input.element.value).toBe('Kitchen')
    await input.setValue('Hall')
    expect(input.emitted('update:modelValue')).toEqual([['Hall']])
  })

  it('takes any attribute of a field', () => {
    const attrs = { type: 'email', 'aria-invalid': 'true', placeholder: 'name@example.com' }
    expect(mount(Input, { attrs }).attributes()).toMatchObject(attrs)
  })
})
