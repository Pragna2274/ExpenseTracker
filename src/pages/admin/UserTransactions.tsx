import { useParams } from "react-router-dom";
import { users } from "@/data/users";
import { useTransactionStore } from "@/store/transaction.store";
import { getUserTransactions } from "@/utils/transaction.utils";
import { TransactionsTable } from "@/components/tables/TransactionTable";

export default function AdminUserTransactions() {
  const { id } = useParams();
  const { transactions } = useTransactionStore();

  const user = users.find((u) => u.id === id);
  if (!user) return <p>User not found</p>;

  const userTransactions = getUserTransactions(transactions, user.id);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">
        {user.username} — Transactions
      </h1>

      <TransactionsTable transactions={userTransactions} />
    </div>
  );
}