import type {Transaction, PaymentMode, TransactionType } from "./transaction.types";

const categories = {
  expense: ["Food", "Transport", "Shopping", "Rent", "Entertainment"],
  income: ["Salary", "Freelance", "Bonus", "Business"],
};

const modes: PaymentMode[] = [
  "upi",
  "debit_card",
  "credit_card",
  "net_banking",
];

const randomItem = <T>(arr: T[]) =>
  arr[Math.floor(Math.random() * arr.length)];

const randomAmount = (type: TransactionType) =>
  type === "income"
    ? Math.floor(Math.random() * 50000) + 10000
    : Math.floor(Math.random() * 3000) + 100;

const randomDate = () => {
  const start = new Date("2024-01-01").getTime();
  const end = new Date("2025-12-31").getTime();
  return new Date(start + Math.random() * (end - start))
    .toISOString()
    .slice(0, 10);
};

export const generateTransactions = (
  userId: string,
  count: number
): Transaction[] =>
  Array.from({ length: count }).map((_, i) => {
    const type: TransactionType =
      Math.random() > 0.35 ? "expense" : "income";

    return {
      id: `${userId}-t${i + 1}`,
      userId,
      type,
      category: randomItem(categories[type]),
      amount: randomAmount(type),
      mode: randomItem(modes),
      date: randomDate(),
    };
  });