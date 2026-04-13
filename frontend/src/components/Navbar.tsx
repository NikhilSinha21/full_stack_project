import { Search } from "lucide-react";
import { useNavigate } from "react-router";

export default function Navbar() {
  const navigate = useNavigate();

  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <nav className="bg-[#0d1012] border-b border-[#2f3335] px-4 py-2 flex items-center justify-between">
      
      {/* Logo */}
      <div
        onClick={() => navigate("/")}
        className="text-white text-2xl font-bold font-serif cursor-pointer select-none"
      >
        Privy
      </div>

      {/* Search */}
      <div className="hidden sm:flex items-center gap-2 bg-[#151a1d] border border-[#2f3335] rounded-full px-3 py-1 w-1/3 max-w-md focus-within:border-[#d93900] transition">
        <Search className="text-gray-300 w-4 h-4" />
        <input
          type="text"
          placeholder="Search..."
          aria-label="Search"
          className="bg-transparent text-white w-full outline-none text-sm placeholder-gray-400"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        {!isLoggedIn ? (
          <button
            onClick={() => navigate("/login")}
            className="text-white px-5 py-1.5 rounded-full bg-[#d93900] hover:bg-[#b82f00] active:scale-95 transition font-medium"
          >
            Login
          </button>
        ) : (
          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
            }}
            className="text-white px-5 py-1.5 rounded-full bg-gray-700 hover:bg-gray-600 transition font-medium"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}