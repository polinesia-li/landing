/**
 * Яндекс.Метрика, счётчик задан в `runtimeConfig.public.metrikaId`.
 *
 * Плагин универсальный, а не `.client`, намеренно: пиксель для посетителей
 * без JS обязан попасть в серверный HTML — на клиенте его добавлять некому,
 * ведь без JS не выполнится и сам плагин.
 *
 * Скрипт счётчика грузится после гидратации (`trigger: "onNuxtReady"`),
 * чтобы не отнимать канал у картинки первого экрана. В dev не подключается:
 * иначе заходы разработчиков попадут в статистику.
 */

type YmFunction = {
  (...args: unknown[]): void;
  /** Очередь вызовов, накопленных до загрузки tag.js. */
  a?: unknown[][];
  /** Метка времени: по ней Метрика считает момент инициализации. */
  l?: number;
};

declare global {
  interface Window {
    ym?: YmFunction;
  }
}

export default defineNuxtPlugin(() => {
  const id = useRuntimeConfig().public.metrikaId;

  /**
   * Отправка достижения цели. Предоставляется всегда, даже когда счётчик
   * отключён (dev, пустой id, блокировщик рекламы) — вызывающему коду
   * не приходится каждый раз проверять, доступна ли Метрика.
   */
  const reachGoal = (goal: string) => {
    if (import.meta.server || !id) return;
    window.ym?.(id, "reachGoal", goal);
  };

  if (!id || import.meta.dev) return { provide: { reachGoal } };

  useHead({
    noscript: [
      {
        innerHTML: `<div><img src="https://mc.yandex.ru/watch/${id}" style="position:absolute;left:-9999px" alt="" /></div>`,
        tagPosition: "bodyClose",
      },
    ],
  });

  if (import.meta.server) return { provide: { reachGoal } };

  // Заглушка обязана существовать до загрузки tag.js: вызовы `ym(...)`,
  // сделанные раньше, копятся в очереди и проигрываются после загрузки.
  const ym: YmFunction =
    window.ym ||
    function (...args: unknown[]) {
      (ym.a = ym.a || []).push(args);
    };
  ym.l = Date.now();
  window.ym = ym;

  // id дублируется в query — так Метрика начинает готовить данные счётчика,
  // не дожидаясь вызова init. useScript не грузит один и тот же src дважды,
  // поэтому обход document.scripts из официального снипета здесь не нужен.
  useScript(`https://mc.yandex.ru/metrika/tag.js?id=${id}`, {
    trigger: "onNuxtReady",
  });

  ym(id, "init", {
    // Страница приходит с сервера уже отрендеренной.
    ssr: true,
    // Запись сессий. Самое полезное для лендинга и самое тяжёлое:
    // если счётчик начнёт заметно весить — выключается здесь.
    webvisor: true,
    // Карта кликов: где на странице нажимают.
    clickmap: true,
    ecommerce: "dataLayer",
    // При SSR Метрика не может вывести их сама — передаём явно.
    referrer: document.referrer,
    url: location.href,
    // Не считает отказом визит длиннее 15 секунд без второго события.
    accurateTrackBounce: true,
    // Внешние ссылки — у нас это все CTA в Telegram и соцсети.
    trackLinks: true,
  });

  return { provide: { reachGoal } };
});
