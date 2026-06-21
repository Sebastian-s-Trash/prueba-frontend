import { BaseApi } from "../../shared/infrastructure/base-api";
import { BaseEndpoint } from "../../shared/infrastructure/base-endpoint";
import type { CreateDeviceResource, UpdateDeviceResource, UpdateDeviceStatusResource, DeviceResource } from "./devices-resources";
import type { AxiosResponse } from "axios";

export class DevicesApi extends BaseApi {
    private devicesEndpoint: BaseEndpoint;

    constructor() {
        super();
        this.devicesEndpoint = new BaseEndpoint(this, "/devices");
    }

    registerDevice(resource: CreateDeviceResource): Promise<AxiosResponse<DeviceResource>> {
        return this.devicesEndpoint.create<DeviceResource, CreateDeviceResource>(resource);
    }

    getDeviceById(id: number): Promise<AxiosResponse<DeviceResource>> {
        return this.devicesEndpoint.getById<DeviceResource>(id);
    }

    getDevicesByOwner(ownerId: number): Promise<AxiosResponse<DeviceResource[]>> {
        return this.http.get<DeviceResource[]>(`/devices/owner/${ownerId}`);
    }

    getAllDevices(): Promise<AxiosResponse<DeviceResource[]>> {
        return this.devicesEndpoint.getAll<DeviceResource[]>();
    }

    updateDevice(id: number, resource: UpdateDeviceResource): Promise<AxiosResponse<DeviceResource>> {
        return this.devicesEndpoint.update<DeviceResource, UpdateDeviceResource>(id, resource);
    }

    updateDeviceStatus(id: number, resource: UpdateDeviceStatusResource): Promise<AxiosResponse<DeviceResource>> {
        return this.http.put<DeviceResource>(`/devices/${id}/status`, resource);
    }

    toggleDevice(id: number): Promise<AxiosResponse<DeviceResource>> {
        return this.http.post<DeviceResource>(`/devices/${id}/toggle`);
    }

    deleteDevice(id: number): Promise<AxiosResponse<string>> {
        return this.devicesEndpoint.delete<string>(id);
    }
}
