<script setup lang="ts">
import { CHAT_URL, CTA_GOALS } from "~/constants/contacts";
</script>

<template>
  <section class="cta">
    <div class="cta_banner">
      <div class="cta_titles">
        <UiTitleH3 class="cta_title">Что хотите найти или заказать?</UiTitleH3>
        <UiText class="cta_text"
          >Можно отправить бренд, категорию, ссылку на&nbsp;товар, бюджет,
          размеры и&nbsp;желаемые сроки</UiText
        >
      </div>

      <UiButton
        variant="secondary"
        class="cta_btn"
        :to="CHAT_URL"
        :goal="CTA_GOALS.banner"
      >
        Написать
      </UiButton>
    </div>
  </section>
</template>

<style scoped>
.cta {
  padding: 12rem 1.2rem;
  display: flex;
  justify-content: center;

  @media (min-width: 768px) {
    padding: 20rem 2rem;
  }
}

.cta_banner {
  background-image: url("/images/bg/banner-m.webp");
  background-repeat: no-repeat;
  background-size: cover;

  padding: 1.2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  max-width: 95rem;
  height: 44rem;

  @media (min-width: 768px) {
    background-image: url("/images/bg/banner.webp");
    flex-direction: row;
    height: auto;
    padding: 3.2rem;
  }
}

.cta_titles {
  display: flex;
  flex-direction: column;
  gap: 1.6rem;

  height: 100%;
  justify-content: center;
}

.cta_text,
.cta_title {
  color: var(--color-text-inverse);

  text-align: center;

  @media (min-width: 768px) {
    text-align: start;
  }
}

/* Заголовок на тёмном баннере — белый, посимвольной заливки не требует */
.cta_title {
  --title-from: var(--color-text-inverse);
  --title-to: var(--color-text-inverse);

  font-size: 3.6rem;
  @media (min-width: 768px) {
    font-size: 6.4rem;
  }
}

.cta_btn {
  width: 100%;
  @media (min-width: 768px) {
    width: 26.8rem;
  }
}

.cta_text {
  max-width: 48rem;
  font-size: 1.6rem;

  @media (min-width: 768px) {
    font-size: 2rem;
    max-width: 38rem;
  }

  @media (min-width: 980px) {
    max-width: 48rem;
  }
}
</style>
