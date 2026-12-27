<script setup lang="ts">
import type { TooltipRootEmits, TooltipRootProps } from 'reka-ui'
import type { FunctionalComponent } from 'vue'
import { injectTooltipProviderContext, TooltipRoot, useForwardPropsEmits } from 'reka-ui'
import { computed, ref, watch } from 'vue'
import TooltipProvider from './TooltipProvider.vue'

const props = withDefaults(defineProps<TooltipRootProps>(), {
  // Vue makes an absent boolean `false`, which would win over the provider's own setting.
  open: undefined,
  disabled: undefined,
  disableHoverableContent: undefined,
  disableClosingTrigger: undefined,
  ignoreNonKeyboardFocus: undefined,
})
const emits = defineEmits<TooltipRootEmits>()

const forwarded = useForwardPropsEmits(props, emits)

// In Reka UI, `disabled` only stops a tooltip from opening. Here it also closes one that shows.
const own = ref(props.defaultOpen ?? false)
const shown = computed(() => !props.disabled && (props.open ?? own.value))
watch(
  () => props.disabled,
  (disabled) => {
    if (disabled && (props.open ?? own.value)) emits('update:open', false)
    own.value = false
  },
)

/** Outside a TooltipProvider, a tooltip brings its own, so that it works anywhere. */
const alone = injectTooltipProviderContext(null) === null
const Inside: FunctionalComponent = (_, { slots }) => slots.default?.()
</script>

<template>
  <component :is="alone ? TooltipProvider : Inside">
    <TooltipRoot v-slot="slotProps" v-bind="forwarded" :open="shown" @update:open="own = $event">
      <slot v-bind="slotProps" />
    </TooltipRoot>
  </component>
</template>
