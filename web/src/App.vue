<script setup lang="ts">
import { APP_NAME } from '@/app'

const inDevelopment = import.meta.env.DEV
</script>

<template>
  <main class="grid max-w-[65ch] gap-2 p-4 sm:p-8">
    <h1 class="type-title-1">{{ APP_NAME }}</h1>
    <p>The app’s first page goes here.</p>
    <p v-if="inDevelopment">
      <a href="/gallery.html" class="font-semibold text-brand underline underline-offset-3">
        Open the gallery
      </a>
    </p>
  </main>
</template>
