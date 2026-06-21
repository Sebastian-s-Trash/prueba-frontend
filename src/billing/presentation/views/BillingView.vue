<template>
  <div class="space-y-8">
    <div>
      <h2 class="text-2xl font-extrabold text-white">Billing & Subscriptions</h2>
      <p class="text-sm text-gray-400">Manage your subscription plans and review payment records</p>
    </div>

    <!-- Active Subscription Panel -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-1 glass-card p-6 border border-white/5 flex flex-col justify-between">
        <div>
          <h3 class="text-lg font-bold text-white mb-4">Active Subscription</h3>
          <div v-if="billingStore.isLoading" class="flex justify-center py-6">
            <i class="pi pi-spin pi-spinner text-2xl text-blue-400"></i>
          </div>
          <div v-else-if="!billingStore.activeSubscription" class="text-center py-6">
            <i class="pi pi-info-circle text-gray-400 text-3xl mb-2"></i>
            <p class="text-sm text-gray-300 font-semibold">No Subscription Active</p>
            <p class="text-xs text-gray-500 mt-1">Select one of our plans below to activate.</p>
          </div>
          <div v-else class="space-y-4">
            <div class="flex justify-between items-center bg-slate-900/50 p-3 rounded-lg border border-white/5">
              <span class="text-xs text-gray-400">Current Plan</span>
              <span class="text-sm font-extrabold text-blue-400 uppercase">{{ billingStore.activeSubscription.planName }}</span>
            </div>
            <div class="flex justify-between items-center bg-slate-900/50 p-3 rounded-lg border border-white/5">
              <span class="text-xs text-gray-400">Status</span>
              <pv-tag :value="billingStore.activeSubscription.status" :severity="billingStore.activeSubscription.status === 'Active' ? 'success' : 'warn'" />
            </div>
            <div class="flex justify-between items-center bg-slate-900/50 p-3 rounded-lg border border-white/5">
              <span class="text-xs text-gray-400">Start Date</span>
              <span class="text-xs font-semibold text-gray-300">{{ formatDate(billingStore.activeSubscription.startDate) }}</span>
            </div>
            <div class="flex justify-between items-center bg-slate-900/50 p-3 rounded-lg border border-white/5">
              <span class="text-xs text-gray-400">Next Billing Date</span>
              <span class="text-xs font-semibold text-gray-300">{{ formatDate(billingStore.activeSubscription.endDate) }}</span>
            </div>
          </div>
        </div>

        <div v-if="billingStore.activeSubscription" class="mt-6 space-y-3">
          <pv-button label="Verify Status" icon="pi pi-sync" severity="secondary" class="w-full text-xs" :loading="billingStore.isLoading" @click="handleVerifySubscription" />
          <pv-button label="Cancel Subscription" icon="pi pi-times" severity="danger" outlined class="w-full text-xs hover:bg-red-500/10" :loading="billingStore.isLoading" @click="handleCancelSubscription" />
        </div>
      </div>

      <!-- Payment History list -->
      <div class="lg:col-span-2 glass-card p-6 border border-white/5">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-lg font-bold text-white">Payment Invoices</h3>
          <pv-button v-if="billingStore.activeSubscription" label="Simulate Payment" icon="pi pi-credit-card" severity="secondary" size="small" class="text-xs" @click="showPaymentDialog = true" />
        </div>

        <div v-if="billingStore.isLoading && billingStore.payments.length === 0" class="flex justify-center py-10">
          <i class="pi pi-spin pi-spinner text-2xl text-blue-400"></i>
        </div>
        <div v-else-if="billingStore.payments.length === 0" class="text-center py-12 text-gray-500 border border-dashed border-white/5 rounded-xl">
          <i class="pi pi-receipt text-3xl mb-2"></i>
          <p class="text-sm">No transaction invoices recorded</p>
        </div>
        <pv-data-table v-else :value="billingStore.payments" :paginator="true" :rows="5" class="p-datatable-sm">
          <pv-column field="id" header="Invoice ID"></pv-column>
          <pv-column field="amount" header="Amount Paid">
            <template #body="slotProps">
              <span class="font-bold text-blue-400">${{ slotProps.data.amount.toFixed(2) }}</span>
            </template>
          </pv-column>
          <pv-column field="paymentDate" header="Transaction Date">
            <template #body="slotProps">
              <span class="text-xs text-gray-400">{{ formatDate(slotProps.data.paymentDate) }}</span>
            </template>
          </pv-column>
          <pv-column field="status" header="Status">
            <template #body="slotProps">
              <pv-tag :value="slotProps.data.status" :severity="slotProps.data.status === 'Completed' ? 'success' : 'warn'" />
            </template>
          </pv-column>
        </pv-data-table>
      </div>
    </div>

    <!-- Available Plans section -->
    <div>
      <h3 class="text-xl font-bold text-white mb-6">Select a Subscription Plan</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Basic Plan -->
        <div class="glass-card p-8 border border-white/5 hover:border-blue-500/30 transition-all flex flex-col justify-between">
          <div>
            <span class="text-xs font-semibold px-2 py-1 bg-slate-800 text-slate-400 rounded-full">Basic Starter</span>
            <h4 class="text-2xl font-black text-white mt-4">$0.00 <span class="text-xs font-normal text-gray-500">/ month</span></h4>
            <p class="text-xs text-gray-400 mt-2 leading-relaxed">Perfect for simple device testing and single-room setups.</p>
            <ul class="mt-6 space-y-2 text-xs text-gray-300">
              <li><i class="pi pi-check text-blue-400 mr-2 text-[10px]"></i>Max 1 device registration</li>
              <li><i class="pi pi-check text-blue-400 mr-2 text-[10px]"></i>Basic real-time energy readings</li>
              <li class="text-gray-500"><i class="pi pi-times mr-2 text-[10px]"></i>No historic alerts log</li>
            </ul>
          </div>
          <pv-button label="Activate Free" class="mt-8 w-full btn-primary py-2.5 text-white" @click="handleSubscribe('Basic')" />
        </div>

        <!-- Standard Plan -->
        <div class="glass-card p-8 border border-blue-500/20 hover:border-blue-500/50 transition-all flex flex-col justify-between relative">
          <div class="absolute -top-3 right-6 bg-blue-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Most Popular</div>
          <div>
            <span class="text-xs font-semibold px-2 py-1 bg-blue-500/10 text-blue-400 rounded-full">Home Standard</span>
            <h4 class="text-2xl font-black text-white mt-4">$9.99 <span class="text-xs font-normal text-gray-500">/ month</span></h4>
            <p class="text-xs text-gray-400 mt-2 leading-relaxed">Best for full apartments and family smart-homes.</p>
            <ul class="mt-6 space-y-2 text-xs text-gray-300">
              <li><i class="pi pi-check text-blue-400 mr-2 text-[10px]"></i>Up to 10 devices registered</li>
              <li><i class="pi pi-check text-blue-400 mr-2 text-[10px]"></i>Historic energy tracking (Daily/Weekly)</li>
              <li><i class="pi pi-check text-blue-400 mr-2 text-[10px]"></i>In-app notifications</li>
            </ul>
          </div>
          <pv-button label="Upgrade Standard" class="mt-8 w-full btn-primary py-2.5 text-white" @click="handleSubscribe('Standard')" />
        </div>

        <!-- Pro Plan -->
        <div class="glass-card p-8 border border-white/5 hover:border-blue-500/30 transition-all flex flex-col justify-between">
          <div>
            <span class="text-xs font-semibold px-2 py-1 bg-slate-800 text-slate-400 rounded-full">Smart Pro</span>
            <h4 class="text-2xl font-black text-white mt-4">$19.99 <span class="text-xs font-normal text-gray-500">/ month</span></h4>
            <p class="text-xs text-gray-400 mt-2 leading-relaxed">Ideal for large residences, full automation, and heavy tracking.</p>
            <ul class="mt-6 space-y-2 text-xs text-gray-300">
              <li><i class="pi pi-check text-blue-400 mr-2 text-[10px]"></i>Unlimited devices</li>
              <li><i class="pi pi-check text-blue-400 mr-2 text-[10px]"></i>All periods energy analysis (Monthly)</li>
              <li><i class="pi pi-check text-blue-400 mr-2 text-[10px]"></i>High priority support & notifications</li>
            </ul>
          </div>
          <pv-button label="Unlock Pro" class="mt-8 w-full btn-primary py-2.5 text-white" @click="handleSubscribe('Pro')" />
        </div>
      </div>
    </div>

    <!-- Simulate Payment Dialog -->
    <pv-dialog v-model:visible="showPaymentDialog" header="Simulate Invoice Payment" :modal="true" class="w-full max-w-md bg-slate-900 border border-slate-700 text-white">
      <div class="space-y-5 pt-4">
        <div>
          <label class="block text-xs font-semibold text-gray-400 mb-1">Invoice Payment Amount ($)</label>
          <pv-input-text type="number" v-model.number="paymentAmount" placeholder="e.g. 9.99" class="w-full bg-slate-955 border-slate-700 text-white" />
        </div>
      </div>
      <template #footer>
        <div class="flex justify-end space-x-3 mt-6">
          <pv-button label="Cancel" severity="secondary" text @click="showPaymentDialog = false" />
          <pv-button label="Pay Invoice" icon="pi pi-check-circle" class="btn-primary py-2 px-4 text-white" @click="handleProcessPayment" />
        </div>
      </template>
    </pv-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useToast } from 'primevue/usetoast';
