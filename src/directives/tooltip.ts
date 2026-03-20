import type { Directive } from "vue";

export const vTooltip: Directive<HTMLElement, string> = {
  mounted(el, binding) {
    el.setAttribute("data-tooltip", binding.value);
  },
  updated(el, binding) {
    el.setAttribute("data-tooltip", binding.value);
  },
};
