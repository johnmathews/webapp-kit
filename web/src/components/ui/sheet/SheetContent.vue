<script setup lang="ts">
import type { DialogContentEmits, DialogContentProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { XIcon } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { cn } from 'cn'
import { DialogClose, DialogContent, DialogPortal, useForwardPropsEmits } from 'reka-ui'
import { IconButton } from '@/components/ui/icon-button'
import SheetOverlay from './SheetOverlay.vue'

// From shadcn-vue. A panel that slides in from an edge, over a dimmed page.
interface SheetContentProps extends DialogContentProps {
  class?: HTMLAttributes['class']
  side?: 'top' | 'right' | 'bottom' | 'left'
  showCloseButton?: boolean
}

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<SheetContentProps>(), {
  side: 'right',
  showCloseButton: true,
})
const emits = defineEmits<DialogContentEmits>()

const delegatedProps = reactiveOmit(props, 'class', 'side', 'showCloseButton')

const forwarded = useForwardPropsEmits(delegatedProps, emits)

// A strip of the page always stays in sight, 56px wide or high.
const EDGES = {
  left: 'inset-y-0 left-0 w-80 max-w-[calc(100%-56px)] data-open:slide-in-from-left data-closed:slide-out-to-left',
  right:
    'inset-y-0 right-0 w-80 max-w-[calc(100%-56px)] data-open:slide-in-from-right data-closed:slide-out-to-right',
  top: 'inset-x-0 top-0 max-h-[calc(100%-56px)] rounded-b-lg data-open:slide-in-from-top data-closed:slide-out-to-top',
  bottom:
    'inset-x-0 bottom-0 max-h-[calc(100%-56px)] rounded-t-lg data-open:slide-in-from-bottom data-closed:slide-out-to-bottom',
}
</script>

<template>
  <DialogPortal>
    <SheetOverlay />
    <DialogContent
      data-slot="sheet-content"
      :data-side="side"
      :class="
        cn(
          'fixed z-50 flex flex-col bg-popover text-popover-foreground shadow-pop',
          'duration-240 ease-[cubic-bezier(0.2,0,0,1)] data-closed:animate-out data-open:animate-in',
          EDGES[side],
          props.class,
        )
      "
      v-bind="{ ...$attrs, ...forwarded }"
    >
      <slot />

      <DialogClose v-if="showCloseButton" as-child>
        <IconButton label="Close" class="absolute top-3 right-3"><XIcon /></IconButton>
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
