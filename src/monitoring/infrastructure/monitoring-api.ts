import { BaseApi } from "../../shared/infrastructure/base-api";
import type { CreateEnergyReadingResource, EnergyReadingResource, EnergyStatisticsResource } from "./monitoring-resources";
import type { AxiosResponse } from "axios";

export class MonitoringApi extends BaseApi {
    registerReading(resource: CreateEnergyReadingResource): Promise<AxiosResponse<EnergyReadingResource>> {
        return this.http.post<EnergyReadingResource>("/monitoring/readings", resource);
    }

    getReadings(deviceId: number): Promise<AxiosResponse<EnergyReadingResource[]>> {
        return this.http.get<EnergyReadingResource[]>(`/monitoring/readings/${deviceId}`);
    }

    getStatistics(deviceId: number, period: 'daily' | 'weekly' | 'monthly' = 'daily'): Promise<AxiosResponse<EnergyStatisticsResource>> {
        return this.http.get<EnergyStatisticsResource>(`/monitoring/readings/${deviceId}/statistics`, {
            params: { period }
        });
    }
}
