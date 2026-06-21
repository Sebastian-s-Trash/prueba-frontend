<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-[#070a13] text-gray-200 px-6">
    <div class="text-center max-w-md glass-card p-10 border border-white/5 shadow-2xl">
      <h1 class="text-8xl font-black gradient-text tracking-wider mb-2">404</h1>
      <h2 class="text-2xl font-bold mb-4 text-white">Page Not Found</h2>
      <p class="text-gray-400 mb-8 text-sm leading-relaxed">
        The page or resource you are looking for has either been moved, deleted, or doesn't exist.
      </p>
      <router-link to="/dashboard">
        <pv-button label="Back to Dashboard" icon="pi pi-home" class="w-full btn-primary py-3" />
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
// No extra logic needed
</script>
