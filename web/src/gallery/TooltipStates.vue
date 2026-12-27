<script setup lang="ts">
import { ChevronLeft, ChevronRight, Trash2 } from '@lucide/vue'

import { Button } from '@/components/ui/button'
import { IconButton } from '@/components/ui/icon-button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import Example from './Example.vue'
</script>

<template>
  <section class="grid gap-4 rounded-md bg-card p-4 sm:p-5" aria-labelledby="tooltip">
    <h2 id="tooltip" class="type-title-2">Tooltip</h2>
    <Example name="On an icon button, which brings its own. The two share a timer">
      <TooltipProvider>
        <IconButton label="Earlier month" variant="outline"><ChevronLeft /></IconButton>
        <IconButton label="Later month" variant="outline"><ChevronRight /></IconButton>
      </TooltipProvider>
    </Example>
    <Example name="On a button whose word does not say how far it reaches">
      <Tooltip>
        <TooltipTrigger as-child>
          <Button variant="destructive"><Trash2 />Remove room</Button>
        </TooltipTrigger>
        <TooltipContent side="top">Its jobs stay, without a room.</TooltipContent>
      </Tooltip>
    </Example>
  </section>
</template>
