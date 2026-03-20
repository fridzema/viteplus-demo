<script setup lang="ts">
import ReactivityPlayground from "@/components/ReactivityPlayground.vue";
import ComponentComposition from "@/components/ComponentComposition.vue";
import AnimationsTransitions from "@/components/AnimationsTransitions.vue";
import AsyncState from "@/components/AsyncState.vue";
import DirectivesShowcase from "@/components/DirectivesShowcase.vue";
import ComposablesLab from "@/components/ComposablesLab.vue";
</script>

<template>
  <!-- Hero -->
  <div class="relative overflow-hidden py-20 sm:py-28">
    <div class="absolute inset-0 -z-10 overflow-hidden">
      <div
        class="absolute -top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-vue-green/10 blur-3xl"
      />
    </div>
    <div class="mx-auto max-w-3xl px-4 text-center sm:px-6">
      <div
        class="mb-6 inline-flex items-center gap-2 rounded-full border border-vue-green/20 bg-vue-green/5 px-4 py-1.5 text-sm font-medium text-vue-green"
      >
        <span class="h-2 w-2 rounded-full bg-vue-green animate-pulse" />
        Vue 3 + Composition API
      </div>
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        Interactive
        <span class="text-vue-green">Vue 3</span>
        Showcase
      </h1>
      <p class="mt-6 text-lg text-text-secondary dark:text-text-secondary-dark">
        Explore Vue 3's most powerful features through live, interactive demos. Each section pairs a
        working example with its source code.
      </p>
      <div class="mt-8 flex justify-center gap-3">
        <a
          href="#reactivity"
          class="inline-flex items-center gap-2 rounded-xl bg-vue-green px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-vue-green/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-vue-green/30"
        >
          Explore demos
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </div>
    </div>
  </div>

  <ReactivityPlayground />
  <ComponentComposition />
  <AnimationsTransitions />
  <AsyncState />
  <DirectivesShowcase />
  <ComposablesLab />

  <!-- Footer -->
  <footer
    class="border-t border-border py-10 text-center text-sm text-text-secondary dark:border-border-dark dark:text-text-secondary-dark"
  >
    Built with Vue 3, Vite+, Tailwind CSS v4, Pinia & VueUse
  </footer>
</template>
