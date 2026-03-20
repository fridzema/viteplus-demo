import type { Directive } from "vue";

export const vHighlight: Directive<HTMLElement, string> = {
  mounted(el, binding) {
    el.style.transition = "background-color 0.3s, box-shadow 0.3s";
    el.addEventListener("mouseenter", () => {
      el.style.backgroundColor = binding.value || "oklch(0.92 0.08 90)";
      el.style.boxShadow = `0 0 0 3px ${binding.value || "oklch(0.92 0.08 90)"}40`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.backgroundColor = "";
      el.style.boxShadow = "";
    });
  },
};
