import type {ReturnOrderDto} from "../../types/orders/ReturnOrderDto.ts";
import {useTranslation} from "react-i18next";
import {useNavigate} from "react-router-dom";
import {Chip, Table, TableBody, TableCell, TableHead, TableRow} from "@mui/material";
import { mapFormatDate } from "../../mappers/mapFormatDate.tsx";

interface DashboardPaymentTableProps {
    orders: ReturnOrderDto[]
}

export function DashboardPaymentTable(props: DashboardPaymentTableProps) {
    const { t } = useTranslation('payments');
    const navigate = useNavigate();

    return (
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell sx={{textAlign: "center"}}>
                        table
                    </TableCell>
                    <TableCell sx={{textAlign: "center"}}>
                        date
                    </TableCell>
                    <TableCell sx={{textAlign: "center"}}>
                        amount
                    </TableCell>
                    <TableCell sx={{textAlign: "center"}}>
                        status
                    </TableCell>
                </TableRow>
            </TableHead>

            <TableBody>
                {props.orders.map((order) => (
                    <TableRow
                        key={order.id}
                        hover
                        onClick={() => navigate(`/payments/${order.id}`)}
                        sx={{
                            cursor: "pointer",
                            "&:hover": {
                                backgroundColor: "action.hover"
                            }
                        }}
                    >
                        <TableCell sx={{ textAlign: "center" }}>
                            {order.tableNumber}
                        </TableCell>
                        <TableCell sx={{ textAlign: "center" }}>
                            {mapFormatDate(order.orderDate)}
                        </TableCell>
                        <TableCell sx={{ textAlign: "center" }}>
                            {order.totalAmount.toLocaleString("pt-BR", {
                                style: "currency",
                                currency: "BRL"
                            })}
                        </TableCell>
                        <TableCell sx={{ textAlign: "center" }}>
                            <Chip
                                label={t("pending")}
                                color="warning"
                            />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}