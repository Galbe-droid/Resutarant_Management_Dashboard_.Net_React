import type {PaymentMethod} from "../../enum/PaymentMethod.ts";

export default interface UpdatePaymentDto {
    paymentMethod: PaymentMethod;
}