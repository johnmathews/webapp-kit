<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from 'cn'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <main
    data-slot="sidebar-inset"
    :class="
      cn(
        'relative min-w-0 flex-1 bg-background lg:peer-data-[variant=inset]:m-2 lg:peer-data-[variant=inset]:rounded-lg',
        props.class,
      )
    "
  >
    <slot />
  </main>
</template>
