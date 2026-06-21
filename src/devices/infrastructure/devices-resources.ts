import type { DeviceStatus } from "../domain/device.entity";

export interface CreateDeviceResource {
    name: string;
    type: string;
    ownerId: number;
    room: string;
}

export interface UpdateDeviceResource {
    name: string;
    room: string;
}

export interface UpdateDeviceStatusResource {
    status: DeviceStatus;
}

export interface DeviceResource {
    id: number;
    name: string;
    type: string;
    status: DeviceStatus;
    ownerId: number;
    room: string;
    dateAdded: string;
}
