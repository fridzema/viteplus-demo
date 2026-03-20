<script setup lang="ts">
import { ref } from "vue";
import SectionWrapper from "./SectionWrapper.vue";

// v-model deep dive
const text = ref("Hello Vue!");
const checked = ref(true);
const selected = ref("vue");
const multiSelect = ref(["typescript"]);

const frameworks = ["vue", "react", "svelte", "angular"];
const languages = ["typescript", "javascript", "rust", "go"];

// v-intersect demo
const intersectedElements = ref<Set<number>>(new Set());
function onIntersect(index: number, isIntersecting: boolean) {
  if (isIntersecting) {
    intersectedElements.value.add(index);
  } else {
    intersectedElements.value.delete(index);
  }
}

const code = `<!-- Custom directives -->
<div v-highlight="'oklch(0.9 0.1 200)'">
  Hover to highlight
</div>

<button v-tooltip="'Click me!'">
  Hover for tooltip
</button>

<div v-intersect="onIntersect">
  Observe visibility
</div>

<!-- v-model deep dive -->
<input v-model="text" />         <!-- string -->
<input v-model.number="num" />   <!-- number -->
<input v-model.trim="str" />     <!-- trimmed -->
<select v-model="selected">      <!-- select -->
<input type="checkbox"            <!-- multi -->
  v-model="multiSelect"
  value="ts" />`;
</script>

<template>
  <SectionWrapper
    id="directives"
    title="Directives Showcase"
    description="Custom directives and a deep dive into v-model."
    :code="code"
  >
    <div class="space-y-6">
      <!-- v-highlight -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          v-highlight — hover effect
        </h3>
        <div class="flex flex-wrap gap-3">
          <div
            v-highlight="'oklch(0.92 0.08 155)'"
            class="cursor-pointer rounded-xl border border-border px-4 py-2.5 text-sm font-medium transition-all dark:border-border-dark"
          >
            Green highlight
          </div>
          <div
            v-highlight="'oklch(0.92 0.1 250)'"
            class="cursor-pointer rounded-xl border border-border px-4 py-2.5 text-sm font-medium transition-all dark:border-border-dark"
          >
            Blue highlight
          </div>
          <div
            v-highlight="'oklch(0.92 0.1 30)'"
            class="cursor-pointer rounded-xl border border-border px-4 py-2.5 text-sm font-medium transition-all dark:border-border-dark"
          >
            Red highlight
          </div>
        </div>
      </div>

      <!-- v-tooltip -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          v-tooltip — hover info
        </h3>
        <div class="flex flex-wrap gap-3">
          <button
            v-tooltip="'I am a custom directive tooltip!'"
            class="rounded-xl border border-border px-4 py-2.5 text-sm font-medium transition-all hover:border-vue-green hover:text-vue-green active:scale-95 dark:border-border-dark"
          >
            Hover me
          </button>
          <button
            v-tooltip="'Tooltips update reactively'"
            class="rounded-xl border border-border px-4 py-2.5 text-sm font-medium transition-all hover:border-primary-500 hover:text-primary-500 active:scale-95 dark:border-border-dark"
          >
            Me too
          </button>
          <button
            v-tooltip="`Text: ${text}`"
            class="rounded-xl border border-border px-4 py-2.5 text-sm font-medium transition-all hover:border-amber-500 hover:text-amber-500 active:scale-95 dark:border-border-dark"
          >
            Dynamic tooltip
          </button>
        </div>
      </div>

      <!-- v-intersect -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          v-intersect — visibility observer
        </h3>
        <div class="flex gap-2">
          <div
            v-for="i in 4"
            :key="i"
            v-intersect="(visible: boolean) => onIntersect(i, visible)"
            class="flex h-14 w-14 items-center justify-center rounded-xl border text-sm font-bold transition-all duration-500"
            :class="
              intersectedElements.has(i)
                ? 'scale-100 border-vue-green bg-vue-green/10 text-vue-green'
                : 'scale-90 border-border text-text-secondary opacity-50 dark:border-border-dark'
            "
          >
            {{ i }}
          </div>
        </div>
      </div>

      <!-- v-model deep dive -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          v-model deep dive
        </h3>
        <div class="space-y-3">
          <!-- Text input -->
          <div>
            <label class="mb-1 block text-xs text-text-secondary dark:text-text-secondary-dark"
              >v-model (text)</label
            >
            <input
              v-model="text"
              class="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none transition-all focus:border-vue-green focus:ring-2 focus:ring-vue-green/20 dark:border-border-dark dark:bg-surface-dark"
            />
            <p class="mt-1 font-mono text-xs text-text-secondary dark:text-text-secondary-dark">
              → "{{ text }}"
            </p>
          </div>

          <!-- Checkbox -->
          <div class="flex items-center gap-2">
            <input v-model="checked" type="checkbox" class="h-4 w-4 rounded accent-vue-green" />
            <label class="text-sm">
              v-model (checkbox): <span class="font-mono text-vue-green">{{ checked }}</span>
            </label>
          </div>

          <!-- Select -->
          <div>
            <label class="mb-1 block text-xs text-text-secondary dark:text-text-secondary-dark"
              >v-model (select)</label
            >
            <select
              v-model="selected"
              class="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none transition-all focus:border-vue-green dark:border-border-dark dark:bg-surface-dark"
            >
              <option v-for="fw in frameworks" :key="fw" :value="fw">{{ fw }}</option>
            </select>
            <p class="mt-1 font-mono text-xs text-text-secondary dark:text-text-secondary-dark">
              → "{{ selected }}"
            </p>
          </div>

          <!-- Multi-checkbox -->
          <div>
            <label class="mb-2 block text-xs text-text-secondary dark:text-text-secondary-dark"
              >v-model (multi checkbox)</label
            >
            <div class="flex flex-wrap gap-3">
              <label
                v-for="lang in languages"
                :key="lang"
                class="flex cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium transition-all dark:border-border-dark"
                :class="
                  multiSelect.includes(lang)
                    ? 'border-vue-green bg-vue-green/10 text-vue-green'
                    : ''
                "
              >
                <input v-model="multiSelect" type="checkbox" :value="lang" class="hidden" />
                {{ lang }}
              </label>
            </div>
            <p class="mt-1 font-mono text-xs text-text-secondary dark:text-text-secondary-dark">
              → {{ JSON.stringify(multiSelect) }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </SectionWrapper>
</template>
