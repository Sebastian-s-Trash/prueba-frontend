import { Subscription, Payment } from "../domain/subscription.entity";
import type { SubscriptionResource, PaymentResource } from "./billing-resources";

export class BillingAssembler {
    static toSubscriptionEntity(resource: SubscriptionResource): Subscription {
        return new Subscription(
            resource.Id,
            resource.UserId,
            resource.PlanName,
            resource.Status,
            new Date(resource.StartDate),
            new Date(resource.EndDate)
        );
    }

    static toPaymentEntity(resource: PaymentResource): Payment {
        return new Payment(
            resource.Id,
            resource.SubscriptionId,
            resource.Amount,
            new Date(resource.PaymentDate),
            resource.Status
        );
    }

    static toPaymentEntities(resources: PaymentResource[]): Payment[] {
        return resources.map(res => this.toPaymentEntity(res));
    }
}
