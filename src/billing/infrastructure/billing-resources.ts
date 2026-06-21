export interface SubscribeResource {
    UserId: number;
    PlanName: string;
}

export interface ProcessPaymentResource {
    Amount: number;
}

export interface SubscriptionResource {
    Id: number;
    UserId: number;
    PlanName: string;
    Status: string;
    StartDate: string;
    EndDate: string;
}

export interface PaymentResource {
    Id: number;
    SubscriptionId: number;
    Amount: number;
    PaymentDate: string;
    Status: string;
}
