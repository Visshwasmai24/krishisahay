import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="flex h-screen bg-linear-to-br from-[#0D1F17] to-[#07140F] text-white">
      
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />

        <main className="flex-1 overflow-y-auto p-10">
          <Outlet />
        </main>
      </div>

    </div>
  );
}

export default Layout;