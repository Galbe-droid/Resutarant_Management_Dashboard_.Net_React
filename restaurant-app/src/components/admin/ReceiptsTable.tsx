import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from "@mui/material";

export interface ReturnReceiptsDto {
    paymentId: string;
    amount: number;
    paymentMethod: number;
    createdAt: string;
}

interface ReceiptsTableProps {
    receipts: ReturnReceiptsDto[];
}

const paymentMethodLabels: Record<number, string> = {
    0: "Cash",
    1: "Credit Card",
    2: "Debit Card",
    3: "Ticket",
    4: "Pix"
};

export function ReceiptsTable({ receipts }: ReceiptsTableProps) {
    return (
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Payment ID</TableCell>
                        <TableCell>Amount</TableCell>
                        <TableCell>Payment Method</TableCell>
                        <TableCell>Date</TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {receipts.length > 0 ? (
                        receipts.map(receipt => (
                            <TableRow key={receipt.paymentId}>
                                <TableCell>
                                    {receipt.paymentId}
                                </TableCell>

                                <TableCell>
                                    {receipt.amount.toLocaleString("pt-BR", {
                                        style: "currency",
                                        currency: "BRL"
                                    })}
                                </TableCell>

                                <TableCell>
                                    {paymentMethodLabels[receipt.paymentMethod] ?? "Unknown"}
                                </TableCell>

                                <TableCell>
                                    {new Date(receipt.createdAt).toLocaleDateString("pt-BR")}
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={4} align="center">
                                <Typography color="text.secondary">
                                    No receipts found
                                </Typography>
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );
}