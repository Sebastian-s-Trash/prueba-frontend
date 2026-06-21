<template>
  <div class="space-y-8">
    <div class="flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-extrabold text-white">Notifications & Alerts</h2>
        <p class="text-sm text-gray-400">View smart home incident alerts and monitoring updates</p>
      </div>
      <div class="flex space-x-3">
        <pv-button label="Trigger Mock Alert" icon="pi pi-bell" severity="secondary" size="small" class="text-xs" @click="handleTriggerMockAlert" />
      </div>
    </div>

    <!-- Alert List Container -->
    <div class="glass-card p-6 border border-white/5">
      <div v-if="notificationsStore.isLoading" class="flex justify-center py-10">
        <i class="pi pi-spin pi-spinner text-2xl text-blue-400"></i>
      </div>
      <div v-else-if="notificationsStore.alerts.length === 0" class="text-center py-16 text-gray-500 border border-dashed border-white/5 rounded-xl">
        <i class="pi pi-bell-slash text-4xl mb-3"></i>
        <h4 class="text-lg font-bold text-white mb-1">Inbox Empty</h4>
        <p class="text-xs text-gray-400">You are all caught up! No recent alerts found.</p>
      </div>
      <div v-else class="divide-y divide-white/5 space-y-4">
        <div
          v-for="alert in notificationsStore.alerts"
          :key="alert.id"
          :class="[
            'flex items-start justify-between py-4 transition-all rounded-lg px-4 border border-transparent',
            alert.isRead ? 'opacity-60' : 'bg-blue-500/5 border-blue-500/10'
          ]"
        >
          <div class="flex items-start space-x-4">
            <!-- Icon based on type -->
            <div :class="['p-2 rounded-xl mt-0.5', getAlertBgClass(alert.type)]">
              <i :class="['pi text-sm', getAlertIcon(alert.type)]"></i>
            </div>
            <div>
              <div class="flex items-center space-x-2">
                <span class="text-xs font-bold uppercase tracking-wider text-slate-400">{{ alert.type }}</span>
                <span v-if="!alert.isRead" class="w-2 h-2 rounded-full bg-blue-500"></span>
              </div>
              <p class="text-sm font-semibold text-white mt-1 leading-relaxed">{{ alert.message }}</p>
              <span class="text-[10px] text-gray-500 mt-2 block">{{ formatDate(alert.timestamp) }}</span>
            </div>
          </div>

          <pv-button
            v-if="!alert.isRead"
            icon="pi pi-check"
            label="Mark Read"
            severity="success"
            text
            size="small"
            class="text-xs hover:bg-green-500/10"
            @click="handleMarkAsRead(alert.id)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useNotificationsStore } from '../../application/notifications.store';
import { useIamStore } from '../../../iam/application/iam.store';

const toast = useToast();
const notificationsStore = useNotificationsStore();
const iamStore = useIamStore();

onMounted(async () => {
  const userId = iamStore.currentUser?.id;
  if (userId) {
    await notificationsStore.fetchAlerts(userId);
  }
});

async function handleMarkAsRead(id: number) {
  const success = await notificationsStore.markAsRead(id);
  if (success) {
    toast.add({ severity: 'success', summary: 'Alert Read', detail: 'Marked notification as read', life: 2000 });
  }
}

async function handleTriggerMockAlert() {
  const userId = iamStore.currentUser?.id;
  if (!userId) return;

  const mockAlerts = [
    { message: 'Energy threshold exceeded! Air Conditioning consumed > 10 kWh in the last hour.', type: 'Warning' },
    { message: 'Smart AC turned ON automatically in Bedroom due to high humidity detection.', type: 'Info' },
    { message: 'Smart Plug has lost network connection. Please check device status.', type: 'Danger' }
  ];

  const randomAlert = mockAlerts[Math.floor(Math.random() * mockAlerts.length)];
  const success = await notificationsStore.createAlert(userId, randomAlert.message, randomAlert.type);
  if (success) {
    toast.add({ severity: 'info', summary: 'Alert Dispatched', detail: 'Mock notification successfully registered', life: 2500 });
  }
}

function getAlertIcon(type: string): string {
  switch (type.toLowerCase()) {
    case 'warning': return 'pi-exclamation-triangle';
    case 'danger': return 'pi-bolt';
    case 'info': return 'pi-info-circle';
    default: return 'pi-bell';
  }
}

function getAlertBgClass(type: string): string {
  switch (type.toLowerCase()) {
    case 'warning': return 'bg-amber-500/10 text-amber-400';
    case 'danger': return 'bg-red-500/10 text-red-400';
    case 'info': return 'bg-blue-500/10 text-blue-400';
    default: return 'bg-slate-500/10 text-slate-400';
  }
}

function formatDate(date: Date): string {
  return date.toLocaleString();
}
</script>
