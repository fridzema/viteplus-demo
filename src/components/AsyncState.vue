<script setup lang="ts">
import { onMounted } from "vue";
import { useShowcaseStore } from "@/stores/showcase";
import SectionWrapper from "./SectionWrapper.vue";

const store = useShowcaseStore();

onMounted(() => {
  if (store.posts.length === 0) {
    void store.fetchPosts();
  }
});

const code = `// Pinia store with persisted favorites
const store = useShowcaseStore()

// In the store:
const posts = ref<Post[]>([])
const loading = ref(false)
const favoriteIds = ref<number[]>(
  JSON.parse(localStorage.getItem('favs') ?? '[]')
)

const favoritePosts = computed(() =>
  posts.value.filter(p =>
    favoriteIds.value.includes(p.id)
  )
)

async function fetchPosts() {
  loading.value = true
  const res = await fetch(url)
  posts.value = await res.json()
  loading.value = false
}`;
</script>

<template>
  <SectionWrapper
    id="async-state"
    title="Async & State"
    description="Pinia store with persisted state, async data fetching, and loading/error states."
    :code="code"
  >
    <div class="space-y-4">
      <!-- Store info -->
      <div class="flex flex-wrap items-center gap-3">
        <div class="rounded-xl bg-vue-green/10 px-3 py-1.5 text-sm font-medium text-vue-green">
          Favorites: {{ store.favoriteCount }}
        </div>
        <button
          class="rounded-xl border border-border px-3 py-1.5 text-sm font-medium transition-all hover:border-vue-green hover:text-vue-green active:scale-95 dark:border-border-dark"
          :disabled="store.loading"
          @click="store.fetchPosts()"
        >
          {{ store.loading ? "Loading..." : "Refetch" }}
        </button>
      </div>

      <!-- Loading state -->
      <div v-if="store.loading" class="space-y-3">
        <div
          v-for="i in 3"
          :key="i"
          class="animate-pulse rounded-xl border border-border p-4 dark:border-border-dark"
        >
          <div class="mb-2 h-4 w-2/3 rounded-lg bg-surface-code dark:bg-surface-code-dark" />
          <div class="h-3 w-full rounded-lg bg-surface-code dark:bg-surface-code-dark" />
          <div class="mt-1 h-3 w-4/5 rounded-lg bg-surface-code dark:bg-surface-code-dark" />
        </div>
      </div>

      <!-- Error state -->
      <div
        v-else-if="store.error"
        class="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 dark:border-red-800 dark:bg-red-950 dark:text-red-400"
      >
        Error: {{ store.error }}
        <button class="ml-2 underline" @click="store.fetchPosts()">Retry</button>
      </div>

      <!-- Posts list -->
      <TransitionGroup
        v-else
        tag="div"
        class="space-y-2"
        enter-active-class="transition-all duration-300"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
      >
        <div
          v-for="post in store.posts"
          :key="post.id"
          class="group rounded-xl border border-border p-4 transition-all hover:border-vue-green/30 hover:shadow-md dark:border-border-dark"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0 flex-1">
              <h4 class="truncate text-sm font-semibold">{{ post.title }}</h4>
              <p
                class="mt-1 line-clamp-2 text-xs text-text-secondary dark:text-text-secondary-dark"
              >
                {{ post.body }}
              </p>
            </div>
            <button
              class="shrink-0 rounded-lg p-2 transition-all hover:scale-110 active:scale-90"
              :class="
                store.isFavorite(post.id)
                  ? 'text-rose-500'
                  : 'text-text-secondary dark:text-text-secondary-dark opacity-50 group-hover:opacity-100'
              "
              @click="store.toggleFavorite(post.id)"
            >
              <svg
                class="h-5 w-5"
                viewBox="0 0 24 24"
                :fill="store.isFavorite(post.id) ? 'currentColor' : 'none'"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                />
              </svg>
            </button>
          </div>
        </div>
      </TransitionGroup>

      <!-- Persisted favorites -->
      <div v-if="store.favoritePosts.length > 0" class="mt-4">
        <h4 class="mb-2 text-sm font-semibold text-text-secondary dark:text-text-secondary-dark">
          Persisted Favorites (localStorage)
        </h4>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="fav in store.favoritePosts"
            :key="fav.id"
            class="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-600 dark:bg-rose-950/50 dark:text-rose-400"
          >
            {{ fav.title.slice(0, 25) }}...
          </span>
        </div>
      </div>
    </div>
  </SectionWrapper>
</template>
