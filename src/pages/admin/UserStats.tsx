import { useParams } from "react-router-dom";
import { users } from "@/data/users";
import { useTransactionStore } from "@/store/transaction.store";
import {
  getUserTransactions,
  getMonthlyTotals,
  getCategoryTotals,
} from "@/utils/transaction.utils";

import { MonthlyIncomeChart } from "@/components/charts/MonthlyIncomeChart";
import { MonthlyExpenseChart } from "@/components/charts/MonthlyExpenseChart";
import { CategoryExpenseChart } from "@/components/charts/CategoryExpenseChart";

export default function AdminUserStats() {
  const { id } = useParams();
  const { transactions } = useTransactionStore();

  const user = users.find((u) => u.id === id);
  if (!user) return <p>User not found</p>;

  const userTransactions = getUserTransactions(transactions, user.id);

  const income = getMonthlyTotals(userTransactions, "income");
  const expense = getMonthlyTotals(userTransactions, "expense");
  const category = getCategoryTotals(userTransactions);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">
        {user.username} — Stats
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MonthlyIncomeChart data={income} />
        <MonthlyExpenseChart data={expense} />
      </div>

      <CategoryExpenseChart data={category} />
    </div>
  );
}