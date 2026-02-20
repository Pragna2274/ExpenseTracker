export type TransactionType = "income" | "expense";

export type PaymentMode =
  | "upi"
  | "debit_card"
  | "credit_card"
  | "net_banking";

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  category: string;
  amount: number;
  mode: PaymentMode;
  date: string; // YYYY-MM-DD
}