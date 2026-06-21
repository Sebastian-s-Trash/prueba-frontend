<template>
  <div class="space-y-8">
    <!-- Header metrics row -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div class="glass-card p-6 flex items-center justify-between shadow-lg">
        <div>
          <p class="text-xs text-gray-400 uppercase font-semibold">Total Devices</p>
          <h3 class="text-3xl font-extrabold text-white mt-1">{{ devicesStore.devices.length }}</h3>
        </div>
        <div class="p-3 bg-blue-500/10 rounded-xl">
          <i class="pi pi-desktop text-blue-400 text-xl"></i>
        </div>
      </div>

      <div class="glass-card p-6 flex items-center justify-between shadow-lg">
        <div>
          <p class="text-xs text-gray-400 uppercase font-semibold">Active ON</p>
          <h3 class="text-3xl font-extrabold text-green-400 mt-1">{{ activeDevicesCount }}</h3>
        </div>
        <div class="p-3 bg-green-500/10 rounded-xl">
          <i class="pi pi-check-circle text-green-400 text-xl"></i>
        </div>
      </div>

      <div class="glass-card p-6 flex items-center justify-between shadow-lg">
        <div>
          <p class="text-xs text-gray-400 uppercase font-semibold">Maintenance</p>
          <h3 class="text-3xl font-extrabold text-amber-400 mt-1">{{ maintenanceDevicesCount }}</h3>
        </div>
        <div class="p-3 bg-amber-500/10 rounded-xl">
          <i class="pi pi-cog text-amber-400 text-xl"></i>
        </div>
      </div>

      <div class="glass-card p-6 flex items-center justify-between shadow-lg">
        <div>
          <p class="text-xs text-gray-400 uppercase font-semibold">Total Consumption</p>
          <h3 class="text-3xl font-extrabold text-indigo-400 mt-1">{{ totalConsumptionValue.toFixed(1) }} <span class="text-sm font-normal text-gray-400">kWh</span></h3>
        </div>
        <div class="p-3 bg-indigo-500/10 rounded-xl">
          <i class="pi pi-bolt text-indigo-400 text-xl"></i>
        </div>
      </div>
    </div>

    <!-- Quick action & title -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-extrabold text-white">Your Devices</h2>
        <p class="text-sm text-gray-400">Manage status, details, and energy readings</p>
      </div>
      <pv-button label="Register Device" icon="pi pi-plus" class="btn-primary py-2.5" @click="showRegisterDialog = true" />
    </div>

    <!-- Devices Grid -->
    <div v-if="devicesStore.isLoading" class="flex justify-center items-center h-48">
      <i class="pi pi-spin pi-spinner text-3xl text-blue-400"></i>
    </div>
    <div v-else-if="devicesStore.devices.length === 0" class="glass-card p-12 text-center border border-dashed border-white/10">
      <i class="pi pi-exclamation-triangle text-gray-500 text-4xl mb-4"></i>
      <h3 class="text-lg font-bold text-white mb-2">No Devices Registered</h3>
      <p class="text-sm text-gray-400 mb-6">Start by connecting your first IoT device to the platform.</p>
      <pv-button label="Register First Device" icon="pi pi-plus" class="btn-primary py-2" @click="showRegisterDialog = true" />
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- Device Card -->
      <div
        v-for="device in devicesStore.devices"
        :key="device.id"
        :class="[
          'glass-card p-6 border transition-all duration-300 relative overflow-hidden cursor-pointer hover:scale-[1.01] hover:border-slate-600',
          selectedDevice?.id === device.id ? 'border-blue-500/80 shadow-blue-500/5 shadow-2xl' : 'border-white/5'
        ]"
        @click="selectDevice(device)"
      >
        <div class="flex justify-between items-start mb-4">
          <div>
            <span class="text-xs font-semibold px-2.5 py-1 bg-slate-800 text-slate-300 rounded-full border border-white/5">{{ device.type }}</span>
            <h3 class="text-lg font-extrabold text-white mt-2">{{ device.name }}</h3>
            <p class="text-xs text-gray-400"><i class="pi pi-map-marker mr-1 text-[10px]"></i>{{ device.room }}</p>
          </div>
          <pv-tag :value="device.status" :severity="getStatusSeverity(device.status)" />
        </div>

        <!-- Toggle control -->
        <div class="flex items-center justify-between border-t border-white/5 pt-4 mt-4">
          <span class="text-xs text-gray-400">Power Status</span>
          <div class="flex items-center space-x-2" @click.stop>
            <pv-toggle-button
              :modelValue="device.status === 'ON'"
              @update:modelValue="togglePower(device)"
              onIcon="pi pi-check"
              offIcon="pi pi-power-off"
              class="w-16 text-xs"
            />
            <pv-button icon="pi pi-pencil" severity="secondary" text class="hover:bg-slate-700/50" @click="editDevice(device)" />
            <pv-button icon="pi pi-trash" severity="danger" text class="hover:bg-red-500/10" @click="deleteDevice(device.id)" />
          </div>
        </div>
      </div>
    </div>

    <!-- Energy Monitoring Detailed Panel -->
    <div v-if="selectedDevice" class="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
      <!-- Energy Statistics Graph -->
      <div class="glass-card p-6 border border-white/5">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h3 class="text-lg font-extrabold text-white">Energy Usage: {{ selectedDevice.name }}</h3>
            <p class="text-xs text-gray-400">Real-time electricity consumption analysis</p>
          </div>
          <pv-select
            v-model="selectedPeriod"
            :options="periods"
            class="w-32 bg-slate-900 border-slate-700 text-xs"
            @change="loadStatistics"
          />
        </div>

        <div v-if="monitoringStore.isLoading" class="flex justify-center items-center h-64">
          <i class="pi pi-spin pi-spinner text-2xl text-blue-400"></i>
        </div>
        <div v-else-if="!chartData" class="flex flex-col justify-center items-center h-64 text-gray-500">
          <i class="pi pi-chart-line text-3xl mb-2"></i>
          <span>No reading statistics available</span>
        </div>
        <div v-else class="h-64">
          <pv-chart type="line" :data="chartData" :options="chartOptions" class="h-full w-full" />
        </div>
      </div>

      <!-- Energy Readings Ledger & Action -->
      <div class="glass-card p-6 border border-white/5 flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-start mb-6">
            <div>
              <h3 class="text-lg font-extrabold text-white">Consumption Readings</h3>
              <p class="text-xs text-gray-400">Historic logs and register tool</p>
            </div>
            <pv-button label="Add Reading" icon="pi pi-plus" severity="secondary" size="small" class="text-xs" @click="showReadingDialog = true" />
          </div>

          <pv-data-table :value="monitoringStore.readings" :paginator="true" :rows="5" class="p-datatable-sm" responsiveLayout="scroll">
            <pv-column field="consumptionValue" header="Value (kWh)">
              <template #body="slotProps">
                <span class="font-semibold text-blue-400">{{ slotProps.data.consumptionValue }} kWh</span>
              </template>
            </pv-column>
            <pv-column field="timestamp" header="Date">
              <template #body="slotProps">
                <span class="text-xs text-gray-400">{{ formatDate(slotProps.data.timestamp) }}</span>
              </template>
            </pv-column>
          </pv-data-table>
        </div>

        <div v-if="monitoringStore.statistics" class="border-t border-white/5 pt-4 mt-6 grid grid-cols-3 text-center bg-slate-900/40 py-3 rounded-xl border border-white/5">
          <div>
            <p class="text-[10px] text-gray-400 uppercase">Readings</p>
            <p class="text-sm font-bold text-white mt-0.5">{{ monitoringStore.statistics.readingsCount }}</p>
          </div>
          <div class="border-x border-white/5">
            <p class="text-[10px] text-gray-400 uppercase">Average</p>
            <p class="text-sm font-bold text-white mt-0.5">{{ monitoringStore.statistics.averageConsumption.toFixed(2) }} kWh</p>
          </div>
          <div>
            <p class="text-[10px] text-gray-400 uppercase">Total</p>
            <p class="text-sm font-bold text-white mt-0.5">{{ monitoringStore.statistics.totalConsumption.toFixed(2) }} kWh</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Register Device Dialog -->
    <pv-dialog v-model:visible="showRegisterDialog" header="Register New Device" :modal="true" class="w-full max-w-md bg-slate-900 border border-slate-700 text-white">
      <div class="space-y-5 pt-4">
        <div>
          <label class="block text-xs font-semibold text-gray-400 mb-1">Device Name</label>
          <pv-input-text v-model="newDeviceName" placeholder="e.g. Smart Living Room AC" class="w-full bg-slate-955 border-slate-700 text-white" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-400 mb-1">Device Type</label>
          <pv-select v-model="newDeviceType" :options="deviceTypes" placeholder="Select Type" class="w-full bg-slate-955 border-slate-700 text-white" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-400 mb-1">Room / Location</label>
          <pv-input-text v-model="newDeviceRoom" placeholder="e.g. Living Room" class="w-full bg-slate-955 border-slate-700 text-white" />
        </div>
      </div>
      <template #footer>
        <div class="flex justify-end space-x-3 mt-6">
          <pv-button label="Cancel" severity="secondary" text @click="showRegisterDialog = false" />
          <pv-button label="Save Device" icon="pi pi-check" class="btn-primary py-2 px-4" @click="handleRegisterDevice" />
        </div>
      </template>
    </pv-dialog>

    <!-- Edit Device Dialog -->
    <pv-dialog v-model:visible="showEditDialog" header="Edit Device Details" :modal="true" class="w-full max-w-md bg-slate-900 border border-slate-700 text-white">
      <div class="space-y-5 pt-4">
        <div>
          <label class="block text-xs font-semibold text-gray-400 mb-1">Device Name</label>
          <pv-input-text v-model="editDeviceName" class="w-full bg-slate-955 border-slate-700 text-white" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-400 mb-1">Room / Location</label>
          <pv-input-text v-model="editDeviceRoom" class="w-full bg-slate-955 border-slate-700 text-white" />
        </div>
      </div>
      <template #footer>
        <div class="flex justify-end space-x-3 mt-6">
          <pv-button label="Cancel" severity="secondary" text @click="showEditDialog = false" />
          <pv-button label="Update" icon="pi pi-check" class="btn-primary py-2 px-4" @click="handleUpdateDevice" />
        </div>
      </template>
    </pv-dialog>

    <!-- Add Reading Dialog -->
    <pv-dialog v-model:visible="showReadingDialog" header="Register Energy Reading" :modal="true" class="w-full max-w-md bg-slate-900 border border-slate-700 text-white">
      <div class="space-y-5 pt-4">
        <div>
          <label class="block text-xs font-semibold text-gray-400 mb-1">Consumption Value (kWh)</label>
          <pv-input-text type="number" v-model.number="newReadingValue" placeholder="e.g. 4.5" class="w-full bg-slate-955 border-slate-700 text-white" />
        </div>
      </div>
      <template #footer>
        <div class="flex justify-end space-x-3 mt-6">
          <pv-button label="Cancel" severity="secondary" text @click="showReadingDialog = false" />
          <pv-button label="Submit Reading" icon="pi pi-bolt" class="btn-primary py-2 px-4" @click="handleRegisterReading" />
        </div>
      </template>
    </pv-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useDevicesStore } from '../../application/devices.store';
