
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";


import DashboardLayout from "./components/DashboardLayout";
import Transactions  from "./components/Transactions";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Income from "./pages/Income";
import Expenses from "./pages/Expenses";
import Employee from "./pages/Employee";
import Salary from "./pages/Salary";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Students from "./pages/Students";
import Accountants from "./pages/Accountants";



import "./App.css";

function App() {
  return (
    <BrowserRouter>
          <Routes>
    <Route path="/login" element={<Login/>}/>
    <Route element={<DashboardLayout />}>
        
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />
          <Route
            path="/income"
            element={<Income />}
          />
          <Route
            path="/expenses"
            element={<Expenses />}
            />
          <Route
            path="/employees"

            element={<Employee />}
            />
          <Route
            path="/salary"
            element={<Salary/>}
            />
          <Route
            path="/reports"
            element={<Reports/>}
            />
          <Route
            path="/settings"
            element={<Settings/>}
            />
          <Route
            path="/students"
            element={<Students/>}
            />
            </Route>

          <Route path="/accountants" 
          element={<Accountants />}
           />
          <Route
            path="/"
            element={<Navigate to="/Login" />}
            />
          <Route
            path="*"
            element={<Navigate to="/Login" />}
            />
          </Routes>
    </BrowserRouter>
  );
}

export default App;
