export interface ContactLink {
  id: number;
  to: string;
  text: string;
  /** Цель Яндекс.Метрики, отправляется по клику. */
  goal: string;
}

/**
 * Единственная точка входа в диалог — сюда ведут все CTA лендинга.
 * Отличается от канала в SOCIAL_LINKS: там вещание, здесь личные сообщения.
 */
export const CHAT_URL = "https://t.me/lipolinesia";

/**
 * Цели CTA-кнопок. Собраны здесь, чтобы имена не расходились с настроенными
 * в панели Метрики: любое расхождение молча ломает статистику.
 */
export const CTA_GOALS = {
  hero: "first_screen_cta-click",
  selection: "selection_screen_cta-click",
  banner: "banner_screen_cta-click",
} as const;

export const SOCIAL_LINKS: ContactLink[] = [
  {
    id: 0,
    to: "https://t.me/polinesiali",
    text: "Telegram",
    goal: "footer_telegram-click",
  },
  {
    id: 1,
    to: "https://wa.me/c/79992295577",
    text: "Whatsapp",
    goal: "footer_whatsapp-click",
  },
  {
    id: 2,
    to: "https://www.instagram.com/polinesiali",
    text: "Instagram",
    goal: "footer_instagram-click",
  },
];
