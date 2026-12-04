
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import DashboardLayout from "./components/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Income from "./pages/Income";
import Expenses from "./pages/Expenses";
import Employee from "./pages/Employee";
import Salary from "./pages/Salary";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Students from "./pages/Students";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
          <Routes>
    <Route path="/Login" element={<Login/>}/>
           <Route element={<DashboardLayout />}></Route>
            <Route
              path="/dashboard"
              element={
                <div className="app-container">
        <Sidebar />
        <main className="main-content">
              <Dashboard/>
        </main>
      </div>}
            />
        <Route
          path="/"
          element={<Navigate to="/Login" />}
          />
        <Route
          path="*"
          element={<Navigate to="/Login" />}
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

          </Routes>
    </BrowserRouter>
  );
}

export default App;
