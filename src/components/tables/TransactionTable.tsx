import  type { Transaction } from "@/data/transaction.types";

interface Props {
  transactions: Transaction[];
}

export function TransactionsTable({ transactions }: Props) {
  return (
    <div className="rounded-lg border overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-muted">
          <tr>
            <th className="p-3 text-left">Date</th>
            <th className="p-3 text-left">Category</th>
            <th className="p-3 text-left">Mode</th>
            <th className="p-3 text-right">Amount</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id} className="border-t">
              <td className="p-3">{tx.date}</td>
              <td className="p-3">{tx.category}</td>
              <td className="p-3 capitalize">{tx.mode.replace("_", " ")}</td>
              <td
                className={`p-3 text-right font-medium ${
                  tx.type === "expense"
                    ? "text-red-500"
                    : "text-emerald-600"
                }`}
              >
                {tx.type === "expense" ? "-" : "+"}₹{tx.amount}
              </td>
            </tr>
          ))}

          {transactions.length === 0 && (
            <tr>
              <td
                colSpan={4}
                className="p-4 text-center text-muted-foreground"
              >
                No transactions found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}