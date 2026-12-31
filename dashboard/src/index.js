import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Home from "./components/Home";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const response = await fetch("https://stock-trading-platform-qa7b.onrender.com/user", {
          method: "GET",
          credentials: "include"
        });

        const data = await response.json();

        if (response.ok && data.success) {
          setIsAuthenticated(true);
        } else {
          window.location.href = "https://stock-trading-frontend-gt68.onrender.com/login";
        }
      } catch (error) {
        console.log("Authentication error:", error);
        window.location.href = "https://stock-trading-frontend-gt68.onrender.com/login";
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  if (loading) {
    return <h3>Checking authentication...</h3>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);