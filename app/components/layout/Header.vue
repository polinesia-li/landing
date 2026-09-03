<script setup lang="ts">
import { NAV_LINKS } from "~/constants/navigation";
const isOpen = ref<boolean>(false);
const toggleBurgerMenu = () => {
  isOpen.value = !isOpen.value;
};

/** Ниже этой отметки шапке разрешено прятаться — у самого верха она всегда видна. */
const HIDE_AFTER = 120;
/** Движения мельче этого игнорируем, иначе шапка дёргается от инерции тачпада. */
const THRESHOLD = 6;

const headerRef = ref<HTMLElement | null>(null);
const isHidden = ref(false);

let lastY = 0;
let frame = 0;

/** Высоту отдаём в CSS: от неё считается отступ якорной прокрутки. */
const measure = () => {
  const element = headerRef.value;
  if (!element) return;

  document.documentElement.style.setProperty(
    "--header-height",
    element.offsetHeight + "px",
  );
};

const update = () => {
  frame = 0;

  const y = Math.max(window.scrollY, 0);
  const delta = y - lastY;

  if (Math.abs(delta) < THRESHOLD) return;

  // С открытым меню прятать шапку нельзя — вместе с ней уедет и само меню.
  isHidden.value = isOpen.value || y < HIDE_AFTER ? false : delta > 0;
  lastY = y;
};

const onScroll = () => {
  if (!frame) frame = requestAnimationFrame(update);
};

const onResize = () => {
  measure();
  onScroll();
};

onMounted(() => {
  lastY = Math.max(window.scrollY, 0);
  measure();

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onResize);
  if (frame) cancelAnimationFrame(frame);
});
</script>

<template>
  <header ref="headerRef" class="header" :class="{ 'header--hidden': isHidden }">
    <UiLogo />
    <LayoutNav
      :items="NAV_LINKS"
      class="descktop_nav"
      aria-label="Основная навигация"
    />

    <div class="burger">
      <button
        type="button"
        class="burger_btn"
        :class="{ 'burger_btn--active': isOpen }"
        :aria-expanded="isOpen"
        :aria-label="isOpen ? 'Закрыть меню' : 'Открыть меню'"
        aria-controls="mobile-menu"
        @click="toggleBurgerMenu"
      >
        <span /><span />
      </button>

      <Transition name="menu">
        <LayoutNav
          v-show="isOpen"
          id="mobile-menu"
          :items="NAV_LINKS"
          class="mobile_nav"
          aria-label="Мобильная навигация"
          @click="isOpen = false"
        />
      </Transition>
    </div>
  </header>
</template>

<style scoped>
.header {
  color: var(--color-accent);
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 1.2rem;
  position: fixed;
  z-index: 10;
  top: 0;
  left: 0;
  background-color: var(--color-bg);
  transition: transform 0.35s ease;

  @media (min-width: 768px) {
    align-items: flex-start;
    padding: 2rem;
  }
}

.header--hidden {
  transform: translateY(-100%);
}

.descktop_nav {
  @media (max-width: 767px) {
    display: none;
  }
}

.burger {
  @media (min-width: 768px) {
    display: none;
  }
}

.burger_btn {
  position: relative;
  width: 4.6rem;
  height: 3.2rem;
  padding: 0;
}

.burger_btn span {
  position: absolute;
  right: 0;
  top: calc(50% - 1px);
  height: 2px;
  background-color: currentColor;
  transform-origin: center;
  transition: transform 0.25s ease, width 0.25s ease;
}

.burger_btn span:nth-child(1) {
  width: 100%;
  transform: translateY(-0.8rem);
}

.burger_btn span:nth-child(2) {
  width: 60%;
  transform: translateY(0.8rem);
}

.burger_btn--active span:nth-child(1) {
  width: 100%;
  transform: rotate(45deg);
}

.burger_btn--active span:nth-child(2) {
  width: 100%;
  transform: rotate(-45deg);
}

.mobile_nav {
  position: absolute;
  top: 6.5rem;
  left: 0;
  right: 0;
  padding: 1.2rem;
  background-color: var(--color-bg);
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.2s ease-in-out, transform 0.2s ease-in-out;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-2rem);
}
</style>
