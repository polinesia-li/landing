<script setup lang="ts">
import { CHAT_URL, CTA_GOALS } from "~/constants/contacts";
</script>

<template>
  <section class="hero">
    <div class="titles">
      <h1 data-hero-title>Polinesia Li</h1>
      <h2>Подбираю fashion-позиции из Европы под ваш запрос</h2>
    </div>

    <div class="kv">
      <!-- format не задаём: исходник уже webp, повторное кодирование только
           раздувает файл. sizes включает нарезку под ширину экрана,
           width/height задают пропорции и убирают скачок вёрстки. -->
      <!-- format не задаём: исходник уже webp, повторное кодирование его
           только раздувает. У sizes каждое значение обязано идти с
           брейкпоинтом — «100vw» без префикса @nuxt/image трактует как
           ширину экрана в 1px и нарезает картинку в один пиксель. -->
      <NuxtImg
        preload
        src="/images/kv.webp"
        sizes="sm:100vw md:100vw lg:100vw xl:100vw 2xl:100vw"
      />
      <UiButton
        class="btn"
        :to="CHAT_URL"
        :goal="CTA_GOALS.hero"
        :variant="'secondary'"
      >
        Связаться
      </UiButton>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 10rem 1.2rem 1.2rem;
  height: 100svh;
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
  color: var(--color-accent);

  @media (min-width: 979px) {
    padding: 16rem 2rem 2rem;
  }
  @media (min-width: 767px) {
    gap: 3.2rem;
    padding: 20rem 2rem 2rem;
  }
}
.titles {
  flex: 0 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;

  @media (min-width: 767px) {
    gap: 1.2rem;
  }

  h1 {
    font-family: "EB Garamond";
    font-size: 6.4rem;
    line-height: 80%;
    letter-spacing: -6%;

    @media (min-width: 1025px) {
      font-size: 13.6rem;
    }
    @media (min-width: 767px) {
      font-size: 12rem;
    }
  }

  h2 {
    font-size: 1.6rem;
    font-family: "Inter";
    line-height: 120%;
    letter-spacing: -2%;

    @media (min-width: 1025px) {
      font-size: 2rem;
    }
    @media (min-width: 767px) {
      line-height: 140%;
    }
  }
}

.kv {
  width: 100%;
  position: relative;
  flex: 1;
  min-height: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.btn {
  position: absolute;
  bottom: 1.2rem;
  left: 1.2rem;
  right: 1.2rem;
  display: flex;
  justify-content: center;

  @media (min-width: 767px) {
    width: fit-content;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
