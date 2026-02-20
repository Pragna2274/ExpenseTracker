import type { Transaction } from "@/data/transaction.types";

export const getUserTransactions = (
  transactions: Transaction[],
  userId: string
) => transactions.filter((t) => t.userId === userId);

export const getLastNTransactions = (
  transactions: Transaction[],
  count: number
) =>
  [...transactions]
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, count);
export const getMonthlyTotals = (
  transactions: Transaction[],
  type: "income" | "expense"
) => {
  const map: Record<string, number> = {};

  transactions
    .filter((t) => t.type === type)
    .forEach((t) => {
      const month = t.date.slice(0, 7); // YYYY-MM
      map[month] = (map[month] || 0) + t.amount;
    });

  return Object.entries(map).map(([month, total]) => ({
    month,
    total,
  }));
};




export const getCategoryTotals = (transactions: Transaction[]) => {
  const map: Record<string, number> = {};

  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });

  return Object.entries(map).map(([category, total]) => ({
    category,
    total,
  }));
};

