<script setup lang="ts">
import { HEADER_NAV_LINKS } from "~/constants/navigation";
const isOpen = ref<boolean>(false);
const toggleBurgerMenu = () => {
  isOpen.value = !isOpen.value;
};
</script>

<template>
  <header class="header">
    <UiLogo />
    <LayoutNav :items="HEADER_NAV_LINKS" class="descktop_nav" />

    <div class="burger">
      <button
        type="button"
        class="burger_btn"
        :class="{ 'burger_btn--active': isOpen }"
        @click="toggleBurgerMenu"
      >
        <span /><span />
      </button>

      <Transition name="menu">
        <LayoutNav
          v-show="isOpen"
          id="mobile-menu"
          :items="HEADER_NAV_LINKS"
          class="mobile_nav"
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
  position: absolute;
  z-index: 1;
  top: 0;
  background-color: var(--color-bg);

  @media (min-width: 768px) {
    align-items: flex-start;
    padding: 2rem;
  }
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
