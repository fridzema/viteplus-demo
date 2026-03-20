<script setup lang="ts">
import { ref, provide, inject, computed, type Component, markRaw } from "vue";
import SectionWrapper from "./SectionWrapper.vue";
import SlotCard from "./SlotCard.vue";

// --- Provide / Inject ---
const themeColor = ref("vue-green");
const themeColors = ["vue-green", "primary-500", "amber-500", "rose-500"];
provide("themeColor", themeColor);

// Child component that injects
const InjectedChild = markRaw({
  setup() {
    const color = inject<typeof themeColor>("themeColor");
    return { color };
  },
  template: `<div class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm" :class="'bg-' + color + '/10 text-' + color">
    <span class="h-3 w-3 rounded-full" :class="'bg-' + color" />
    Injected color: <strong>{{ color }}</strong>
  </div>`,
});

// --- Dynamic components ---
const TabA = markRaw({
  template: `<div class="rounded-xl bg-vue-green/10 p-4 text-sm text-vue-green">
    <strong>Tab A</strong> — I'm a dynamic component rendered with &lt;component :is&gt;
  </div>`,
});

const TabB = markRaw({
  template: `<div class="rounded-xl bg-primary-500/10 p-4 text-sm text-primary-500">
    <strong>Tab B</strong> — Switching tabs uses Vue's dynamic component system
  </div>`,
});

const TabC = markRaw({
  template: `<div class="rounded-xl bg-amber-500/10 p-4 text-sm text-amber-600 dark:text-amber-400">
    <strong>Tab C</strong> — Each tab is a separate component definition
  </div>`,
});

const tabs: { label: string; component: Component }[] = [
  { label: "Tab A", component: TabA },
  { label: "Tab B", component: TabB },
  { label: "Tab C", component: TabC },
];

const activeTab = ref(0);
const currentComponent = computed(() => tabs[activeTab.value]?.component);

const slotItems = ["TypeScript", "Composition API", "Reactivity"];

const code = `<!-- Slots: default, named, scoped -->
<SlotCard :items="items">
  <template #header>Custom Header</template>
  <template #item="{ item, index }">
    {{ index + 1 }}. {{ item }}
  </template>
  <template #footer>Custom Footer</template>
</SlotCard>

<!-- Provide / Inject -->
const themeColor = ref('vue-green')
provide('themeColor', themeColor)
// In child:
const color = inject('themeColor')

<!-- Dynamic components -->
<component :is="tabs[active].component" />`;
</script>

<template>
  <SectionWrapper
    id="composition"
    title="Component Composition"
    description="Slots (default, named, scoped), provide/inject, and dynamic components."
    :code="code"
  >
    <div class="space-y-6">
      <!-- Slots demo -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          Slots
        </h3>
        <SlotCard :items="slotItems">
          <template #header>
            <span class="text-vue-green">Custom Header via Named Slot</span>
          </template>
          <p>This is <strong>default slot</strong> content.</p>
          <template #item="{ item, index, isLast }">
            <div
              class="flex items-center gap-2 rounded-lg px-2 py-1 text-xs transition-all hover:bg-vue-green/10"
              :class="{ 'border-b border-border dark:border-border-dark': !isLast }"
            >
              <span
                class="flex h-5 w-5 items-center justify-center rounded-full bg-vue-green/20 text-[10px] font-bold text-vue-green"
              >
                {{ index + 1 }}
              </span>
              <span class="font-medium">{{ item }}</span>
              <span class="text-text-secondary dark:text-text-secondary-dark">(scoped slot)</span>
            </div>
          </template>
          <template #footer>
            <span class="text-xs font-medium text-vue-green">Custom footer via #footer slot</span>
          </template>
        </SlotCard>
      </div>

      <!-- Provide/Inject -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          Provide / Inject
        </h3>
        <div class="mb-3 flex flex-wrap gap-2">
          <button
            v-for="color in themeColors"
            :key="color"
            class="rounded-lg border border-border px-3 py-1.5 text-xs font-medium transition-all hover:scale-105 active:scale-95 dark:border-border-dark"
            :class="themeColor === color ? 'ring-2 ring-' + color + ' bg-' + color + '/10' : ''"
            @click="themeColor = color"
          >
            {{ color }}
          </button>
        </div>
        <component :is="InjectedChild" />
      </div>

      <!-- Dynamic components -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          Dynamic Components
        </h3>
        <div class="mb-3 flex gap-1 rounded-xl bg-surface-code p-1 dark:bg-surface-code-dark">
          <button
            v-for="(tab, i) in tabs"
            :key="tab.label"
            class="flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-all"
            :class="
              activeTab === i
                ? 'bg-surface-elevated shadow-sm dark:bg-surface-elevated-dark'
                : 'text-text-secondary hover:text-text-primary dark:text-text-secondary-dark dark:hover:text-text-primary-dark'
            "
            @click="activeTab = i"
          >
            {{ tab.label }}
          </button>
        </div>
        <Transition
          enter-active-class="transition-all duration-200"
          enter-from-class="opacity-0 translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition-all duration-150"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
          mode="out-in"
        >
          <component :is="currentComponent" :key="activeTab" />
        </Transition>
      </div>
    </div>
  </SectionWrapper>
</template>
