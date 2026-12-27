<script setup lang="ts">
import { Button } from '@/components/ui/button'
import Example from './Example.vue'
</script>

<template>
  <section class="grid gap-4 rounded-md bg-card p-4 sm:p-5" aria-labelledby="app-shell">
    <h2 id="app-shell" class="type-title-2">AppShell and PageHeader</h2>
    <Example name="In a window of their own, because they fill one">
      <Button as="a" href="/gallery.html?show=frame" variant="outline">Open the page frame</Button>
    </Example>
  </section>
</template>
