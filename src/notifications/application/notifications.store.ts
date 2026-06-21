import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { Alert } from "../domain/alert.entity";
import { NotificationsApi } from "../infrastructure/notifications-api";
import { NotificationsAssembler } from "../infrastructure/notifications-assembler";

const notificationsApi = new NotificationsApi();

export const useNotificationsStore = defineStore("notifications", () => {
    const alerts = ref<Alert[]>([]);
    const isLoading = ref<boolean>(false);
    const error = ref<string | null>(null);

    const unreadAlertsCount = computed(() => alerts.value.filter(a => !a.isRead).length);

    async function fetchAlerts(userId: number) {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await notificationsApi.getAlertsByUserId(userId);
            alerts.value = NotificationsAssembler.toEntities(response.data);
        } catch (err: any) {
            error.value = err.message || "Failed to fetch notifications";
        } finally {
            isLoading.value = false;
        }
    }

    async function createAlert(userId: number, message: string, type: string): Promise<boolean> {
        try {
            const response = await notificationsApi.createAlert({ userId: userId, message: message, type: type });
            const newAlert = NotificationsAssembler.toEntity(response.data);
            alerts.value.unshift(newAlert);
            return true;
        } catch (err: any) {
            error.value = err.message || "Failed to create notification";
            return false;
        }
    }

    async function markAsRead(id: number): Promise<boolean> {
        try {
            const response = await notificationsApi.markAsRead(id);
            const updatedAlert = NotificationsAssembler.toEntity(response.data);
            const index = alerts.value.findIndex(a => a.id === id);
            if (index !== -1) {
                alerts.value[index] = updatedAlert;
            }
            return true;
        } catch (err: any) {
            error.value = err.message || "Failed to mark notification as read";
            return false;
        }
    }

    return {
        alerts,
        unreadAlertsCount,
        isLoading,
        error,
        fetchAlerts,
        createAlert,
        markAsRead
    };
});
