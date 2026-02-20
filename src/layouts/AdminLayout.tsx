import { Outlet } from "react-router-dom";
import AdminSidebar from "@/components/sidebar/AdminSidebar";
import TopNavbar from "@/components/navbar/TopNavbar";

export default function AdminLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopNavbar />

      <div className="flex flex-1">
        <AdminSidebar />
        <main className="flex-1 p-6 bg-muted/40">
          <Outlet />
        </main>
      </div>
    </div>
  );
}