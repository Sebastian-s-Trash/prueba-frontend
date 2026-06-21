import { defineStore } from "pinia";
import { ref } from "vue";
import { Device, type DeviceStatus } from "../domain/device.entity";
import { DevicesApi } from "../infrastructure/devices-api";
import { DevicesAssembler } from "../infrastructure/devices-assembler";

const devicesApi = new DevicesApi();

export const useDevicesStore = defineStore("devices", () => {
    const devices = ref<Device[]>([]);
    const isLoading = ref<boolean>(false);
    const error = ref<string | null>(null);

    async function fetchDevices(ownerId?: number) {
        isLoading.value = true;
        error.value = null;
        try {
            let response;
            if (ownerId) {
                response = await devicesApi.getDevicesByOwner(ownerId);
            } else {
                response = await devicesApi.getAllDevices();
            }
            devices.value = DevicesAssembler.toEntities(response.data);
        } catch (err: any) {
            error.value = err.message || "Failed to fetch devices";
        } finally {
            isLoading.value = false;
        }
    }

    async function registerDevice(name: string, type: string, ownerId: number, room: string): Promise<boolean> {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await devicesApi.registerDevice({
                name: name,
                type: type,
                ownerId: ownerId,
                room: room
            });
            const newDevice = DevicesAssembler.toEntity(response.data);
            devices.value.push(newDevice);
            return true;
        } catch (err: any) {
            error.value = err.message || "Failed to register device";
            return false;
        } finally {
            isLoading.value = false;
        }
    }

    async function toggleDevice(id: number): Promise<boolean> {
        try {
            const response = await devicesApi.toggleDevice(id);
            const updatedDevice = DevicesAssembler.toEntity(response.data);
            const index = devices.value.findIndex(d => d.id === id);
            if (index !== -1) {
                devices.value[index] = updatedDevice;
            }
            return true;
        } catch (err: any) {
            error.value = err.message || "Failed to toggle device status";
            return false;
        }
    }

    async function updateDeviceStatus(id: number, status: DeviceStatus): Promise<boolean> {
        try {
            const response = await devicesApi.updateDeviceStatus(id, { status: status });
            const updatedDevice = DevicesAssembler.toEntity(response.data);
            const index = devices.value.findIndex(d => d.id === id);
            if (index !== -1) {
                devices.value[index] = updatedDevice;
            }
            return true;
        } catch (err: any) {
            error.value = err.message || "Failed to update device status";
            return false;
        }
    }

    async function updateDevice(id: number, name: string, room: string): Promise<boolean> {
        isLoading.value = true;
        try {
            const response = await devicesApi.updateDevice(id, { name: name, room: room });
            const updatedDevice = DevicesAssembler.toEntity(response.data);
            const index = devices.value.findIndex(d => d.id === id);
            if (index !== -1) {
                devices.value[index] = updatedDevice;
            }
            return true;
        } catch (err: any) {
            error.value = err.message || "Failed to update device";
            return false;
        } finally {
            isLoading.value = false;
        }
    }

    async function deleteDevice(id: number): Promise<boolean> {
        try {
            await devicesApi.deleteDevice(id);
            devices.value = devices.value.filter(d => d.id !== id);
            return true;
        } catch (err: any) {
            error.value = err.message || "Failed to delete device";
            return false;
        }
    }

    return {
        devices,
        isLoading,
        error,
        fetchDevices,
        registerDevice,
        toggleDevice,
        updateDeviceStatus,
        updateDevice,
        deleteDevice
    };
});
