<script setup lang="ts">
import type { TooltipContentProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

defineOptions({
  inheritAttrs: false,
})

// The card is brand/design-system/project/components/IconButton. Everything else that a Button
// takes (`as`, `disabled`, `busy`, `aria-expanded`, a click) goes straight to it.
const props = withDefaults(
  defineProps<{
    /** What the button does, for a screen reader: "Close", "Move Notes up". */
    label: string
    /** The words of the tooltip, when they differ from the label: "Menu (M)". `false` for none. */
    tooltip?: string | false
    /** Where the tooltip opens, when there is room. */
    side?: TooltipContentProps['side']
    /** `outline` for a button that stands alone beside fields. */
    variant?: 'ghost' | 'outline'
    class?: HTMLAttributes['class']
  }>(),
  { variant: 'ghost', side: 'bottom', tooltip: undefined, class: undefined },
)
</script>

<template>
  <Tooltip :disabled="tooltip === false">
    <TooltipTrigger as-child>
      <Button
        data-slot="icon-button"
        :variant="variant"
        size="icon"
        v-bind="$attrs"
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
    </TooltipTrigger>
    <TooltipContent :side="side">{{ tooltip || label }}</TooltipContent>
  </Tooltip>
</template>
