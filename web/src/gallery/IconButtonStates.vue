<script setup lang="ts">
import { ArrowUp, ChevronLeft, ChevronRight, SlidersHorizontal, X } from '@lucide/vue'

import { IconButton } from '@/components/ui/icon-button'
import Example from './Example.vue'
</script>

<template>
  <section class="grid gap-4 rounded-md bg-card p-4 sm:p-5" aria-labelledby="icon-button">
    <h2 id="icon-button" class="type-title-2">IconButton</h2>
    <Example name="Quiet">
      <IconButton label="Close"><X /></IconButton>
      <IconButton label="Filters, open" aria-expanded="true"><SlidersHorizontal /></IconButton>
      <IconButton label="Move Notes up" disabled><ArrowUp /></IconButton>
    </Example>
    <Example name="Outline: alone beside fields">
      <IconButton label="Previous week" variant="outline"><ChevronLeft /></IconButton>
      <IconButton label="Next week" variant="outline"><ChevronRight /></IconButton>
    </Example>
  </section>
</template>
