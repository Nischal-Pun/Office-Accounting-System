
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";

function DashboardLayout() {

  const location = useLocation();
  const userRole = location.state?.role || "accountant";
  const [view, setView] = useState(
    userRole === "admin" ? "admin" : "accountant"
  );

  return (
    <div className="app-container">

      <Sidebar
        userRole={userRole}
        view={view}
      />

      <main className="main-content">

        {userRole === "admin" && (
          <div className="role-switcher">

            <button
              className={view === "admin" ? "selected" : ""}
              onClick={() => setView("admin")}
            >
              Admin
            </button>

            <button
              className={view === "accountant" ? "selected" : ""}
              onClick={() => setView("accountant")}
            >
              Accountant
            </button>

          </div>
        )}

        <Outlet context={{ userRole, view }} />

      </main>

    </div>
  );
}             
export default DashboardLayout;
