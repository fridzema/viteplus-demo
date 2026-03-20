import { defineStore } from "pinia";
import { ref, computed } from "vue";

export interface Post {
  id: number;
  title: string;
  body: string;
}

export const useShowcaseStore = defineStore("showcase", () => {
  const posts = ref<Post[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const favoriteIds = ref<number[]>(
    JSON.parse(localStorage.getItem("showcase-favorites") ?? "[]") as number[],
  );

  const favoritePosts = computed(() => posts.value.filter((p) => favoriteIds.value.includes(p.id)));

  const favoriteCount = computed(() => favoriteIds.value.length);

  function toggleFavorite(id: number) {
    const idx = favoriteIds.value.indexOf(id);
    if (idx === -1) {
      favoriteIds.value.push(id);
    } else {
      favoriteIds.value.splice(idx, 1);
    }
    localStorage.setItem("showcase-favorites", JSON.stringify(favoriteIds.value));
  }

  function isFavorite(id: number): boolean {
    return favoriteIds.value.includes(id);
  }

  async function fetchPosts() {
    loading.value = true;
    error.value = null;
    try {
      // Simulate network delay for demo purposes
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=6");
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      posts.value = (await response.json()) as Post[];
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Unknown error";
    } finally {
      loading.value = false;
    }
  }

  return {
    posts,
    loading,
    error,
    favoriteIds,
    favoritePosts,
    favoriteCount,
    toggleFavorite,
    isFavorite,
    fetchPosts,
  };
});
