<script setup lang="ts">
type Link = {
  id: number;
  text: string;
  link: string;
};
type Navigation = {
  title: string;
  links: Link[];
};
const navigation = ref<Navigation[]>([
  {
    title: "Документы",

    links: [
      { id: 0, text: "Публичная оферта", link: "#" },
      { id: 1, text: "Политика обработки персональных данных", link: "#" },
      { id: 2, text: "Согласие на обработку персональных данных", link: "#" },
      {
        id: 3,
        text: "Согласие на получение рекламных и информационных сообщений",
        link: "#",
      },
      { id: 4, text: "Согласие на использование файлов cookie", link: "#" },
    ],
  },
  {
    title: "Навигация",

    links: [
      { id: 0, text: "Обо мне", link: "#" },
      { id: 1, text: "Индивидуальный подбор", link: "#" },
      { id: 2, text: "Как проходит работа", link: "#" },
      {
        id: 3,
        text: "Вопросы",
        link: "#",
      },
      { id: 4, text: "Контакты", link: "#" },
    ],
  },
]);
</script>

<template>
  <footer class="footer">
    <LayoutFooterSlider />

    <div class="footer_content">
      <div class="footer_contacts">
        <div class="footer_logo"><NuxtImg src="/images/footer_logo.svg" /></div>

        <div class="footer_links">
          <UiButton variant="secondary">Telegram</UiButton>
          <UiButton variant="secondary">Whatsapp</UiButton>
          <UiButton variant="secondary">Instagram</UiButton>
        </div>

        <div class="footer_nav">
          <div
            v-for="item in navigation"
            :key="item.title"
            class="footer_nav-item"
          >
            <h4 class="footer_nav-title">{{ item.title }}</h4>

            <ul class="footer_nav-links">
              <li v-for="link in item.links" :key="link.id">{{ link.text }}</li>
            </ul>
          </div>

          <div>
            <nuxt-link class="footer_email" to="Lipolinesia@gmail.com"
              >Lipolinesia@gmail.com</nuxt-link
            >
          </div>
        </div>
      </div>

      <div class="footer_ligal">
        <p class="footer_ligal-text">
          Polinesia Li&nbsp;работает с&nbsp;индивидуальными запросами. Сайт
          не&nbsp;является интернет-магазином, маркетплейсом или публичным
          каталогом товаров. Наличие, стоимость, сроки, условия доставки
          и&nbsp;возможность заказа подтверждаются отдельно до&nbsp;выкупа.
        </p>

        <p>&copy;&nbsp;2026 Polinesia Li. Все права защищены.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-image: url("/images/bg/footer.jpg");
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  color: var(--color-text-inverse);

  display: flex;
  flex-direction: column;
  gap: 3.2rem;

  @media (min-width: 768px) {
    gap: 6.4rem;
  }
}

.footer_content {
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
  padding: 1.2rem;

  @media (min-width: 768px) {
    padding: 2rem;
    gap: 6.4rem;
  }
}

.footer_links {
  display: flex;
  width: 100%;
  justify-content: space-between;
  gap: 2rem;
  flex-direction: column;

  a {
    width: 100%;
  }

  @media (min-width: 768px) {
    flex-direction: row;
  }
}

.footer_contacts {
  display: flex;
  flex-direction: column;
  gap: 3.2rem;

  @media (min-width: 768px) {
    gap: 6.4rem;
  }
}

.footer_logo {
  width: 100%;

  img {
    width: 100%;
  }
}

.footer_nav-links {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  gap: 1.2rem;

  li {
    list-style-type: none;
    font-size: 1.6rem;
    font-weight: 400;
    font-family: "inter";
    cursor: pointer;
    transition: all 0.2s ease-in;

    &:hover {
      opacity: 0.5;
    }
  }
}

.footer_nav {
  display: flex;
  gap: 3.2rem;
  flex-direction: column;

  div {
    width: 100%;
  }

  @media (min-width: 980px) {
    flex-direction: row;
    gap: 2rem;
  }
}
.footer_email,
.footer_nav-title {
  font-size: 2.4rem;
  line-height: 80%;
  font-weight: 500;
  font-family: "EB Garamond";

  @media (min-width: 980px) {
    font-size: 3.2rem;
  }
}

.footer_nav-item {
  display: flex;
  flex-direction: column;
  gap: 2.4rem;

  @media (min-width: 980px) {
    gap: 3.2rem;
  }
}

.footer_email {
  text-decoration: underline;

  &:hover {
    opacity: 0.5;
  }
}

.footer_ligal {
  font-family: "inter";
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  align-items: flex-start;
  font-size: 1.2rem;
  gap: 2.4rem;
  color: var(--color-text-secondary);

  @media (min-width: 980px) {
    flex-direction: row;
    align-items: flex-end;
    gap: 3.2rem;
  }
}

.footer_ligal-text {
  max-width: 90rem;
}
</style>
