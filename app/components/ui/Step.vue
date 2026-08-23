<script setup lang="ts">
const { number, title, text } = defineProps<{
  number: string;
  title: string;
  text: string;
}>();
</script>

<template>
  <div class="step">
    <p class="step_number">{{ number }}</p>

    <div class="step_wrapper">
      <p class="step_title">{{ title }}</p>
      <p class="step_text">
        {{ text }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.step {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  padding-bottom: 2.4rem;
  color: var(--color-accent);
  border-bottom: 0.1rem solid var(--color-accent);
  @media (min-width: 768px) {
    padding-bottom: 3.2rem;
  }
  @media (min-width: 1280px) {
    border-bottom: 0.1rem solid var(--light-gray);
    color: var(--color-text-inactive);
    transition: all 0.2s ease-in;

    &:hover {
      color: var(--color-accent);
      border-bottom: 0.1rem solid var(--color-accent);
    }
  }
}

.step_number {
  font-size: 2.4rem;
  font-weight: 500;
  line-height: 100%;

  @media (min-width: 768px) {
    width: 50%;
    font-size: 3.2rem;
  }
}

.step_wrapper {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;

  @media (min-width: 768px) {
    width: 50%;
  }
}

.step_title {
  font-size: 2.4rem;
  font-family: "EB Garamond";
  font-weight: 500;
  line-height: 100%;

  @media (min-width: 768px) {
    font-size: 2.4rem;
  }
  @media (min-width: 980px) {
    font-size: 3.2rem;
  }
}

.step_text {
  font-size: 1.4rem;
  line-height: 140%;
  font-family: "inter";

  @media (min-width: 768px) {
    font-size: 1.6rem;
  }
}
</style>
