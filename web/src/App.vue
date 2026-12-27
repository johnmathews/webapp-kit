<script setup lang="ts">
import { LayoutDashboardIcon } from '@lucide/vue'

import { APP_NAME } from '@/app'
import { AppShell } from '@/components/ui/app-shell'
import { PageHeader } from '@/components/ui/page-header'

const inDevelopment = import.meta.env.DEV
const SECTIONS = [[{ label: 'Overview', icon: LayoutDashboardIcon, href: '/' }]]
</script>

<template>
  <AppShell :name="APP_NAME" :sections="SECTIONS" current="/">
    <template #mark><img src="/favicon.svg" alt="" class="size-6" /></template>
    <PageHeader title="Overview" />
    <div class="grid max-w-[65ch] gap-2">
      <p>The app’s first page goes here.</p>
      <p v-if="inDevelopment">
        <a href="/gallery.html" class="font-semibold text-brand underline underline-offset-3">
          Open the gallery
        </a>
      </p>
    </div>
  </AppShell>
</template>
