<script setup lang="ts">
// AppShell and PageHeader fill a window, so they have a page of their own: /gallery.html?show=frame.
// The app in it, Home Upkeep, is invented.
import {
  CalendarIcon,
  CircleUserIcon,
  DoorOpenIcon,
  HouseIcon,
  LayoutDashboardIcon,
  ListChecksIcon,
  LogOutIcon,
  SettingsIcon,
  TruckIcon,
} from '@lucide/vue'
import { computed, ref } from 'vue'

import { AppShell } from '@/components/ui/app-shell'
import type { ShellItem } from '@/components/ui/app-shell'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PageHeader } from '@/components/ui/page-header'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const signedOut = ref(false)
const sections: ShellItem[][] = [
  [
    { label: 'Overview', icon: LayoutDashboardIcon, href: '#overview' },
    { label: 'Jobs', icon: ListChecksIcon, href: '#jobs' },
    { label: 'Calendar', icon: CalendarIcon, href: '#calendar' },
  ],
  [
    { label: 'Rooms', icon: DoorOpenIcon, href: '#rooms' },
    { label: 'Suppliers', icon: TruckIcon, href: '#suppliers' },
  ],
]
const foot: ShellItem[] = [
  { label: 'Profile', icon: CircleUserIcon, href: '#profile' },
  { label: 'Settings', icon: SettingsIcon, href: '#settings' },
  { label: 'Sign out', icon: LogOutIcon, onSelect: () => (signedOut.value = true) },
]

const current = ref(location.hash || '#jobs')
const title = computed(
  () => [...sections.flat(), ...foot].find(({ href }) => href === current.value)?.label ?? 'Jobs',
)
const tab = ref('general')
const JOBS = [
  ['Descale the kettle', 'Kitchen', '22 Dec'],
  ['Test the smoke alarms', 'Hall', '28 Dec'],
  ['Clean the extractor filter', 'Kitchen', '30 Dec'],
  ['Bleed the radiators', 'Living room', '4 Jan'],
  ['Service the boiler', 'Loft', '12 Jan'],
  ['Clear the gutters', 'Outside', '16 Jan'],
  ['Replace the water filter', 'Kitchen', '19 Jan'],
  ['Reseal the shower', 'Bathroom', '23 Jan'],
  ['Oil the door hinges', 'Hall', '30 Jan'],
  ['Clean the shower head', 'Bathroom', '2 Feb'],
  ['Deep clean the oven', 'Kitchen', '6 Feb'],
  ['Check the roof tiles', 'Outside', '13 Feb'],
  ['Wash the curtains', 'Living room', '20 Feb'],
  ['Defrost the freezer', 'Kitchen', '27 Feb'],
  ['Sweep the chimney', 'Living room', '6 Mar'],
  ['Paint the fence', 'Outside', '10 Apr'],
]
</script>

<template>
  <AppShell
    name="Home Upkeep"
    :sections="sections"
    :foot="foot"
    :current="current"
    @navigate="(href) => (current = href)"
  >
    <template #mark>
      <span class="grid size-6 place-items-center rounded-[6px] bg-primary text-primary-foreground">
        <HouseIcon class="size-4" />
      </span>
    </template>

    <template v-if="title === 'Settings'">
      <PageHeader title="Settings" />
      <Tabs v-model="tab">
        <TabsList aria-label="Settings">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="reminders">Reminders</TabsTrigger>
          <TabsTrigger value="household">Household</TabsTrigger>
        </TabsList>
        <TabsContent value="general">
          <section class="grid gap-1 rounded-md bg-card p-4 shadow-card sm:max-w-96 sm:p-5">
            <label for="home" class="type-label">Name of the home</label>
            <Input id="home" default-value="12 Orchard Lane" autocomplete="off" />
          </section>
        </TabsContent>
        <TabsContent value="reminders"><p>A reminder comes a week before a job.</p></TabsContent>
        <TabsContent value="household"><p>Two people share this home.</p></TabsContent>
      </Tabs>
    </template>

    <template v-else-if="title === 'Jobs'">
      <PageHeader title="Jobs" lede="What the home needs, and when each job is due.">
        <template #actions><Button>Add a job</Button></template>
      </PageHeader>
      <ul class="rounded-md bg-card px-4 shadow-card">
        <li
          v-for="[job, room, due] in JOBS"
          :key="job"
          class="flex min-h-15 items-center gap-3 not-first:border-t"
        >
          <span class="mr-auto min-w-0 font-semibold">{{ job }}</span>
          <span class="text-ink-secondary max-sm:hidden">{{ room }}</span>
          <span class="w-14 flex-none text-right tabular-nums">{{ due }}</span>
        </li>
      </ul>
    </template>

    <template v-else>
      <PageHeader :title="title" />
      <section class="grid gap-3 rounded-md bg-card p-4 shadow-card sm:p-5">
        <p>This page is not drawn. Only Jobs and Settings are.</p>
        <Skeleton class="h-4 max-w-80" />
        <Skeleton class="h-4 max-w-60" />
      </section>
    </template>
    <p v-if="signedOut" role="status" class="mt-4">You are signed out, in this example.</p>
  </AppShell>
</template>
