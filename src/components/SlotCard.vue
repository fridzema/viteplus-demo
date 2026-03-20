<script setup lang="ts">
defineProps<{
  title?: string;
  items?: string[];
}>();
</script>

<template>
  <div
    class="rounded-xl border border-border bg-surface p-4 transition-all hover:shadow-lg hover:shadow-vue-green/5 dark:border-border-dark dark:bg-surface-dark"
  >
    <!-- Default slot with fallback -->
    <div class="mb-3 text-sm font-semibold">
      <slot name="header">
        {{ title ?? "Default Header" }}
      </slot>
    </div>

    <!-- Default slot -->
    <div class="text-sm text-text-secondary dark:text-text-secondary-dark">
      <slot>Default content — pass something via the default slot!</slot>
    </div>

    <!-- Scoped slot -->
    <div v-if="items?.length" class="mt-3 space-y-1">
      <slot
        v-for="(item, index) in items"
        :key="item"
        name="item"
        :item="item"
        :index="index"
        :is-last="index === (items?.length ?? 0) - 1"
      >
        <div class="rounded-lg bg-surface-code px-2 py-1 text-xs dark:bg-surface-code-dark">
          {{ item }}
        </div>
      </slot>
    </div>

    <!-- Footer named slot -->
    <div class="mt-3 border-t border-border pt-3 dark:border-border-dark">
      <slot name="footer">
        <span class="text-xs text-text-secondary dark:text-text-secondary-dark"
          >No footer provided</span
        >
      </slot>
    </div>
  </div>
</template>
