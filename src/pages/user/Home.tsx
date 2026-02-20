import { useAuthStore } from "@/store/auth.store";
import { useTransactionStore } from "@/store/transaction.store";
import {
  getUserTransactions,
  getLastNTransactions,
  getMonthlyTotals,
  getCategoryTotals,
} from "@/utils/transaction.utils";

import { MonthlyIncomeChart } from "@/components/charts/MonthlyIncomeChart";
import { MonthlyExpenseChart } from "@/components/charts/MonthlyExpenseChart";
import { CategoryExpenseChart } from "@/components/charts/CategoryExpenseChart";
import { TransactionsTable } from "@/components/tables/TransactionTable";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function UserHome() {
  const { username, userId } = useAuthStore();
  const { transactions } = useTransactionStore();

  if (!userId) return null;

  const userTransactions = getUserTransactions(transactions, userId);

  const incomeByMonth = getMonthlyTotals(userTransactions, "income");
  const expenseByMonth = getMonthlyTotals(userTransactions, "expense");
  const categoryData = getCategoryTotals(userTransactions);
  const last10 = getLastNTransactions(userTransactions, 10);

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-semibold">
          Welcome back, {username} 👋
        </h1>
        <p className="text-muted-foreground">
          Here’s a quick look at your finances
        </p>
      </div>

      {/* Charts */}


       <div className="grid grid-cols-1">
    <CategoryExpenseChart data={categoryData} />
  </div> 
   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <MonthlyIncomeChart data={incomeByMonth} />
    <MonthlyExpenseChart data={expenseByMonth} />
  </div>

  {/* Bottom row: Big pie chart */}


      {/* Recent Transactions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Transactions</h2>
          <Button asChild variant="outline">
  <Link to="/user/transactions">View All</Link>
</Button>
        </div>

        <TransactionsTable transactions={last10} />
      </div>
    </div>
  );
}