<script setup lang="ts">
import { CHAT_URL, CTA_GOALS } from "~/constants/contacts";
</script>

<template>
  <section id="selection" class="selection">
    <UiSectionHeading>
      <template #suptitle>Индивидуальный подбор</template>
      <template #title
        >Расскажите, что нужно найти:<br class="descktop_br" />
        по&nbsp;ссылке, бренду, категории или описанию</template
      >
      <template #text
        >Доступность и&nbsp;условия проверяю индивидуально</template
      >
    </UiSectionHeading>

    <div class="selection_content">
      <LayoutGalery />

      <div class="selection_btn">
        <UiButton class="btn" :to="CHAT_URL" :goal="CTA_GOALS.selection">
          Написать
        </UiButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.selection {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
  align-items: center;

  @media (min-width: 980px) {
    gap: 6.4rem;
  }
}

.descktop_br {
  @media (max-width: 1280px) {
    display: none;
  }
}

.selection_content {
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
  width: 100%;

  @media (min-width: 980px) {
    align-items: center;
    gap: 6.4rem;
  }
}

.selection_btn {
  width: 100%;
  padding: 0 1.2rem;
  display: flex;
  justify-content: center;

  @media (min-width: 980px) {
    padding: 0;
    width: fit-content;
  }
}

.btn {
  width: 100%;
  text-align: center;

  @media (min-width: 768px) {
    width: fit-content;
  }
}
</style>
