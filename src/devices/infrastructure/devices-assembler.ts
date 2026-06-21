import { Device } from "../domain/device.entity";
import type { DeviceResource } from "./devices-resources";

export class DevicesAssembler {
    static toEntity(resource: DeviceResource): Device {
        return new Device(
            resource.id,
            resource.name,
            resource.type,
            resource.status,
            resource.ownerId,
            resource.room,
            new Date(resource.dateAdded)
        );
    }

    static toEntities(resources: DeviceResource[]): Device[] {
        return resources.map(res => this.toEntity(res));
    }
}
