<script setup lang="ts">
import { Download, Plus, Trash2 } from '@lucide/vue'

import { Button } from '@/components/ui/button'
import Example from './Example.vue'
</script>

<template>
  <section class="grid gap-4 rounded-md bg-card p-4 sm:p-5" aria-labelledby="button">
    <h2 id="button" class="type-title-2">Button</h2>
    <Example name="Main: one on each screen">
      <Button data-testid="main"><Plus />Add a job</Button>
      <Button busy>Saving…</Button>
      <Button disabled>Add a job</Button>
    </Example>
    <Example name="Outline: everything else">
      <Button variant="outline"><Download />Download</Button>
      <Button variant="outline" aria-expanded="true">Open</Button>
      <Button variant="outline" disabled>Restore</Button>
    </Example>
    <Example name="Quiet: beside another button">
      <Button variant="ghost">Clear</Button>
      <Button variant="ghost" disabled>Clear</Button>
    </Example>
    <Example name="Remove: one on each screen">
      <Button variant="destructive"><Trash2 />Remove job</Button>
      <Button variant="destructive" busy>Removing…</Button>
      <Button variant="destructive" disabled>Remove job</Button>
    </Example>
    <Example name="A link that looks like a button">
      <Button as="a" href="#button" variant="outline">Open the report</Button>
    </Example>
    <Example name="Only for parts from shadcn-vue: secondary, link, and other sizes">
      <Button variant="secondary">Secondary</Button>
      <Button variant="link">Link</Button>
      <Button variant="outline" size="xs">xs</Button>
      <Button variant="outline" size="sm">sm</Button>
      <Button variant="outline" size="lg">lg</Button>
    </Example>
  </section>
</template>