import { useMonitoringStore } from '../../../monitoring/application/monitoring.store';
import { useIamStore } from '../../../iam/application/iam.store';
import { Device, type DeviceStatus } from '../../domain/device.entity';

const toast = useToast();
const devicesStore = useDevicesStore();
const monitoringStore = useMonitoringStore();
const iamStore = useIamStore();

// UI States
const selectedDevice = ref<Device | null>(null);
const showRegisterDialog = ref(false);
const showEditDialog = ref(false);
const showReadingDialog = ref(false);

// Form Inputs
const newDeviceName = ref('');
const newDeviceType = ref('');
const newDeviceRoom = ref('');
const deviceTypes = ['Smart Bulb', 'AC Unit', 'Smart Plug', 'Smart Heater', 'Camera', 'Speaker'];

const editDeviceId = ref<number | null>(null);
const editDeviceName = ref('');
const editDeviceRoom = ref('');

const newReadingValue = ref<number | null>(null);

const selectedPeriod = ref<'daily' | 'weekly' | 'monthly'>('daily');
const periods = ['daily', 'weekly', 'monthly'];

// Computed stats
const activeDevicesCount = computed(() => devicesStore.devices.filter(d => d.status === 'ON').length);
const maintenanceDevicesCount = computed(() => devicesStore.devices.filter(d => d.status === 'Maintenance').length);
const totalConsumptionValue = computed(() => {
  return monitoringStore.readings.reduce((sum, r) => sum + r.consumptionValue, 0);
});

