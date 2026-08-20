<template>
  <p class="text"><slot /></p>
</template>

<style scoped>
.text {
  font-size: 2rem;
  line-height: 140%;
  font-weight: 400;
  font-family: "inter";
  color: var(--color-accent);

  @media (min-width: 320px) {
    font-size: 1.4rem;
  }
  @media (min-width: 768px) {
    font-size: 1.6rem;
  }
  @media (min-width: 980px) {
    font-size: 1.6rem;
  }
}
</style>
