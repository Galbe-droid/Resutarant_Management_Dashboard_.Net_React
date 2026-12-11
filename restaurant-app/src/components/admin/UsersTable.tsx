
import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    Typography
} from "@mui/material";

export interface ReturnUserDto {
    id: string;
    username: string;
    name: string;
    email: string;
    roles: string[];
}

interface UsersTableProps {
    users: ReturnUserDto[];
    onDelete: (id: string) => void;
}

export function UsersTable({ users, onDelete }: UsersTableProps) {
    return (
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Username</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Role</TableCell>
                        <TableCell>Actions</TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {users.length > 0 ? users.map(user => (
                        <TableRow key={user.id}>
                            <TableCell>{user.name}</TableCell>
                            <TableCell>{user.username}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>{user.roles.join(", ")}</TableCell>
                            <TableCell>
                                <Button
                                    color="error"
                                    onClick={() => onDelete(user.id)}
                                >
                                    Delete
                                </Button>
                            </TableCell>
                        </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={5} align="center">
                                <Typography color="text.secondary">
                                    No users found
                                </Typography>
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );
}