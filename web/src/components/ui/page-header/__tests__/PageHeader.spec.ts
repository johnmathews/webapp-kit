import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { PageHeader } from '@/components/ui/page-header'

describe('PageHeader', () => {
  it('is the title alone when it gets nothing else', () => {
    const header = mount(PageHeader, { props: { title: 'Jobs' } })
    expect(header.get('h1').text()).toBe('Jobs')
    expect(header.text()).toBe('Jobs')
    expect(header.find('p').exists()).toBe(false)
  })

  it('has the main button beside the title, and the lede and the controls below them', () => {
    const header = mount(PageHeader, {
      props: { title: 'Jobs', lede: 'What the home needs.' },
      slots: { actions: '<button>Add a job</button>', controls: '<select></select>' },
    })
    const row = header.get('[data-slot="page-header-row"]')
    expect(row.text()).toBe('JobsAdd a job')
    expect(header.get('p').text()).toBe('What the home needs.')
    expect(row.find('select').exists()).toBe(false)
    expect(header.find('select').exists()).toBe(true)
  })
})
