import { EnergyReading, EnergyStatistics } from "../domain/energy-reading.entity";
import type { EnergyReadingResource, EnergyStatisticsResource } from "./monitoring-resources";

export class MonitoringAssembler {
    static toReadingEntity(resource: EnergyReadingResource): EnergyReading {
        return new EnergyReading(
            resource.id,
            resource.deviceId,
            resource.consumptionValue,
            new Date(resource.timestamp)
        );
    }

    static toReadingEntities(resources: EnergyReadingResource[]): EnergyReading[] {
        return resources.map(res => this.toReadingEntity(res));
    }

    static toStatisticsEntity(resource: EnergyStatisticsResource): EnergyStatistics {
        return new EnergyStatistics(
            resource.deviceId,
            resource.period as 'daily' | 'weekly' | 'monthly',
            resource.totalConsumption,
            resource.averageConsumption,
            resource.readingsCount
        );
    }
}
