<script setup lang="ts">
import type { ShellItem } from '.'
import { Separator } from '@/components/ui/separator'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar'
import ShellMenu from './ShellMenu.vue'

defineProps<{ name: string; sections: ShellItem[][]; foot: ShellItem[]; current?: string }>()
const emit = defineEmits<{ navigate: [href: string, event: MouseEvent] }>()
defineSlots<{ mark?: () => unknown }>()

const { isMobile } = useSidebar()
const navigate = (href: string, event: MouseEvent) => emit('navigate', href, event)
</script>

<template>
  <Sidebar collapsible="icon">
    <!-- Over the page, the sidebar covers the Menu button. This one closes it, in the same place. -->
    <SidebarTrigger
      v-if="isMobile"
      class="absolute top-3.5 left-3.5 max-sm:top-1.5 max-sm:left-1"
    />
    <SidebarHeader
      class="pr-3 pl-15 transition-opacity duration-150 group-data-[collapsible=icon]:invisible group-data-[collapsible=icon]:opacity-0 max-sm:pl-13.5"
    >
      <span v-if="$slots.mark" class="grid size-6 flex-none place-items-center" aria-hidden="true">
        <slot name="mark" />
      </span>
      <span class="truncate font-bold">{{ name }}</span>
    </SidebarHeader>
    <!-- On a low window, such as a zoomed one, the foot would leave no room for the sections. -->
    <nav
      aria-label="Main"
      class="flex min-h-0 flex-1 flex-col [@media(max-height:30rem)]:overflow-x-hidden [@media(max-height:30rem)]:overflow-y-auto"
    >
      <SidebarContent
        class="[@media(max-height:30rem)]:flex-none [@media(max-height:30rem)]:overflow-visible"
      >
        <ShellMenu
          v-for="(items, index) in sections"
          :key="index"
          :items="items"
          :current="current"
          @navigate="navigate"
        />
      </SidebarContent>
      <SidebarFooter v-if="foot.length > 0" class="mt-auto">
        <Separator class="mx-3.5 data-[orientation=horizontal]:w-auto" />
        <ShellMenu :items="foot" :current="current" @navigate="navigate" />
      </SidebarFooter>
    </nav>
  </Sidebar>
</template>
