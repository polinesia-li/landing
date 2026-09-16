<script setup lang="ts">
import { CHAT_URL, CTA_GOALS } from "~/constants/contacts";

/**
 * Варианты картинки первого экрана. Один список на разметку и на preload:
 * если они разойдутся, браузер предзагрузит не тот файл, который потом
 * возьмёт из srcset, и вместо ускорения выйдет двойная загрузка.
 */
const KV_SRC = "/images/kv-1280.webp";
const KV_SRCSET = [
  "/images/kv-640.webp 640w",
  "/images/kv-768.webp 768w",
  "/images/kv-1024.webp 1024w",
  "/images/kv-1280.webp 1280w",
  "/images/kv-1536.webp 1536w",
  "/images/kv-2048.webp 2048w",
  "/images/kv.webp 2800w",
].join(", ");
const KV_SIZES = "100vw";

// Без preload браузер находит картинку только дойдя до неё в разметке,
// а это и есть LCP-элемент страницы.
useHead({
  link: [
    {
      rel: "preload",
      as: "image",
      href: KV_SRC,
      imagesrcset: KV_SRCSET,
      imagesizes: KV_SIZES,
      fetchpriority: "high",
    },
  ],
});
</script>

<template>
  <section class="hero">
    <div class="titles">
      <h1 data-hero-title>Polinesia Li</h1>
      <h2>Подбираю fashion-позиции из Европы под ваш запрос</h2>
    </div>

    <div class="kv">
      <!-- Картинка первого экрана и главный кандидат в LCP. Варианты
           подготовлены заранее (scripts/images.mjs): рантайм их не режет,
           браузер по sizes сам берёт подходящий по ширине экрана. -->
      <img
        :src="KV_SRC"
        :srcset="KV_SRCSET"
        :sizes="KV_SIZES"
        width="2800"
        height="1098"
        fetchpriority="high"
        decoding="async"
        alt="Подбор одежды и аксессуаров европейских брендов">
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
