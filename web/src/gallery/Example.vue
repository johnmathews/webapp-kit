<script setup lang="ts">
defineProps<{ name: string }>()
</script>

<template>
  <div class="grid gap-2">
    <h3 class="type-caption text-ink-secondary">{{ name }}</h3>
    <div class="flex flex-wrap items-center gap-2"><slot /></div>
  </div>
</template>
