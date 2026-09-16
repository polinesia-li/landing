<script setup lang="ts">
type Slide = {
  id: number;
  link: string;
};
const sliderImages = ref<Slide[]>([
  { id: 0, link: "/images/footer_slider/footer_slide-3.webp" },
  { id: 1, link: "/images/footer_slider/footer_slide-6.webp" },
  { id: 2, link: "/images/footer_slider/footer_slide-1.webp" },
  { id: 3, link: "/images/footer_slider/footer_slide-4.webp" },
  { id: 4, link: "/images/footer_slider/footer_slide-5.webp" },
  { id: 5, link: "/images/footer_slider/footer_slide-2.webp" },
]);

const containerRef = ref(null);
const swiper = useSwiper(containerRef, {
  slidesPerView: 1.2,
  loop: true,
  autoplay: true,
  spaceBetween: 12,
  grabCursor: true,
  centeredSlides: true,

  breakpoints: {
    480: { slidesPerView: 1 },
    768: {
      slidesPerView: 3,
      spaceBetween: 20,
      slidesOffsetBefore: 12,
      slidesOffsetAfter: 12,
    },
    980: {
      slidesPerView: 3,
      spaceBetween: 20,
      slidesOffsetBefore: 20,
      slidesOffsetAfter: 20,
    },
  },
});

onMounted(() => {
  console.log(swiper.instance);
});
</script>

<template>
  <ClientOnly>
    <swiper-container ref="containerRef" :init="false" class="swiper_container">
      <swiper-slide v-for="slide in sliderImages" :key="slide.id">
        <img
          :src="slide.link"
          class="slider_image"
          loading="lazy"
          decoding="async"
          alt="">
      </swiper-slide>
    </swiper-container>
  </ClientOnly>
</template>

<style scoped>
.swiper_container {
  padding-top: 1.2rem;

  @media (min-width: 768px) {
    padding-top: 2rem;
  }
}

.slider_image {
  width: 100%;
}
</style>
