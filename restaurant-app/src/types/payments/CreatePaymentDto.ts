import type {PaymentMethod} from "../../enum/PaymentMethod.ts";

export default interface CreatePaymentDto {
    orderId: string;
    paymentMethod: PaymentMethod
}