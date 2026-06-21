import { EnergyReading, EnergyStatistics } from "../domain/energy-reading.entity";
import type { EnergyReadingResource, EnergyStatisticsResource } from "./monitoring-resources";

export class MonitoringAssembler {
    static toReadingEntity(resource: EnergyReadingResource): EnergyReading {
        return new EnergyReading(
            resource.Id,
            resource.DeviceId,
            resource.ConsumptionValue,
            new Date(resource.Timestamp)
        );
    }

    static toReadingEntities(resources: EnergyReadingResource[]): EnergyReading[] {
        return resources.map(res => this.toReadingEntity(res));
    }

    static toStatisticsEntity(resource: EnergyStatisticsResource): EnergyStatistics {
        return new EnergyStatistics(
            resource.DeviceId,
            resource.Period as 'daily' | 'weekly' | 'monthly',
            resource.TotalConsumption,
            resource.AverageConsumption,
            resource.ReadingsCount
        );
    }
}
