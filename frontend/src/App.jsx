
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
          <Routes>
    <Route path="/Login" element={<Login/>}/>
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
          </Routes>
    </BrowserRouter>
  );
}

export default App;
