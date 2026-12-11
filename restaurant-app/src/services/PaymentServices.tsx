import type ReturnPaymentDto from "../types/payments/ReturnPaymentDto.ts";
import {api, type ApiResponse} from "../api/axios.ts";
import type CreatePaymentDto from "../types/payments/CreatePaymentDto.ts";
import type UpdatePaymentDto from "../types/payments/UpdatePaymentDto.ts";

export const getAllPayment = async(): Promise<ReturnPaymentDto[]> => {
    const response = await api.get<ApiResponse<ReturnPaymentDto[]>>("/payments");
    return response.data.data;
}

export const getById = async(id: string): Promise<ReturnPaymentDto> => {
    const response = await api.get<ApiResponse<ReturnPaymentDto>>(`/payments/${id}`);
    return response.data.data;
}

export const createPayment = async(create: CreatePaymentDto): Promise<ReturnPaymentDto> => {
    const response = await api.post<ApiResponse<ReturnPaymentDto>>(`/payments/create`, create);
    return response.data.data;
}

export const updatePayment = async(update: UpdatePaymentDto, id: string): Promise<ReturnPaymentDto> => {
    const response = await api.put(`/payments/${id}`, update);
    return response.data.data;
}

export const deletePayment = async(id: string): Promise<ReturnPaymentDto> => {
    const response = await api.delete(`/payments/${id}`);
    return response.data.data;
}

