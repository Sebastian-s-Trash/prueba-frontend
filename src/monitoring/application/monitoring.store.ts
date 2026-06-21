import { defineStore } from "pinia";
import { ref } from "vue";
import { EnergyReading, EnergyStatistics } from "../domain/energy-reading.entity";
import { MonitoringApi } from "../infrastructure/monitoring-api";
import { MonitoringAssembler } from "../infrastructure/monitoring-assembler";

const monitoringApi = new MonitoringApi();

export const useMonitoringStore = defineStore("monitoring", () => {
    const readings = ref<EnergyReading[]>([]);
    const statistics = ref<EnergyStatistics | null>(null);
    const isLoading = ref<boolean>(false);
    const error = ref<string | null>(null);

    async function fetchReadings(deviceId: number) {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await monitoringApi.getReadings(deviceId);
            readings.value = MonitoringAssembler.toReadingEntities(response.data);
        } catch (err: any) {
            error.value = err.message || "Failed to fetch energy readings";
        } finally {
            isLoading.value = false;
        }
    }

    async function fetchStatistics(deviceId: number, period: 'daily' | 'weekly' | 'monthly' = 'daily') {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await monitoringApi.getStatistics(deviceId, period);
            statistics.value = MonitoringAssembler.toStatisticsEntity(response.data);
        } catch (err: any) {
            error.value = err.message || "Failed to fetch energy statistics";
        } finally {
            isLoading.value = false;
        }
    }

    async function registerReading(deviceId: number, consumptionValue: number): Promise<boolean> {
        try {
            const response = await monitoringApi.registerReading({ deviceId: deviceId, consumptionValue: consumptionValue });
            const newReading = MonitoringAssembler.toReadingEntity(response.data);
            readings.value.push(newReading);
            return true;
        } catch (err: any) {
            error.value = err.message || "Failed to register energy reading";
            return false;
        }
    }

    return {
        readings,
        statistics,
        isLoading,
        error,
        fetchReadings,
        fetchStatistics,
        registerReading
    };
});
