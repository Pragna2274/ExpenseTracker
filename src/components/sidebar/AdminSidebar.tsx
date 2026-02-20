import { NavLink } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <aside className="w-64 border-r p-4 space-y-2">
      <h2 className="font-semibold text-lg">Admin Panel</h2>

      <NavLink
        to="/admin/dashboard"
        className="block p-2 rounded hover:bg-muted"
      >
        Dashboard
      </NavLink>

      <NavLink
        to="/admin/manage-users"
        className="block p-2 rounded hover:bg-muted"
      >
        Manage Users
      </NavLink>
    </aside>
  );
}