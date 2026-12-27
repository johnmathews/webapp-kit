import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const draw = (orientation = 'horizontal') =>
  mount(
    {
      components: { Tabs, TabsContent, TabsList, TabsTrigger },
      data: () => ({ tab: 'general' }),
      template: `<Tabs v-model="tab" orientation="${orientation}">
        <TabsList aria-label="Settings">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="reminders">Reminders</TabsTrigger>
        </TabsList>
        <TabsContent value="general">The name of the home.</TabsContent>
        <TabsContent value="reminders">When a reminder comes.</TabsContent>
      </Tabs>`,
    },
    { attachTo: document.body },
  )

describe('Tabs', () => {
  it('shows only the part of the open tab', async () => {
    const tabs = draw()
    expect(tabs.get('[role="tablist"]').attributes('aria-label')).toBe('Settings')
    expect(tabs.get('[role="tab"][aria-selected="true"]').text()).toBe('General')
    expect(tabs.text()).toContain('The name of the home.')
    expect(tabs.text()).not.toContain('When a reminder comes.')
    await tabs.findAll('[role="tab"]')[1]!.trigger('mousedown', { button: 0 })
    expect(tabs.vm.tab).toBe('reminders')
    expect(tabs.text()).toContain('When a reminder comes.')
    tabs.unmount()
  })

  // The arrow keys are tested in a real browser: e2e/frame.spec.ts.
  it('says that it stands upright', () => {
    const tabs = draw('vertical')
    expect(tabs.get('[role="tablist"]').attributes('aria-orientation')).toBe('vertical')
    tabs.unmount()
  })
})
