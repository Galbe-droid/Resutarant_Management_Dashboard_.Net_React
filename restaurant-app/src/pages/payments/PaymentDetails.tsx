import {useNavigate, useParams} from "react-router-dom";
import {useSnackbar} from "../../hooks/useSnackbar.ts";
import type {ReturnOrderDto} from "../../types/orders/ReturnOrderDto.ts";
import {useEffect, useState} from "react";
import {PaymentMethod} from "../../enum/PaymentMethod.ts";
import {getOrder} from "../../services/OrderServices.tsx";
import {createPayment} from "../../services/PaymentServices.tsx";
import type CreatePaymentDto from "../../types/payments/CreatePaymentDto.ts";
import {
    Box, Button, Card, CardContent, CircularProgress, Divider, FormControl,
    FormControlLabel, FormLabel, Radio, RadioGroup, Typography
} from "@mui/material";

export function PaymentDetails(){
    const { id } = useParams();
    const navigate = useNavigate();
    const { showSnackbar } = useSnackbar();

    const [order, setOrder] = useState<ReturnOrderDto | null>(null);
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.Cash)

    const [loading, setLoading] = useState<boolean>(false);
    const [submitting, setSubmitting] = useState<boolean>(false);

    const handlePayment = async() => {
        if(!id) return;

        const dto: CreatePaymentDto = {
            orderId: id,
            paymentMethod: paymentMethod,
        }

        try{
            setSubmitting(true);

            console.log(dto);

            await createPayment(dto)

            showSnackbar("Pagamento realizado com sucesso!", "success");

            navigate("/payments");
        } catch (error) {
            showSnackbar("Erro ao realizar pagamento.", "error");
        } finally {
            setSubmitting(false);
        }
    }

    useEffect(() => {
        const loadOrder = async () => {
            if(!id) return;

            try{
                const data = await getOrder(id);
                setOrder(data);
            } catch (error) {
                showSnackbar("Erro ao carregar a conta.", "error");
            } finally {
                setLoading(false);
            }
        }
        loadOrder();
    }, [id]);

    const formatCurrency = (value: number) =>
        new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(value);

    if (loading) {
        return <CircularProgress />;
    }

    if (!order) {
        return <Typography>Conta não encontrada.</Typography>;
    }

    return(
        <Box sx={{ maxWidth: 800, mx: "auto", p: 3}}>
            <Typography
                sx={{
                    variant: "h4",
                    fontWeight: 700,
                    mb: 3
                }}
            >
                Detalhes da conta
            </Typography>

            <Card sx={{mb: 3}}>
                <CardContent>
                    <Typography variant="h6">
                        Mesa: {order.tableNumber}
                    </Typography>

                    <Typography color="text.secondary">
                        Pedido: {order.id}
                    </Typography>

                    <Typography color="text.secondary">
                        Data: {new Date(order.orderDate).toLocaleString("pt-BR")}
                    </Typography>
                </CardContent>
            </Card>

            <Card sx={{mb:3}}>
                <CardContent>
                    <Typography variant="h6" sx={{mb:2}}>
                        Itens Consumidos
                    </Typography>

                    {order.orderItems.map(item => (
                        <Box
                            key={item.id}
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mb: 2
                            }}
                        >
                            <Box>
                                <Typography sx={{fontWeight: 600}}>
                                    {item.productName}
                                </Typography>

                                <Typography color="text.secondary">
                                    Quantidade: {item.quantity}
                                </Typography>
                            </Box>
                            <Typography>
                                {formatCurrency(item.totalPrice)}
                            </Typography>
                        </Box>
                    ))}
                    <Divider sx={{ my: 2 }} />

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between"
                        }}
                    >
                        <Typography variant="h6">
                            Total
                        </Typography>

                        <Typography variant="h6" color="success.main">
                            {formatCurrency(order.totalAmount)}
                        </Typography>
                    </Box>
                </CardContent>
            </Card>
            <Card>
                <CardContent>
                    <FormControl>
                        <FormLabel>
                            Forma de pagamento
                        </FormLabel>

                        <RadioGroup
                            value={paymentMethod}
                            onChange={(event) =>
                                setPaymentMethod(
                                    Number(event.target.value) as PaymentMethod
                                )
                            }
                        >
                            <FormControlLabel
                                value={PaymentMethod.Cash}
                                control={<Radio />}
                                label="Dinheiro"
                            />

                            <FormControlLabel
                                value={PaymentMethod.CreditCard}
                                control={<Radio />}
                                label="Cartão de crédito"
                            />

                            <FormControlLabel
                                value={PaymentMethod.DebitCard}
                                control={<Radio />}
                                label="Cartão de débito"
                            />

                            <FormControlLabel
                                value={PaymentMethod.Ticket}
                                control={<Radio />}
                                label="Vale"
                            />

                            <FormControlLabel
                                value={PaymentMethod.Pix}
                                control={<Radio />}
                                label="Pix"
                            />
                        </RadioGroup>
                    </FormControl>

                    <Button
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3 }}
                        onClick={handlePayment}
                        disabled={submitting}
                    >
                        {submitting
                            ? "Processando..."
                            : "Confirmar pagamento"}
                    </Button>

                    <Button
                        fullWidth
                        sx={{ mt: 1 }}
                        onClick={() => navigate(-1)}
                        disabled={submitting}
                    >
                        Voltar
                    </Button>
                </CardContent>
            </Card>
        </Box>
    )
}