import { Alert } from "../domain/alert.entity";
import type { AlertResource } from "./notifications-resources";

export class NotificationsAssembler {
    static toEntity(resource: AlertResource): Alert {
        return new Alert(
            resource.id,
            resource.userId,
            resource.message,
            resource.type,
            resource.isRead,
            new Date(resource.timestamp)
        );
    }

    static toEntities(resources: AlertResource[]): Alert[] {
        return resources.map(res => this.toEntity(res));
    }
}
