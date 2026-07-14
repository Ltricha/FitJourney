import { Outlet } from "react-router";
import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";

export default function Layout() {
  return (
    <div className="grid min-h-screen grid-cols-[240px_1fr] grid-rows-[60px]">
      <Sidebar />
      <Header />
      <main className="row-span-2 mt-8">
        <Outlet />
      </main>
    </div>
  );
}
