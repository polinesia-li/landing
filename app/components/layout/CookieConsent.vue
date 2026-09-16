<script setup lang="ts">
const STORAGE_KEY = "cookie-consent-accepted";

const isVisible = ref(false);
const isHidden = ref(false);

/** Совпадает с transition хедера — баннер использует тот же эффект уезжания. */
const HIDE_DURATION = 350;

onMounted(() => {
  let accepted = false;

  try {
    accepted = localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    accepted = false;
  }

  if (!accepted) isVisible.value = true;
});

const accept = () => {
  isHidden.value = true;

  try {
    localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // localStorage недоступен (приватный режим и т.п.) — баннер всё равно спрячется,
    // просто при следующем визите появится снова.
  }

  setTimeout(() => {
    isVisible.value = false;
  }, HIDE_DURATION);
};
</script>

<template>
  <div
    v-if="isVisible"
    class="cookie_consent"
    :class="{ 'cookie_consent--hidden': isHidden }"
    role="dialog"
    aria-label="Согласие на использование cookie"
  >
    <p class="cookie_consent-text">
      Мы&nbsp;используем cookie. Продолжая просмотр, вы соглашаетесь с&nbsp;<a
        href="/docs/cookies.pdf"
        target="_blank"
        rel="noopener"
        class="cookie_consent-link"
      >политикой конфиденциальности</a>.
    </p>

    <UiButton to="#" class="cookie_consent-button" @click.prevent="accept">
      Принять
    </UiButton>
  </div>
</template>

<style scoped>
.cookie_consent {
  position: fixed;
  z-index: 15;
  left: 0;
  right: 0;
  bottom: 0;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;

  width: 100%;
  padding: 1.2rem;
  background-color: var(--color-bg);
  color: var(--color-accent);
  transition: transform 0.35s ease;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
    padding: 2rem;
  }
}

.cookie_consent--hidden {
  transform: translateY(100%);
}

.cookie_consent-text {
  font-family: "EB Garamond";
  font-size: 2rem;
  line-height: 100%;
  max-width: 70ch;
}

.cookie_consent-link {
  color: inherit;
  text-decoration: underline;

  &:hover {
    opacity: 0.7;
  }
}

.cookie_consent-button {
  flex-shrink: 0;
  width: 100%;

  @media (min-width: 768px) {
    width: auto;
  }
}
</style>
