import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";

const navItems = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Create Form", path: "/createform" },
  { name: "Responses", path: "/formresponses" },
  { name: "Analytics", path: "/analytics" },
  // { name: "Embed", path: "/embed/:formId" }
];

const Sidebar = () => {

  //adding the logout functionality

  const { logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/login')
    } catch (err) {
      console.error('Logout failed:', err)
    }
  }

  return (
    <aside className="flex h-full w-64 flex-col bg-[#051F20] text-[#DAF1DE]">
      {/* Brand */}
      <div className="border-b border-white/10 px-6 py-5">
        <h1 className="text-lg font-semibold tracking-wide">
          FormWidget
        </h1>
        <p className="text-xs text-[#8EB69B]">Build. Embed. Collect.</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `block rounded-lg px-4 py-2.5 text-sm font-medium transition ${isActive
                ? "bg-[#8EB69B] text-[#051F20]"
                : "text-[#DAF1DE] hover:bg-white/10"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 px-4 py-4">
        <button className="w-full rounded-lg bg-[#235347] px-4 py-2 text-sm font-medium text-[#DAF1DE] transition hover:bg-[#163832]"
        onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;