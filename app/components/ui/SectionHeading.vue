<template>
  <div class="titles">
    <UiSuptitle class="suptitle">
      <slot name="suptitle"></slot>
    </UiSuptitle>
    <div class="wrapper">
      <UiTitleH3 class="title">
        <slot name="title"></slot>
      </UiTitleH3>
      <UiText class="text">
        <slot name="text"></slot>
      </UiText>
    </div>
  </div>
</template>

<style scoped>
.titles {
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
  align-items: center;
  width: 100%;
  position: relative;
}

.suptitle {
  position: absolute;
  left: 0;
  top: 0;

  @media (min-width: 320px) {
    position: static;
  }
  @media (min-width: 768px) {
    position: absolute;
  }
}

.title {
  text-align: center;
}

.wrapper {
  display: flex;
  flex-direction: column;
  gap: 1.6rem;

  @media (min-width: 768px) {
    gap: 3.2rem;
  }
}

.text {
  text-align: center;
  width: 58rem;

  @media (min-width: 320px) {
    width: 100%;
  }
  @media (min-width: 768px) {
    width: 48rem;
  }
  @media (min-width: 980px) {
    width: 50rem;
  }
  @media (min-width: 1280px) {
    width: 58rem;
  }
}
</style>
