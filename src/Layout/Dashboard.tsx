import Sidebar from "../Components/Sidebar";
import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex flex-1 min-h-0">
        <main className="flex-1 bg-gray-100 overflow-hidden">
          <Outlet />
        </main>

        <aside className="w-64 hidden md:block">
          <Sidebar />
        </aside>
      </div>
    </div>
  );
}
