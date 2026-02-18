import { Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div className="flex h-screen bg-gradient-to-br from-[#111827] to-[#0B1120] text-white">

      <div className="w-64 bg-[#0F172A] border-r border-white/10 p-6">
        <h1 className="text-2xl font-bold text-blue-400 mb-8">
          Admin Panel
        </h1>

        <nav className="space-y-4">
          <a href="/admin" className="block text-gray-400 hover:text-white">
            Dashboard
          </a>
          <a href="/admin/models" className="block text-gray-400 hover:text-white">
            Model Management
          </a>
          <a href="/admin/datasets" className="block text-gray-400 hover:text-white">
            Dataset Manager
          </a>
          <a href="/admin/logs" className="block text-gray-400 hover:text-white">
            Prediction Logs
          </a>
        </nav>
      </div>

      <div className="flex-1 p-10 overflow-y-auto">
        <Outlet />
      </div>

    </div>
  );
}

export default AdminLayout;