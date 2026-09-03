import type { Ref } from "vue";

/**
 * Посимвольная «загрузка» заголовка по мере прокрутки.
 *
 * Прогресс пишется одной переменной `--p` (0…1) на корневой элемент,
 * цвет каждого символа вычисляет CSS по своей позиции `--i`.
 * Так на кадр приходится одна запись в DOM на заголовок, а не по одной на символ.
 */

const targets = new Set<HTMLElement>();
const written = new WeakMap<HTMLElement, string>();
let frame = 0;
let attached = false;

/** 0 — центр заголовка у нижней кромки окна, 1 — центр заголовка в центре окна. */
function update() {
  frame = 0;
  const viewport = window.innerHeight;

  for (const element of targets) {
    const rect = element.getBoundingClientRect();

    // Далёкие от экрана заголовки не трогаем: перекраска символов стоит пересчёта стилей.
    if (rect.bottom < -viewport || rect.top > viewport * 2) continue;

    const center = rect.top + rect.height / 2;
    const progress = (viewport - center) / (viewport / 2);
    const next = Math.min(Math.max(progress, 0), 1).toFixed(3);

    if (written.get(element) === next) continue;
    written.set(element, next);
    element.style.setProperty("--p", next);
  }
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(update);
}

export function useScrollFill(elementRef: Ref<HTMLElement | null>) {
  onMounted(() => {
    const element = elementRef.value;
    if (!element) return;

    splitChars(element);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.style.setProperty("--p", "1");
      return;
    }

    targets.add(element);

    if (!attached) {
      attached = true;
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
    }

    schedule();
  });

  onUnmounted(() => {
    const element = elementRef.value;
    if (element) targets.delete(element);

    if (targets.size > 0 || !attached) return;

    attached = false;
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  });
}
