export interface NavItem {
  id: number;
  to: string;
  text: string;
}

export interface NavGroup {
  title: string;
  links: NavItem[];
}

/** Якоря секций лендинга. Значения `to` обязаны совпадать с `id` соответствующих секций. */
export const NAV_LINKS: NavItem[] = [
  { id: 1, to: "#about", text: "Обо мне" },
  { id: 2, to: "#selection", text: "Индивидуальный подбор" },
  { id: 3, to: "#work", text: "Как проходит работа" },
  { id: 4, to: "#faq", text: "Вопросы" },
  { id: 5, to: "#contacts", text: "Контакты" },
];

/**
 * Файлы лежат в `public/docs/` и отдаются по совпадающему пути.
 * Имена — только ASCII: кириллица в имени превращается в URL в `%D1%81...`
 * и ломает копирование ссылок, логи и аналитику.
 */
export const FOOTER_DOC_LINKS: NavItem[] = [
  { id: 0, to: "/docs/public_offer.pdf", text: "Публичная оферта" },
  {
    id: 1,
    to: "/docs/personal_data_processing_policy.pdf",
    text: "Политика обработки персональных данных",
  },
  {
    id: 2,
    to: "/docs/consent_to_the_processing_of_personal_data.pdf",
    text: "Согласие на обработку персональных данных",
  },
  {
    id: 3,
    to: "/docs/consent_to_receive_newsletters.pdf",
    text: "Согласие на получение рекламных и информационных сообщений",
  },
  {
    id: 4,
    to: "/docs/cookies.pdf",
    text: "Согласие на использование файлов cookie",
  },
];

export const FOOTER_NAV_ITEMS: NavGroup[] = [
  { title: "Документы", links: FOOTER_DOC_LINKS },
  { title: "Навигация", links: NAV_LINKS },
];
