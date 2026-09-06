<script setup lang="ts">
type Variant = "primary" | "secondary";

const { variant = "primary", to } = defineProps<{
  variant?: Variant;
  to: string;
}>();

const isExternal = computed(() => isExternalLink(to));
</script>

<template>
  <a
    :href="to"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noopener' : undefined"
    class="link"
    :class="`link--${variant}`"
  >
    <slot />
  </a>
</template>

<style scoped>
.link {
  --link-text: var(--color-text-secondary);

  font-size: 1.6rem;
  font-family: "inter";
  line-height: 120%;
  font-weight: 400;

  color: var(--link-text);
}

.link--primary:hover {
  --link-text: var(--color-accent);
}

.link--secondary {
  --link-text: var(--color-text-inverse);
}

.link--secondary:hover {
  opacity: 0.5;
}
</style>
