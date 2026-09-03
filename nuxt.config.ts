// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  css: ["~/assets/styles/main.css"],

  fonts: {
    families: [
      {
        name: "EB Garamond",
        provider: "google",
        weights: [400, 500, 600],
      },
    ],
  },

  modules: [
    "@nuxt/fonts",
    "@nuxt/image",
    "@nuxt/scripts",
    "@nuxt/eslint",
    "nuxt-swiper",
  ],
});
