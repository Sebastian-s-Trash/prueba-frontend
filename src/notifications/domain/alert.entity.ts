export class Alert {
    id: number;
    userId: number;
    message: string;
    type: string;
    isRead: boolean;
    timestamp: Date;

    constructor(
        id: number,
        userId: number,
        message: string,
        type: string,
        isRead: boolean,
        timestamp: Date
    ) {
        this.id = id;
        this.userId = userId;
        this.message = message;
        this.type = type;
        this.isRead = isRead;
        this.timestamp = timestamp;
    }
}
