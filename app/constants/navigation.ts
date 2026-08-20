export interface NavItem {
  id: number;
  to: string;
  text: string;
}

export const HEADER_NAV_LINKS: NavItem[] = [
  { id: 1, to: "#about", text: "Обо мне" },
  { id: 2, to: "#selection", text: "Индивидуальный подбор" },
  { id: 3, to: "#work", text: "Как проходит работа" },
  { id: 4, to: "#faq", text: "Вопросы" },
  { id: 5, to: "#contacts", text: "Контакты" },
];
