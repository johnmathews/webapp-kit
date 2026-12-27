<script setup lang="ts">
import { ref } from 'vue'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Example from './Example.vue'

const row = ref('general')
const upright = ref('general')
</script>

<template>
  <section class="grid gap-4 rounded-md bg-card p-4 sm:p-5" aria-labelledby="tabs">
    <h2 id="tabs" class="type-title-2">Tabs</h2>
    <Example name="In a row, under a page’s title">
      <Tabs v-model="row" class="w-full">
        <TabsList aria-label="Settings, in a row">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="reminders">Reminders</TabsTrigger>
          <TabsTrigger value="household">Household</TabsTrigger>
          <TabsTrigger value="connections">Connections</TabsTrigger>
        </TabsList>
        <TabsContent value="general">The name of the home, and its address.</TabsContent>
        <TabsContent value="reminders">When a reminder comes.</TabsContent>
        <TabsContent value="household">Who shares this home.</TabsContent>
        <TabsContent value="connections">Which calendars show the jobs.</TabsContent>
      </Tabs>
    </Example>
    <Example name="Upright, down the left of a dialog">
      <Tabs v-model="upright" orientation="vertical">
        <TabsList aria-label="Settings, upright">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="reminders">Reminders</TabsTrigger>
        </TabsList>
        <TabsContent value="general">The name of the home, and its address.</TabsContent>
        <TabsContent value="reminders">When a reminder comes.</TabsContent>
      </Tabs>
    </Example>
  </section>
</template>
