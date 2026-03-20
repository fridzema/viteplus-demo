<script setup lang="ts">
import { ref, computed, watch } from "vue";
import SectionWrapper from "./SectionWrapper.vue";

const name = ref("Vue");
const count = ref(0);
const multiplier = ref(2);

const doubled = computed(() => count.value * multiplier.value);
const greeting = computed(() => (name.value ? `Hello, ${name.value}!` : "Type your name..."));

const watchLog = ref<string[]>([]);

watch(count, (newVal, oldVal) => {
  watchLog.value.unshift(`count: ${oldVal} → ${newVal}`);
  if (watchLog.value.length > 5) watchLog.value.pop();
});

watch(name, (newVal) => {
  watchLog.value.unshift(`name → "${newVal}"`);
  if (watchLog.value.length > 5) watchLog.value.pop();
});

const code = `const name = ref('Vue')
const count = ref(0)
const multiplier = ref(2)

const doubled = computed(
  () => count.value * multiplier.value
)

const greeting = computed(
  () => name.value
    ? \`Hello, \${name.value}!\`
    : 'Type your name...'
)

watch(count, (newVal, oldVal) => {
  watchLog.value.unshift(
    \`count: \${oldVal} → \${newVal}\`
  )
})`;
</script>

<template>
  <SectionWrapper
    id="reactivity"
    title="Reactivity Playground"
    description="Live input binding, computed properties, and watchers with visual feedback."
    :code="code"
  >
    <div class="space-y-6">
      <!-- Name binding -->
      <div>
        <label
          class="mb-2 block text-sm font-medium text-text-secondary dark:text-text-secondary-dark"
        >
          Two-way binding with v-model
        </label>
        <input
          v-model="name"
          type="text"
          placeholder="Type your name..."
          class="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm outline-none transition-all focus:border-vue-green focus:ring-2 focus:ring-vue-green/20 dark:border-border-dark dark:bg-surface-dark"
        />
        <p
          class="mt-3 text-xl font-semibold transition-all"
          :class="
            name
              ? 'text-vue-green scale-100'
              : 'text-text-secondary scale-95 dark:text-text-secondary-dark'
          "
        >
          {{ greeting }}
        </p>
      </div>

      <!-- Counter with computed -->
      <div>
        <label
          class="mb-2 block text-sm font-medium text-text-secondary dark:text-text-secondary-dark"
        >
          Computed property: count × multiplier
        </label>
        <div class="flex items-center gap-3">
          <button
            class="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-lg font-bold transition-all hover:border-vue-green hover:text-vue-green active:scale-90 dark:border-border-dark dark:bg-surface-dark"
            @click="count--"
          >
            −
          </button>
          <div
            class="flex h-10 min-w-[3rem] items-center justify-center rounded-xl bg-vue-green/10 px-3 font-mono text-lg font-bold text-vue-green tabular-nums transition-all"
          >
            {{ count }}
          </div>
          <button
            class="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-lg font-bold transition-all hover:border-vue-green hover:text-vue-green active:scale-90 dark:border-border-dark dark:bg-surface-dark"
            @click="count++"
          >
            +
          </button>
          <span class="text-text-secondary dark:text-text-secondary-dark">×</span>
          <input
            v-model.number="multiplier"
            type="range"
            min="1"
            max="10"
            class="flex-1 accent-vue-green"
          />
          <span class="w-6 text-center font-mono text-sm tabular-nums">{{ multiplier }}</span>
        </div>
        <div class="mt-3 flex items-center gap-2">
          <span class="text-sm text-text-secondary dark:text-text-secondary-dark">Result:</span>
          <span
            class="inline-flex items-center rounded-lg bg-primary-100 px-3 py-1 font-mono text-lg font-bold text-primary-700 transition-all dark:bg-primary-900/30 dark:text-primary-300"
          >
            {{ doubled }}
          </span>
        </div>
      </div>

      <!-- Watcher log -->
      <div>
        <label
          class="mb-2 block text-sm font-medium text-text-secondary dark:text-text-secondary-dark"
        >
          Watcher log (last 5 changes)
        </label>
        <div class="space-y-1.5">
          <TransitionGroup
            enter-active-class="transition-all duration-300"
            enter-from-class="opacity-0 -translate-x-4"
            enter-to-class="opacity-100 translate-x-0"
            leave-active-class="transition-all duration-200"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <div
              v-for="(log, i) in watchLog"
              :key="log + i"
              class="rounded-lg bg-surface-code px-3 py-1.5 font-mono text-xs dark:bg-surface-code-dark"
              :style="{ opacity: 1 - i * 0.15 }"
            >
              {{ log }}
            </div>
          </TransitionGroup>
          <div
            v-if="watchLog.length === 0"
            class="rounded-lg bg-surface-code px-3 py-1.5 text-xs text-text-secondary italic dark:bg-surface-code-dark dark:text-text-secondary-dark"
          >
            Change values to see watcher output...
          </div>
        </div>
      </div>
    </div>
  </SectionWrapper>
</template>
