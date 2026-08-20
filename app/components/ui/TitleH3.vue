<template>
  <h3 class="title"><slot /></h3>
</template>

<style scoped>
.title {
  font-size: 6.4rem;
  line-height: 80%;
  letter-spacing: -2%;
  font-family: "EB Garamond";
  color: var(--color-text-secondary);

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
