import ProtectedRoute from "@/routes/ProtectedRoutes";
import { Routes, Route } from "react-router-dom";
import Login from "@/pages/Login";
import UserLayout from "@/layouts/UserLayout";
import AdminLayout from "@/layouts/AdminLayout";
import UserHome from "@/pages/user/Home";
import UserTransactions from "@/pages/user/Transactions";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminUserStats from "@/pages/admin/UserStats";
import AdminUserTransactions from "@/pages/admin/UserTransactions";
import ManageUsers from "@/pages/admin/ManageUsers";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      {/* User Routes */}
<Route element={<ProtectedRoute allowedRoles={["user"]} />}>
  <Route path="/user" element={<UserLayout />}>
    <Route path="home" element={<UserHome />} />
    <Route path="transactions" element={<UserTransactions />} />
  </Route>
</Route>

      {/* Admin Routes */}
<Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
  <Route path="/admin" element={<AdminLayout />}>
    <Route path="dashboard" element={<AdminDashboard />} />
    <Route path="manage-users" element={<ManageUsers />} />
    <Route path="users/:id/transactions" element={<AdminUserTransactions />} />
    <Route path="users/:id/stats" element={<AdminUserStats />} />
  </Route>
</Route>
    </Routes>
  );
}