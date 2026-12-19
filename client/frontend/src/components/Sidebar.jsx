
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  Users,
  ArrowLeftRight,
  FileBarChart,
  Settings,
  LogOut
} from "lucide-react";

function Sidebar({ userRole, view }) {
  const showAccountants =
    userRole === "admin" && view === "admin";

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Income", path: "/income", icon: TrendingUp },
    { name: "Expenses", path: "/expenses", icon: TrendingDown },
    { name: "Students", path: "/students", icon: Users },
    { name: "Employees", path: "/employees", icon: Users },
    { name: "Salary", path: "/salary", icon: ArrowLeftRight },
    { name: "Reports", path: "/reports", icon: FileBarChart },

    ...(showAccountants
      ? [{ name: "Accountants", path: "/accountants", icon: Users }]
      : []),

    { name: "Settings", path: "/settings", icon: Settings }
  ];

  return (
    <aside className="sidebar">

      <h2 className="logo">
        Office<span>Pro</span>
      </h2>

      <p className="menu-title">MAIN MENU</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              state={{ role: userRole, view }}
              className={({ isActive }) =>
                isActive ? "active" : ""
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/login" className="logout-link">
          <LogOut size={20} className="logout-icon" />
          <span>Logout</span>
        </NavLink>
      </div>

    </aside>
  );
}

export default Sidebar;
