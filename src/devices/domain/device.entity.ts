export type DeviceStatus = 'ON' | 'OFF' | 'Maintenance' | 'Removed';

export class Device {
    id: number;
    name: string;
    type: string;
    status: DeviceStatus;
    ownerId: number;
    room: string;
    dateAdded: Date;

    constructor(
        id: number,
        name: string,
        type: string,
        status: DeviceStatus,
        ownerId: number,
        room: string,
        dateAdded: Date
    ) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.status = status;
        this.ownerId = ownerId;
        this.room = room;
        this.dateAdded = dateAdded;
    }
}
