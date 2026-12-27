<script setup lang="ts">
import type { DialogCloseProps } from 'reka-ui'
import { DialogClose } from 'reka-ui'

const props = defineProps<DialogCloseProps>()

// No data-slot of its own: with `as-child` it would overwrite the name of the control inside.
</script>

<template>
  <DialogClose v-bind="props">
    <slot />
  </DialogClose>
</template>
