<script setup lang="ts">
type Card = {
  id: number;
  picture_d: string;
  picture_m: string;
  title: string;
  text: string;
};

const cards = ref<Card[]>([
  {
    id: 1,
    picture_d: "/images/galery/pic_1.webp",
    picture_m: "/images/galery/pic_1-m.webp",
    title: "Одежда и обувь",
    text: "Женские, мужские и детские позиции, сезонные вещи, базовый гардероб и капсульные подборки",
  },
  {
    id: 2,
    picture_d: "/images/galery/pic_2.webp",
    picture_m: "/images/galery/pic_2-m.webp",
    title: "Сумки и аксессуары",
    text: "Сумки, ремни, кошельки, очки, украшения, часы и подарочные категории",
  },
  {
    id: 3,
    picture_d: "/images/galery/pic_3.webp",
    picture_m: "/images/galery/pic_3-m.webp",
    title: "Стилисты и небольшие проекты",
    text: "Подбор вещей, аксессуаров и beauty-позиций под клиента, съёмку, капсулу или шоурум",
  },
  {
    id: 4,
    picture_d: "/images/galery/pic_4.webp",
    picture_m: "/images/galery/pic_4-m.webp",
    title: "Outlet-направления",
    text: "Поиск предложений из аутлетов под бюджет, сезон или конкретную задачу",
  },
  {
    id: 5,
    picture_d: "/images/galery/pic_5.webp",
    picture_m: "/images/galery/pic_5-m.webp",
    title: "Premium / luxury-сегмент",
    text: "Европейские fashion-направления под индивидуальный запрос. Возможность приобретения и доставки зависит от законодательных, таможенных и санкционных ограничений",
  },
  {
    id: 6,
    picture_d: "/images/galery/pic_6.webp",
    picture_m: "/images/galery/pic_6-m.webp",
    title: "Косметика и парфюм",
    text: "Beauty-направления под личный запрос, подарок или подборку",
  },
]);

const containerRef = ref(null);
const swiper = useSwiper(containerRef, {
  slidesPerView: 1.15,
  spaceBetween: 16,
  grabCursor: true,

  slidesOffsetBefore: 12,
  slidesOffsetAfter: 12,

  breakpoints: {
    480: { slidesPerView: 1.6 },
    768: { slidesPerView: 2.2, spaceBetween: 24 },
  },
});

onMounted(() => {
  console.log(swiper.instance);
});
</script>

<template>
  <div class="galery_descktop">
    <UiGaleryCard
      v-for="card in cards"
      :key="card.id"
      :picture="card.picture_d"
      :title="card.title"
      :text="card.text"
    />
  </div>
  <div class="galery_mobile">
    <ClientOnly>
      <swiper-container
        ref="containerRef"
        :init="false"
        class="swiper_container"
      >
        <swiper-slide v-for="card in cards" :key="card.id">
          <UiGaleryCard
            :picture="card.picture_m"
            :title="card.title"
            :text="card.text"
          />
        </swiper-slide>
      </swiper-container>
    </ClientOnly>
  </div>
</template>

<style scoped>
.galery_descktop {
  display: none;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  column-gap: 2rem;
  row-gap: 4.8rem;

  @media (min-width: 980px) {
    display: grid;
    padding: 0 2rem;
  }
}

.galery_mobile {
  @media (min-width: 980px) {
    display: none;
  }
}

@media (min-width: 980px) {
  .galery_descktop > *:nth-child(1) {
    grid-area: 1 / 1 / 2 / 3;
  }
  .galery_descktop > *:nth-child(2) {
    grid-area: 1 / 4 / 2 / 5;
  }
  .galery_descktop > *:nth-child(3) {
    grid-area: 2 / 2 / 3 / 3;
  }
  .galery_descktop > *:nth-child(4) {
    grid-area: 2 / 3 / 3 / 4;
  }
  .galery_descktop > *:nth-child(5) {
    grid-area: 3 / 1 / 4 / 2;
  }
  .galery_descktop > *:nth-child(6) {
    grid-area: 3 / 3 / 4 / 5;
  }
}
</style>
