// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  // URL задаётся переменной NUXT_PUBLIC_SITE_URL в окружении сервера.
  // Fallback намеренно отсутствует: без него nuxt-site-config берёт origin
  // из запроса, а с "http://localhost:3000" в прод уехали бы localhost-адреса
  // в sitemap.xml, robots.txt и og:url.
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL,
    name: "Polinesia Li",
    defaultLocale: "ru",
  },

  css: ["~/assets/styles/main.css"],

  app: {
    head: {
      htmlAttrs: {
        lang: "ru",
      },
      link: [
        { rel: "icon", type: "image/png", href: "/favicon-32x32.png" },
        {
          rel: "apple-touch-icon",
          type: "image/png",
          href: "/favicon-48x48.png",
        },
        { rel: "apple-touch-icon", sizes: "48x48", href: "/favicon-72x72.png" },
        { rel: "apple-touch-icon", sizes: "96x96", href: "/favicon-96x96.png" },
        {
          rel: "apple-touch-icon",
          sizes: "144x144",
          href: "/favicon-144x144.png",
        },
        {
          rel: "apple-touch-icon",
          sizes: "192x192",
          href: "/favicon-192x192.png",
        },
        {
          rel: "apple-touch-icon",
          sizes: "256x256",
          href: "/favicon-256x256.png",
        },
        {
          rel: "apple-touch-icon",
          sizes: "384x384",
          href: "/favicon-384x384.png",
        },
        {
          rel: "apple-touch-icon",
          sizes: "512x512",
          href: "/favicon-512x512.png",
        },
        {
          rel: "manifest",
          href: "/manifest.webmanifest",
          crossorigin: "anonymous",
        },
      ],
    },
  },

  fonts: {
    families: [
      {
        name: "EB Garamond",
        provider: "google",
        weights: [400, 500, 600],
      },
    ],
  },

  sitemap: {
    defaults: {
      lastmod: new Date().toISOString(),
      priority: 0.5,
      changefreq: "weekly",
    },
  },

  modules: [
    "@nuxt/fonts",
    "@nuxt/image",
    "@nuxt/scripts",
    "@nuxt/eslint",
    "nuxt-swiper",
    "@nuxtjs/sitemap",
    "@nuxtjs/robots",
  ],
});
