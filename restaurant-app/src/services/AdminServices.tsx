import { api, type ApiResponse } from "../api/axios.ts";
import type { ReturnReceiptsDto } from "../components/admin/ReceiptsTable.tsx";
import type { ReturnUserDto } from "../components/admin/UsersTable.tsx";
import type { RegisterRestaurantUserDto } from "../components/admin/CreateUserDialog.tsx";

export const getAllReceipts = async (): Promise<ReturnReceiptsDto[]> => {
    const response = await api.get<ApiResponse<ReturnReceiptsDto[]>>(
        "/Admin/receipts"
    );

    return response.data.data;
};

export const getAllUsers = async (): Promise<ReturnUserDto[]> => {
    const response = await api.get<ApiResponse<ReturnUserDto[]>>(
        "/Admin/users"
    );

    return response.data.data;
};

export const deleteUser = async (id: string): Promise<boolean> => {
    const response = await api.delete<ApiResponse<boolean>>(
        `/Admin/delete-user/${id}`
    );

    return response.data.data;
};

export const createUser = async (
    user: RegisterRestaurantUserDto
): Promise<void> => {
    await api.post("/Admin/create-account", user);
};
