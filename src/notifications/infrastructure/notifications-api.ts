import { BaseApi } from "../../shared/infrastructure/base-api";
import type { CreateAlertResource, AlertResource } from "./notifications-resources";
import type { AxiosResponse } from "axios";

export class NotificationsApi extends BaseApi {
    createAlert(resource: CreateAlertResource): Promise<AxiosResponse<AlertResource>> {
        return this.http.post<AlertResource>("/alerts", resource);
    }

    getAlertsByUserId(userId: number): Promise<AxiosResponse<AlertResource[]>> {
        return this.http.get<AlertResource[]>(`/alerts/user/${userId}`);
    }

    markAsRead(id: number): Promise<AxiosResponse<AlertResource>> {
        return this.http.post<AlertResource>(`/alerts/${id}/read`);
    }
}
