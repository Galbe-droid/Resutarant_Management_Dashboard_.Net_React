const PaymentMethod = {
    Cash: 1,
    CreditCard: 2,
    DebitCard: 3,
    Ticket: 4,
    Pix: 5
} as const;

type PaymentMethod = typeof PaymentMethod[keyof typeof PaymentMethod];

export { PaymentMethod };