<script setup lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { ButtonVariants } from '.'
import { cn } from 'cn'
import { Primitive } from 'reka-ui'
import { buttonVariants } from '.'

interface Props extends PrimitiveProps {
  variant?: ButtonVariants['variant']
  size?: ButtonVariants['size']
  /** `button` unless it submits a form. A link takes no type. */
  type?: 'button' | 'submit' | 'reset'
  /** The action cannot be taken now. Say why beside the button. */
  disabled?: boolean
  /** This button's own action is running. Let the label say so: "Saving…". */
  busy?: boolean
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  as: 'button',
  type: 'button',
})

/** Enter and Space press a button. Up and Down also open a menu that hangs from it. */
function isPress({ key, currentTarget }: KeyboardEvent): boolean {
  if (key === 'Enter' || key === ' ') return true
  const opensMenu = (currentTarget as Element).hasAttribute('aria-haspopup')
  return opensMenu && (key === 'ArrowDown' || key === 'ArrowUp')
}

/**
 * A button that is unavailable or busy keeps its place in the Tab order, because the native
 * `disabled` attribute would drop the focus. The press still arrives, so it stops here: before
 * the caller's own handler, a form, a link or a menu gets it.
 */
function stopWhenInert(event: MouseEvent | KeyboardEvent): void {
  if (!props.disabled && !props.busy) return
  if ('key' in event && !isPress(event)) return
  event.preventDefault()
  event.stopImmediatePropagation()
}
</script>

<template>
  <Primitive
    data-slot="button"
    :data-variant="variant"
    :data-size="size"
    :as="as"
    :as-child="asChild"
    :type="as === 'button' && !asChild ? type : undefined"
    :aria-disabled="(disabled && !busy) || undefined"
    :aria-busy="busy || undefined"
    :class="cn(buttonVariants({ variant, size }), props.class)"
    @click.capture="stopWhenInert"
    @auxclick.capture="stopWhenInert"
    @keydown.capture="stopWhenInert"
  >
    <slot />
  </Primitive>
</template>
