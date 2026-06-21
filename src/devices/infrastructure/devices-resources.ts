import type { DeviceStatus } from "../domain/device.entity";

export interface CreateDeviceResource {
    Name: string;
    Type: string;
    OwnerId: number;
    Room: string;
}

export interface UpdateDeviceResource {
    Name: string;
    Room: string;
}

export interface UpdateDeviceStatusResource {
    Status: DeviceStatus;
}

export interface DeviceResource {
    Id: number;
    Name: string;
    Type: string;
    Status: DeviceStatus;
    OwnerId: number;
    Room: string;
    DateAdded: string;
}