// Chart.js data configuration
const chartData = computed(() => {
  if (!monitoringStore.readings || monitoringStore.readings.length === 0) return null;
  const sorted = [...monitoringStore.readings].sort((a,b) => a.timestamp.getTime() - b.timestamp.getTime());
  return {
    labels: sorted.map(r => formatDateShort(r.timestamp)),
    datasets: [
      {
        label: 'Consumption (kWh)',
        data: sorted.map(r => r.consumptionValue),
        fill: true,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4
      }
    ]
  };
});

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    }
  },
  scales: {
    y: {
      grid: {
        color: 'rgba(255, 255, 255, 0.05)'
      },
      ticks: {
        color: '#94a3b8'
      }
    },
    x: {
      grid: {
        display: false
      },
      ticks: {
        color: '#94a3b8'
      }
    }
  }
};

// Lifecycle
onMounted(async () => {
  const userId = iamStore.currentUser?.id;
  if (userId) {
    await devicesStore.fetchDevices(userId);
    if (devicesStore.devices.length > 0) {
      selectDevice(devicesStore.devices[0]);
    }
  }
});

// Operations
async function selectDevice(device: Device) {
  selectedDevice.value = device;
  await monitoringStore.fetchReadings(device.id);
  await loadStatistics();
}

async function loadStatistics() {
  if (selectedDevice.value) {
    await monitoringStore.fetchStatistics(selectedDevice.value.id, selectedPeriod.value);
  }
}

