import { defineStore } from "pinia";
import { ref } from "vue";
import { Subscription, Payment } from "../domain/subscription.entity";
import { BillingApi } from "../infrastructure/billing-api";
import { BillingAssembler } from "../infrastructure/billing-assembler";

const billingApi = new BillingApi();

export const useBillingStore = defineStore("billing", () => {
    const activeSubscription = ref<Subscription | null>(null);
    const payments = ref<Payment[]>([]);
    const isLoading = ref<boolean>(false);
    const error = ref<string | null>(null);

    async function fetchSubscriptionOfUser(userId: number) {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await billingApi.getSubscriptionByUserId(userId);
            activeSubscription.value = BillingAssembler.toSubscriptionEntity(response.data);
        } catch (err: any) {
            activeSubscription.value = null;
            error.value = err.message || "Failed to fetch user subscription";
        } finally {
            isLoading.value = false;
        }
    }

    async function subscribe(userId: number, planName: string): Promise<boolean> {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await billingApi.subscribe({ userId: userId, planName: planName });
            activeSubscription.value = BillingAssembler.toSubscriptionEntity(response.data);
            return true;
        } catch (err: any) {
            error.value = err.message || "Failed to subscribe";
            return false;
        } finally {
            isLoading.value = false;
        }
    }

    async function cancelSubscription(id: number): Promise<boolean> {
        isLoading.value = true;
        try {
            const response = await billingApi.cancelSubscription(id);
            activeSubscription.value = BillingAssembler.toSubscriptionEntity(response.data);
            return true;
        } catch (err: any) {
            error.value = err.message || "Failed to cancel subscription";
            return false;
        } finally {
            isLoading.value = false;
        }
    }

    async function verifySubscription(id: number): Promise<boolean> {
        isLoading.value = true;
        try {
            const response = await billingApi.verifySubscription(id);
            activeSubscription.value = BillingAssembler.toSubscriptionEntity(response.data);
            return true;
        } catch (err: any) {
            error.value = err.message || "Failed to verify subscription";
            return false;
        } finally {
            isLoading.value = false;
        }
    }

    async function fetchPayments(subscriptionId: number) {
        isLoading.value = true;
        try {
            const response = await billingApi.getPayments(subscriptionId);
            payments.value = BillingAssembler.toPaymentEntities(response.data);
        } catch (err: any) {
            error.value = err.message || "Failed to fetch payments";
        } finally {
            isLoading.value = false;
        }
    }

    async function processPayment(subscriptionId: number, amount: number): Promise<boolean> {
        isLoading.value = true;
        try {
            const response = await billingApi.processPayment(subscriptionId, { amount: amount });
            const newPayment = BillingAssembler.toPaymentEntity(response.data);
            payments.value.push(newPayment);
            return true;
        } catch (err: any) {
            error.value = err.message || "Failed to process payment";
            return false;
        } finally {
            isLoading.value = false;
        }
    }

    return {
        activeSubscription,
        payments,
        isLoading,
        error,
        fetchSubscriptionOfUser,
        subscribe,
        cancelSubscription,
        verifySubscription,
        fetchPayments,
        processPayment
    };
});
