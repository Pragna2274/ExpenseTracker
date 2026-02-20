import { useState } from "react";
import { useAuthStore } from "@/store/auth.store";
import { useTransactionStore } from "@/store/transaction.store";
import { getUserTransactions } from "@/utils/transaction.utils";
import { TransactionsTable } from "@/components/tables/TransactionTable";

export default function UserTransactions() {
  const { userId } = useAuthStore();
  const { transactions } = useTransactionStore();

  const [typeFilter, setTypeFilter] = useState<"all" | "income" | "expense">(
    "all"
  );
  const [modeFilter, setModeFilter] = useState<"all" | string>("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  if (!userId) return null;

  let userTransactions = getUserTransactions(transactions, userId);

  // filter by type
  if (typeFilter !== "all") {
    userTransactions = userTransactions.filter(
      (t) => t.type === typeFilter
    );
  }

  // filter by mode
  if (modeFilter !== "all") {
    userTransactions = userTransactions.filter(
      (t) => t.mode === modeFilter
    );
  }

  // sort by date
  userTransactions = [...userTransactions].sort((a, b) =>
    sortOrder === "newest"
      ? +new Date(b.date) - +new Date(a.date)
      : +new Date(a.date) - +new Date(b.date)
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">All Transactions</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <select
          className="border rounded p-2"
          value={typeFilter}
          onChange={(e) =>
            setTypeFilter(e.target.value as any)
          }
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          className="border rounded p-2"
          value={modeFilter}
          onChange={(e) => setModeFilter(e.target.value)}
        >
          <option value="all">All Modes</option>
          <option value="upi">UPI</option>
          <option value="debit_card">Debit Card</option>
          <option value="credit_card">Credit Card</option>
          <option value="net_banking">Net Banking</option>
        </select>

        <select
          className="border rounded p-2"
          value={sortOrder}
          onChange={(e) =>
            setSortOrder(e.target.value as any)
          }
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* Table */}
      <TransactionsTable transactions={userTransactions} />
    </div>
  );
}