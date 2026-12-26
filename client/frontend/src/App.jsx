
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import DashboardLayout from "./components/DashboardLayout.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import Income from "./pages/Income.jsx";
import Expenses from "./pages/Expenses.jsx";
import Employee from "./pages/Employee.jsx";
import Salary from "./pages/Salary.jsx";
import Reports from "./pages/Reports.jsx";
import Settings from "./pages/Settings.jsx";
import Students from "./pages/Students.jsx";
import Accountants from "./pages/Accountants.jsx";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login page */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard layout and pages */}
        <Route element={<DashboardLayout />}>

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/income" element={<Income />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/employees" element={<Employee />} />
          <Route path="/salary" element={<Salary />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/students" element={<Students />} />
          <Route path="/accountants" element={<Accountants />} />

        </Route>

        {/* Default page */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Invalid URLs */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
