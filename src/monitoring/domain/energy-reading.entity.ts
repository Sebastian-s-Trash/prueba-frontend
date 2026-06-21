export class EnergyReading {
    id: number;
    deviceId: number;
    consumptionValue: number;
    timestamp: Date;

    constructor(id: number, deviceId: number, consumptionValue: number, timestamp: Date) {
        this.id = id;
        this.deviceId = deviceId;
        this.consumptionValue = consumptionValue;
        this.timestamp = timestamp;
    }
}

export class EnergyStatistics {
    deviceId: number;
    period: 'daily' | 'weekly' | 'monthly';
    totalConsumption: number;
    averageConsumption: number;
    readingsCount: number;

    constructor(
        deviceId: number,
        period: 'daily' | 'weekly' | 'monthly',
        totalConsumption: number,
        averageConsumption: number,
        readingsCount: number
    ) {
        this.deviceId = deviceId;
        this.period = period;
        this.totalConsumption = totalConsumption;
        this.averageConsumption = averageConsumption;
        this.readingsCount = readingsCount;
    }
}
