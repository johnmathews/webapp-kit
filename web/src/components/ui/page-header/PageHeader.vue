<script setup lang="ts">
// The card is brand/design-system/project/components/PageHeader.
//
// Inside an AppShell the row with the title runs to the page's edges and stays at the top. The
// shell sets --page-pad and --menu-room. Elsewhere both are absent, and the row takes no more room
// than it needs.
defineProps<{
  title: string
  /** One or two sentences that say what the screen holds. */
  lede?: string
}>()

defineSlots<{
  /** The screen's one main button. */
  actions?: () => unknown
  /** What works on the whole screen, such as a period switch. It scrolls away with the content. */
  controls?: () => unknown
}>()
</script>

<!-- `contents`, so that the row can stay at the top for as long as the page scrolls. -->
<template>
  <header data-slot="page-header" class="contents">
    <div
      data-slot="page-header-row"
      class="sticky top-0 z-10 -mx-(--page-pad,0px) mb-1 flex min-h-17 items-center gap-3 border-border bg-background py-1.5 pr-(--page-pad,0px) pl-[var(--menu-room,var(--page-pad,0px))] max-sm:mb-4 max-sm:min-h-14 max-sm:border-b max-sm:bg-card"
    >
      <h1
        class="type-title-1 mr-auto min-w-0 wrap-anywhere max-sm:text-[18px]! max-sm:leading-6! max-sm:tracking-normal!"
      >
        {{ title }}
      </h1>
      <div v-if="$slots.actions" class="flex flex-none items-center gap-2">
        <slot name="actions" />
      </div>
    </div>
    <p v-if="lede" class="type-lead mb-4 max-w-[60ch] text-ink-secondary">{{ lede }}</p>
    <div v-if="$slots.controls" class="mb-4 flex flex-wrap items-center gap-2">
      <slot name="controls" />
    </div>
  </header>
</template>
