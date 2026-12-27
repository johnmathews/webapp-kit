<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from 'cn'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    data-slot="sidebar-header"
    data-sidebar="header"
    :class="cn('flex h-17 flex-none flex-row items-center gap-2 max-sm:h-14', props.class)"
  >
    <slot />
  </div>
</template>
