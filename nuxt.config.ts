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

  runtimeConfig: {
    public: {
      // Номер счётчика Яндекс.Метрики. Не секрет — он и так виден в разметке,
      // но вынесен в конфиг, чтобы на стенде можно было подставить пустую
      // строку через NUXT_PUBLIC_METRIKA_ID и не пачкать статистику.
      metrikaId: "108770373",
    },
  },

  // Nitro отдаёт файлы из public/ без Cache-Control — браузер ходил бы
  // на сервер при каждом открытии документа. Час с must-revalidate:
  // повторный клик берётся из кеша, новая редакция расходится быстро.
  // immutable здесь нельзя — документы обновляются под теми же именами.
  routeRules: {
    "/docs/**": {
      headers: { "cache-control": "public, max-age=3600, must-revalidate" },
    },
  },

  nitro: {
    hooks: {
      /**
       * sharp поставляется отдельным бинарём под каждую пару платформа/libc,
       * а npm ставит их все: у пакетов @img нет поля `libc`, поэтому отличить
       * glibc-сборку от musl он не может. Nitro тащит найденное в .output,
       * и валидатор PaaS отклоняет деплой, встретив несовместимый бинарь
       * («@img/sharp-libvips-linuxmusl-x64 is incompatible with linux/x64/glibc»).
       *
       * Оставляем только бинарь под платформу сборки. Она же и платформа
       * запуска: PaaS собирает и запускает в одном окружении.
       */
      async compiled(nitro) {
        const { readdir, rm, readFile, writeFile } = await import(
          "node:fs/promises"
        );
        const { join } = await import("node:path");

        // У Node на musl-системах в отчёте нет версии glibc. Проверка
        // осмысленна только на Linux: на Windows и macOS её там нет тоже.
        const isMusl =
          process.platform === "linux" &&
          !process.report?.getReport?.()?.header?.glibcVersionRuntime;
        const target = isMusl
          ? `linuxmusl-${process.arch}`
          : `${process.platform}-${process.arch}`;

        const dir = join(nitro.options.output.serverDir, "node_modules/@img");
        const dropped = [];

        for (const entry of await readdir(dir).catch(() => [])) {
          // colour и wasm32 не привязаны к платформе — wasm32 ещё и запасной
          // путь, если нативный бинарь не загрузится.
          const portable = entry === "colour" || entry.endsWith("wasm32");
          if (portable || entry.includes(target)) continue;

          await rm(join(dir, entry), { recursive: true, force: true });
          dropped.push(`@img/${entry}`);
        }

        if (!dropped.length) return;

        // Пакеты перечислены ещё и в манифесте — иначе PaaS будет искать
        // удалённое как обязательную зависимость.
        const manifest = join(nitro.options.output.serverDir, "package.json");
        const pkg = JSON.parse(await readFile(manifest, "utf8"));
        for (const name of dropped) delete pkg.dependencies?.[name];
        await writeFile(manifest, `${JSON.stringify(pkg, null, 2)}
`);

        console.info(
          `[sharp] оставлен бинарь под ${target}, удалено лишних: ${dropped.length}`,
        );
      },
    },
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

  // Без ограничений модуль поднимает все сабсеты Google Fonts (греческий,
  // вьетнамский, latin-ext…) и оба начертания, а объявления @font-face
  // копируются в стили каждого компонента — так HTML разросся до 400+
  // @font-face. Оставляем ровно то, что используется в вёрстке.
  fonts: {
    defaults: {
      subsets: ["latin", "cyrillic"],
      styles: ["normal"],
    },
    families: [
      {
        name: "EB Garamond",
        provider: "google",
        weights: [400, 500, 600],
      },
      // Объявлен явно: модуль и сам находит его в CSS, но тогда тянет
      // веса по умолчанию. В вёрстке нужен только обычный.
      {
        name: "Inter",
        provider: "google",
        weights: [400],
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
