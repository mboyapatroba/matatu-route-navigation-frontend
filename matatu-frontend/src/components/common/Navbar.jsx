import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { getInitials } from "../../utils/helpers";
import { showSuccess } from "../../utils/swal";

function Navbar({ onMenuToggle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    showSuccess("Logged Out", "See you next time!");
    navigate("/login");
  };

  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-white/5 bg-dark-900/80 backdrop-blur-md sticky top-0 z-30">
      {/* Left: hamburger + app name */}
      <div className="flex items-center gap-3">
        {/* Mobile hamburger */}
        <button
          onClick={onMenuToggle}
          className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all md:hidden"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Logo mark */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
            <span className="text-xs font-black text-white">M</span>
          </div>
          <span className="font-bold text-white tracking-tight hidden sm:block">
            Matatu<span className="text-primary-500">Nav</span>
          </span>
        </div>
      </div>

      {/* Right: user info + logout */}
      <div className="flex items-center gap-3">
        {/* Role badge */}
        <span
          className={`hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold
          ${
            user?.role === "admin"
              ? "bg-amber-500/15 text-amber-400 border border-amber-500/20"
              : "bg-primary-500/15 text-primary-400 border border-primary-500/20"
          }`}
        >
          {user?.role === "admin" ? " Admin" : "User"}
        </span>

        {/* Avatar + username */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center text-xs font-bold text-white">
            {getInitials(user?.username || user?.email || "U")}
          </div>
          <span className="text-sm text-white/70 hidden sm:block max-w-[120px] truncate">
            {user?.username || user?.email || "User"}
          </span>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="p-2 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all"
          title="Logout"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
