import { create } from "zustand";
import { transactions as mockTransactions} from "../data/transactions";
import type { Transaction } from "@/data/transaction.types";

interface TransactionState {
  transactions: Transaction[];
  deleteTransaction: (id: string) => void;
  deleteUserTransactions: (userId: string) => void;
}

export const useTransactionStore = create<TransactionState>((set) => ({
  transactions: mockTransactions,

  deleteTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    })),

  deleteUserTransactions: (userId) =>
    set((state) => ({
      transactions: state.transactions.filter((t) => t.userId !== userId),
    })),
}));