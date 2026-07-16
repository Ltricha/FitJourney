import { Outlet, Navigate } from "react-router";
import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";
import { useAuthStore } from "../../features/auth/store/useAuthStore";

export default function AuthLayout() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="grid min-h-screen grid-cols-[240px_1fr] grid-rows-[60px_1fr]">
      <Sidebar />
      <Header />
      <main className="row-span-2 mt-8">
        <Outlet />
      </main>
    </div>
  );
}
