<script setup lang="ts">
import type { TabsTriggerProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { cn } from 'cn'
import { TabsTrigger, useForwardProps } from 'reka-ui'

// A tab is never unavailable: leave it out instead.
const props = defineProps<
  Omit<TabsTriggerProps, 'disabled'> & { class?: HTMLAttributes['class'] }
>()

const delegatedProps = reactiveOmit(props, 'class')

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <TabsTrigger
    data-slot="tabs-trigger"
    :class="
      cn(
        'inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-ink-secondary select-none',
        'hover:text-foreground data-active:text-foreground group-data-vertical/tabs:pr-4',
        // The mark is drawn inside the tab, over the list's own line, so nothing moves.
        'group-data-horizontal/tabs:data-active:shadow-[inset_0_-3px_0_var(--brand)] group-data-vertical/tabs:data-active:shadow-[inset_-3px_0_0_var(--brand)]',
        // Forced colours take the shadow away.
        'forced-colors:data-active:underline forced-colors:data-active:decoration-3 forced-colors:data-active:underline-offset-8',
        'transition-[color] duration-120 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
        props.class,
      )
    "
    v-bind="forwardedProps"
  >
    <slot />
  </TabsTrigger>
</template>
