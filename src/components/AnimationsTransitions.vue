<script setup lang="ts">
import { ref, nextTick } from "vue";
import SectionWrapper from "./SectionWrapper.vue";

// Toggle transition
const showBox = ref(true);

// List transition
let nextId = 4;
const listItems = ref([
  { id: 1, text: "Vue" },
  { id: 2, text: "React" },
  { id: 3, text: "Svelte" },
]);

function addItem() {
  const names = ["Angular", "Solid", "Qwik", "Astro", "Nuxt", "Remix", "Next"];
  const name = names[Math.floor(Math.random() * names.length)]!;
  const pos = Math.floor(Math.random() * (listItems.value.length + 1));
  listItems.value.splice(pos, 0, { id: nextId++, text: name });
}

function removeItem(id: number) {
  listItems.value = listItems.value.filter((item) => item.id !== id);
}

function shuffle() {
  const arr = [...listItems.value];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  listItems.value = arr;
}

// Motion demo
const motionVisible = ref(false);
function toggleMotion() {
  motionVisible.value = false;
  void nextTick(() => {
    motionVisible.value = true;
  });
}

const code = `<!-- Transition -->
<Transition name="fade-scale">
  <div v-if="showBox" class="box" />
</Transition>

<!-- TransitionGroup for lists -->
<TransitionGroup name="list" tag="div">
  <div v-for="item in items" :key="item.id">
    {{ item.text }}
  </div>
</TransitionGroup>

<!-- @vueuse/motion -->
<div
  v-if="visible"
  v-motion
  :initial="{ opacity: 0, y: 50 }"
  :enter="{ opacity: 1, y: 0 }"
  :leave="{ opacity: 0, y: -50 }"
/>`;
</script>

<template>
  <SectionWrapper
    id="animations"
    title="Animations & Transitions"
    description="Vue's Transition, TransitionGroup, and @vueuse/motion for enter/leave effects."
    :code="code"
  >
    <div class="space-y-6">
      <!-- Single element transition -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          &lt;Transition&gt; — toggle element
        </h3>
        <button
          class="mb-3 rounded-xl border border-border px-4 py-2 text-sm font-medium transition-all hover:border-vue-green hover:text-vue-green active:scale-95 dark:border-border-dark"
          @click="showBox = !showBox"
        >
          {{ showBox ? "Hide" : "Show" }}
        </button>
        <Transition
          enter-active-class="transition-all duration-500 ease-out"
          enter-from-class="opacity-0 scale-50 rotate-12"
          enter-to-class="opacity-100 scale-100 rotate-0"
          leave-active-class="transition-all duration-300 ease-in"
          leave-from-class="opacity-100 scale-100 rotate-0"
          leave-to-class="opacity-0 scale-50 -rotate-12"
        >
          <div
            v-if="showBox"
            class="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-vue-green to-vue-green-dark text-2xl font-bold text-white shadow-lg shadow-vue-green/30"
          >
            Vue
          </div>
        </Transition>
      </div>

      <!-- TransitionGroup list -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          &lt;TransitionGroup&gt; — animated list
        </h3>
        <div class="mb-3 flex gap-2">
          <button
            class="rounded-lg border border-border px-3 py-1.5 text-xs font-medium transition-all hover:border-vue-green hover:text-vue-green active:scale-95 dark:border-border-dark"
            @click="addItem"
          >
            + Add
          </button>
          <button
            class="rounded-lg border border-border px-3 py-1.5 text-xs font-medium transition-all hover:border-vue-green hover:text-vue-green active:scale-95 dark:border-border-dark"
            @click="shuffle"
          >
            Shuffle
          </button>
        </div>
        <TransitionGroup
          tag="div"
          class="relative space-y-2"
          enter-active-class="transition-all duration-300"
          enter-from-class="opacity-0 -translate-x-8"
          enter-to-class="opacity-100 translate-x-0"
          leave-active-class="transition-all duration-200 absolute w-full"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0 translate-x-8"
          move-class="transition-all duration-300"
        >
          <div
            v-for="item in listItems"
            :key="item.id"
            class="group flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-2.5 transition-colors hover:border-vue-green/30 dark:border-border-dark dark:bg-surface-dark"
          >
            <span class="text-sm font-medium">{{ item.text }}</span>
            <button
              class="rounded-lg p-1 text-text-secondary opacity-0 transition-all hover:bg-red-50 hover:text-red-500 group-hover:opacity-100 dark:text-text-secondary-dark dark:hover:bg-red-950"
              @click="removeItem(item.id)"
            >
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </TransitionGroup>
      </div>

      <!-- VueUse Motion -->
      <div>
        <h3 class="mb-3 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          @vueuse/motion
        </h3>
        <button
          class="mb-3 rounded-xl border border-border px-4 py-2 text-sm font-medium transition-all hover:border-vue-green hover:text-vue-green active:scale-95 dark:border-border-dark"
          @click="toggleMotion"
        >
          Replay animation
        </button>
        <div class="flex gap-3">
          <div
            v-if="motionVisible"
            v-motion
            :initial="{ opacity: 0, y: 40, scale: 0.8 }"
            :enter="{ opacity: 1, y: 0, scale: 1, transition: { delay: 0, duration: 500 } }"
            class="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 text-sm font-bold text-white shadow-lg"
          >
            1
          </div>
          <div
            v-if="motionVisible"
            v-motion
            :initial="{ opacity: 0, y: 40, scale: 0.8 }"
            :enter="{ opacity: 1, y: 0, scale: 1, transition: { delay: 150, duration: 500 } }"
            class="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-vue-green to-vue-green-dark text-sm font-bold text-white shadow-lg"
          >
            2
          </div>
          <div
            v-if="motionVisible"
            v-motion
            :initial="{ opacity: 0, y: 40, scale: 0.8 }"
            :enter="{ opacity: 1, y: 0, scale: 1, transition: { delay: 300, duration: 500 } }"
            class="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-sm font-bold text-white shadow-lg"
          >
            3
          </div>
        </div>
      </div>
    </div>
  </SectionWrapper>
</template>
