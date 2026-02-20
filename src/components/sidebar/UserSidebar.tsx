import { NavLink } from "react-router-dom";

export default function UserSidebar() {
  return (
    <aside className="w-64 border-r p-4 space-y-2">
      <h2 className="font-semibold text-lg">User Panel</h2>

      <NavLink to="/user/home" className="block p-2 rounded hover:bg-muted">
        Home
      </NavLink>

      <NavLink
        to="/user/transactions"
        className="block p-2 rounded hover:bg-muted"
      >
        All Transactions
      </NavLink>
    </aside>
  );
}