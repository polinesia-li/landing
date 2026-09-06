<script setup lang="ts">
type Variant = "primary" | "secondary";

const {
  variant = "primary",
  to,
  goal = undefined,
} = defineProps<{
  variant?: Variant;
  to: string;
  /** Идентификатор цели Яндекс.Метрики; без него клик не отслеживается. */
  goal?: string;
}>();

const isExternal = computed(() => isExternalLink(to));

const { $reachGoal } = useNuxtApp();

/**
 * Цель уходит до перехода. Это безопасно: внешние ссылки открываются
 * в новой вкладке, текущая страница остаётся жить, и запрос успевает уйти.
 */
const onClick = () => {
  if (goal) $reachGoal(goal);
};
</script>

<template>
  <a
    :href="to"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noopener' : undefined"
    class="button"
    :class="`button--${variant}`"
    @click="onClick"
  >
    <slot />
  </a>
</template>

<style scoped>
.button {
  --button-bg: var(--color-accent);
  --button-text: var(--color-text-inverse);

  font-family: "EB Garamond";
  font-size: 2.4rem;
  font-weight: 500;
  padding: 1.2rem 2.4rem 1.6rem 2.4rem;
  display: flex;
  justify-content: center;

  background-color: var(--button-bg);
  color: var(--button-text);

  &:hover {
    opacity: 0.7;
  }
}

.button--secondary {
  background-color: var(--button-text);
  color: var(--button-bg);
}
</style>
