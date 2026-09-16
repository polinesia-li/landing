<script setup lang="ts">
const { picture, title, text } = defineProps<{
  picture: string;
  title: string;
  text: string;
}>();
</script>

<template>
  <div class="card">
    <img
      :src="picture"
      :alt="title"
      class="card_image"
      loading="lazy"
      decoding="async">

    <div class="card_texts">
      <p class="card_title">{{ title }}</p>
      <p class="card_text">
        {{ text }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
}

.card_title {
  font-size: 2.4rem;
  letter-spacing: -2%;
  font-weight: 500;
  line-height: 80%;
  color: var(--color-accent);
  font-family: "EB Garamond";

  @media (min-width: 980px) {
    font-size: 3.2rem;
  }
}

.card_text {
  font-size: 1.6rem;
  line-height: 120%;
  color: var(--color-text-secondary);
  font-family: "inter";
  max-width: 38.8rem;
}

.card_texts {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}
</style>
