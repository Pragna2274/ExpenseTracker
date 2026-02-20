import { useNavigate } from "react-router-dom";
import { users } from "@/data/users";
import { useTransactionStore } from "@/store/transaction.store";
import { Button } from "@/components/ui/button";

export default function ManageUsers() {
  const { deleteUserTransactions } = useTransactionStore();
  const navigate = useNavigate();

  const handleDelete = (userId: string) => {
    if (!confirm("Delete user and all their transactions?")) return;
    deleteUserTransactions(userId);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Manage Users</h1>

      <div className="rounded-lg border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-3 text-left">User</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t">
                <td className="p-3 font-medium">{user.username}</td>

                <td className="p-3 text-right space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      navigate(`/admin/users/${user.id}/transactions`)
                    }
                  >
                    View Transactions
                  </Button>

                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() =>
                      navigate(`/admin/users/${user.id}/stats`)
                    }
                  >
                    View Stats
                  </Button>

                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete Transactions
                  </Button>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td colSpan={2} className="p-4 text-center">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}