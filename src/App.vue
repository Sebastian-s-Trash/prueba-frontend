<template>
  <pv-toast />
  <component :is="layout">
    <router-view />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import AppLayout from './shared/presentation/components/AppLayout.vue';

const route = useRoute();

const layout = computed(() => {
  return route.meta.requiresAuth ? AppLayout : 'div';
});
</script>

<style>
/* Global scrollbars and clean transition styles */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.2);
}
</style>
