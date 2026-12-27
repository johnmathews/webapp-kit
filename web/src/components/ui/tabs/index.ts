import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Tabs } from './Tabs.vue'
export { default as TabsContent } from './TabsContent.vue'
export { default as TabsList } from './TabsList.vue'
export { default as TabsTrigger } from './TabsTrigger.vue'

/**
 * From shadcn-vue, in Quiet's look. The card is brand/design-system/project/components/Tabs.
 *
 * The kit has one look: a row of names on a line. Both of shadcn-vue's variants give it, so that a
 * part which an app adds from there later still fits.
 */
export const tabsListVariants = cva(
  [
    'group/tabs-list flex group-data-horizontal/tabs:flex-wrap group-data-horizontal/tabs:gap-x-6 group-data-vertical/tabs:w-fit group-data-vertical/tabs:flex-col',
    'group-data-horizontal/tabs:shadow-[inset_0_-1px_0_var(--line)] group-data-vertical/tabs:shadow-[inset_-1px_0_0_var(--line)]',
  ],
  {
    variants: { variant: { default: '', line: '' } },
    defaultVariants: { variant: 'default' },
  },
)

export type TabsListVariants = VariantProps<typeof tabsListVariants>
