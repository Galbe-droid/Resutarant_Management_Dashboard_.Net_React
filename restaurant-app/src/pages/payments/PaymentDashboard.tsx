import {useEffect, useState} from "react";
import type {ReturnOrderDto} from "../../types/orders/ReturnOrderDto.ts";
import {getAllOrders} from "../../services/OrderServices.tsx";
import {OrderStatus} from "../../enum/OrderStatus.ts";
import {Box, CircularProgress, Divider, Grid, Stack, Typography} from "@mui/material";
import {DashboardPaymentTable} from "../../components/payments/DashboardPaymentTable.tsx";
import {DashboardCompletePaymentTable} from "../../components/payments/DashboardCompletePaymentTable.tsx";
import type ReturnPaymentDto from "../../types/payments/ReturnPaymentDto.ts";
import {getAllPayment} from "../../services/PaymentServices.tsx";

export function PaymentDashboard(){
    const [orders, setOrders] = useState<ReturnOrderDto[]>([])
    const [payments, setPayments] = useState<ReturnPaymentDto[]>([])
    const [loading, setLoading] = useState<boolean>(false);


    useEffect(() => {
        const loadDashboard = async() => {
            try{
                const [ordersResponse, paymentsResponse] = await Promise.all([
                    getAllOrders(),
                    getAllPayment()
                ]);

                const finishedOrders = ordersResponse.filter(
                    order => order.orderStatus === OrderStatus.Finished
                )

                setOrders(finishedOrders)
                setPayments(paymentsResponse)
            } catch (error) {
                console.error("Error loading payment dashboard:", error);
            } finally {
                setLoading(false);
            }
        }

        loadDashboard();
    }, []);

    const totalAmount = orders.reduce(
        (total, order) => total + order.totalAmount,
        0
    );

    return(
        <Grid container spacing={3}>
            <Box
                sx={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    mt: 5
                }}
            >
                <Stack
                    sx={{
                        direction: "row",
                        alignItems: "center",
                        spacing: 2,
                        mb: 3
                    }}
                >
                    <Typography sx={{variant: "h5", fontWeight: 600}}>
                        Payments
                    </Typography>

                    <Divider sx={{ flex: 1 }} />
                </Stack>

                <Grid container spacing={2} sx={{mb: 3}}>
                    <Grid sx={{ xs: 12, sm: 6}}>
                        <Box
                            sx={{
                                p: 3,
                                borderRadius: 2,
                                bgcolor: "background.paper"
                            }}
                        >
                            <Typography  color="text.secondary">
                                Payments
                            </Typography>

                            <Typography sx={{variant: "h4", fontWeight: 600}}>
                                {orders.length}
                            </Typography>
                        </Box>
                    </Grid>

                    <Grid
                        size={{
                            xs: 12,
                            sm: 6
                        }}
                    >
                        <Box
                            sx={{
                                p: 3,
                                borderRadius: 2,
                                bgcolor: "background.paper"
                            }}
                        >
                            <Typography color="text.secondary">
                                Total to receive
                            </Typography>

                            <Typography sx={{variant: "h4", fontWeight: 600}}>
                                {totalAmount.toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL"
                                })}
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>

                {loading ? (
                    <CircularProgress />
                ) : (
                    <>
                        {/* Contas aguardando pagamento */}
                        <Typography variant="h6" sx={{ mb: 2 }}>
                            Awaiting Payment
                        </Typography>

                        <DashboardPaymentTable orders={orders} />

                        <Divider sx={{ my: 4 }} />

                        {/* Pagamentos realizados */}
                        <Typography variant="h6" sx={{ mb: 2 }}>
                            Completed Payments
                        </Typography>

                        <DashboardCompletePaymentTable payments={payments}/>
                    </>
                )}
            </Box>
        </Grid>
    )
}