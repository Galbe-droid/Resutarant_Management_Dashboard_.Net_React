import { useEffect, useState } from "react";
import {
    Box,
    Tab,
    Tabs,
    Typography,
    CircularProgress,
    Button,
} from "@mui/material";

import { ReceiptsTable } from "../../components/admin/ReceiptsTable.tsx";
import type { ReturnReceiptsDto } from "../../components/admin/ReceiptsTable.tsx";

import { UsersTable } from "../../components/admin/UsersTable.tsx";
import type { ReturnUserDto } from "../../components/admin/UsersTable.tsx";

import {CreateUserDialog, type RegisterRestaurantUserDto} from "../../components/admin/CreateUserDialog.tsx";
import {createUser, deleteUser, getAllReceipts, getAllUsers} from "../../services/AdminServices.tsx";

export function AdminDashboard() {
    const [activeTab, setActiveTab] = useState(0);

    const [receipts, setReceipts] = useState<ReturnReceiptsDto[]>([]);
    const [users, setUsers] = useState<ReturnUserDto[]>([]);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadReceipts = async () => {
            try {
                setLoading(true);
                const response = await getAllReceipts();
                setReceipts(response);
            } catch (error) {
                console.error("Error loading receipts:", error);
            } finally {
                setLoading(false);
            }
        };

        loadReceipts();
    }, []);

    useEffect(() => {
        if (activeTab !== 1) return;

        const loadUsers = async () => {
            try {
                setLoading(true);
                const response = await getAllUsers();
                setUsers(response);
            } catch (error) {
                console.error("Error loading users:", error);
            } finally {
                setLoading(false);
            }
        };

        loadUsers();
    }, [activeTab]);

    const handleCreateUser = async (user: RegisterRestaurantUserDto) => {
        await createUser(user);

        const updatedUsers = await getAllUsers();
        setUsers(updatedUsers);
    };

    const handleDeleteUser = async (id: string) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmed) return;

        try {
            await deleteUser(id);
            setUsers(currentUsers =>
                currentUsers.filter(user => user.id !== id)
            );
        } catch (error) {
            console.error("Error deleting user:", error);
        }
    };

    return (
        <Box sx={{ width: "100%", mt: 5 }}>
            <Typography sx={{ mb: 3, variant: "h5", fontWeight: 600 }}>
                Administration
            </Typography>

            <Tabs
                value={activeTab}
                onChange={(_, newValue) => setActiveTab(newValue)}
            >
                <Tab label="Receipts" />
                <Tab label="Users" />
            </Tabs>

            {activeTab === 1 && (
                <>
                    <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
                        <Button
                            variant="contained"
                            onClick={() => setCreateDialogOpen(true)}
                        >
                            Add User
                        </Button>
                    </Box>

                    {loading ? (
                        <CircularProgress />
                    ) : (
                        <UsersTable
                            users={users}
                            onDelete={handleDeleteUser}
                        />
                    )}

                    <CreateUserDialog
                        open={createDialogOpen}
                        onClose={() => setCreateDialogOpen(false)}
                        onCreate={handleCreateUser}
                    />
                </>
            )}
        </Box>
    );
}