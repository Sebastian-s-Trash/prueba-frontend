<template>
  <div class="min-h-screen flex bg-[#070a13] text-gray-200">
    <!-- Sidebar -->
    <aside class="w-64 glass-panel border-r border-white/5 flex flex-col justify-between p-6">
      <div>
        <!-- Logo -->
        <div class="flex items-center space-x-3 mb-10 px-2">
          <i class="pi pi-bolt text-blue-400 text-3xl animate-pulse"></i>
          <span class="text-xl font-extrabold tracking-wider text-white">Electro<span class="gradient-text">Corp</span></span>
        </div>

        <!-- Navigation Links -->
        <nav class="space-y-2">
          <router-link
            to="/dashboard"
            class="flex items-center space-x-3 px-4 py-3 rounded-xl transition-all nav-link"
          >
            <i class="pi pi-th-large text-lg"></i>
            <span>Dashboard</span>
          </router-link>

          <router-link
            to="/billing"
            class="flex items-center space-x-3 px-4 py-3 rounded-xl transition-all nav-link"
          >
            <i class="pi pi-credit-card text-lg"></i>
            <span>Billing</span>
          </router-link>

          <router-link
            to="/notifications"
            class="flex items-center space-x-3 px-4 py-3 rounded-xl transition-all nav-link"
          >
            <div class="relative flex items-center">
              <i class="pi pi-bell text-lg"></i>
              <span
                v-if="notificationsStore.unreadAlertsCount > 0"
                class="absolute -top-1.5 -right-1.5 bg-blue-500 text-white text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold"
              >
                {{ notificationsStore.unreadAlertsCount }}
              </span>
            </div>
            <span>Notifications</span>
          </router-link>
        </nav>
      </div>

      <!-- User Profile & Sign Out -->
      <div class="border-t border-white/5 pt-6 space-y-4">
        <div class="flex items-center space-x-3 px-2">
          <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-md">
            {{ iamStore.currentUser?.username?.substring(0, 2).toUpperCase() || 'U' }}
          </div>
          <div class="overflow-hidden">
            <h4 class="text-sm font-semibold text-white truncate">{{ iamStore.currentUser?.username }}</h4>
            <p class="text-xs text-gray-500 truncate">{{ iamStore.currentUser?.email }}</p>
          </div>
        </div>

        <pv-button
          label="Sign Out"
          icon="pi pi-sign-out"
          severity="danger"
          variant="text"
          class="w-full text-left justify-start hover:bg-red-500/10 text-red-400"
          @click="handleSignOut"
        />
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col overflow-y-auto max-h-screen">
      <!-- Top header bar -->
      <header class="h-16 glass-panel border-b border-white/5 flex items-center justify-between px-8 sticky top-0 z-40">
        <h1 class="text-lg font-bold text-white tracking-wide">{{ routeTitle }}</h1>
        <div class="flex items-center space-x-4">
          <!-- Notification Quick Bell -->
          <div class="relative cursor-pointer" @click="router.push('/notifications')">
            <i class="pi pi-bell text-xl hover:text-white transition-colors"></i>
            <span
              v-if="notificationsStore.unreadAlertsCount > 0"
              class="absolute -top-1 -right-1 bg-blue-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
            >
              {{ notificationsStore.unreadAlertsCount }}
            </span>
          </div>
        </div>
      </header>

      <!-- Main Content Slot -->
      <main class="p-8 flex-1">
        <slot></slot>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useIamStore } from '../../../iam/application/iam.store';
import { useNotificationsStore } from '../../../notifications/application/notifications.store';

const route = useRoute();
const router = useRouter();
const iamStore = useIamStore();
const notificationsStore = useNotificationsStore();

const routeTitle = computed(() => (route.meta.title as string) || 'ElectroCorp');

function handleSignOut() {
  iamStore.signOut();
  router.push('/iam/sign-in');
}

onMounted(() => {
  if (iamStore.currentUser?.id) {
    notificationsStore.fetchAlerts(iamStore.currentUser.id);
  }
});
</script>

<style scoped>
.nav-link {
  color: #94a3b8; /* Slate 400 */
}
.nav-link:hover {
  color: #f1f5f9; /* Slate 100 */
}
.router-link-exact-active {
  background: rgba(59, 130, 246, 0.1);
  color: #ffffff;
  border-left: 3px solid #3b82f6;
  border-radius: 0.5rem;
}
</style>
