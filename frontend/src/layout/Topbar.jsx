import { useNavigate } from "react-router-dom";

function Topbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="h-16 bg-[#1E2A22] flex items-center justify-between px-6 border-b border-[#2E7D32]">

      <div>
        <h2 className="text-lg font-semibold">
          Welcome to KrishiSahay 🌾
        </h2>
      </div>

      <div className="flex items-center gap-4">

        <span className="text-sm text-gray-300">
          {localStorage.getItem("role")}
        </span>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm transition"
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default Topbar;