<script setup lang="ts">
// Every component of the kit, in every state. Served only in development, at /gallery.html.
// ?colour=green&theme=dark opens it in that colour and theme, without storing the theme.
// ?show=frame shows the page frame alone, in the whole window.
import { onMounted, ref, watchEffect } from 'vue'

import ButtonStates from './ButtonStates.vue'
import FrameExample from './FrameExample.vue'
import FrameStates from './FrameStates.vue'
import IconButtonStates from './IconButtonStates.vue'
import PartStates from './PartStates.vue'
import TabsStates from './TabsStates.vue'
import TooltipStates from './TooltipStates.vue'
import { COLOURWAYS } from './colourways'

const query = new URLSearchParams(location.search)
const colour = ref(query.get('colour') ?? COLOURWAYS[0]!.id)
const dark = ref(false)
const frame = query.get('show') === 'frame'

onMounted(() => {
  const theme = query.get('theme')
  dark.value = theme ? theme === 'dark' : document.documentElement.classList.contains('dark')
  watchEffect(paint)
})

function paint(): void {
  const root = document.documentElement
  root.classList.toggle('dark', dark.value)
  const way = COLOURWAYS.find(({ id }) => id === colour.value) ?? COLOURWAYS[0]!
  for (const [name, value] of Object.entries(dark.value ? way.dark : way.light)) {
    root.style.setProperty(`--${name}`, value)
  }
}
</script>

<template>
  <FrameExample v-if="frame" />
  <main v-else class="grid gap-8 p-4 sm:p-8">
    <header class="flex flex-wrap items-center gap-x-6 gap-y-3">
      <h1 class="type-title-1 mr-auto">Gallery</h1>
      <label class="type-label flex items-center gap-2">
        Colour
        <select
          v-model="colour"
          class="h-8.5 rounded-sm border border-input bg-card px-2 font-normal max-sm:h-11 max-sm:text-[16px]"
        >
          <option v-for="way in COLOURWAYS" :key="way.id" :value="way.id">{{ way.name }}</option>
        </select>
      </label>
      <label class="type-label flex min-h-11 items-center gap-2">
        <input v-model="dark" type="checkbox" class="size-4 accent-primary" />
        Dark
      </label>
    </header>
    <FrameStates />
    <TabsStates />
    <ButtonStates />
    <IconButtonStates />
    <TooltipStates />
    <PartStates />
  </main>
</template>
