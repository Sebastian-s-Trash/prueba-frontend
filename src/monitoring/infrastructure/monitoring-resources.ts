export interface CreateEnergyReadingResource {
    DeviceId: number;
    ConsumptionValue: number;
}

export interface EnergyReadingResource {
    Id: number;
    DeviceId: number;
    ConsumptionValue: number;
    Timestamp: string;
}

export interface EnergyStatisticsResource {
    DeviceId: number;
    Period: string;
    TotalConsumption: number;
    AverageConsumption: number;
    ReadingsCount: number;
}
