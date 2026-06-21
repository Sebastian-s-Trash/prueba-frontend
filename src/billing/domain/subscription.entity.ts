export class Subscription {
    id: number;
    userId: number;
    planName: string;
    status: string;
    startDate: Date;
    endDate: Date;

    constructor(
        id: number,
        userId: number,
        planName: string,
        status: string,
        startDate: Date,
        endDate: Date
    ) {
        this.id = id;
        this.userId = userId;
        this.planName = planName;
        this.status = status;
        this.startDate = startDate;
        this.endDate = endDate;
    }
}

export class Payment {
    id: number;
    subscriptionId: number;
    amount: number;
    paymentDate: Date;
    status: string;

    constructor(
        id: number,
        subscriptionId: number,
        amount: number,
        paymentDate: Date,
        status: string
    ) {
        this.id = id;
        this.subscriptionId = subscriptionId;
        this.amount = amount;
        this.paymentDate = paymentDate;
        this.status = status;
    }
}
