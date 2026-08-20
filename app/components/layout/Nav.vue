<script setup lang="ts">
import type { NavItem } from "~/constants/navigation";

defineProps<{ items: NavItem[] }>();
</script>

<template>
  <nav class="nav">
    <ul>
      <li v-for="item in items" :key="item.id">
        <UiLink :to="item.to">{{ item.text }}</UiLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.nav ul {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  flex-direction: column;
  list-style-type: none;
  gap: 0.6rem;
  padding: 0;

  @media (min-width: 767px) {
    align-items: flex-start;
  }
}
</style>
