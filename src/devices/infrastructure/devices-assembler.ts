import { Device } from "../domain/device.entity";
import type { DeviceResource } from "./devices-resources";

export class DevicesAssembler {
    static toEntity(resource: DeviceResource): Device {
        return new Device(
            resource.Id,
            resource.Name,
            resource.Type,
            resource.Status,
            resource.OwnerId,
            resource.Room,
            new Date(resource.DateAdded)
        );
    }

    static toEntities(resources: DeviceResource[]): Device[] {
        return resources.map(res => this.toEntity(res));
    }
}
