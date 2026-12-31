import React, { useState } from "react";
import "./Signup.css";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const username = formData.get("username");
    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await fetch("https://stock-trading-platform-qa7b.onrender.com/signup", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Account created successfully!");
        window.location.href = "https://stock-trading-dashboard-6by5.onrender.com";
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        {/* Left section */}
        <div className="signup-info">
          <h1>Open a trading account</h1>

          <p>
            Start investing and trading with a simple, secure and reliable
            platform.
          </p>

          <div className="signup-benefits">
            <div>
              <span>⚡</span>
              <section>
                <h4>₹0 Brokerage</h4>
                <p>On equity delivery investments</p>
              </section>
            </div>

            <div>
              <span>▥</span>
              <section>
                <h4>₹20 per order</h4>
                <p>On intraday and F&O trades</p>
              </section>
            </div>

            <div>
              <span>♢</span>
              <section>
                <h4>Safe and Secure</h4>
                <p>Your account and data stay protected</p>
              </section>
            </div>
          </div>

          {/* Trading illustration */}
          <div className="trading-illustration">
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

              <rect x="105" y="145" width="15" height="30" fill="#d7e6fa" />
              <rect x="145" y="130" width="15" height="45" fill="#d7e6fa" />
              <rect x="185" y="135" width="15" height="40" fill="#d7e6fa" />
              <rect x="225" y="115" width="15" height="60" fill="#d7e6fa" />
              <rect x="265" y="100" width="15" height="75" fill="#d7e6fa" />

              <path
                d="M45 195 H350 L335 210 H60 Z"
                fill="#d7e6fa"
                stroke="#424242"
                strokeWidth="3"
              />
            </svg>
          </div>
        </div>

        {/* Right section */}
        <div className="signup-form-box">
          <h2>Create your account</h2>
          <p>Enter your details to get started.</p>

          <form onSubmit={handleSignup}>
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your full name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />

            <label>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a password"
              required
            />

            <label>Confirm Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm your password"
              required
            />

            <div className="password-toggle">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              <span>Show password</span>
            </div>

            <button type="submit">Create Account</button>
          </form>

          <div className="signup-login">
            Already have an account?
            <a href="/login"> Login</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
