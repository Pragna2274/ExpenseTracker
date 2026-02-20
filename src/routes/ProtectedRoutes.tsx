import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/store/auth.store";
import  type { Role } from "@/types/auth.types";

interface Props {
  allowedRoles: Role[];
}

export default function ProtectedRoute({ allowedRoles }: Props) {
  const { isAuthenticated, role } = useAuthStore();

  // not logged in
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // logged in but role not allowed
  if (!role || !allowedRoles.includes(role)) {
    return (
      <Navigate
        to={role === "admin" ? "/admin/dashboard" : "/user/home"}
        replace
      />
    );
  }

  return <Outlet />;
}