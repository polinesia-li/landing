<script setup lang="ts">
const { answerId, title, text } = defineProps<{
  answerId: string;
  title: string;
  text: string;
}>();

const isActive = ref<boolean>(false);

const toggleActive = () => {
  isActive.value = !isActive.value;
};
</script>

<template>
  <div class="faq_item">
    <button
      type="button"
      class="faq_heading"
      :aria-expanded="isActive"
      :aria-controls="answerId"
      @click="toggleActive"
    >
      <span class="faq_title">{{ title }}</span>

      <span class="faq_arrow" :class="{ active: isActive }">
        <NuxtImg src="/images/arrow.svg" alt="" />
      </span>
    </button>

    <div
      :id="answerId"
      class="faq_answer"
      :class="{ 'faq_answer--open': isActive }"
    >
      <div class="faq_answer_inner">
        <p class="faq_text">{{ text }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.faq_item {
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
}

.faq_heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
  width: 100%;
  padding: 0;
  text-align: left;
}

.faq_title {
  font-size: 2.4rem;
  line-height: 90%;
  font-family: "EB Garamond";
  font-weight: 500;
  color: var(--color-accent);
  width: 100%;

  @media (min-width: 980px) {
    font-size: 3.2rem;
  }
}

.faq_text {
  font-size: 1.6rem;
  font-family: "inter";
  color: var(--color-text-secondary);

  @media (min-width: 980px) {
    font-size: 2rem;
  }
}

.faq_arrow {
  width: 3.2rem;
  height: 3.2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.2s ease-in;

  img {
    width: 2rem;
    height: 2rem;
    transition: all 0.2s ease-in;
  }

  &.active img {
    transform: rotate(-45deg);
  }
}

.faq-enter-active,
.faq-leave-active {
  transition: opacity 0.2s ease-in-out, transform 0.2s ease-in-out;
}

.faq-enter-from,
.faq-leave-to {
  opacity: 0;
  transform: translateY(-2rem);
}

.faq_answer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}

.faq_answer--open {
  grid-template-rows: 1fr;
}

.faq_answer_inner {
  overflow: hidden;
  min-height: 0;
}
</style>
