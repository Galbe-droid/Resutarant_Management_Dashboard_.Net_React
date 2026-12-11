import {PaymentMethod} from "../../enum/PaymentMethod.ts";

export default interface ReturnPaymentDto {
    id: string;
    orderId: string;
    amount: number;
    paymentMethod: PaymentMethod;
    createdAt: Date;
}