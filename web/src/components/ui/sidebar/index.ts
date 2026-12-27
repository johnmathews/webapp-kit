import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export interface SidebarProps {
  side?: 'left' | 'right'
  variant?: 'sidebar' | 'floating' | 'inset'
  collapsible?: 'offcanvas' | 'icon' | 'none'
  class?: HTMLAttributes['class']
}

export { default as Sidebar } from './Sidebar.vue'
export { default as SidebarContent } from './SidebarContent.vue'
export { default as SidebarFooter } from './SidebarFooter.vue'
export { default as SidebarGroup } from './SidebarGroup.vue'
export { default as SidebarGroupAction } from './SidebarGroupAction.vue'
export { default as SidebarGroupContent } from './SidebarGroupContent.vue'
export { default as SidebarGroupLabel } from './SidebarGroupLabel.vue'
export { default as SidebarHeader } from './SidebarHeader.vue'
export { default as SidebarInput } from './SidebarInput.vue'
export { default as SidebarInset } from './SidebarInset.vue'
export { default as SidebarMenu } from './SidebarMenu.vue'
export { default as SidebarMenuAction } from './SidebarMenuAction.vue'
export { default as SidebarMenuBadge } from './SidebarMenuBadge.vue'
export { default as SidebarMenuButton } from './SidebarMenuButton.vue'
export { default as SidebarMenuItem } from './SidebarMenuItem.vue'
export { default as SidebarMenuSkeleton } from './SidebarMenuSkeleton.vue'
export { default as SidebarMenuSub } from './SidebarMenuSub.vue'
export { default as SidebarMenuSubButton } from './SidebarMenuSubButton.vue'
export { default as SidebarMenuSubItem } from './SidebarMenuSubItem.vue'
export { default as SidebarProvider } from './SidebarProvider.vue'
export { default as SidebarRail } from './SidebarRail.vue'
export { default as SidebarSeparator } from './SidebarSeparator.vue'
export { default as SidebarTrigger } from './SidebarTrigger.vue'

export { useSidebar } from './utils'

/**
 * From shadcn-vue, in Quiet's look. The card is brand/design-system/project/components/AppShell.
 *
 * An item keeps its icon in the same place when the sidebar folds: it gets narrower, and its words
 * fade. The words stay in the page, because they are the item's name for a screen reader.
 */
export const sidebarMenuButtonVariants = cva(
  [
    'peer/menu-button group/menu-button flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-sm px-2.5 text-left font-medium whitespace-nowrap text-sidebar-foreground',
    'hover:bg-sidebar-accent data-active:bg-brand-tint data-active:font-[650] data-active:text-brand-on-tint data-active:hover:bg-brand-tint',
    'aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:hover:bg-transparent',
    'group-has-data-[sidebar=menu-action]/menu-item:pr-9 group-data-[collapsible=icon]:w-10',
    'transition-[width] duration-200 ease-out',
    '[&_svg]:shrink-0 [&_svg]:text-ink-secondary data-active:[&_svg]:text-inherit [&_svg:not([class*=size-])]:size-5',
    '[&>span:last-child]:truncate [&>span:last-child]:transition-opacity [&>span:last-child]:duration-150 group-data-[collapsible=icon]:[&>span:last-child]:opacity-0',
  ],
  {
    variants: {
      variant: {
        default: '',
        outline: 'border border-input bg-card',
      },
      size: {
        default: 'min-h-8.5 text-sm max-lg:min-h-11',
        sm: 'min-h-7 text-[13px] max-lg:min-h-11',
        lg: 'min-h-12 text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export type SidebarMenuButtonVariants = VariantProps<typeof sidebarMenuButtonVariants>
