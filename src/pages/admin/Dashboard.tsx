import { useState } from "react";
import { useTransactionStore } from "@/store/transaction.store";
import { users } from "@/data/users";
import {
  getMonthlyTotals,
  getCategoryTotals,
  getUserTransactions,
} from "@/utils/transaction.utils";

import { MonthlyIncomeChart } from "@/components/charts/MonthlyIncomeChart";
import { MonthlyExpenseChart } from "@/components/charts/MonthlyExpenseChart";
import { CategoryExpenseChart } from "@/components/charts/CategoryExpenseChart";

export default function AdminDashboard() {
  const { transactions } = useTransactionStore();
  const [selectedUserId, setSelectedUserId] = useState<"all" | string>("all");

  const filteredTransactions =
    selectedUserId === "all"
      ? transactions
      : getUserTransactions(transactions, selectedUserId);

  const incomeByMonth = getMonthlyTotals(filteredTransactions, "income");
  const expenseByMonth = getMonthlyTotals(filteredTransactions, "expense");
  const categoryData = getCategoryTotals(filteredTransactions);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>

        <select
          className="border rounded p-2"
          value={selectedUserId}
          onChange={(e) => setSelectedUserId(e.target.value)}
        >
          <option value="all">All Users</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.username}
            </option>
          ))}
        </select>
      </div>

      {/* Charts */}
    <div className="space-y-6">
  {/* Top row: Income + Expense */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <MonthlyIncomeChart data={incomeByMonth} />
    <MonthlyExpenseChart data={expenseByMonth} />
  </div>

  {/* Bottom row: Big pie chart */}
  <div className="grid grid-cols-1">
    <CategoryExpenseChart data={categoryData} />
  </div>
</div>
    </div>
  );
}