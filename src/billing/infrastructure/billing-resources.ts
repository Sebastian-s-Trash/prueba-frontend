export interface SubscribeResource {
    userId: number;
    planName: string;
}

export interface ProcessPaymentResource {
    amount: number;
}

export interface SubscriptionResource {
    id: number;
    userId: number;
    planName: string;
    status: string;
    startDate: string;
    endDate: string;
}

export interface PaymentResource {
    id: number;
    subscriptionId: number;
    amount: number;
    paymentDate: string;
    status: string;
}
