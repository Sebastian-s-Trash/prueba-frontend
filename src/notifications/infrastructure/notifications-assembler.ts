import { Alert } from "../domain/alert.entity";
import type { AlertResource } from "./notifications-resources";

export class NotificationsAssembler {
    static toEntity(resource: AlertResource): Alert {
        return new Alert(
            resource.Id,
            resource.UserId,
            resource.Message,
            resource.Type,
            resource.IsRead,
            new Date(resource.Timestamp)
        );
    }

    static toEntities(resources: AlertResource[]): Alert[] {
        return resources.map(res => this.toEntity(res));
    }
}
