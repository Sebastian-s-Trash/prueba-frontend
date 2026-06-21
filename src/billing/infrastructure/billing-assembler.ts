import { Subscription, Payment } from "../domain/subscription.entity";
import type { SubscriptionResource, PaymentResource } from "./billing-resources";

export class BillingAssembler {
    static toSubscriptionEntity(resource: SubscriptionResource): Subscription {
        return new Subscription(
            resource.id,
            resource.userId,
            resource.planName,
            resource.status,
            new Date(resource.startDate),
            new Date(resource.endDate)
        );
    }

    static toPaymentEntity(resource: PaymentResource): Payment {
        return new Payment(
            resource.id,
            resource.subscriptionId,
            resource.amount,
            new Date(resource.paymentDate),
            resource.status
        );
    }

    static toPaymentEntities(resources: PaymentResource[]): Payment[] {
        return resources.map(res => this.toPaymentEntity(res));
    }
}
