<script setup lang="ts">
const { url: siteUrl, name: siteName } = useSiteConfig();
const route = useRoute();

/**
 * Canonical и og:url обязаны быть абсолютными и одинаковыми на всех страницах,
 * иначе поисковики считают адреса со слешем, без слеша и с utm-параметрами
 * разными страницами. Если NUXT_PUBLIC_SITE_URL не задан, nuxt-site-config
 * подставляет origin запроса; на пустом значении теги не рендерим, чтобы
 * не отдать относительный canonical.
 */
const canonicalUrl = computed(() =>
  siteUrl ? `${siteUrl.replace(/\/$/, "")}${route.path}` : undefined,
);

useHead({
  link: computed(() =>
    canonicalUrl.value ? [{ rel: "canonical", href: canonicalUrl.value }] : [],
  ),
});

useSeoMeta({
  ogUrl: canonicalUrl,
  ogSiteName: siteName,
  ogLocale: "ru_RU",
  twitterCard: "summary_large_image",
});
</script>

<template>
  <NuxtPage />
  <LayoutCookieConsent />
</template>
