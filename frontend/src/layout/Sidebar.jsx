import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Leaf,
  Bug,
  Droplets,
  CloudSun,
  BarChart3,
  MessageSquare,
  Settings
} from "lucide-react";

function Sidebar() {

  const baseClass =
    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all";

  const activeClass =
    "bg-green-600 text-white shadow-lg shadow-green-500/30";

  const inactiveClass =
    "text-gray-400 hover:bg-white/5 hover:text-white";

  return (
    <div className="w-64 bg-[#0E1C16] border-r border-white/5 p-6 flex flex-col">

      <div className="mb-10">
        <h1 className="text-2xl font-bold text-green-400">
          KrishiSahay
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Agri Intelligence
        </p>
      </div>

      <nav className="flex flex-col gap-3">

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${baseClass} ${isActive ? activeClass : inactiveClass}`
          }
        >
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>

        <NavLink
          to="/crop"
          className={({ isActive }) =>
            `${baseClass} ${isActive ? activeClass : inactiveClass}`
          }
        >
          <Leaf size={18} /> Crop Advisor
        </NavLink>

        <NavLink
          to="/disease"
          className={({ isActive }) =>
            `${baseClass} ${isActive ? activeClass : inactiveClass}`
          }
        >
          <Bug size={18} /> Disease Detection
        </NavLink>

        <NavLink
          to="/irrigation"
          className={({ isActive }) =>
            `${baseClass} ${isActive ? activeClass : inactiveClass}`
          }
        >
          <Droplets size={18} /> Irrigation
        </NavLink>

        <NavLink
          to="/weather"
          className={({ isActive }) =>
            `${baseClass} ${isActive ? activeClass : inactiveClass}`
          }
        >
          <CloudSun size={18} /> Weather & Market
        </NavLink>

        <NavLink
          to="/analytics"
          className={({ isActive }) =>
            `${baseClass} ${isActive ? activeClass : inactiveClass}`
          }
        >
          <BarChart3 size={18} /> Analytics
        </NavLink>

        <NavLink
          to="/chat"
          className={({ isActive }) =>
            `${baseClass} ${isActive ? activeClass : inactiveClass}`
          }
        >
          <MessageSquare size={18} /> AI Assistant
        </NavLink>

        <NavLink
          to="/admin"
          className={({ isActive }) =>
            `${baseClass} ${isActive ? activeClass : inactiveClass}`
          }
        >
          <Settings size={18} /> Admin
        </NavLink>

      </nav>
    </div>
  );
}

export default Sidebar;