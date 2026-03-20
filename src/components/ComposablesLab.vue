<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from "vue";
import { useDark, useLocalStorage, useIntersectionObserver } from "@vueuse/core";
import { useMousePosition } from "@/composables/useMousePosition";
import SectionWrapper from "./SectionWrapper.vue";

// useMousePosition
const { x, y, elementX, elementY, isInside, trackElement } = useMousePosition();
const trackingArea = ref<HTMLElement | null>(null);
let cleanup: (() => void) | null = null;

onMounted(() => {
  if (trackingArea.value) {
    cleanup = trackElement(trackingArea.value);
  }
});

onUnmounted(() => {
  cleanup?.();
});

// useDark
const isDark = useDark();

// useLocalStorage
const storedName = useLocalStorage("showcase-name", "Vue Explorer");
const storedCount = useLocalStorage("showcase-visit-count", 0);
storedCount.value++;

// useIntersectionObserver
const observedEl = ref<HTMLElement | null>(null);
const isVisible = ref(false);
const visibilityRatio = ref(0);

useIntersectionObserver(
  observedEl,
  ([entry]) => {
    if (entry) {
      isVisible.value = entry.isIntersecting;
      visibilityRatio.value = Math.round(entry.intersectionRatio * 100);
    }
  },
  { threshold: [0, 0.25, 0.5, 0.75, 1] },
);

// Color based on mouse position
const hue = ref(155);
watch([x, y], () => {
  hue.value = (x.value + y.value) % 360;
});

const code = `// useMousePosition (custom)
const { x, y, elementX, elementY, isInside }
  = useMousePosition()

// useDark (VueUse)
const isDark = useDark()

// useLocalStorage (VueUse)
const storedName = useLocalStorage(
  'key', 'default'
)

// useIntersectionObserver (VueUse)
const target = ref(null)
const isVisible = ref(false)

useIntersectionObserver(
  target,
  ([entry]) => {
    isVisible.value = entry.isIntersecting
    ratio.value = entry.intersectionRatio
  },
  { threshold: [0, 0.25, 0.5, 0.75, 1] }
)`;
</script>

<template>
  <SectionWrapper
    id="composables"
    title="Composables Lab"
    description="Live demos of custom and VueUse composables."
    :code="code"
  >
    <div class="space-y-6">
      <!-- useMousePosition -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          useMousePosition
        </h3>
        <div class="mb-2 flex flex-wrap gap-3 text-xs font-mono">
          <span class="rounded-lg bg-surface-code px-2 py-1 dark:bg-surface-code-dark">
            window: ({{ x }}, {{ y }})
          </span>
          <span class="rounded-lg bg-surface-code px-2 py-1 dark:bg-surface-code-dark">
            element: ({{ elementX }}, {{ elementY }})
          </span>
          <span
            class="rounded-lg px-2 py-1"
            :class="
              isInside
                ? 'bg-vue-green/10 text-vue-green'
                : 'bg-surface-code dark:bg-surface-code-dark'
            "
          >
            {{ isInside ? "Inside" : "Outside" }}
          </span>
        </div>
        <div
          ref="trackingArea"
          class="relative h-40 cursor-crosshair overflow-hidden rounded-xl border border-border transition-colors dark:border-border-dark"
          :style="{ background: `oklch(0.95 0.03 ${hue})` }"
        >
          <div
            v-if="isInside"
            class="pointer-events-none absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/80 transition-all duration-75"
            :style="{
              left: `${elementX}px`,
              top: `${elementY}px`,
              background: `oklch(0.6 0.2 ${hue})`,
              boxShadow: `0 0 20px oklch(0.6 0.2 ${hue} / 0.5)`,
            }"
          />
          <span
            class="absolute inset-0 flex items-center justify-center text-sm font-medium opacity-50"
            :class="isInside ? 'opacity-0' : 'opacity-50'"
          >
            Move your cursor here
          </span>
        </div>
      </div>

      <!-- useDark -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          useDark
        </h3>
        <div
          class="flex items-center gap-3 rounded-xl border border-border p-4 transition-all dark:border-border-dark"
        >
          <div
            class="flex h-12 w-12 items-center justify-center rounded-xl text-2xl transition-all"
            :class="isDark ? 'bg-primary-900/30' : 'bg-amber-100'"
          >
            {{ isDark ? "🌙" : "☀️" }}
          </div>
          <div>
            <p class="text-sm font-semibold">
              Current theme: <span class="text-vue-green">{{ isDark ? "Dark" : "Light" }}</span>
            </p>
            <p class="text-xs text-text-secondary dark:text-text-secondary-dark">
              Toggle with the button in the nav bar — state syncs via useDark
            </p>
          </div>
        </div>
      </div>

      <!-- useLocalStorage -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          useLocalStorage
        </h3>
        <div class="space-y-2">
          <div class="flex items-center gap-2">
            <label class="text-xs text-text-secondary dark:text-text-secondary-dark">Name:</label>
            <input
              v-model="storedName"
              class="flex-1 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm outline-none transition-all focus:border-vue-green focus:ring-2 focus:ring-vue-green/20 dark:border-border-dark dark:bg-surface-dark"
            />
          </div>
          <div
            class="flex items-center gap-3 rounded-lg bg-surface-code px-3 py-2 dark:bg-surface-code-dark"
          >
            <span class="text-xs text-text-secondary dark:text-text-secondary-dark">
              Stored as:
            </span>
            <code class="text-xs text-vue-green">"{{ storedName }}"</code>
            <span class="text-xs text-text-secondary dark:text-text-secondary-dark">|</span>
            <span class="text-xs text-text-secondary dark:text-text-secondary-dark">
              Visit count: <strong class="text-vue-green">{{ storedCount }}</strong>
            </span>
          </div>
          <p class="text-xs text-text-secondary italic dark:text-text-secondary-dark">
            Refresh the page — values persist in localStorage
          </p>
        </div>
      </div>

      <!-- useIntersectionObserver -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          useIntersectionObserver
        </h3>
        <div class="mb-2 flex flex-wrap gap-2 text-xs font-mono">
          <span
            class="rounded-lg px-2 py-1"
            :class="
              isVisible
                ? 'bg-vue-green/10 text-vue-green'
                : 'bg-surface-code dark:bg-surface-code-dark'
            "
          >
            {{ isVisible ? "Visible" : "Hidden" }}
          </span>
          <span class="rounded-lg bg-surface-code px-2 py-1 dark:bg-surface-code-dark">
            ratio: {{ visibilityRatio }}%
          </span>
        </div>
        <div
          ref="observedEl"
          class="flex h-24 items-center justify-center rounded-xl border transition-all duration-500"
          :class="
            isVisible
              ? 'scale-100 border-vue-green bg-vue-green/5'
              : 'scale-95 border-border opacity-60 dark:border-border-dark'
          "
        >
          <div class="text-center">
            <div
              class="mx-auto mb-2 h-2 rounded-full bg-vue-green transition-all duration-300"
              :style="{ width: `${visibilityRatio}%`, maxWidth: '200px' }"
            />
            <span class="text-sm font-medium"> {{ visibilityRatio }}% visible </span>
          </div>
        </div>
      </div>
    </div>
  </SectionWrapper>
</template>
