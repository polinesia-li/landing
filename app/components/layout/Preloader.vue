<script setup lang="ts">
/** Минимальная длительность заливки, мс. Реальная загрузка может занять дольше. */
const FILL_DURATION = 1600;
/** Длительность перелёта надписи на место заголовка первого экрана, мс. */
const FLIGHT_DURATION = 900;
/** Предел ожидания загрузки: зависший ресурс не должен запирать страницу навсегда. */
const MAX_WAIT = 2000;

// Без JS прелоадер не закрылся бы и запер страницу — прячем его на этот случай.
useHead({
  noscript: [
    {
      innerHTML:
        "<style>.preloader{display:none}html.is-loading{overflow:auto}</style>",
    },
  ],
});

const labelRef = ref<HTMLElement | null>(null);
const isVisible = ref(true);
const isFlying = ref(false);

let heroTitle: HTMLElement | null = null;

const waitForLoad = () =>
  new Promise<void>((resolve) => {
    if (document.readyState === "complete") return resolve();
    window.addEventListener("DOMContentLoaded", () => resolve(), {
      once: true,
    });
  });

/** Гонит `--p` от 0 к 1 с замедлением к концу. */
const runFill = (element: HTMLElement) =>
  new Promise<void>((resolve) => {
    const start = performance.now();

    const step = (now: number) => {
      const time = Math.min((now - start) / FILL_DURATION, 1);
      element.style.setProperty("--p", String(1 - (1 - time) ** 3));

      if (time < 1) requestAnimationFrame(step);
      else resolve();
    };

    requestAnimationFrame(step);
  });

/**
 * Копируем метрики заголовка Hero на надпись прелоадера.
 * Читаем вычисленные значения, а не дублируем медиазапросы: так размеры совпадают
 * точно и не разъедутся, если типографику Hero потом поправят.
 */
const matchHeroTypography = (element: HTMLElement) => {
  if (!heroTitle) return;

  const styles = getComputedStyle(heroTitle);
  element.style.fontFamily = styles.fontFamily;
  element.style.fontSize = styles.fontSize;
  element.style.fontWeight = styles.fontWeight;
  element.style.lineHeight = styles.lineHeight;
  element.style.letterSpacing = styles.letterSpacing;
};

/** FLIP: размеры уже совпадают, поэтому остаётся только сдвиг. */
const flyToHeroTitle = (element: HTMLElement) => {
  if (!heroTitle) return Promise.resolve();

  // Пересчитываем перед замером: окно могло измениться, пока шла загрузка.
  matchHeroTypography(element);

  const from = element.getBoundingClientRect();
  const to = heroTitle.getBoundingClientRect();

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);

  return element.animate(
    [
      { transform: "translate(0, 0)" },
      { transform: `translate(${dx}px, ${dy}px)` },
    ],
    {
      duration: FLIGHT_DURATION,
      easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      fill: "forwards",
    }
  ).finished;
};

const finish = () => {
  if (heroTitle) heroTitle.style.opacity = "";
  document.documentElement.classList.remove("is-loading");
  isVisible.value = false;
};

onMounted(async () => {
  const element = labelRef.value;
  if (!element) return;

  document.documentElement.classList.add("is-loading");

  heroTitle = document.querySelector<HTMLElement>("[data-hero-title]");
  matchHeroTypography(element);

  splitChars(element);

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.style.setProperty("--p", "1");
    finish();
    return;
  }

  // Заголовок Hero прячем на время перелёта, чтобы надпись не задвоилась.
  if (heroTitle) heroTitle.style.opacity = "0";

  // `fonts.ready` обязателен: до подмены шрифта ширина надписи другая,
  // и рассчитанный по ней перелёт пришёл бы не в ту точку.
  await Promise.all([
    runFill(element),
    Promise.race([
      Promise.all([waitForLoad(), document.fonts.ready]),
      new Promise((resolve) => setTimeout(resolve, MAX_WAIT)),
    ]),
  ]);

  isFlying.value = true;
  await flyToHeroTitle(element);
  finish();
});

onUnmounted(() => {
  document.documentElement.classList.remove("is-loading");
  if (heroTitle) heroTitle.style.opacity = "";
});
</script>

<template>
  <div
    v-if="isVisible"
    class="preloader"
    :class="{ 'preloader--flying': isFlying }"
  >
    <div class="preloader_bg" />
    <p ref="labelRef" class="preloader_label">Polinesia Li</p>
  </div>
</template>

<style scoped>
.preloader {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.preloader_bg {
  position: absolute;
  inset: 0;
  background-color: var(--color-bg);
  transition: opacity 0.5s ease;
}

/* Фон уходит одновременно с перелётом — надпись как будто садится на страницу */
.preloader--flying .preloader_bg {
  opacity: 0;
}

/* Метрики проставляются инлайном из заголовка Hero (matchHeroTypography).
   Значения ниже — запасной вариант на случай, если [data-hero-title] не найден. */
.preloader_label {
  position: relative;
  font-family: "EB Garamond";
  font-size: 6.4rem;
  line-height: 80%;
  white-space: nowrap;
  color: var(--title-from, var(--color-text-inactive));
  will-change: transform;

  @media (min-width: 767px) {
    font-size: 12rem;
  }
}
</style>
