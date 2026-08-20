<template>
  <div class="wrapper">
    <p class="logo">Polinesia Li</p>
    <p class="text">Fashion buyer service</p>
  </div>
</template>

<style scoped>
.wrapper {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.logo {
  font-size: 3.2rem;
  line-height: 80%;
  letter-spacing: -6%;
  font-weight: 600;
  font-family: "EB Garamond";

  @media (min-width: 768px) {
    font-size: 4rem;
  }
}

.text {
  font-size: 1.2rem;
  font-family: "inter";
}
</style>
