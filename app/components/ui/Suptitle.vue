<template>
  <p class="suptitle"><slot /></p>
</template>

<style scoped>
.suptitle {
  font-size: 1.8rem;
  line-height: 100%;
  font-weight: 400;
  font-family: "inter";
  color: var(--color-accent);

  @media (min-width: 320px) {
    font-size: 1.2rem;
  }
  @media (min-width: 768px) {
    font-size: 1.4rem;
  }
  @media (min-width: 980px) {
    font-size: 1.6rem;
  }
  @media (min-width: 1280px) {
    font-size: 1.8rem;
  }
}
</style>
