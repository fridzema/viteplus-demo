import { ref, onMounted, onUnmounted } from "vue";

export function useMousePosition() {
  const x = ref(0);
  const y = ref(0);
  const elementX = ref(0);
  const elementY = ref(0);
  const isInside = ref(false);

  function update(event: MouseEvent) {
    x.value = event.clientX;
    y.value = event.clientY;
  }

  function trackElement(el: HTMLElement) {
    function onMove(event: MouseEvent) {
      const rect = el.getBoundingClientRect();
      elementX.value = Math.round(event.clientX - rect.left);
      elementY.value = Math.round(event.clientY - rect.top);
    }

    function onEnter() {
      isInside.value = true;
    }

    function onLeave() {
      isInside.value = false;
    }

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }

  onMounted(() => {
    window.addEventListener("mousemove", update);
  });

  onUnmounted(() => {
    window.removeEventListener("mousemove", update);
  });

  return { x, y, elementX, elementY, isInside, trackElement };
}
