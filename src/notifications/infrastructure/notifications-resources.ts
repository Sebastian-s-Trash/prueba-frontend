export interface CreateAlertResource {
    UserId: number;
    Message: string;
    Type: string;
}

export interface AlertResource {
    Id: number;
    UserId: number;
    Message: string;
    Type: string;
    IsRead: boolean;
    Timestamp: string;
}
