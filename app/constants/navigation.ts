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

/** TODO: заменить `#` на реальные пути к PDF в public/docs/ */
export const FOOTER_DOC_LINKS: NavItem[] = [
  { id: 0, to: "#", text: "Публичная оферта" },
  { id: 1, to: "#", text: "Политика обработки персональных данных" },
  { id: 2, to: "#", text: "Согласие на обработку персональных данных" },
  {
    id: 3,
    to: "#",
    text: "Согласие на получение рекламных и информационных сообщений",
  },
  { id: 4, to: "#", text: "Согласие на использование файлов cookie" },
];

export const FOOTER_NAV_ITEMS: NavGroup[] = [
  { title: "Документы", links: FOOTER_DOC_LINKS },
  { title: "Навигация", links: NAV_LINKS },
];
