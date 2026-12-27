<script setup lang="ts">
// The small parts that other components are made of. An app rarely uses one by itself.
import { ref } from 'vue'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Skeleton } from '@/components/ui/skeleton'
import Example from './Example.vue'

const SIDES = ['left', 'right', 'top', 'bottom'] as const
const room = ref('')
</script>

<template>
  <section class="grid gap-4 rounded-md bg-card p-4 sm:p-5" aria-labelledby="parts">
    <h2 id="parts" class="type-title-2">Parts of other components</h2>
    <Example name="Sheet: from each edge">
      <Sheet v-for="side in SIDES" :key="side">
        <SheetTrigger as-child>
          <Button variant="outline">From the {{ side }}</Button>
        </SheetTrigger>
        <SheetContent :side="side">
          <SheetHeader>
            <SheetTitle>Filter the jobs</SheetTitle>
            <SheetDescription>A change applies at once.</SheetDescription>
          </SheetHeader>
          <SheetFooter><Button>Show 6 jobs</Button></SheetFooter>
        </SheetContent>
      </Sheet>
    </Example>
    <Example name="Input">
      <Input v-model="room" aria-label="Room" placeholder="Room" class="sm:max-w-60" />
      <Input
        aria-label="Room, with a mistake"
        aria-invalid="true"
        default-value="Kitchenn"
        class="sm:max-w-60"
      />
    </Example>
    <Example name="Separator">
      <Separator />
      <span class="flex h-5 items-center gap-2">
        Kitchen <Separator orientation="vertical" /> Hall
      </span>
    </Example>
    <Example name="Skeleton: while the content loads">
      <div class="grid w-full gap-2" aria-hidden="true">
        <Skeleton class="h-4 max-w-80" />
        <Skeleton class="h-4 max-w-60" />
      </div>
    </Example>
  </section>
</template>
