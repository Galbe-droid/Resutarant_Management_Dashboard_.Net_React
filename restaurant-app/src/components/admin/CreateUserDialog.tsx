
import { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    MenuItem
} from "@mui/material";

export interface RegisterRestaurantUserDto {
    username: string;
    name: string;
    email: string;
    password: string;
    role: string;
}

interface CreateUserDialogProps {
    open: boolean;
    onClose: () => void;
    onCreate: (user: RegisterRestaurantUserDto) => Promise<void>;
}

export function CreateUserDialog({
                                     open,
                                     onClose,
                                     onCreate
                                 }: CreateUserDialogProps) {
    const [form, setForm] = useState<RegisterRestaurantUserDto>({
        username: "",
        name: "",
        email: "",
        password: "",
        role: "Waiter"
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (field: keyof RegisterRestaurantUserDto, value: string) => {
        setForm(current => ({
            ...current,
            [field]: value
        }));
    };

    const handleSubmit = async () => {
        try {
            setLoading(true);
            await onCreate(form);

            setForm({
                username: "",
                name: "",
                email: "",
                password: "",
                role: "Waiter"
            });

            onClose();
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Create User</DialogTitle>

            <DialogContent>
                <TextField
                    fullWidth
                    margin="normal"
                    label="Username"
                    value={form.username}
                    onChange={e => handleChange("username", e.target.value)}
                />

                <TextField
                    fullWidth
                    margin="normal"
                    label="Name"
                    value={form.name}
                    onChange={e => handleChange("name", e.target.value)}
                />

                <TextField
                    fullWidth
                    margin="normal"
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={e => handleChange("email", e.target.value)}
                />

                <TextField
                    fullWidth
                    margin="normal"
                    label="Password"
                    type="password"
                    value={form.password}
                    onChange={e => handleChange("password", e.target.value)}
                />

                <TextField
                    select
                    fullWidth
                    margin="normal"
                    label="Role"
                    value={form.role}
                    onChange={e => handleChange("role", e.target.value)}
                >
                    <MenuItem value="Waiter">Waiter</MenuItem>
                    <MenuItem value="Cashier">Cashier</MenuItem>
                    <MenuItem value="Manager">Manager</MenuItem>
                </TextField>
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose} disabled={loading}>
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={loading}
                >
                    Create
                </Button>
            </DialogActions>
        </Dialog>
    );
}