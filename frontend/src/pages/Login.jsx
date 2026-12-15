
import { useState } from "react";
import {useNavigate} from "react-router-dom";
import "./Login.css";

function Login() {
  const Navigate=useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

const handleSubmit = (e) => {
  e.preventDefault();

  let role = "";

  if (email === "admin@gmail.com" && password === "admin123") {
    role = "admin";
  } 
  else if (
    email === "accountant@gmail.com" &&
    password === "accountant123"
  ) {
    role = "accountant";
  } 
  else {
    alert("Invalid email or password!");
    return;
  }

  alert("Login successful!");

  Navigate("/dashboard", {
    state: { role: role }
  });
};


  return (
    <div className="login-container">

      <div className="login-left">
        <h1>Office<span className="logo-green">Pro</span></h1>
        <h2>Manage Your Office Smarter.</h2>
        <p>
          Manage your Office, track expenses,
          monitor income and simplify your financial
          operations in one place.
        </p>
      </div>

      <div className="login-right">
        <form className="login-form" onSubmit={handleSubmit}>

          <h2>Welcome Back!</h2>
          <p>Login to access your account</p>

        
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <a href="/forgot-password">Forgot Password?</a>
          </div>

          <button type="submit" className="login-button">
            Login
          </button>

          <p className="login-footer">
            Online Accounting System © 2026
          </p>

        </form>
      </div>

    </div>
  );
}

export default Login;
