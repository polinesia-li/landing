<script setup lang="ts">
const models = [
  "/images/models/model_1.png",
  "/images/models/model_2.png",
  "/images/models/model_3.png",
  "/images/models/model_4.png",
  "/images/models/model_5.png",
  "/images/models/model_6.png",
];

const pair = ref([models[0], models[1]]);

function nextPair() {
  const first = Math.floor(Math.random() * models.length);
  const shift = 1 + Math.floor(Math.random() * (models.length - 1));
  pair.value = [models[first], models[(first + shift) % models.length]];
}

let timer: ReturnType<typeof setInterval>;
onMounted(() => (timer = setInterval(nextPair, 3000)));
onUnmounted(() => clearInterval(timer));
</script>

<template>
  <section class="about">
    <UiSectionHeading class="titles">
      <template #suptitle>Обо мне</template>
      <template #title>Подбор fashion-позиций <br />из Европы</template>
      <template #text>
        Помогаю находить, подбирать и&nbsp;заказывать одежду, обувь, сумки,
        аксессуары, косметику, парфюм и&nbsp;другие fashion-позиции
        из&nbsp;Европы*
      </template>
    </UiSectionHeading>

    <div class="image_wrapper">
      <div v-for="(src, index) in pair" :key="index" class="model_slot">
        <Transition name="fade">
          <NuxtImg :key="src" class="model" preload :src="src" format="webp" />
        </Transition>
      </div>
    </div>

    <p class="ligal">
      *Это не&nbsp;интернет-магазин, а&nbsp;персональный доступ
      к&nbsp;европейскому fashion-рынку под ваш запрос
    </p>
  </section>
</template>

<style scoped>
.about {
  position: relative;
  padding: 12rem 2rem 0;
  display: flex;
  flex-direction: column;
  gap: 16rem;
  align-items: center;

  @media (min-width: 320px) {
    gap: 3.2rem;
  }
  @media (min-width: 320px) {
    padding: 8rem 2rem 0;
  }
  @media (min-width: 768px) {
    padding: 8rem 2rem 0;
    gap: 1.2rem;
  }
  @media (min-width: 980px) {
    padding: 12rem 2rem 0;
    gap: 16rem;
  }
}

.ligal {
  font-family: "inter";
  font-size: 1.2rem;
  color: var(--color-text-secondary);
  width: 31rem;
  text-align: center;
  line-height: 140%;
}

.image_wrapper {
  display: flex;
  gap: 57rem;
  top: 7.4rem;
  position: absolute;
  pointer-events: none;
  z-index: -1;

  @media (min-width: 320px) {
    gap: 2rem;
    top: 10rem;
    position: static;
  }
  @media (min-width: 768px) {
    gap: 6rem;
    top: 10rem;
    position: static;
  }

  @media (min-width: 980px) {
    gap: 48rem;
    top: 16rem;
    position: absolute;
  }

  @media (min-width: 1280px) {
    gap: 57rem;
    top: 7.4rem;
  }
}

.model_slot {
  position: relative;
  width: 28rem;
  aspect-ratio: 423 / 582;
  @media (min-width: 320px) {
    width: 16rem;
  }
  @media (min-width: 768px) {
    width: 20rem;
  }
  @media (min-width: 980px) {
    width: 24rem;
  }
  @media (min-width: 1280px) {
    width: 28rem;
  }
}

.model {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.8s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  filter: blur(100px);
  transform: scale(-0.1);
}
</style>
