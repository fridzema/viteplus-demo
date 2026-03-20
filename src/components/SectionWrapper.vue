<script setup lang="ts">
defineProps<{
  id: string;
  title: string;
  description: string;
  code: string;
}>();
</script>

<template>
  <section :id="id" class="scroll-mt-20 py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <!-- Section header -->
      <div class="mb-10">
        <h2 class="text-2xl font-bold tracking-tight sm:text-3xl">
          {{ title }}
        </h2>
        <p class="mt-2 text-text-secondary dark:text-text-secondary-dark">
          {{ description }}
        </p>
      </div>

      <!-- Split panel -->
      <div class="grid gap-6 lg:grid-cols-2">
        <!-- Demo panel -->
        <div
          class="rounded-2xl border border-border bg-surface-elevated p-6 transition-colors dark:border-border-dark dark:bg-surface-elevated-dark"
        >
          <slot />
        </div>

        <!-- Code panel -->
        <div
          class="overflow-hidden rounded-2xl border border-border bg-surface-code transition-colors dark:border-border-dark dark:bg-surface-code-dark"
        >
          <div
            class="flex items-center gap-2 border-b border-border px-4 py-2.5 dark:border-border-dark"
          >
            <span class="h-3 w-3 rounded-full bg-red-400/60" />
            <span class="h-3 w-3 rounded-full bg-yellow-400/60" />
            <span class="h-3 w-3 rounded-full bg-green-400/60" />
            <span class="ml-2 text-xs text-text-secondary dark:text-text-secondary-dark">
              {{ title }}.vue
            </span>
          </div>
          <pre class="overflow-x-auto p-4 text-[13px] leading-relaxed"><code>{{ code }}</code></pre>
        </div>
      </div>
    </div>
  </section>
</template>
