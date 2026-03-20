<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import DarkToggle from "./DarkToggle.vue";

const sections = [
  { id: "reactivity", label: "Reactivity" },
  { id: "composition", label: "Composition" },
  { id: "animations", label: "Animations" },
  { id: "async-state", label: "Async & State" },
  { id: "directives", label: "Directives" },
  { id: "composables", label: "Composables" },
];

const activeSection = ref("reactivity");
const isScrolled = ref(false);
const mobileOpen = ref(false);

function onScroll() {
  isScrolled.value = window.scrollY > 10;
}

onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id;
        }
      }
    },
    { rootMargin: "-20% 0px -70% 0px" },
  );

  for (const section of sections) {
    const el = document.getElementById(section.id);
    if (el) observer.observe(el);
  }

  onUnmounted(() => {
    window.removeEventListener("scroll", onScroll);
    observer.disconnect();
  });
});

function scrollTo(id: string) {
  mobileOpen.value = false;
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
</script>

<template>
  <nav
    class="fixed top-0 right-0 left-0 z-40 transition-all duration-300"
    :class="
      isScrolled
        ? 'bg-surface-elevated/80 dark:bg-surface-elevated-dark/80 shadow-lg shadow-black/5 backdrop-blur-xl'
        : 'bg-transparent'
    "
  >
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
      <div class="flex items-center gap-3">
        <div
          class="flex h-9 w-9 items-center justify-center rounded-lg bg-vue-green text-white font-bold"
        >
          V3
        </div>
        <span class="text-lg font-semibold tracking-tight">Vue 3 Showcase</span>
      </div>

      <!-- Desktop nav -->
      <div class="hidden items-center gap-1 md:flex">
        <button
          v-for="section in sections"
          :key="section.id"
          class="relative cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 hover:bg-primary-100 dark:hover:bg-primary-900/30"
          :class="
            activeSection === section.id
              ? 'text-vue-green'
              : 'text-text-secondary dark:text-text-secondary-dark'
          "
          @click="scrollTo(section.id)"
        >
          {{ section.label }}
          <span
            v-if="activeSection === section.id"
            class="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-vue-green transition-all"
          />
        </button>
        <div class="mx-2 h-5 w-px bg-border dark:bg-border-dark" />
        <DarkToggle />
      </div>

      <!-- Mobile menu button -->
      <div class="flex items-center gap-2 md:hidden">
        <DarkToggle />
        <button
          class="rounded-lg p-2 transition-colors hover:bg-primary-100 dark:hover:bg-primary-900/30"
          @click="mobileOpen = !mobileOpen"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              v-if="!mobileOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile dropdown -->
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileOpen"
        class="border-t border-border bg-surface-elevated/95 backdrop-blur-xl md:hidden dark:border-border-dark dark:bg-surface-elevated-dark/95"
      >
        <div class="space-y-1 px-4 py-3">
          <button
            v-for="section in sections"
            :key="section.id"
            class="block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors"
            :class="
              activeSection === section.id
                ? 'bg-vue-green/10 text-vue-green'
                : 'text-text-secondary dark:text-text-secondary-dark'
            "
            @click="scrollTo(section.id)"
          >
            {{ section.label }}
          </button>
        </div>
      </div>
    </Transition>
  </nav>
</template>
