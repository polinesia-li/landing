<script setup lang="ts">
const { url: siteUrl } = useSiteConfig();

/** OG-картинке нужен абсолютный URL: соцсети и мессенджеры не понимают относительные пути. */
const ogImage = computed(() =>
  siteUrl ? `${siteUrl.replace(/\/$/, "")}/shering.jpg` : undefined,
);

useSeoMeta({
  // Базовые мета
  title: "Polinesia Li | Personal fashion shopping",
  description:
    "Персональный подбор fashion-позиций из Европы: одежда, обувь, сумки, аксессуары, косметика, парфюм. Проверяю наличие, стоимость и сроки под ваш запрос.",

  // Open Graph
  ogTitle: "Polinesia Li – персональный фешен-шопинг",
  ogDescription:
    "Подбор европейских брендов под ваш запрос. Быстрая проверка наличия, цен и сроков.",
  ogImage,
  ogImageWidth: "1200",
  ogImageHeight: "630",
  ogImageType: "image/jpeg",
  ogImageAlt: "Polinesia Li — персональный фешен-шопинг",
  ogType: "website",

  // Twitter (используется и превью в ряде мессенджеров)
  twitterTitle: "Polinesia Li – персональный фешен-шопинг",
  twitterDescription:
    "Подбор европейских брендов под ваш запрос. Быстрая проверка наличия, цен и сроков.",
  twitterImage: ogImage,
  twitterImageAlt: "Polinesia Li — персональный фешен-шопинг",
});
</script>

<template>
  <main>
    <LayoutPreloader />

    <LayoutHeader />
    <SectionsHero />
    <SectionsAbout />
    <SectionsSelection />
    <SectionsWork />
    <SectionsCtaBanner />
    <SectionsFaq />
    <LayoutFooter />
  </main>
</template>
