<script setup lang="ts">
import type { TooltipProviderProps } from 'reka-ui'
import { TooltipProvider } from 'reka-ui'

// From shadcn-vue. The card is brand/design-system/project/components/Tooltip.
//
// Tooltips inside one provider share a timer: after the first, the next one shows at once.
const props = withDefaults(defineProps<TooltipProviderProps>(), {
  delayDuration: 400,
  skipDelayDuration: 300,
  // Focus that comes back after a mouse press shows no ring, so it shows no tooltip either.
  ignoreNonKeyboardFocus: true,
})
</script>

<template>
  <TooltipProvider v-bind="props">
    <slot />
  </TooltipProvider>
</template>
