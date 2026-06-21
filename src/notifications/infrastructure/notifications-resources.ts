export interface CreateAlertResource {
    userId: number;
    message: string;
    type: string;
}

export interface AlertResource {
    id: number;
    userId: number;
    message: string;
    type: string;
    isRead: boolean;
    timestamp: string;
}
