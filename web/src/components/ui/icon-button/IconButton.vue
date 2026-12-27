<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'

// The card is brand/design-system/project/components/IconButton. Everything else that a Button
// takes (`as`, `disabled`, `busy`, `aria-expanded`, a click) goes straight to it.
const props = withDefaults(
  defineProps<{
    /** What the button does, for a screen reader: "Close", "Move Notes up". */
    label: string
    /** `outline` for a button that stands alone beside fields. */
    variant?: 'ghost' | 'outline'
    class?: HTMLAttributes['class']
  }>(),
  { variant: 'ghost', class: undefined },
)
</script>

<template>
  <Button
    data-slot="icon-button"
    :variant="variant"
    size="icon"
    :aria-label="label"
    :class="
      cn(
        'text-ink-secondary hover:not-aria-busy:not-aria-disabled:text-foreground aria-expanded:text-foreground [&_svg:not([class*=size-])]:size-5',
        props.class,
      )
    "
  >
    <slot />
  </Button>
</template>
