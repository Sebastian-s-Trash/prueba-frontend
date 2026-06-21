import { BaseApi } from "../../shared/infrastructure/base-api";
import type { SubscribeResource, ProcessPaymentResource, SubscriptionResource, PaymentResource } from "./billing-resources";
import type { AxiosResponse } from "axios";

export class BillingApi extends BaseApi {
    subscribe(resource: SubscribeResource): Promise<AxiosResponse<SubscriptionResource>> {
        return this.http.post<SubscriptionResource>("/subscriptions", resource);
    }

    getSubscriptionById(id: number): Promise<AxiosResponse<SubscriptionResource>> {
        return this.http.get<SubscriptionResource>(`/subscriptions/${id}`);
    }

    getSubscriptionByUserId(userId: number): Promise<AxiosResponse<SubscriptionResource>> {
        return this.http.get<SubscriptionResource>(`/subscriptions/user/${userId}`);
    }

    cancelSubscription(id: number): Promise<AxiosResponse<SubscriptionResource>> {
        return this.http.post<SubscriptionResource>(`/subscriptions/${id}/cancel`);
    }

    verifySubscription(id: number): Promise<AxiosResponse<SubscriptionResource>> {
        return this.http.post<SubscriptionResource>(`/subscriptions/${id}/verify`);
    }

    processPayment(id: number, resource: ProcessPaymentResource): Promise<AxiosResponse<PaymentResource>> {
        return this.http.post<PaymentResource>(`/subscriptions/${id}/payments`, resource);
    }

    getPayments(id: number): Promise<AxiosResponse<PaymentResource[]>> {
        return this.http.get<PaymentResource[]>(`/subscriptions/${id}/payments`);
    }
}
