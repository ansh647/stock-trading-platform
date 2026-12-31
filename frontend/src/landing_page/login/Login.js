import React, { useState } from "react";
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("https://stock-trading-platform-gq7b.onrender.com/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        window.location.href = "https://stock-trading-dashboard-6by5.onrender.com";
      } else {
        alert(data.message);
      }
      
    } catch (error) {
      console.log("Login error:", error);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Section */}

        <div className="login-info">
          <h1>Welcome back!</h1>

          <p>Login to your account and continue your investing journey.</p>

          <div className="login-benefits">
            <div>
              <span>⚡</span>
              <section>
                <h4>Smart Investing</h4>
                <p>Make informed investment decisions.</p>
              </section>
            </div>

            <div>
              <span>▥</span>
              <section>
                <h4>Track Your Portfolio</h4>
                <p>Monitor your holdings and positions.</p>
              </section>
            </div>

            <div>
              <span>♢</span>
              <section>
                <h4>Secure Access</h4>
                <p>Your account stays protected.</p>
              </section>
            </div>
          </div>

          <div className="login-illustration">
            <svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">
              <circle cx="245" cy="105" r="95" fill="#eaf2ff" />

              <rect
                x="65"
                y="35"
                width="265"
                height="155"
                rx="12"
                fill="white"
                stroke="#424242"
                strokeWidth="4"
              />

              <path
                d="M85 165 L140 125 L185 140
                                L230 95 L260 110 L310 65"
                fill="none"
                stroke="#387ed1"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M295 65 L310 65 L310 80"
                fill="none"
                stroke="#387ed1"
                strokeWidth="5"
              />

              <path
                d="M45 195 H350 L335 210 H60 Z"
                fill="#d7e6fa"
                stroke="#424242"
                strokeWidth="3"
              />
            </svg>
          </div>
        </div>

        {/* Right Section */}

        <div className="login-form-box">
          <h2>Login to your account</h2>

          <p>Enter your credentials to continue.</p>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="login-options">
              <div className="login-show-password">
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                />

                <span>Show password</span>
              </div>

              <a href="/forgot-password">Forgot password?</a>
            </div>

            <button type="submit">Login</button>
          </form>

          <div className="login-signup">
            Don't have an account?
            <a href="/signup"> Sign up</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
