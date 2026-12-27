<script setup lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from 'cn'
import { Primitive } from 'reka-ui'

const props = withDefaults(
  defineProps<
    PrimitiveProps & {
      size?: 'sm' | 'md'
      isActive?: boolean
      class?: HTMLAttributes['class']
    }
  >(),
  {
    as: 'a',
    size: 'md',
  },
)
</script>

<template>
  <Primitive
    data-slot="sidebar-menu-sub-button"
    data-sidebar="menu-sub-button"
    :as="as"
    :as-child="asChild"
    :data-size="size"
    :data-active="isActive || undefined"
    :class="
      cn(
        'flex min-h-8 min-w-0 cursor-pointer items-center gap-2 overflow-hidden rounded-sm px-2.5 text-sidebar-foreground hover:bg-sidebar-accent data-active:bg-brand-tint data-active:font-[650] data-active:text-brand-on-tint data-[size=md]:text-sm data-[size=sm]:text-[13px] max-lg:min-h-11 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>
