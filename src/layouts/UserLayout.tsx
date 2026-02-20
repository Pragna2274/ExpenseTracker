import { Outlet } from "react-router-dom";
import UserSidebar from "@/components/sidebar/UserSidebar";
import TopNavbar from "@/components/navbar/TopNavbar";

export default function UserLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopNavbar />

      <div className="flex flex-1">
        <UserSidebar />
        <main className="flex-1 p-6 bg-muted/40">
          <Outlet />
        </main>
      </div>
    </div>
  );
}