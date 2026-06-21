export interface CreateEnergyReadingResource {
    deviceId: number;
    consumptionValue: number;
}

export interface EnergyReadingResource {
    id: number;
    deviceId: number;
    consumptionValue: number;
    timestamp: string;
}

export interface EnergyStatisticsResource {
    deviceId: number;
    period: string;
    totalConsumption: number;
    averageConsumption: number;
    readingsCount: number;
}
