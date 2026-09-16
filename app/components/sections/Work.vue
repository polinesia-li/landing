<script setup lang="ts">
type Step = {
  number: string;
  title: string;
  text: string;
};
const steps = ref<Step[]>([
  {
    number: "01",
    title: "Вы отправляете запрос",
    text: "Категория, бренд, ссылка, размер, бюджет, сроки или описание того, что нужно найти",
  },
  {
    number: "02",
    title: "Я проверяю варианты",
    text: "Уточняю доступность, ориентировочную стоимость, возможные сроки и ограничения",
  },
  {
    number: "03",
    title: "Согласуем условия",
    text: "До выкупа согласуются стоимость товара, стоимость моих услуг, доставка и иные расходы. Без вашего подтверждения приобретение не оформляется",
  },
  {
    number: "04",
    title: "Сопровождаю заказ",
    text: "После согласования вы получаете информацию по ключевым этапам оформления и доставки",
  },
]);

type TrailItem = { id: number; src?: string; x: number; y: number };

const TRAIL_IMAGES = [
  "/images/work/trail_2.webp",
  "/images/work/trail_3.webp",
  "/images/work/trail_4.webp",
  "/images/work/trail_5.webp",
  "/images/work/trail_6.webp",
  "/images/work/trail_7.webp",
  "/images/work/trail_1.webp",
  "/images/work/trail_8.webp",
];

const STEP_DISTANCE = 140; // px между появлениями
const LIFETIME = 500; // мс до начала исчезновения

const stepsRef = ref<HTMLElement | null>(null);
const trail = ref<TrailItem[]>([]);

let uid = 0;
let imageIndex = 0;
let lastX = 0;
let lastY = 0;
let tracking = false;
let enabled = false;
const timers = new Set<ReturnType<typeof setTimeout>>();

function spawn(clientX: number, clientY: number) {
  const el = stepsRef.value;
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const id = uid++;

  trail.value.push({
    id,
    src: TRAIL_IMAGES[imageIndex % TRAIL_IMAGES.length],
    x: clientX - rect.left,
    y: clientY - rect.top,
  });
  imageIndex++;

  const timer = setTimeout(() => {
    trail.value = trail.value.filter((item) => item.id !== id);
    timers.delete(timer);
  }, LIFETIME);
  timers.add(timer);
}

function onMove(event: MouseEvent) {
  if (!enabled) return;

  if (!tracking) {
    tracking = true;
    lastX = event.clientX;
    lastY = event.clientY;
    spawn(event.clientX, event.clientY);
    return;
  }

  if (Math.hypot(event.clientX - lastX, event.clientY - lastY) < STEP_DISTANCE)
    return;

  lastX = event.clientX;
  lastY = event.clientY;
  spawn(event.clientX, event.clientY);
}

const onLeave = () => (tracking = false);

onMounted(() => {
  enabled =
    matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!enabled) return;
  TRAIL_IMAGES.forEach((src) => {
    new Image().src = src;
  });
});

onUnmounted(() => {
  timers.forEach(clearTimeout);
  timers.clear();
});
</script>

<template>
  <section id="work" class="work">
    <UiSectionHeading>
      <template #suptitle>Как проходит работа</template>
      <template #title>Помогаю пройти путь от запроса до решения</template>
    </UiSectionHeading>

    <div ref="stepsRef" class="steps" @mousemove="onMove" @mouseleave="onLeave">
      <div class="trail" aria-hidden="true">
        <TransitionGroup name="trail">
          <img
            v-for="item in trail"
            :key="item.id"
            :src="item.src"
            class="trail_item"
            :style="{ '--x': `${item.x}px`, '--y': `${item.y}px` }"
            width="320"
            loading="lazy"
            decoding="async"
            alt="">
        </TransitionGroup>
      </div>
      <UiStep
        v-for="step in steps"
        :key="step.number"
        :number="step.number"
        :title="step.title"
        :text="step.text"
      />
    </div>
  </section>
</template>

<style scoped>
.work {
  display: flex;
  flex-direction: column;
  gap: 1.6rem;

  @media (min-width: 980px) {
    gap: 3.2rem;
  }
}

.steps {
  position: relative;
  padding: 0 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  overflow: visible;

  @media (min-width: 768px) {
    gap: 3.2rem;
    padding: 0 2rem;
  }
}

.trail {
  position: absolute;
  inset: 0;
  overflow: visible;
  pointer-events: none;
  z-index: 10;
}

.trail_item {
  position: absolute;
  left: 0;
  top: 0;

  width: 22rem;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  translate: calc(var(--x) - 50%) calc(var(--y) - 50%);
  will-change: opacity, transform;
}

.step {
  position: relative;
  z-index: 1;
}

.trail-enter-active {
  transition: opacity 0.18s ease-out, scale 0.18s ease-out;
}

.trail-leave-active {
  transition: opacity 0.45s ease-in, scale 0.45s ease-in;
}

.trail-enter-from {
  opacity: 0;
  scale: 0.85;
}

.trail-leave-to {
  opacity: 0;
  scale: 1.06;
}

@media (hover: none), (pointer: coarse) {
  .trail {
    display: none;
  }
}
</style>
