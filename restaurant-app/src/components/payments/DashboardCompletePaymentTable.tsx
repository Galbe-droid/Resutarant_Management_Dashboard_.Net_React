import type ReturnPaymentDto from "../../types/payments/ReturnPaymentDto.ts";
//import {useTranslation} from "react-i18next";
import {Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow} from "@mui/material";
import {PaymentMethod} from "../../enum/PaymentMethod.ts";

interface DashboardCompletePaymentTableProps {
    payments: ReturnPaymentDto[]
}

export function DashboardCompletePaymentTable(props: DashboardCompletePaymentTableProps){
    //const { t } = useTranslation('payments');

    const currency = (value: number) => value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const getPaymentMethodLabel = (method: PaymentMethod) => {
        switch (method) {
            case PaymentMethod.Cash:
                return "Dinheiro";
            case PaymentMethod.CreditCard:
                return "Cartão de crédito";
            case PaymentMethod.DebitCard:
                return "Cartão de débito";
            case PaymentMethod.Ticket:
                return "Ticket";
            case PaymentMethod.Pix:
                return "Pix";
            default:
                return "Desconhecido";
        }
    };

    return(
        <>
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell align="center">
                                Payment ID
                            </TableCell>
                            <TableCell align="center">
                                Table Number
                            </TableCell>
                            <TableCell align="center">
                                Payment Date
                            </TableCell>
                            <TableCell align="center">
                                Method
                            </TableCell>
                            <TableCell align="right">
                                Amount
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {props.payments.length > 0 ? (
                            props.payments.map(payment => (
                                <TableRow key={payment.id} hover>
                                    <TableCell align="center">
                                        {payment.id}
                                    </TableCell>

                                    <TableCell align="center">
                                        {payment.orderId}
                                    </TableCell>

                                    <TableCell align="center">
                                        {new Date(payment.createdAt).toLocaleString("pt-BR")}
                                    </TableCell>

                                    <TableCell align="center">
                                        {getPaymentMethodLabel(payment.paymentMethod)}
                                    </TableCell>

                                    <TableCell align="right">
                                        {currency(payment.amount)}
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} align="center">
                                    No payments registered.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    )
}