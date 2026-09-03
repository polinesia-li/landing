<script setup lang="ts">
const titleRef = ref<HTMLElement | null>(null);

useScrollFill(titleRef);
</script>

<template>
  <h3 ref="titleRef" class="title"><slot /></h3>
</template>

<style scoped>
.title {
  font-size: 6.4rem;
  line-height: 80%;
  letter-spacing: -0.02em;
  font-family: "EB Garamond";

  /* Свойства --title-from / --title-to намеренно не объявляем, только читаем
     с фолбэком: иначе они перебивали бы переопределение из секции,
     у которого та же специфичность. */
  color: var(--title-from, var(--color-text-inactive));

  @media (min-width: 320px) {
    font-size: 3.2rem;
  }
  @media (min-width: 768px) {
    font-size: 4.4rem;
  }
  @media (min-width: 980px) {
    font-size: 5.4rem;
  }
  @media (min-width: 1280px) {
    font-size: 6.4rem;
  }
}
</style>