import { useBillingStore } from '../../application/billing.store';
import { useIamStore } from '../../../iam/application/iam.store';

const toast = useToast();
const billingStore = useBillingStore();
const iamStore = useIamStore();

const showPaymentDialog = ref(false);
const paymentAmount = ref<number | null>(null);

onMounted(async () => {
  const userId = iamStore.currentUser?.id;
  if (userId) {
    await billingStore.fetchSubscriptionOfUser(userId);
    if (billingStore.activeSubscription) {
      await billingStore.fetchPayments(billingStore.activeSubscription.id);
    }
  }
});

async function handleSubscribe(planName: string) {
  const userId = iamStore.currentUser?.id;
  if (!userId) return;
  const success = await billingStore.subscribe(userId, planName);
  if (success && billingStore.activeSubscription) {
    toast.add({ severity: 'success', summary: 'Plan Activated', detail: `Subscribed to ${planName} successfully`, life: 3000 });
    await billingStore.fetchPayments(billingStore.activeSubscription.id);
  } else {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Could not process subscription', life: 3000 });
  }
}

async function handleCancelSubscription() {
  if (!billingStore.activeSubscription) return;
  const success = await billingStore.cancelSubscription(billingStore.activeSubscription.id);
  if (success) {
    toast.add({ severity: 'info', summary: 'Canceled', detail: 'Subscription canceled successfully', life: 3000 });
  }
}

async function handleVerifySubscription() {
  if (!billingStore.activeSubscription) return;
  const success = await billingStore.verifySubscription(billingStore.activeSubscription.id);
  if (success) {
    toast.add({ severity: 'success', summary: 'Verified', detail: 'Subscription status verified', life: 3000 });
  }
}

async function handleProcessPayment() {
  if (!billingStore.activeSubscription || paymentAmount.value === null) return;
  const success = await billingStore.processPayment(billingStore.activeSubscription.id, paymentAmount.value);
  if (success) {
    showPaymentDialog.value = false;
    paymentAmount.value = null;
    toast.add({ severity: 'success', summary: 'Payment Completed', detail: 'Transaction successfully processed', life: 3000 });
  }
}

function formatDate(date: Date): string {
  return date.toLocaleDateString();
}
</script>