function getStatusSeverity(status: DeviceStatus) {
  switch (status) {
    case 'ON': return 'success';
    case 'OFF': return 'secondary';
    case 'Maintenance': return 'warn';
    case 'Removed': return 'danger';
    default: return 'info';
  }
}

async function togglePower(device: Device) {
  const success = await devicesStore.toggleDevice(device.id);
  if (success) {
    toast.add({ severity: 'success', summary: 'Device Updated', detail: `${device.name} power state toggled`, life: 3000 });
  } else {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to toggle device power', life: 3000 });
  }
}

async function handleRegisterDevice() {
  const userId = iamStore.currentUser?.id;
  if (!userId || !newDeviceName.value || !newDeviceType.value || !newDeviceRoom.value) return;

  const success = await devicesStore.registerDevice(newDeviceName.value, newDeviceType.value, userId, newDeviceRoom.value);
  if (success) {
    showRegisterDialog.value = false;
    newDeviceName.value = '';
    newDeviceType.value = '';
    newDeviceRoom.value = '';
    toast.add({ severity: 'success', summary: 'Device Registered', detail: 'New device added successfully', life: 3000 });
  }
}

function editDevice(device: Device) {
  editDeviceId.value = device.id;
  editDeviceName.value = device.name;
  editDeviceRoom.value = device.room;
  showEditDialog.value = true;
}

async function handleUpdateDevice() {
  if (editDeviceId.value === null || !editDeviceName.value || !editDeviceRoom.value) return;
  const success = await devicesStore.updateDevice(editDeviceId.value, editDeviceName.value, editDeviceRoom.value);
  if (success) {
    showEditDialog.value = false;
    toast.add({ severity: 'success', summary: 'Updated', detail: 'Device updated successfully', life: 3000 });
  }
}

async function deleteDevice(id: number) {
  const success = await devicesStore.deleteDevice(id);
  if (success) {
    if (selectedDevice.value?.id === id) {
      selectedDevice.value = null;
    }
    toast.add({ severity: 'success', summary: 'Removed', detail: 'Device removed from system', life: 3000 });
  }
}

async function handleRegisterReading() {
  if (!selectedDevice.value || newReadingValue.value === null) return;
  const success = await monitoringStore.registerReading(selectedDevice.value.id, newReadingValue.value);
  if (success) {
    showReadingDialog.value = false;
    newReadingValue.value = null;
    toast.add({ severity: 'success', summary: 'Reading Added', detail: 'Consumption recorded successfully', life: 3000 });
    await loadStatistics();
  }
}

// Helpers
function formatDate(date: Date): string {
  return date.toLocaleString();
}
function formatDateShort(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
</script>
