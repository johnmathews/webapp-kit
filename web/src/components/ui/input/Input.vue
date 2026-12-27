<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { useVModel } from '@vueuse/core'
import { cn } from 'cn'

const props = defineProps<{
  defaultValue?: string | number
  modelValue?: string | number
  class?: HTMLAttributes['class']
}>()

const emits = defineEmits<{
  (e: 'update:modelValue', payload: string | number): void
}>()

const modelValue = useVModel(props, 'modelValue', emits, {
  passive: true,
  defaultValue: props.defaultValue,
})
</script>

<template>
  <input
    v-model="modelValue"
    data-slot="input"
    :class="
      cn(
        'h-8.5 w-full min-w-0 rounded-sm border border-input bg-card px-2.5 text-sm text-foreground placeholder:text-muted-foreground placeholder:opacity-100 aria-invalid:border-destructive',
        // Under 16px, Safari on an iPhone zooms in on a field that gets the focus.
        'max-sm:h-11 max-sm:text-[16px]',
        'file:mr-2 file:h-full file:border-0 file:bg-transparent file:text-sm file:font-semibold file:text-foreground',
        props.class,
      )
    "
  />
</template>
