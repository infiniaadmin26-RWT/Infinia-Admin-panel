
import React, { useState, useEffect, useRef } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

import Body from "./components/Body";
import Login from "./components/Login";
import { API_BASE } from "./config";

export default function App() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const tokenRef = useRef(sessionStorage.getItem("token"));
  const baseUrl = API_BASE;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const token = tokenRef.current;
    const authenticated = localStorage.getItem("isAuthenticated");

    if (token && authenticated) {
      axios
        .post(`${baseUrl}/login/verifyToken`, { token })
        .then((res) => {
          if (res.data.valid) {
            setIsAuthenticated(true);
          } else {
            sessionStorage.removeItem("token");
            localStorage.removeItem("isAuthenticated");
            tokenRef.current = null;
          }
        })
        .catch(() => {
          sessionStorage.removeItem("token");
          localStorage.removeItem("isAuthenticated");
          tokenRef.current = null;
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, [baseUrl]);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    localStorage.removeItem("isAuthenticated");
    tokenRef.current = null;
    setIsAuthenticated(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-[#080f20]">
        <div className="h-12 w-12 rounded-full border-4 border-slate-600 border-t-orange-500 animate-spin" />
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/*"
        element={
          isAuthenticated ? (
            <Body
              onLogout={handleLogout}
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          ) : (
            <LoginPage
              onLogin={() => setIsAuthenticated(true)}
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          )
        }
      />
    </Routes>
  );
}

function LoginPage({ onLogin, darkMode, setDarkMode }) {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-dvh bg-[#f4f6fb] dark:bg-[#080f20]">
      <button
        onClick={() => setDarkMode((prev) => !prev)}
        className="absolute top-5 right-5 z-20 rounded-full p-3 bg-white border border-slate-200 shadow-md dark:bg-slate-800 dark:text-yellow-400"
        aria-label="Toggle theme"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

      <div className="mx-auto grid min-h-dvh max-w-[1350px] grid-cols-1 items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-12 lg:py-6">
        <section className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
            Welcome to <span className="text-orange-500">Infinia</span>
            <br />
            Industries
          </h1>

          <p className="mt-5 max-w-md text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Access your admin portal to manage, monitor and control your
            platform with ease and security.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-6 lg:justify-start text-sm text-slate-600 dark:text-slate-400">
            <span>🛡️ Secure Login</span>
            <span>🟢 Admin Access</span>
          </div>

          <p className="mt-8 text-xs text-slate-400">
            © {new Date().getFullYear()} Infinia Industries. All rights reserved.
          </p>
        </section>

        <section className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[470px] rounded-3xl border border-slate-200 bg-white px-6 py-7 shadow-xl dark:border-slate-700 dark:bg-[#111b2e] sm:px-8 sm:py-8">
            <Login onLogin={onLogin} />
          </div>
        </section>
      </div>
    </div>
  );
}
