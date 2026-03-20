import type { Directive } from "vue";

export const vIntersect: Directive<
  HTMLElement & { _intersectObserver?: IntersectionObserver },
  (isIntersecting: boolean, entry: IntersectionObserverEntry) => void
> = {
  mounted(el, binding) {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          binding.value(entry.isIntersecting, entry);
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    el._intersectObserver = observer;
  },
  unmounted(el) {
    el._intersectObserver?.disconnect();
  },
};
